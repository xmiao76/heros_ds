// Drives the Muse web app through the same local Chrome profiles the dsh-muse-media plugin uses,
// generating one clip per planned action and downloading the resulting MP4 through the lightbox.
//
// The plugin's own video tool waits for a "finished product" signal that the current Muse thread
// UI no longer emits, so every clip came back "result unknown" after the 13-minute timeout even
// though the clip was in the thread.  This script polls the thread DOM directly for the new
// video bubble, opens its lightbox and fetches the blob, then continues with the next action.
//
// Usage:
//   node production-archive/processing/muse_drive.mjs --clip gy-idle --account xmiao76@gmail.com
//   node production-archive/processing/muse_drive.mjs --batch --account xmiao76@gmail.com --max 27
//   node production-archive/processing/muse_drive.mjs --batch --account xmiao76@hotmail.com
import { createRequire } from 'node:module';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const ROOT = path.resolve('.');
const WORK = path.join(ROOT, 'production-archive', 'work');
const RAW = path.join(ROOT, 'production-archive', 'clips', 'raw', 'muse');
const REFS = path.join(WORK, 'refs');
const PLAN = JSON.parse(fs.readFileSync(path.join(WORK, 'muse-plan.json'), 'utf8'));
const DELIVERIES_PATH = path.join(WORK, 'muse-deliveries.json');
const ACCOUNTS_PATH = path.join(WORK, 'muse-accounts-state.json');
const PY = 'C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/.venv/Scripts/python.exe';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ACCOUNTS = {
  'xmiao76@gmail.com': { id: 'xmiao76-gmail.com', port: 19221, threadUrl: 'https://muse.ai/thread/8b416994-c31f-4832-bb8e-ada856548cdf' },
  'xmiao76@hotmail.com': { id: 'xmiao76-hotmail.com', port: 19222, threadUrl: null },
  'xmiao08@gmail.com': { id: 'xmiao08-gmail.com', port: 19223, threadUrl: null },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => { console.log(new Date().toISOString().slice(11, 19), ...a); };
const loadJson = (p, fb) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : fb);
const saveJson = (p, v) => fs.writeFileSync(p, JSON.stringify(v, null, 1), 'utf8');

function refPath(clip) {
  const ref = clip.ref;
  if (ref === 'neutral') return path.join(REFS, `${clip.slug}-ref.png`);
  if (ref.startsWith('clip:')) return path.join(REFS, `${clip.id}-clipref.png`);
  return path.join(REFS, `${ref}-ref.png`);
}

function python(args) {
  return execFileSync(PY, args, { cwd: path.join(ROOT, 'production-archive', 'processing'), encoding: 'utf8' });
}

async function versionUp(port) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/json/version`);
    return r.ok;
  } catch { return false; }
}

async function ensureBrowser(account, state) {
  const a = ACCOUNTS[account];
  if (!a) throw new Error(`unknown account ${account}`);
  const profile = `C:/Users/qiyu0/.dsh/muse-media/profiles/${a.id}`;
  const acctState = state.accounts[account] ?? (state.accounts[account] = {});
  const port = acctState.port ?? a.port;
  if (!(await versionUp(port))) {
    log(`launching headless Chrome for ${account} on port ${port}`);
    const child = spawn(CHROME, [
      '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding', '--disable-features=Translate,MediaRouter,OptimizationHints', '--disable-sync', '--disable-extensions',
      '--autoplay-policy=no-user-gesture-required', '--window-size=1440,1600', '--remote-debugging-address=127.0.0.1',
      `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--headless=new', '--disable-gpu', 'about:blank',
    ], { detached: true, stdio: 'ignore' });
    child.unref();
    const until = Date.now() + 30000;
    while (Date.now() < until && !(await versionUp(port))) await sleep(500);
    if (!(await versionUp(port))) throw new Error(`chrome for ${account} did not expose CDP on ${port}`);
  }
  acctState.port = port;
  saveJson(ACCOUNTS_PATH, state);
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  return { browser, port };
}

async function openMusePage(browser, account, state) {
  const a = ACCOUNTS[account];
  const ctx = browser.contexts()[0];
  const pages = ctx.pages();
  let page = pages.find((p) => p.url().includes('muse.ai/thread'));
  const acctState = state.accounts[account] ?? (state.accounts[account] = {});
  const target = a.threadUrl || acctState.threadUrl || 'https://muse.ai/';
  if (!page) page = pages[0] ?? await ctx.newPage();
  if (!page.url().startsWith('https://muse.ai')) await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 60000 });
  else if (target.includes('/thread/') && !page.url().includes(target.split('/thread/')[1])) await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('textarea', { timeout: 60000 });
  await sleep(800);
  return page;
}

async function closeDialog(page) {
  for (let i = 0; i < 3; i++) {
    const btn = page.locator('[role=dialog] button[aria-label="Close"]').first();
    if (await btn.count()) { await btn.click({ timeout: 3000 }).catch(() => {}); await sleep(400); } else break;
  }
}

async function composerState(page) {
  return page.evaluate(() => {
    const root = document.querySelector('[data-hatch-composer-root]');
    if (!root) return { ok: false };
    const imgs = [...root.querySelectorAll('img')].map((i) => i.getAttribute('alt') || '');
    const ta = root.querySelector('textarea');
    const send = root.querySelector('button[aria-label="Send"]');
    const removes = [...root.querySelectorAll('button[aria-label="Remove attachment"]')].length;
    return { ok: true, attachments: imgs, removes, text: ta ? ta.value : '', sendVisible: !!send && send.getClientRects().length > 0,
      sendDisabled: send ? /disabled|opacity-40/.test(send.className) || send.disabled : true, active: !!(root.querySelector('[data-hatch-composer-action="send"]')) };
  });
}

async function threadState(page) {
  return page.evaluate(() => {
    const vids = [...document.querySelectorAll('[data-hatch-video-wrapper][aria-label^="Open animated video"]')];
    const msgs = [...document.querySelectorAll('[data-message-item]')];
    const last = msgs.slice(-6).map((m) => ({ role: m.getAttribute('data-message-role'), text: (m.innerText || '').replace(/\s+/g, ' ').slice(0, 260) }));
    const dialog = document.querySelector('[role=dialog]');
    const dlgVideo = dialog ? dialog.querySelector('video') : null;
    return {
      videos: vids.length, labels: vids.map((v) => v.getAttribute('aria-label')), last,
      url: location.href, dialog: !!dialog,
      dialogSrc: dlgVideo ? (dlgVideo.currentSrc || dlgVideo.src || '') : '', dialogDur: dlgVideo ? dlgVideo.duration : 0,
      dialogW: dlgVideo ? dlgVideo.videoWidth : 0, dialogH: dlgVideo ? dlgVideo.videoHeight : 0,
    };
  });
}

async function fetchBlob(page, src, outPath) {
  const b64 = await page.evaluate(async (s) => {
    const resp = await fetch(s);
    const buf = new Uint8Array(await resp.arrayBuffer());
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < buf.length; i += chunk) bin += String.fromCharCode.apply(null, buf.subarray(i, i + chunk));
    return btoa(bin);
  }, src);
  const bytes = Buffer.from(b64, 'base64');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, bytes);
  return bytes.length;
}

const ERROR_RE = /(weekly limit|reached your (weekly )?limit|out of (weekly )?quota|cannot (create|generate)|can't (create|generate)|can not (create|generate)|unable to (create|generate)|content policy|against our|violat|request failed|something went wrong|try again later|rate limit)/i;

async function generateOne(page, clip, account, deliveries, state, { timeoutMs = 1200000 } = {}) {
  const rp = refPath(clip);
  if (!fs.existsSync(rp)) throw new Error(`reference missing: ${rp}`);
  await closeDialog(page);
  // clear leftovers
  await page.evaluate(() => { document.querySelectorAll('[data-hatch-composer-root] button[aria-label="Remove attachment"]').forEach((b) => b.click()); });
  await sleep(400);
  await page.locator('[data-hatch-composer-root] input[type=file]').first().setInputFiles(rp);
  const attachUntil = Date.now() + 90000;
  let cs;
  for (;;) {
    cs = await composerState(page);
    if (cs.ok && cs.attachments.includes(path.basename(rp)) && cs.removes >= 1 && cs.sendVisible) break;
    if (Date.now() > attachUntil) throw new Error(`attachment not confirmed: ${JSON.stringify(cs)}`);
    await sleep(400);
  }
  await page.evaluate((prompt) => {
    const ta = [...document.querySelectorAll('textarea')].find((t) => t.getClientRects().length > 0);
    ta.focus();
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    setter.call(ta, prompt);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    ta.dispatchEvent(new Event('change', { bubbles: true }));
  }, clip.prompt);
  for (let i = 0; i < 40; i++) {
    cs = await composerState(page);
    if (cs.text.trim() === clip.prompt.trim() && cs.sendVisible && !cs.sendDisabled) break;
    await sleep(250);
  }
  if (cs.text.trim() !== clip.prompt.trim()) throw new Error('prompt did not stick in composer');
  const baseline = await threadState(page);
  await closeDialog(page);
  const send = page.locator('[data-hatch-composer-root] button[aria-label="Send"]').first();
  await send.click();
  const sentAt = Date.now();
  // wait for the prompt to leave the composer
  for (let i = 0; i < 60; i++) {
    const c = await composerState(page);
    if (!c.text.trim()) break;
    await sleep(250);
  }
  log(`[${clip.id}] sent to ${account}; baseline videos=${baseline.videos}; waiting for clip...`);
  let s = null;
  let lastAssistant = baseline.last.at(-1)?.text ?? '';
  for (;;) {
    await sleep(4000);
    s = await threadState(page);
    const newAssistant = s.last.filter((m) => m.role === 'assistant').map((m) => m.text).join(' | ');
    if (newAssistant !== lastAssistant) {
      const added = s.last.filter((m) => m.role === 'assistant').slice(-1)[0]?.text ?? '';
      if (added !== lastAssistant) log(`[${clip.id}] muse: ${added.slice(0, 140)}`);
      lastAssistant = newAssistant;
    }
    if (s.videos > baseline.videos) break;
    const recentText = s.last.slice(-2).map((m) => m.text).join(' ');
    if (ERROR_RE.test(recentText) && s.videos <= baseline.videos) {
      const e = new Error(`muse reported a problem: ${recentText.slice(0, 220)}`);
      e.museText = recentText; e.quotaLike = /limit|quota/i.test(recentText);
      throw e;
    }
    if (Date.now() - sentAt > timeoutMs) throw new Error(`timed out waiting for video bubble (${Math.round((Date.now() - sentAt) / 1000)}s)`);
  }
  log(`[${clip.id}] video bubble appeared after ${Math.round((Date.now() - sentAt) / 1000)}s`);
  await sleep(2500);
  // open the last "Open animated video" wrapper
  const wrappers = page.locator('[data-hatch-video-wrapper][aria-label^="Open animated video"]');
  const count = await wrappers.count();
  await wrappers.nth(count - 1).click();
  let ds;
  for (let i = 0; i < 60; i++) {
    ds = await threadState(page);
    if (ds.dialog && ds.dialogSrc && ds.dialogDur > 0) break;
    await sleep(500);
  }
  if (!ds.dialog || !ds.dialogSrc) throw new Error('video lightbox did not expose a source');
  const out = path.join(RAW, `${clip.id}.mp4`);
  const bytes = await fetchBlob(page, ds.dialogSrc, out);
  const label = (await threadState(page)).labels.at(-1) ?? '';
  await closeDialog(page);
  deliveries[clip.id] = {
    taskId: null, method: 'muse-web-cdp (plugin browser profile)', accountLabel: account, accountId: ACCOUNTS[account].id,
    threadUrl: s.url, wrapperLabel: label, file: `clips/raw/muse/${clip.id}.mp4`, bytes, durationSec: ds.dialogDur,
    width: ds.dialogW, height: ds.dialogH, prompt: clip.prompt, generatedSeconds: Math.round((Date.now() - sentAt) / 1000),
    collectedAt: new Date().toISOString(),
  };
  saveJson(DELIVERIES_PATH, deliveries);
  log(`[${clip.id}] saved ${out} (${bytes} bytes, ${ds.dialogW}x${ds.dialogH}, ${ds.dialogDur}s)`);
  // create reference images for any dependent clips
  for (const dep of PLAN.filter((c) => c.ref === `clip:${clip.id}`)) {
    try {
      python(['muse_tools.py', 'clipref', dep.id]);
      log(`[${clip.id}] extracted reference for ${dep.id}`);
    } catch (e) { log(`[${clip.id}] clipref for ${dep.id} failed: ${String(e.message).slice(0, 160)}`); }
  }
  return { seconds: Math.round((Date.now() - sentAt) / 1000) };
}

async function main() {
  const args = process.argv.slice(2);
  const arg = (name, fb = null) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : fb; };
  const batch = args.includes('--batch');
  const account = arg('--account', 'xmiao76@gmail.com');
  const maxClips = Number(arg('--max', '999'));
  const timeoutMs = Number(arg('--timeout', '1200000')) * 1000;
  const clipArg = arg('--clip');
  const state = loadJson(ACCOUNTS_PATH, { accounts: {} });
  const deliveries = loadJson(DELIVERIES_PATH, {});
  let browser;
  const { browser: b, port } = await ensureBrowser(account, state);
  browser = b;
  log(`connected to ${account} Chrome on ${port}`);
  const page = await openMusePage(browser, account, state);
  log(`muse page: ${page.url()}`);
  let done = 0;
  for (;;) {
    if (!batch) {
      const clip = PLAN.find((c) => c.id === clipArg);
      if (!clip) throw new Error(`unknown clip ${clipArg}`);
      await generateOne(page, clip, account, deliveries, state, { timeoutMs });
      break;
    }
    const next = PLAN.find((c) => !deliveries[c.id] && fs.existsSync(refPath(c)));
    if (!next) { log('no more generatable clips for this account'); break; }
    if (done >= maxClips) { log(`reached --max ${maxClips}`); break; }
    try {
      await generateOne(page, next, account, deliveries, state, { timeoutMs });
      done++;
      saveJson(ACCOUNTS_PATH, state);
    } catch (e) {
      log(`[${next.id}] FAILED: ${String(e.message).slice(0, 300)}`);
      saveJson(ACCOUNTS_PATH, state);
      if (e.quotaLike) { log('quota-like error: stopping this account'); break; }
      // leave the failure for a later retry pass; continue with the next clip
      deliveries[`__failed_${next.id}`] = { at: new Date().toISOString(), error: String(e.message).slice(0, 400), account };
      saveJson(DELIVERIES_PATH, deliveries);
      await sleep(5000);
    }
  }
  log(`done: ${Object.keys(deliveries).filter((k) => !k.startsWith('__failed')).length}/${PLAN.length} collected`);
  log('summary:', JSON.stringify(Object.keys(deliveries).filter((k) => !k.startsWith('__failed'))));
  try { await browser.close(); } catch { /* ignore */ }
}

main().then(() => process.exit(0)).catch((e) => { console.error('FATAL', e && e.stack ? e.stack : e); process.exit(1); });
