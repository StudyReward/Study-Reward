# Operasyon Kılavuzu (H3.7.03)

Bu kılavuz StudyReward sunucusunu işleten kişi içindir. Komutlar Debian 12,
Docker Compose ve `/opt/studyreward` kurulumu içindir. **Burada hiçbir gizli
anahtar, parola, token veya gerçek kullanıcı verisi yoktur.** Tehlikeli
komutlar otomatik çalışmaz; önce ne yaptıkları yazılıdır.

> Kural: üretim verisiyle test yapılmaz. Geri dönüşü olmayan her işlemden önce
> doğrulanmış bir yedek alınır.

## 0. Yetki sınırları

| İşlem | Kim yapabilir |
| --- | --- |
| Sunucuyu başlatma/durdurma, log okuma | Operatör (root veya `docker` grubu) |
| Yedek alma, yedek doğrulama | Operatör |
| Geri yükleme (restore) | Yetkili operatör + ikinci onay |
| Outbox dead-letter inceleme | Operatör (salt okuma) |
| Outbox dead-letter **discard** | Yalnız `admin` rollü kullanıcı, kayıt altında |
| Upload izin düzeltme `--apply` | Dosya sahibi/root, yazılı onaydan sonra |
| Ödeme/webhook müdahalesi | Yetkili operatör + admin |
| Veritabanı migrasyonu | Yalnız sürüm dağıtımıyla, elle değil |

Karar gerektiren her işlem için tarih, kişi ve gerekçe bir olay kaydına
yazılır. Komut çıktısını saklayın (`tee`).

## 1. Başlatma ve durdurma

```bash
cd /opt/studyreward
docker compose config --quiet          # dosyayı doğrular, sır yazdırmaz
docker compose ps
docker compose up -d
docker compose logs -f --tail=100 app  # izlemek için; Ctrl+C ile çıkın
```

Güvenli durdurma (WAL checkpoint ve bağlantı boşaltma için SIGTERM gerekir):

```bash
docker compose stop app     # grace period 30 s; zorla kesmeyin
```

`docker kill`, `docker compose down -v` veya veri dizinini silmek yasaktır.
`restart: unless-stopped` sağlıksız container'ı otomatik yeniden başlatmaz;
bu bilinçli bir karardır.

## 2. Sağlık ve log

```bash
curl -fsS http://127.0.0.1:8080/api/health; echo
docker inspect studyreward-app --format '{{.State.Health.Status}}'
docker compose logs --since=30m app | grep -E 'FEL|ERROR|WARN'
journalctl -u studyreward-backup -n 100 --no-pager
```

- `healthy` değilse: `docker compose logs app`, disk (`df -h`), bellek
  (`free -m`, `docker stats --no-stream`) ve son deploy'a bakın.
- Log satırlarında token, çerez veya e-posta **aramayın ve kopyalamayın**;
  gerekirse yalnız hata kodunu paylaşın.

## 3. Yedek alma ve doğrulama

```bash
sudo -E /opt/studyreward/deploy/backup.sh 2>&1 | tee /tmp/backup-$(date -u +%Y%m%dT%H%M%SZ).log
ls -lh /srv/studyreward-backups/
```

- Çıktı `OK:` ile bitmeli. `DELVIS` (exit 3) offsite kopya olmadığı anlamına
  gelir; yedek eksik sayılır.
- Her yedek `SHA256SUMS` içerir. Doğrulama:

```bash
cd /srv/studyreward-backups/clean-<zaman>
sha256sum --check --strict SHA256SUMS
docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --verify /backup/clean-<zaman>
```

`PASS: backupen är komplett, läsbar och verifierad` görülmeden yedek "var" sayılmaz.

## 4. Geri yükleme (restore)

Öncesi:

1. Yeni ve doğrulanmış bir yedek alın (bölüm 3).
2. Uygulamayı durdurun: `docker compose stop app`.
3. Hedef yedeğin tarihini ve nedenini kaydedin.
4. Disk alanı: `df -h` — en az yedek boyutunun iki katı boş olmalı.

```bash
docker compose --profile ops run --rm --no-deps restore \
  node scripts/restore.mjs /backup/clean-<zaman> \
  --data-dir /var/lib/studyreward --yes --app-stopped
```

`--app-stopped` zorunludur: container kendi PID ve ağ alanını görür, host'taki
app'i göremez. Bu bayrak olmadan restore ilk yazmadan önce durur. Bayrağı
**yalnız** app'i gerçekten durdurduktan sonra verin.

Sonrası:

```bash
docker compose start app
curl -fsS http://127.0.0.1:8080/api/health; echo
node scripts/verify-token-storage.mjs
docker compose logs --since=10m app | grep -E 'FEL|ERROR'
```

- Restore `--yes` olmadan çalışmaz; bu bilinçlidir.
- `--allow-root` yalnız root çalıştırırken ve sahiplik ayarlanacaksa kullanılır.
- Container içinde pid/port kontrolü host'u görmez; bu yüzden `--app-stopped`
  açık bir operatör onayıdır ve atlanamaz.
- Başarısız restore otomatik geri alınır. `DATA_DIR/.restore-*` içindeki
  `journal.json` ve `previous/` silinmez; önce okunur.

## 5. Ops preflight hataları

Job başlamadan `Förkontroll` satırları basılır. `FEL` görürseniz **işlem
başlamamıştır** ve veri değişmemiştir.

| Mesaj | Anlamı | Yapılacak |
| --- | --- | --- |
| `tillfälligt utrymme … behov` | `/tmp` boş alanı yetmiyor | Container `/tmp` tmpfs boyutunu artırın veya uploads'ı küçültün |
| `tmpfs-tak … behov` | tmpfs tavanı yetmiyor | `STUDYREWARD_BACKUP_TMPFS_SIZE` / `RESTORE_TMPFS_SIZE` artırın |
| `tmpfs mot cgroup-tak` | tmpfs + Node, `mem_limit`'e sığmıyor | tmpfs ile `mem_limit`'i birlikte artırın |
| `cgroup-minne` | İş için bellek yetmiyor | `mem_limit` artırın veya eşzamanlı işi durdurun |
| `värdens minnesbudget` | app + ops host RAM'ini aşıyor | Host RAM artırın veya limitleri düşürün |
| `värdens lediga minne` | Host o anda dolu | Diğer süreçleri durdurun, sonra tekrar deneyin |
| `minnesläge` | `/tmp` tmpfs ama cgroup takı ve host RAM'i okunamıyor | Container limitini açıkça verin; ölçüm olmadan işi başlatmayın |
| `datautrymme` / `backupmål` | Hedef disk dolu | Yer açın; `KEEP` ile eski yedekleri azaltın |

Ölçüm "bilinmiyor" ise (cgroup `max`, tmpfs değil) satır `VARNING` olur; bu
PASS değildir, ama tek başına işlemi durdurmaz. **İstisna:** `/tmp` tmpfs ise
ve ne cgroup takı ne host RAM'i okunabiliyorsa işlem `FEL` ile durur; o
durumda sınır bilinmez, OOM riski gerçektir. Emin değilseniz işlemi
başlatmayın ve `docs/docker-runtime-test.md` bölüm 10.5'i uygulayın.

## 6. Disk, tmpfs ve RAM yetersizliği

```bash
df -h /srv/studyreward-data /srv/studyreward-backups /tmp
du -sh /srv/studyreward-data/uploads /srv/studyreward-backups
docker stats --no-stream
free -m
```

- Disk %85'i geçtiyse yedek script'i durur. `KEEP` değerini düşürmek eski
  yedekleri siler; **en yenisini asla silmeyin**.
- tmpfs kalıcı değildir; container durunca içeriği gider. Önemli dosya
  `/tmp`'ye yazılmaz.
- RAM baskısında önce backup/restore job'larını durdurun, sonra app'i.

## 7. Docker OOM ve ENOSPC

OOM belirtisi: container `Exited (137)`, `docker inspect` içinde
`OOMKilled=true`, logda aniden kesilme.

```bash
docker inspect studyreward-app --format '{{.State.OOMKilled}} {{.State.ExitCode}}'
dmesg | tail -30            # yalnız okuma; kök gerekir
docker stats --no-stream
```

- App OOM olduysa: limit yetersizdir veya bir istek çok büyüktür. Limiti
  körlemesine yükseltmeyin; `docs/capacity-report.md` değerlerine bakın.
- Ops job OOM olduysa: tmpfs + `mem_limit` uyumunu kontrol edin (bölüm 5).
- ENOSPC: `no space left on device`. Önce yer açın, sonra job'u tekrar
  çalıştırın. Yarım `.partial` katalog otomatik temizlenir; elle silmeyin.
- OOM/ENOSPC sonrası **her zaman** yeni bir yedek alıp `--verify` çalıştırın.

## 8. Outbox dead-letter ve kontrollü discard

Salt okuma:

```
GET /api/admin/webhook-outbox
```

Karar: olay gerçekten teslim edilemiyor mu, yoksa endpoint geçici mi kapalı?
Geçiciyse `retry` deneyin (`POST …/:id/retry`). Kalıcıysa (müşteri 400
döndürüyor, abonelik kapanmış) discard gerekir.

Discard (yalnız admin, geri alınamaz):

```
POST /api/admin/webhook-outbox/<id>/discard
{ "reason": "kunden svarar 400; avtalsstatus kontrollerad 2026-06-01" }
```

- Yalnız dead-letter satırı kast edilebilir; bekleyen satır `409`, teslim
  edilmiş satır `409 ALREADY_SENT` döner.
- Kast edilen satır bir daha gönderilmez ve retry edilemez.
- Aynı aboneliğin sonraki olayları artık ilerler.
- Her deneme `webhook_outbox_retries` tablosuna yazılır (kim, ne zaman, neden).
- Payload/parola/token audit'e yazılmaz; `reason` alanına kişisel veri koymayın.
- Toplu discard yoktur. Her satır ayrı değerlendirilir.

### 8b. Saklama (retention) — yalnız onayla

Önce kuru çalıştırma. Hiçbir şey yazmaz:

```bash
docker compose --profile ops run --rm --no-deps backup \
  node scripts/prune-history.mjs --db /var/lib/studyreward/studyreward.db
```

Raporu okuyun. Sonra yalnız yazılı onay varsa:

```bash
docker compose --profile ops run --rm --no-deps backup \
  node scripts/prune-history.mjs --db /var/lib/studyreward/studyreward.db --apply --yes
```

Varsayılan olarak iki tablo **kapalıdır**: teslim edilmiş webhook satırları
(`webhook_outbox`) ve `stripe_events`. İkisi de tekrar gönderim koruması taşır.
Açmak ayrı ve yazılı bir karardır. Alt sınırlar kodda zorlanır: **365** ve
**400** günden kısa değer kabul edilmez ve hiçbir satır silinmez. Bu sınırlar
yasal süre değil, güvenlik sınırıdır. Önerilen pencereler 365 ve 400 gündür:

```bash
docker compose --profile ops run --rm --no-deps backup \
  node scripts/prune-history.mjs --db /var/lib/studyreward/studyreward.db \
  --apply --yes --outbox-days 365 --stripe-events-days 400
```

- Varsayılan: audit 730 gün, kapanmış incident 730 gün. Bunlar operasyonel
  önerilerdir; yasal süre değildir.
- Bekleyen, dead-letter ve discard edilmiş webhook satırları **asla**
  silinmez. Discard audit'i, outbox satırı silinse bile **kalıcıdır**.
- `webhook_outbox.sent_at` silindiğinde `dedupe_key` benzersizliği kalkar;
  aynı geçiş yeniden kuyruğa girip ikinci kez gönderilebilir. Bu yüzden 365
  günden kısa pencere önerilmez.
- `stripe_events` idempotency korumasıdır; Stripe eski bir olayı elle yeniden
  gönderebilir. Silmeden önce bu pencerenin kapandığından emin olun.
- Retention öncesi doğrulanmış yedek alın; sonrasında yeni yedek alın.
- Açık veya incelenmiş incident silinmez; yalnız `resolved` ve eski olanlar.
- Retention sonrası yeni ve doğrulanmış yedek alın.

## 9. Cookie ve oturum sorunları

- Üretimde çerez adı `__Host-sr_session` olmalı: `Secure`, `Path=/`,
  `HttpOnly`, `SameSite=Lax`, `Domain` yok.
- Yerel HTTP'de ad `sr_session` olur; bu normaldir.
- Eski `sr_session` oturumları 2027-06-30'a kadar kabul edilir ve HTTPS'te ilk
  istekte otomatik olarak `__Host-`'a taşınır. Süre `SESSION_LEGACY_COOKIE_UNTIL`
  ile değiştirilebilir; en geç 2028-06-30.
- Kullanıcı "sürekli çıkıyor" diyorsa: saat farkı, `COOKIE_SECURE`, proxy'nin
  `X-Forwarded-Proto` başlığı ve `TRUST_PROXY_HOPS` değerlerine bakın.
- Oturumları topluca sonlandırmak için `sessions` tablosunu **elle silmeyin**;
  parola sıfırlama akışını kullanın.

## 10. Upload izinleri

Önce daima dry-run:

```bash
cd /opt/studyreward
sudo -u '#1000' node scripts/fix-upload-permissions.mjs --data-dir /srv/studyreward-data
```

Çıktı `TORRKÖRNING (ingenting ändrat)` ile biter ve yalnız planı gösterir.
Beklenmeyen sahiplik, grup/başka yazma izni veya normal olmayan dosya türü
varsa komut `FEL` ile durur ve hiçbir şey değiştirmez.

`--apply` yalnız şu durumlarda:

1. Plan gözden geçirildi ve onaylandı,
2. yedek alındı ve doğrulandı,
3. dosya sahibi/root çalıştırıyor.

```bash
# Yalnız yazılı onaydan sonra:
sudo -u '#1000' node scripts/fix-upload-permissions.mjs --data-dir /srv/studyreward-data --apply
```

Komut yalnız mode değiştirir (0600 dosya, 0700 dizin); içerik, isim ve sahiplik
değişmez. Symlink'ler hiç izlenmez.

## 11. Geri alma (rollback)

Kod geri alma:

```bash
git -C /opt/studyreward log --oneline -5
# önceki sürüme dönüş kararı verildiyse:
git -C /opt/studyreward checkout <önceki-commit>
docker compose build && docker compose up -d
```

Veri geri alma: bölüm 4'teki restore, önceki doğrulanmış yedeğe.

Kurallar:

- Veritabanı migrasyonu geri alınmaz; yedekten dönülür.
- **Discard sonrası:** bir kez `discard` yapıldıysa H3.7.02 öncesi bir sürüme
  dönmeyin. O sürüm `DISCARDED` durumunu bilmez; veritabanı trigger'ı olayın
  yeniden gönderilmesini engeller, ama outbox listesi ve sıralama yanlış
  görünebilir. Doğru yol: discard öncesi doğrulanmış yedeğe restore etmek.
- `git reset --hard` kullanılmaz; çalışma ağacı korunur.
- Geri alma sonrası `curl /api/health`, `verify-token-storage` ve yeni yedek.

## 12. Ödeme ve webhook sorunları

- Stripe olayları `stripe_events` ile tekilleştirilir; aynı olay iki kez
  işlenmez. Şüphede `GET /api/admin/stripe-incidents` ile okuyun.
- Tutar/para birimi uyuşmazlığı otomatik düzeltilmez; olay kaydı açılır.
- Kart verisi hiçbir tabloda yoktur; Stripe panelinden bakılır.
- Outbox `last_error` yalnız hata kodudur; müşteri verisi içermez.
- **Gerçek ödeme veya webhook denemesi yapmayın.** Test için sandbox ve
  `docs/integrations-verification.md` kullanılır.
- Manuel "ödendi" işaretleme yalnız kanıt (banka dekontu) varsa ve admin
  tarafından yapılır; audit kaydı oluşur.

## 13. Olay kaydı şablonu

```
Tarih (UTC):
Operatör:
İşlem: (yedek / restore / discard / apply / rollback)
Neden:
Önceki durum: (hash, sağlık, log satırı)
Komut ve çıktı: (dosya yolu)
Sonraki durum:
Onaylayan:
```

## 14. İlgili belgeler

- `docs/docker-runtime-test.md` — Docker yayın testleri (bölüm 10).
- `docs/restore-runbook.md` — restore ayrıntıları.
- `docs/backup-restore-drill.md` — tatbikat.
- `docs/monitoring.md` — alarmlar.
- `docs/integrations-verification.md` — Stripe/Resend/Svix sözleşmesi.
- `docs/security-review-h3704.md` — bu turun bağımsız incelemesi.
- `scripts/prune-history.mjs` — retention (önce kuru çalıştırma).
