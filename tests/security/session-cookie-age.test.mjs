#!/usr/bin/env node
// H3.6.99: sessionscookiens livslängd och serverns tomgångsfönster.
//
// Cookien bär det absoluta taket (30 dagar). Servern är den som avgör: en
// session dör efter tomgångsfönstret (14 dagar som standard, SESSION_IDLE_DAYS)
// även om cookien finns kvar, och en aktiv session glider mot 30-dagarstaket.
// Ett Max-Age på 14 dagar loggade ut aktiva användare på dag 14 trots en giltig
// session, så det värdet används inte.
//
// Testet rör en isolerad datakatalog och ingen live-data.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check, summary } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-cookie-age-'));
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = path.join(WORK, 'data');

const { sessionCookie, sessionIdleMs } = await import('../../server/auth.mjs');

const ABSOLUTE_DAYS = 30;
const idleDays = (cookie) => Number(/Max-Age=(\d+)/.exec(cookie)?.[1] ?? 0) / 86_400;

try {
  delete process.env.SESSION_IDLE_DAYS;
  check('standard: tomgångsfönstret är 14 dagar', sessionIdleMs() === 14 * 86_400_000, String(sessionIdleMs()));

  const cookie = sessionCookie('token');
  check('cookie: Max-Age är det absoluta taket (30 dagar)',
    idleDays(cookie) === ABSOLUTE_DAYS, cookie);
  check('cookie: Max-Age är längre än tomgångsfönstret, så en aktiv session överlever',
    idleDays(cookie) > sessionIdleMs() / 86_400_000, cookie);
  check('cookie: HttpOnly, Path=/ och SameSite=Lax',
    /HttpOnly/.test(cookie) && /Path=\//.test(cookie) && /SameSite=Lax/.test(cookie), cookie);
  check('cookie: Secure sätts inte utan HTTPS', !/Secure/.test(cookie), cookie);
  check('cookie: Secure sätts med secure-flaggan',
    /Secure/.test(sessionCookie('token', { secure: true })), sessionCookie('token', { secure: true }));

  process.env.SESSION_IDLE_DAYS = '1';
  check('SESSION_IDLE_DAYS ändrar serverns fönster', sessionIdleMs() === 86_400_000, String(sessionIdleMs()));
  check('SESSION_IDLE_DAYS ändrar inte cookiens absoluta tak',
    idleDays(sessionCookie('token')) === ABSOLUTE_DAYS, sessionCookie('token'));

  delete process.env.SESSION_IDLE_DAYS;
  check('rensning ger Max-Age=0', sessionCookie('', { clear: true }).includes('Max-Age=0'),
    sessionCookie('', { clear: true }));
} catch (error) {
  console.error(error);
  process.exit(1);
} finally {
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary());
