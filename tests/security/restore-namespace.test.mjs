#!/usr/bin/env node
// H3.7.04: återställning i en isolerad PID-namnrymd.
//
// Inne i en container ser pid- och portkontrollerna bara containern. Testet
// bevisar att en sådan körning stoppas före varje skrivning utan --app-stopped,
// att flaggan släpper igenom till verifieringen, och att en värd utan
// container-markering inte påverkas.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { check, summary } from '../support/server-harness.mjs';
import { namespaceIsolation } from '../../scripts/restore-namespace.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SCRIPT = path.join(ROOT, 'scripts', 'restore.mjs');
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-restore-ns-'));

const run = (dataDir, backupDir, extra, env) => {
  const result = spawnSync(process.execPath,
    [SCRIPT, backupDir, '--data-dir', dataDir, '--port', '39874', '--yes', ...extra],
    {
      cwd: ROOT,
      encoding: 'utf8',
      timeout: 60_000,
      env: { PATH: process.env.PATH, HOME: process.env.HOME, LANG: process.env.LANG, ...env },
    });
  return { code: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
};

try {
  // ------------------------------------------------------------- ren funktion
  const HOST_CGROUP_SELF = '0::/user.slice/user-1000.slice/session-1.scope\n';
  const HOST_CGROUP_INIT = '0::/init.scope\n';
  const EXT4_ROOT = '35 2 253:0 / / rw,relatime - ext4 /dev/vda1 rw\n';
  const OVERLAY_ROOT = '35 2 0:26 / / rw,relatime - overlay overlay rw,lowerdir=/image\n';
  const hostFiles = (file) => {
    if (file === '/proc/self/cgroup') return HOST_CGROUP_SELF;
    if (file === '/proc/1/cgroup') return HOST_CGROUP_INIT;
    if (file === '/proc/self/mountinfo') return EXT4_ROOT;
    throw new Error(`oväntad fil ${file}`);
  };
  const containerFiles = (self, init, mountinfo = OVERLAY_ROOT) => (file) => {
    if (file === '/proc/self/cgroup') return self;
    if (file === '/proc/1/cgroup') return init;
    if (file === '/proc/self/mountinfo') return mountinfo;
    throw new Error(`oväntad fil ${file}`);
  };

  check('en normal värd med olika cgroup-sökvägar räknas som host',
    namespaceIsolation({ env: {}, exists: () => false, readFile: hostFiles }) === 'host');
  check('docker med samma cgroup räknas som isolerad',
    namespaceIsolation({
      env: {},
      exists: (file) => file === '/.dockerenv',
      readFile: containerFiles('0::/docker/abc\n', '0::/docker/abc\n'),
    }) === 'isolated');
  check('en värd som bara har /.dockerenv kvar räknas som host när cgroupen skiljer sig',
    namespaceIsolation({
      env: {},
      exists: (file) => file === '/.dockerenv',
      readFile: containerFiles('0::/freebuff/x\n', '0::/\n'),
    }) === 'host');
  check('kubepods i cgroupen räknas som isolerad utan /.dockerenv',
    namespaceIsolation({
      env: {},
      exists: () => false,
      readFile: containerFiles('0::/kubepods/burstable/pod123/abc\n', '0::/kubepods/burstable/pod123/abc\n'),
    }) === 'isolated');
  check('containerd i PID 1:s cgroup räknas som isolerad',
    namespaceIsolation({
      env: {},
      exists: () => false,
      readFile: containerFiles('0::/\n', '0::/system.slice/containerd.service\n'),
    }) === 'isolated');
  check('lxc i cgroupen räknas som isolerad',
    namespaceIsolation({
      env: {},
      exists: () => false,
      readFile: containerFiles('0::/lxc/test1\n', '0::/lxc/test1\n'),
    }) === 'isolated');
  check('privat cgroup-namnrymd (samma 0::/) räknas som isolerad',
    namespaceIsolation({
      env: {},
      exists: () => false,
      readFile: containerFiles('0::/\n', '0::/\n'),
    }) === 'isolated');
  check('podman-markering räknas som isolerad',
    namespaceIsolation({ env: {}, exists: (file) => file === '/run/.containerenv' }) === 'isolated');
  check('testflaggan kan tvinga det strikta läget',
    namespaceIsolation({ env: { STUDYREWARD_RESTORE_NAMESPACE: 'isolated' }, exists: () => false }) === 'isolated');
  check('värdet host kan inte stänga av skyddet i en container',
    namespaceIsolation({
      env: { STUDYREWARD_RESTORE_NAMESPACE: 'host' },
      exists: (file) => file === '/.dockerenv',
      readFile: containerFiles('0::/docker/abc\n', '0::/docker/abc\n'),
    }) === 'isolated');
  check('okänd cgroup ger det strikta läget',
    namespaceIsolation({
      env: {},
      exists: (file) => file === '/.dockerenv',
      readFile: () => { throw new Error('nekad'); },
    }) === 'isolated');
  check('okänd mountinfo utan markering ger det strikta läget',
    namespaceIsolation({
      env: {},
      exists: () => false,
      readFile: (file) => {
        if (file === '/proc/self/cgroup') return HOST_CGROUP_SELF;
        if (file === '/proc/1/cgroup') return HOST_CGROUP_INIT;
        throw new Error('nekad');
      },
    }) === 'isolated');
  check('overlay-rot utan markering och utan egen cgroup räknas som isolerad',
    namespaceIsolation({
      env: {},
      exists: () => false,
      readFile: containerFiles('0::/system.slice/x\n', '0::/init.scope\n', OVERLAY_ROOT),
    }) === 'isolated');

  // ------------------------------------------------------------ CLI i container
  const dataDir = path.join(WORK, 'data');
  const backupDir = path.join(WORK, 'backup');
  fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  fs.mkdirSync(backupDir, { recursive: true, mode: 0o700 });
  const marker = path.join(dataDir, 'marker.txt');
  fs.writeFileSync(marker, 'orörd');
  const sizeBefore = fs.statSync(marker).size;

  const blocked = run(dataDir, backupDir, [], { STUDYREWARD_RESTORE_NAMESPACE: 'isolated' });
  check('utan --app-stopped avbryts körningen', blocked.code === 1, String(blocked.code));
  check('felet förklarar flaggan och att inget ändrats',
    /--app-stopped/.test(blocked.out) && /Ingenting har ändrats/.test(blocked.out), blocked.out);
  check('ingen arbetskatalog skapades', fs.readdirSync(dataDir).filter((name) => name.startsWith('.restore-')).length === 0);
  check('markörfilen är orörd', fs.readFileSync(marker, 'utf8') === 'orörd' && fs.statSync(marker).size === sizeBefore);
  check('verifieringen startade aldrig', !/Verifierar backupen/.test(blocked.out), blocked.out);

  const confirmed = run(dataDir, backupDir, ['--app-stopped'], { STUDYREWARD_RESTORE_NAMESPACE: 'isolated' });
  check('med --app-stopped går körningen vidare till verifieringen',
    /Operatören har bekräftat/.test(confirmed.out) && /Verifierar backupen/.test(confirmed.out), confirmed.out);
  check('den bekräftade körningen skriver fortfarande inget i datakatalogen',
    fs.readFileSync(marker, 'utf8') === 'orörd'
    && fs.readdirSync(dataDir).filter((name) => name.startsWith('.restore-')).length === 0);

  // --------------------------------------------------------------- värdläge
  const host = run(dataDir, backupDir, [], {});
  check('en värd utan containermarkering behöver ingen flagga',
    !/isolated PID-namnrymd|--app-stopped/.test(host.out), host.out);
  check('värdkörningen når verifieringen', /Verifierar backupen/.test(host.out), host.out);
} finally {
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary() === 0 ? 0 : 1);
