// Administratörssida för betalningsavvikelser.
import { esc, fmtDate, toast } from '../ui.js';

const INCIDENT_REASONS = {
  PAID_AFTER_ACCOUNT_DELETION: 'Betald efter kontoradering',
  UNKNOWN_ORDER: 'Okänt order-id',
  REFUND_UNKNOWN_ORDER: 'Återbetalning utan känd order',
  REFUND_WITHOUT_SUBSCRIPTION: 'Återbetalning utan period',
  PARTIAL_REFUND_MANUAL: 'Delåterbetalning',
  DISPUTE_UNKNOWN_ORDER: 'Tvist utan känd order',
  DISPUTE_UNKNOWN_STATUS: 'Tvist med okänd status',
  DISPUTE_WITHOUT_SUBSCRIPTION: 'Tvist utan period',
};

const INCIDENT_STATUS = { open: 'Öppen', reviewed: 'Granskad', resolved: 'Löst' };
const PREMIUM_STATUS = { active: 'Aktiv', paused: 'Pausad', revoked: 'Återkallad' };

const reasonLabel = (reason) => INCIDENT_REASONS[reason] || reason;
const statusLabel = (status) => INCIDENT_STATUS[status] || status;
const premiumLabel = (status) => PREMIUM_STATUS[status] || status;
const statusBadge = (status) => (status === 'resolved' ? 'green' : status === 'reviewed' ? 'gray' : '');
const orderLabel = (order) => (order ? order.reference : '–');
const oreText = (ore, currency) => (Number.isInteger(ore) ? `${(ore / 100).toFixed(2)} ${String(currency || 'sek').toUpperCase()}` : '–');

export async function adminView(ctx) {
  if (ctx.state.user?.role !== 'admin') {
    const denied = document.createElement('div');
    denied.innerHTML = '<div class="empty"><h3>Åtkomst nekad</h3><p>Bara administratörer kan öppna den här sidan.</p></div>';
    return denied;
  }

  const el = document.createElement('div');
  const incidents = { status: 'open', limit: 10, offset: 0 };
  let openIncident = null;

  const render = () => {
    el.innerHTML = `
      <div class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Administration</p>
            <h1>Administration</h1>
            <p class="muted">Granska betalningsavvikelser. Partner, belöningar och koder hanteras på Partneradmin.</p>
          </div>
        </header>

        <section class="card" id="incidents">
          <div class="between" style="margin-bottom:12px">
            <div>
              <h3 style="margin:0">Betalningsavvikelser</h3>
              <p class="muted small" style="margin:4px 0 0">Betalningar som kräver manuell granskning. Posterna sparas och kan aldrig tas bort härifrån.</p>
            </div>
            <div class="row" style="gap:8px;align-items:center">
              <select id="incident-status" style="width:auto" aria-label="Filtrera på status">
                ${['open', 'reviewed', 'resolved', 'all'].map((value) => `<option value="${value}" ${incidents.status === value ? 'selected' : ''}>${value === 'all' ? 'Alla' : statusLabel(value)}</option>`).join('')}
              </select>
              <button class="btn btn-ghost btn-sm" id="incident-refresh" type="button">Uppdatera</button>
            </div>
          </div>
          <div id="incident-detail"></div>
          <div id="incident-list"><p class="muted small">Laddar avvikelser …</p></div>
          <div class="row" id="incident-pager" style="justify-content:space-between;margin-top:10px"></div>
        </section>

        <section class="card" style="margin-top:16px">
          <div class="between" style="margin-bottom:12px">
            <div>
              <h3 style="margin:0">Mutabakat</h3>
              <p class="muted small" style="margin:4px 0 0">Återbetalningar och tvister som ännu inte kunnat kopplas till en order. Kön gissar aldrig; en order binds bara med exakt charge- och betalningskoppling.</p>
            </div>
            <div class="row" style="gap:8px;align-items:center">
              <button class="btn btn-ghost btn-sm" id="reconciliation-refresh" type="button">Uppdatera</button>
              <button class="btn btn-ghost btn-sm" id="reconciliation-run" type="button">Kör nu</button>
            </div>
          </div>
          <div id="reconciliation-summary"><p class="muted small">Laddar …</p></div>
          <div id="reconciliation-list"></div>
        </section>
      </div>`;

    bind();
    void loadIncidents();
    void loadReconciliation();
  };

  const incidentDetailMarkup = (incident, history) => `
    <div class="card" style="margin-bottom:14px;background:var(--surface-2,rgba(0,0,0,0.03))">
      <div class="between" style="margin-bottom:8px">
        <h4 style="margin:0">${esc(reasonLabel(incident.reason))}</h4>
        <button class="btn btn-ghost btn-sm" type="button" id="incident-close">Stäng</button>
      </div>
      <table class="table">
        <tbody>
          <tr><th>Händelse</th><td>${esc(incident.eventId)}<div class="muted tiny">${esc(incident.eventType)}</div></td></tr>
          <tr><th>Order</th><td>${esc(orderLabel(incident.order))}${incident.order ? `<div class="muted tiny">${esc(incident.order.planId)} · ${incident.order.months} mån · ${esc(incident.order.status)} · återbetalning: ${esc(incident.order.refundState)} · tvist: ${esc(incident.order.disputeState)}</div>` : ''}</td></tr>
          <tr><th>Belopp</th><td>${oreText(incident.amountOre, incident.currency)}</td></tr>
          <tr><th>Mottagen</th><td>${fmtDate(incident.receivedAt)}</td></tr>
          <tr><th>Status</th><td><span class="badge ${statusBadge(incident.status)}">${esc(statusLabel(incident.status))}</span>${incident.resolvedByName ? `<div class="muted tiny">av ${esc(incident.resolvedByName)}</div>` : ''}</td></tr>
          ${incident.resolutionNote ? `<tr><th>Senaste anteckning</th><td>${esc(incident.resolutionNote)}</td></tr>` : ''}
        </tbody>
      </table>
      <div class="card" style="margin:12px 0;padding:10px;background:var(--surface-2,rgba(0,0,0,0.03))">
        <div class="between" style="align-items:center;gap:10px">
          <div>
            <b>Premium</b>
            ${incident.subscription ? `<div class="muted tiny">${esc(premiumLabel(incident.subscription.status))} · ${esc(incident.subscription.planId)} · ${incident.subscription.months} mån · till ${fmtDate(incident.subscription.expiresAt)}</div>` : '<div class="muted tiny">Ingen period är kopplad till avvikelsen.</div>'}
            ${incident.subscription?.statusNote ? `<div class="muted tiny">${esc(incident.subscription.statusNote)}</div>` : ''}
          </div>
          ${incident.subscription ? `<div class="row" style="gap:6px">
            ${incident.subscription.status === 'active' ? '<button class="btn btn-ghost btn-sm" type="button" data-premium="pause">Pausa</button>' : ''}
            ${incident.subscription.status === 'paused' ? '<button class="btn btn-ghost btn-sm" type="button" data-premium="resume">Återuppta</button>' : ''}
            ${['active', 'paused'].includes(incident.subscription.status) ? '<button class="btn btn-ghost btn-sm" type="button" data-premium="revoke">Återkalla</button>' : ''}
          </div>` : ''}
        </div>
        <p class="muted tiny" style="margin:6px 0 0">Påverkar bara appens Premium. Ingen återbetalning eller betalningsändring görs hos Stripe. Kräver en orsak och bekräftas innan den sparas.</p>
        ${incident.subscription && incident.subscription.status !== 'revoked' ? '<div class="field" style="margin-top:8px"><label for="incident-premium-reason">Orsak till Premium-ändringen</label><input id="incident-premium-reason" maxlength="300" placeholder="Varför ändras åtkomsten?"></div>' : ''}
      </div>
      <div class="field" style="margin-top:10px">
        <label for="incident-note">Anteckning (sparas i historiken)</label>
        <textarea id="incident-note" maxlength="300" placeholder="Vad gjordes och varför?"></textarea>
      </div>
      <div class="row" style="gap:8px;margin-top:8px">
        <button class="btn btn-ghost btn-sm" type="button" data-incident-set="reviewed">Markera granskad</button>
        <button class="btn btn-primary btn-sm" type="button" data-incident-set="resolved">Markera löst</button>
        ${incident.status !== 'open' ? '<button class="btn btn-ghost btn-sm" type="button" data-incident-set="open">Återöppna</button>' : ''}
      </div>
      <h4 style="margin:16px 0 6px">Historik</h4>
      ${history.length ? `<ul style="list-style:none;padding:0;margin:0">${history.map((entry) => `
        <li style="padding:6px 0;border-bottom:1px solid var(--border,rgba(0,0,0,0.06))">
          <b>${esc(statusLabel(entry.toStatus))}</b> <span class="muted tiny">${fmtDate(entry.createdAt)} · ${esc(entry.actorName || 'Administratör')}</span>
          <div class="small">${esc(entry.note || '')}</div>
        </li>`).join('')}</ul>` : '<p class="muted small">Inga åtgärder ännu.</p>'}
    </div>`;

  const loadIncidentDetail = async (eventId) => {
    const box = el.querySelector('#incident-detail');
    if (!box) return;
    try {
      const result = await ctx.api.get(`/api/admin/stripe-incidents/${encodeURIComponent(eventId)}`);
      openIncident = result.incident;
      box.innerHTML = incidentDetailMarkup(result.incident, result.history || []);
      box.querySelector('#incident-close')?.addEventListener('click', () => {
        openIncident = null;
        box.innerHTML = '';
      });
      box.querySelectorAll('[data-incident-set]').forEach((button) => {
        button.addEventListener('click', async () => {
          const note = String(box.querySelector('#incident-note')?.value || '').trim();
          if (!note) { toast('Skriv en kort anteckning först.', 'error'); return; }
          try {
            const updated = await ctx.api.post(
              `/api/admin/stripe-incidents/${encodeURIComponent(eventId)}/status`,
              { status: button.dataset.incidentSet, note },
            );
            toast('Avvikelsen är uppdaterad.', 'success');
            openIncident = updated.incident;
            await loadIncidentDetail(eventId);
            await loadIncidents();
          } catch (error) {
            toast(error.message, 'error');
          }
        });
      });
      box.querySelectorAll('[data-premium]').forEach((button) => {
        button.addEventListener('click', async () => {
          const action = button.dataset.premium;
          const reason = String(box.querySelector('#incident-premium-reason')?.value || '').trim();
          if (!reason) { toast('Skriv en orsak till Premium-ändringen först.', 'error'); return; }
          const verbs = { revoke: 'återkalla', pause: 'pausa', resume: 'återuppta' };
          const confirmed = window.confirm(
            `Bekräfta: ${verbs[action]} Premium för den här perioden?\n\nÅtgärden ändrar bara appens åtkomst. Ingen återbetalning eller ändring görs hos Stripe. Ärendet ligger kvar som öppet.`,
          );
          if (!confirmed) return;
          try {
            await ctx.api.post(
              `/api/admin/stripe-incidents/${encodeURIComponent(eventId)}/premium`,
              { action, reason, subscriptionId: openIncident?.subscription?.id },
            );
            toast(`Premium är ${action === 'revoke' ? 'återkallat' : action === 'pause' ? 'pausat' : 'återupptaget'}.`, 'success');
            await loadIncidentDetail(eventId);
            await loadIncidents();
          } catch (error) {
            toast(error.message, 'error');
          }
        });
      });
    } catch (error) {
      box.innerHTML = `<p class="muted small">${esc(error.message)}</p>`;
    }
  };

  const loadIncidents = async () => {
    const list = el.querySelector('#incident-list');
    if (!list) return;
    const params = new URLSearchParams({
      status: incidents.status, limit: String(incidents.limit), offset: String(incidents.offset),
    });
    try {
      const result = await ctx.api.get(`/api/admin/stripe-incidents?${params}`);
      // Servern flyttar tillbaka offset när listan krympt; följ den så att
      // räknaren och sidknapparna visar rätt sida.
      if (Number.isFinite(result.offset)) incidents.offset = result.offset;
      if (!result.incidents.length) {
        list.innerHTML = '<p class="muted small">Inga avvikelser med den här statusen.</p>';
      } else {
        list.innerHTML = `<table class="table">
          <thead><tr><th>Typ</th><th>Order</th><th>Mottagen</th><th>Status</th><th></th></tr></thead>
          <tbody>${result.incidents.map((incident) => `<tr>
            <td><b>${esc(reasonLabel(incident.reason))}</b><div class="muted tiny">${esc(incident.eventType)}</div></td>
            <td>${esc(orderLabel(incident.order))}<div class="muted tiny">${oreText(incident.amountOre, incident.currency)}</div></td>
            <td class="small">${fmtDate(incident.receivedAt)}</td>
            <td><span class="badge ${statusBadge(incident.status)}">${esc(statusLabel(incident.status))}</span></td>
            <td><button class="btn btn-ghost btn-sm" type="button" data-incident="${esc(incident.eventId)}">Granska</button></td>
          </tr>`).join('')}</tbody>
        </table>`;
      }
      el.querySelectorAll('[data-incident]').forEach((button) => {
        button.addEventListener('click', () => loadIncidentDetail(button.dataset.incident));
      });
      const pager = el.querySelector('#incident-pager');
      if (pager) {
        const first = result.total === 0 ? 0 : incidents.offset + 1;
        const last = incidents.offset + result.incidents.length;
        pager.innerHTML = `
          <span class="muted small">Visar ${first}–${last} av ${result.total}</span>
          <span class="row" style="gap:6px">
            <button class="btn btn-ghost btn-sm" type="button" id="incident-prev" ${incidents.offset === 0 ? 'disabled' : ''}>Föregående</button>
            <button class="btn btn-ghost btn-sm" type="button" id="incident-next" ${result.hasMore ? '' : 'disabled'}>Nästa</button>
          </span>`;
        pager.querySelector('#incident-prev')?.addEventListener('click', () => {
          incidents.offset = Math.max(0, incidents.offset - incidents.limit);
          void loadIncidents();
        });
        pager.querySelector('#incident-next')?.addEventListener('click', () => {
          incidents.offset += incidents.limit;
          void loadIncidents();
        });
      }
    } catch (error) {
      list.innerHTML = `<p class="muted small">${esc(error.message)}</p>`;
    }
  };

  const reconciliationLabels = {
    pending: 'Väntar', retry: 'Försöker igen', ambiguous: 'Tvetydig',
    unverifiable: 'Kan inte verifieras', done: 'Klar',
  };

  const loadReconciliation = async () => {
    const summaryBox = el.querySelector('#reconciliation-summary');
    const listBox = el.querySelector('#reconciliation-list');
    if (!summaryBox || !listBox) return;
    try {
      const data = await ctx.api.get('/api/admin/payment-evidence?limit=20');
      const rec = data.reconciliation || {};
      summaryBox.innerHTML = `
        <div class="row" style="gap:18px;flex-wrap:wrap">
          <span><b>${Number(rec.unboundTotal || 0)}</b> <span class="muted small">ospårade bevis</span></span>
          <span><b>${Number(rec.due || 0)}</b> <span class="muted small">väntar på körning</span></span>
          <span><b>${Number(rec.states?.ambiguous || 0)}</b> <span class="muted small">tvetydiga</span></span>
          <span><b>${Number(rec.states?.unverifiable || 0)}</b> <span class="muted small">kan inte verifieras</span></span>
        </div>
        ${rec.oldestPendingAt ? `<p class="muted tiny" style="margin:6px 0 0">Äldsta väntande: ${fmtDate(rec.oldestPendingAt)}</p>` : ''}
        ${data.paymentsConfigured === false ? '<p class="muted tiny" style="margin:6px 0 0">Stripe är inte konfigurerat. Kön körs inte.</p>' : ''}`;
      const rows = [
        ...(data.refunds || []).map((row) => ({ type: 'Återbetalning', id: row.event_id, ...row })),
        ...(data.disputes || []).map((row) => ({ type: 'Tvist', id: row.dispute_id, ...row })),
      ];
      if (!rows.length) {
        listBox.innerHTML = '<p class="muted small">Inga ospårade bevis.</p>';
        return;
      }
      listBox.innerHTML = `<table class="table">
        <thead><tr><th>Typ</th><th>Orsak</th><th>Köstatus</th><th>Skapad</th></tr></thead>
        <tbody>${rows.map((row) => `<tr>
          <td><b>${row.type}</b><div class="muted tiny">${esc(row.id)}</div></td>
          <td>${esc(reasonLabel(row.incident_reason) || '–')}</td>
          <td>${esc(reconciliationLabels[row.reconciliation_state] || 'Saknas')}${row.reconciliation_attempts ? `<div class="muted tiny">${row.reconciliation_attempts} försök</div>` : ''}</td>
          <td class="small">${fmtDate(row.created_at)}</td>
        </tr>`).join('')}</tbody>
      </table>`;
    } catch (error) {
      summaryBox.innerHTML = `<p class="muted small">${esc(error.message)}</p>`;
    }
  };

  const bind = () => {
    el.querySelector('#reconciliation-refresh')?.addEventListener('click', () => { void loadReconciliation(); });
    el.querySelector('#reconciliation-run')?.addEventListener('click', async () => {
      try {
        await ctx.api.post('/api/admin/reconciliation/run', { limit: 20 });
        toast('Mutabakat kördes.', 'success');
        await loadReconciliation();
      } catch (error) {
        toast(error.message, 'error');
      }
    });
    el.querySelector('#incident-status')?.addEventListener('change', (event) => {
      incidents.status = event.target.value;
      incidents.offset = 0;
      openIncident = null;
      const detail = el.querySelector('#incident-detail');
      if (detail) detail.innerHTML = '';
      void loadIncidents();
    });
    el.querySelector('#incident-refresh')?.addEventListener('click', () => { void loadIncidents(); });
  };

  render();
  return el;
}
