#!/usr/bin/env bash
# StudyReward – gemensam larmhjälp för backup.sh och offsite-backup.sh.
#
# H3.6.92 (S-09): ett larm byggdes tidigare med printf och rå text inuti en
# JSON-sträng. Ett citattecken, ett snedstreck, en radbrytning eller ett
# kontrolltecken i felmeddelandet gav då ogiltig JSON, och webhooken svarade
# 400 – larmet försvann tyst. Här kodas texten i stället av en enda funktion
# som hanterar alla tecken JSON kräver, och adressen valideras innan curl körs.
#
# Filen har inga sidoeffekter när den läses in: bara funktioner.
# Kräver bash (används av båda skripten) och curl på anropande sida.

# --------------------------------------------------------------- JSON-kodning
# json_escape_text <text>  →  texten escapad för att stå inuti "..."
# Regler (RFC 8259): \" \\ \b \f \n \r \t, övriga styrtecken som \u00XX.
# Giltig UTF-8 (t.ex. å, ä, ö, 日本語) skickas igenom byte för byte – JSON
# tillåter UTF-8 direkt. Ogiltig UTF-8 kan inte uppstå i de meddelanden
# skripten bygger själva, eftersom alla infogade värden valideras först.
json_escape_text() {
  local text="$1" out='' ch code i
  local LC_ALL=C
  for (( i = 0; i < ${#text}; i++ )); do
    ch="${text:i:1}"
    case "$ch" in
      '\') out+='\\' ;;
      '"') out+='\"' ;;
      $'\n') out+='\n' ;;
      $'\r') out+='\r' ;;
      $'\t') out+='\t' ;;
      $'\b') out+='\b' ;;
      $'\f') out+='\f' ;;
      *)
        printf -v code '%d' "'$ch" 2>/dev/null || code=63
        if [ "$code" -lt 32 ] || [ "$code" -eq 127 ]; then
          printf -v ch '\\u%04x' "$code"
        fi
        out+="$ch"
        ;;
    esac
  done
  printf '%s' "$out"
}

# build_alert_payload <rubrik> <meddelande>  →  {"text":"..."}
build_alert_payload() {
  printf '{"text":"%s"}' "$(json_escape_text "$1: $2")"
}

# ------------------------------------------------------------ adresskontroll
# Bara https. Ingen användare/lösenord i adressen, inga styrtecken, inget
# fragment. Retur 0 = giltig. Funktionen skriver aldrig ut adressen.
alert_url_is_valid() {
  local url="$1" rest authority hostport port
  [ -n "$url" ] || return 1
  [ "${#url}" -le 2048 ] || return 1
  case "$url" in
    https://*) ;;
    *) return 1 ;;
  esac
  case "$url" in
    *[[:cntrl:]]*|*' '*) return 1 ;;
  esac
  rest="${url#https://}"
  case "$rest" in
    ''|*/*' '*|*$'\n'*|*$'\r'*|*$'\t'*) return 1 ;;
    *'#'*) return 1 ;;
  esac
  authority="${rest%%/*}"
  case "$authority" in
    ''|*@*|*=*|*'?'*|*\\*) return 1 ;;
    -*|.*|*..*|*:) return 1 ;;
  esac
  hostport="$authority"
  case "$hostport" in
    \[*\]) hostport="${hostport%%]*}]" ;;
    *:*)
      port="${hostport##*:}"
      case "$port" in
        ''|*[!0-9]*) return 1 ;;
      esac
      [ "${#port}" -le 5 ] || return 1
      [ "$port" -ge 1 ] && [ "$port" -le 65535 ] || return 1
      hostport="${hostport%%:*}"
      ;;
  esac
  case "$hostport" in
    ''|*[!A-Za-z0-9.\-\[\]:]*) return 1 ;;
  esac
  case "$hostport" in
    \[*\]) ;;
    *.*) ;;
    *) return 1 ;;
  esac
  return 0
}

# ---------------------------------------------------------------- sekretess
# redact_secrets <text>  →  texten utan adresser och nyckelvärden
# Ett felmeddelande kan bära en adress med en hemlig sökväg, eller ett värde
# som "token=...". Varken loggen eller larmet får innehålla det. Regeln tar
# bort hela adressen och hela värdet efter en nyckel – inte bara en del.
# Retur 0 alltid. Kan texten inte redigeras blir svaret en fast text, så att
# inget läcker ut om sed skulle saknas.
redact_secrets() {
  local text="$1" out
  out="$(printf '%s' "$text" | LC_ALL=C sed -E \
    -e 's#[A-Za-z][A-Za-z0-9+.-]*://[^[:space:]]+#[URL]#g' \
    -e 's#(token|secret|password|passwd|api[-_]?key|authorization|bearer)([=:])[^[:space:]]+#\1\2[REDAKTERAD]#Ig' \
    2>/dev/null)" || { printf '%s' '[text kunde inte redigeras]'; return 0; }
  printf '%s' "$out"
}

# ---------------------------------------------------------------- sändning
# send_alert <url> <rubrik> <meddelande>
#   0    = webhooken svarade 2xx
#   100  = adressen är ogiltig (inget skickades)
#   22   = webhooken svarade 4xx/5xx (--fail)
#   !=0  = curl misslyckades på annat sätt
# Adressen och innehållet skrivs aldrig till loggen. curl:s stderr kastas bort,
# eftersom den kan innehålla hela URL:en inklusive hemlig sökväg.
#
# H3.6.95 (LOW-D): --fail saknades, så ett 401/404/500-svar från webhooken
# räknades som en lyckad leverans (curl exit 0). Nu blir varje icke-2xx ett fel
# som syns i journalen. --retry gäller därför även 5xx/429.
# Retry och stdin: --data-binary @- läses in i minnet en gång av curl, så varje
# nytt försök skickar exakt samma JSON-body. Ingen body skickas tom eller
# halv, och inget omsändningsförsök sker efter en 3xx (curl följer inte
# omdirigeringar här; en omdirigerad webhook är ett konfigurationsfel).
send_alert() {
  local url="$1" title="$2" message="$3" payload
  alert_url_is_valid "$url" || return 100
  # H3.6.93: adresser och nyckelvärden tas bort även ur själva meddelandet.
  payload="$(build_alert_payload "$title" "$(redact_secrets "$message")")"
  printf '%s' "$payload" | curl --silent --show-error --fail --max-time 10 --retry 2 \
    --proto '=https' --tlsv1.2 \
    -H 'Content-Type: application/json' \
    --data-binary @- \
    --url "$url" >/dev/null 2>&1
}
