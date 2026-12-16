// Records normal-speed gameplay footage and timestamped tick/HP/audio
// sequences for the independent review evidence:
//   1) exchange-both-ways.mp4 — controlled real-key exchange both facings,
//      approach → strike → hitstun → recovery → rush → sidestep, plus the
//      repaired grab/throw and Broad Swing rig moment.
//   2) full-duel.mp4 — a complete real-key bot playthrough with phase cues,
//      audio cue counts and mute on/off checks at the start and at each phase.
// Raw videos are recorded by Playwright (real-time WebM) and transcoded with
// the bundled ffmpeg to H.264 MP4. Sequence files are written next to them.
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  launchBrowser,
  openGame,
  freshDuel,
  snapshot,
  waitSnap,
  waitMode,
  waitTicks,
  pressKey,
  tapJ,
} from './lib.mjs';
import { playWithKeyboard } from './bot.mjs';

const OUT_DIR = path.resolve('docs/media');
const RAW_DIR = path.resolve('e2e/.artifacts/footage');
const PY = 'C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/.venv/Scripts/python.exe';
const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
// Recording at full 1280×720 competes with the headless software renderer and
// stretches wall time vs the fixed 60 Hz sim. CAPTURE_VIDEO=960 records the
// video frames at 960×540 while the page itself still renders at 1280×720.
const RECORD_SIZE = process.env.CAPTURE_VIDEO === '960' ? { width: 960, height: 540 } : null;

mkdirSync(OUT_DIR, { recursive: true });
rmSync(RAW_DIR, { recursive: true, force: true });
mkdirSync(RAW_DIR, { recursive: true });

function ffmpegExe() {
  return execFileSync(PY, ['-c', 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'], { encoding: 'utf8' }).trim();
}

function pickWebm(rawDir) {
  const files = readdirSync(rawDir).filter((f) => f.endsWith('.webm'));
  if (!files.length) throw new Error(`no recorded webm in ${rawDir}`);
  return path.join(rawDir, files[0]);
}

function probeDuration(file) {
  try {
    execFileSync(ffmpegExe(), ['-i', file], { stdio: ['ignore', 'ignore', 'pipe'] });
  } catch (err) {
    const m = String(err.stderr || '').match(/Duration: (\d+):(\d+):([\d.]+)/);
    if (m) return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
  }
  throw new Error(`could not probe duration of ${file}`);
}

async function startAudioCapture(page) {
  return page.evaluate(() => {
    try {
      const d = window.__duel;
      const stream = d && d.captureAudioStream ? d.captureAudioStream() : null;
      if (!stream) return { ok: false, reason: 'no capture stream (audio context not unlocked?)' };
      const chunks = [];
      let rec;
      try {
        rec = new MediaRecorder(stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 160000 });
      } catch {
        rec = new MediaRecorder(stream);
      }
      window.__audioCap = { chunks, rec, stream, started: Date.now(), mime: rec.mimeType || 'audio/webm' };
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size) chunks.push(ev.data);
      };
      rec.start(250);
      return { ok: true, mime: window.__audioCap.mime, state: rec.state, started: window.__audioCap.started };
    } catch (err) {
      return { ok: false, reason: String(err) };
    }
  });
}

async function stopAudioCapture(page) {
  return page.evaluate(
    () =>
      new Promise((resolve) => {
        const cap = window.__audioCap;
        if (!cap || !cap.rec) {
          resolve({ ok: false, reason: 'no recorder' });
          return;
        }
        let settled = false;
        const finish = async () => {
          if (settled) return;
          settled = true;
          try {
            const blob = new Blob(cap.chunks, { type: cap.mime || 'audio/webm' });
            const bytes = new Uint8Array(await blob.arrayBuffer());
            let bin = '';
            for (let i = 0; i < bytes.length; i += 0x8000) {
              bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
            }
            resolve({
              ok: true,
              mime: cap.mime,
              bytes: bytes.length,
              base64: btoa(bin),
              started: cap.started,
              stopped: Date.now(),
              state: cap.rec.state,
              chunks: cap.chunks.length,
            });
          } catch (err) {
            resolve({ ok: false, reason: String(err) });
          }
        };
        if (cap.rec.state === 'inactive') {
          finish();
        } else {
          cap.rec.onstop = finish;
          cap.rec.stop();
          setTimeout(finish, 2500);
        }
      }),
  );
}

function transcode(webm, mp4, speedFactor = 1, audio = null) {
  const exe = ffmpegExe();
  // speedFactor > 1 compresses playback to the 60 Hz simulation clock. Used
  // only for the uninterrupted full duel, where the only difference between
  // wall and sim time is headless frame clamping (no staged resets).
  const normalize = speedFactor > 1.02;
  const args = ['-y', '-i', webm];
  if (audio) {
    // Synchronized game mix captured from the AudioEngine's post-compressor
    // output. Delayed to the raw-video offset, then time-compressed with the
    // video (pitch-preserving atempo) so both stay in sync.
    args.push('-i', audio.file);
    const delayMs = Math.max(0, Math.round((audio.delaySeconds / speedFactor) * 1000));
    const vf = normalize ? `setpts=PTS/${speedFactor}` : 'setpts=PTS';
    const af = `${normalize ? `atempo=${speedFactor},` : ''}adelay=${delayMs}:all=1,apad`;
    args.push(
      '-filter_complex',
      `[0:v]${vf}[v];[1:a]${af}[a]`,
      '-map',
      '[v]',
      '-map',
      '[a]',
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '26',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '160k',
      '-shortest',
      '-movflags',
      '+faststart',
      mp4,
    );
  } else {
    args.push('-an');
    if (normalize) args.push('-vf', `setpts=PTS/${speedFactor}`);
    args.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4);
  }
  execFileSync(exe, args, { stdio: 'ignore' });
}

function compact(s) {
  const v = s.view;
  return {
    tick: v.tick,
    mode: s.mode,
    phase: v.phase,
    player: {
      x: Math.round(v.player.x),
      y: Math.round(v.player.y),
      state: v.player.state,
      stateTick: v.player.stateTick,
      action: v.player.action,
      hp: v.player.hp,
      facing: v.player.facing,
    },
    boss: {
      x: Math.round(v.boss.x),
      y: Math.round(v.boss.y),
      state: v.boss.state,
      stateTick: v.boss.stateTick,
      hp: v.boss.hp,
      facing: v.boss.facing,
      telegraph: v.boss.telegraph ? v.boss.telegraph.kind : null,
    },
    combo: v.combo,
    bestCombo: v.bestCombo,
    audio: {
      unlocked: s.audio.unlocked,
      muted: s.audio.muted,
      musicPhase: s.audio.musicPhase,
      cueCount: s.audio.playedCues.length,
      lastCues: s.audio.playedCues.slice(-3),
    },
  };
}

// In-page row logger: sampling from Node with page.evaluate round-trips
// competes with the headless render loop and stretches wall time versus the
// fixed 60 Hz simulation. The sampler below runs inside the page on a plain
// timer and only touches the debug snapshot locally; Node retrieves the rows
// once when recording ends.
async function startLogger(page, opts = {}) {
  const intervalMs = opts.intervalMs ?? 45;
  await page.evaluate((sampleMs) => {
    const cap = { rows: [], markers: [], start: Date.now(), intervalMs: sampleMs, lastKey: '', lastMs: -1e9 };
    window.__cap = cap;
    window.__capPick = (s) => {
      const v = s.view;
      return {
        tick: v.tick,
        mode: s.mode,
        phase: v.phase,
        player: {
          x: Math.round(v.player.x),
          y: Math.round(v.player.y),
          state: v.player.state,
          stateTick: v.player.stateTick,
          action: v.player.action,
          hp: v.player.hp,
          facing: v.player.facing,
        },
        boss: {
          x: Math.round(v.boss.x),
          y: Math.round(v.boss.y),
          state: v.boss.state,
          stateTick: v.boss.stateTick,
          hp: v.boss.hp,
          facing: v.boss.facing,
          telegraph: v.boss.telegraph ? v.boss.telegraph.kind : null,
        },
        combo: v.combo,
        bestCombo: v.bestCombo,
        audio: {
          unlocked: s.audio.unlocked,
          muted: s.audio.muted,
          musicPhase: s.audio.musicPhase,
          cueCount: s.audio.playedCues.length,
          lastCues: s.audio.playedCues.slice(-3),
        },
      };
    };
    clearInterval(window.__capTimer);
    window.__capTimer = setInterval(() => {
      try {
        const s = window.__duel && window.__duel.snapshot();
        if (!s) return;
        const c = window.__capPick(s);
        const now = Date.now();
        const key = [
          c.mode,
          c.tick,
          c.player.state,
          c.player.stateTick,
          c.player.action,
          c.player.hp,
          c.boss.state,
          c.boss.stateTick,
          c.boss.hp,
          c.phase,
          c.audio.muted,
          c.boss.telegraph,
          c.combo,
        ].join('|');
        if (key !== cap.lastKey || now - cap.lastMs >= 250) {
          cap.rows.push({ ms: now - cap.start, ...c });
          cap.lastKey = key;
          cap.lastMs = now;
        }
      } catch {
        /* page closing */
      }
    }, sampleMs);
  }, intervalMs);
  return {
    async mark(label) {
      try {
        return await page.evaluate((text) => {
          const cap = window.__cap;
          const s = window.__duel.snapshot();
          const c = window.__capPick(s);
          const entry = { ms: Date.now() - cap.start, label: text, tick: c.tick, mode: c.mode };
          cap.markers.push(entry);
          return c;
        }, label);
      } catch {
        return null;
      }
    },
    async stop() {
      return page.evaluate(() => {
        clearInterval(window.__capTimer);
        const cap = window.__cap;
        return { rows: cap.rows, markers: cap.markers, wallMs: Date.now() - cap.start };
      });
    },
  };
}

function writeSequence(name, seq, extra = {}) {
  // freshDuel()/retry reset the simulation tick to 0 mid-recording, so total
  // simulated time is the sum of forward tick deltas within each scene, not
  // the last tick value. Wall time spans the last row/marker.
  let simTicks = 0;
  for (let i = 1; i < seq.rows.length; i++) {
    const d = seq.rows[i].tick - seq.rows[i - 1].tick;
    if (d > 0) simTicks += d;
  }
  const lastMs = Math.max(
    0,
    ...seq.rows.map((r) => r.ms),
    ...seq.markers.map((m) => m.ms),
  );
  const payload = {
    name,
    recordedAt: new Date().toISOString(),
    viewport: '1280x720',
    realtime: {
      wallSeconds: Math.round(lastMs / 10) / 100,
      simSeconds: Math.round((simTicks / 60) * 100) / 100,
      scenes: seq.markers.filter((m) => /staged|Enter: full/.test(m.label)).length || 1,
      note: 'Sim is fixed 60 Hz; simSeconds is the sum of simulated 60 Hz intervals across staged scenes, wallSeconds spans the recording. Their closeness indicates real-time capture fidelity (simulation tick values reset between staged scenes and retries).',
    },
    ...extra,
    markers: seq.markers,
    rows: seq.rows,
  };
  writeFileSync(path.join(OUT_DIR, `${name}-sequence.json`), JSON.stringify(payload, null, 1));
  const md = [];
  md.push(`# ${name} — timestamped gameplay sequence\n`);
  md.push(`Recorded ${payload.recordedAt} at 1280×720, Chrome (real keyboard events).`);
  md.push(`Wall ${payload.realtime.wallSeconds} s · simulated ${payload.realtime.simSeconds} s across ${payload.realtime.scenes} scene(s) at 60 Hz · rows ${seq.rows.length}\n`);
  if (extra.notes) md.push(`Notes: ${extra.notes}\n`);
  md.push('## Markers\n');
  md.push('| ms | sim tick | marker |');
  md.push('| ---: | ---: | --- |');
  for (const m of seq.markers) md.push(`| ${m.ms} | ${m.tick ?? ''} | ${m.label} |`);
  md.push('\n## State changes (simulation ticks)\n');
  md.push('| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |');
  md.push('| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |');
  for (const r of seq.rows) {
    const p = `${r.player.state}${r.player.action && r.player.action !== 'idle' ? `/${r.player.action}` : ''}${r.player.stateTick ? ` ${r.player.stateTick}` : ''}`;
    const b = `${r.boss.state}${r.boss.stateTick ? ` ${r.boss.stateTick}` : ''}${r.boss.telegraph ? ` [${r.boss.telegraph}]` : ''}`;
    md.push(`| ${r.ms} | ${r.tick} | ${r.mode} | ${r.phase} | ${p} | ${r.player.hp} | ${b} | ${r.boss.hp} | ${r.combo} | ${r.audio.cueCount}${r.audio.muted ? ' (muted)' : ''} |`);
  }
  writeFileSync(path.join(OUT_DIR, `${name}-sequence.md`), md.join('\n') + '\n');
  return payload;
}

async function recordExchange() {
  const browser = await launchBrowser('chrome');
  const rawDir = path.join(RAW_DIR, 'exchange');
  mkdirSync(rawDir, { recursive: true });
  let videoPath = null;
  const notes = [
    'Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, centered plus wall-extreme withheld/inward-throw cases) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events.',
    'Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.',
  ];
  let seq = null;
  let logger = null;
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas', recordVideoDir: rawDir, videoSize: RECORD_SIZE, timeout: 60000 });
    const video = page.video();
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    logger = await startLogger(page, { intervalMs: 40 });
    await logger.mark('Title → Enter: real-key duel starts');

    // Complete right-facing exchange: approach → J → hit reaction → full
    // recovery → roll-rush warning/charge → real sidestep → recovery, in ONE
    // unbroken scene (no reset, no teleport in between). The rush is forced in
    // place after the recovery so the transition is deterministic.
    await freshDuel(page, { px: 424, py: 590, bx: 760, by: 590 });
    await logger.mark('Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen');
    await page.keyboard.down('ArrowRight');
    await logger.mark('ArrowRight down: Guan Yu approaches');
    await waitSnap(page, 's.view.boss.x - s.view.player.x <= 176', 4000, 'approach right');
    await page.keyboard.up('ArrowRight');
    await logger.mark('ArrowRight up: in attack range');
    await waitTicks(page, 2);
    await tapJ(page);
    await logger.mark('J tap: attack1 starts');
    await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack1'", 4000, 'attack1 start');
    await waitSnap(page, 's.view.boss.hp === 594', 5000, 'attack1 hit');
    await logger.mark('attack1 contact: Lü Bu 600→594, hitstun reaction');
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'attack1 recovery');
    await waitSnap(page, "['idle','walk','guard','phaseShift'].includes(s.view.boss.state)", 4000, 'boss hit recovery');
    await logger.mark('attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition');
    let forced = await page.evaluate(() => window.__duel.forceBossMove('rush'));
    await logger.mark(`Rolling Rush forced in place after recovery (accepted=${forced}); no reset/reposition`);
    await page.keyboard.down('KeyS');
    await logger.mark('S down: real depth sidestep');
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'rush'", 4000, 'rush warning');
    await logger.mark('Rolling Rush warning (locked lane)');
    await waitSnap(page, "s.view.boss.state === 'rushCharge'", 4000, 'rush charge');
    await logger.mark('Rolling Rush charge starts');
    await waitSnap(page, "s.view.boss.state === 'rushRecover'", 5000, 'rush recover');
    await logger.mark('Rolling Rush recovery starts (source clock continues forward)');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 6000, 'rush done');
    await page.keyboard.up('KeyS');
    let s = await snapshot(page);
    await logger.mark(`Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP ${s.view.player.hp}, continuous tick ${s.view.tick}`);
    await page.waitForTimeout(350);

    // Complete mirrored (left-facing) exchange, same unbroken shape.
    await freshDuel(page, { px: 770, py: 590, bx: 480, by: 590 });
    await logger.mark('Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590');
    await page.keyboard.down('ArrowLeft');
    await logger.mark('ArrowLeft down: Guan Yu approaches from the right');
    await waitSnap(page, 's.view.player.x - s.view.boss.x <= 176', 4000, 'approach left');
    await page.keyboard.up('ArrowLeft');
    await logger.mark('ArrowLeft up: in attack range');
    await waitTicks(page, 2);
    await tapJ(page);
    await logger.mark('J tap: left-facing attack1 starts');
    await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack1'", 4000, 'left attack1');
    await waitSnap(page, 's.view.boss.hp === 594', 5000, 'left attack1 hit');
    await logger.mark('left-facing attack1 contact: Lü Bu 600→594');
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'left attack1 recovery');
    await waitSnap(page, "['idle','walk','guard','phaseShift'].includes(s.view.boss.state)", 4000, 'left boss recovery');
    await logger.mark('left-facing attack1 finished: both recovered — no reset/reposition');
    forced = await page.evaluate(() => window.__duel.forceBossMove('rush'));
    await logger.mark(`Mirrored Rolling Rush forced in place after recovery (accepted=${forced}); no reset/reposition`);
    await page.keyboard.down('KeyS');
    await logger.mark('S down: real depth sidestep');
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'rush'", 4000, 'mirror rush warning');
    await logger.mark('Mirrored Rolling Rush warning (locked lane)');
    await waitSnap(page, "s.view.boss.state === 'rushCharge'", 4000, 'mirror rush charge');
    await logger.mark('Mirrored Rolling Rush charge starts');
    await waitSnap(page, "s.view.boss.state === 'rushRecover'", 5000, 'mirror rush recover');
    await logger.mark('Mirrored Rolling Rush recovery starts');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 6000, 'mirror rush done');
    await page.keyboard.up('KeyS');
    s = await snapshot(page);
    await logger.mark(`Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP ${s.view.player.hp}, continuous tick ${s.view.tick}`);
    await page.waitForTimeout(350);

    // Centered Grab (left-facing): new wide-framed lb-grab-hold-a3 art, hold,
    // throw, 444 px landing, getup.
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await logger.mark('Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab');
    await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.player.state === 'grabbed'", 5000, 'grab hold');
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.boss.stateTick >= 8", 3000, 'grab hold mid');
    await logger.mark('Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand');
    await waitSnap(page, "s.view.player.state === 'thrown'", 6000, 'thrown');
    await logger.mark('Throw release: Guan Yu leaves Lü Bu’s hand');
    await waitSnap(page, "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true", 6000, 'throw landing');
    s = await snapshot(page);
    await logger.mark(`Throw landing: −15 HP, x=${Math.round(s.view.player.x)}, gap ${Math.round(Math.abs(s.view.player.x - s.view.boss.x))} px (clear of Lü Bu)`);
    await page.waitForTimeout(650);
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'getup after throw');
    await logger.mark('Guan Yu gets up at the landing spot, idle');
    await page.waitForTimeout(250);

    // Centered mirrored Grab (right-facing): flipped hold art and right landing.
    await freshDuel(page, { px: 720, py: 590, bx: 600, by: 590 });
    await logger.mark('Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab');
    await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.player.state === 'grabbed'", 5000, 'mirror grab hold');
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.boss.stateTick >= 8", 3000, 'mirror grab hold mid');
    await logger.mark('Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand');
    await waitSnap(page, "s.view.player.state === 'thrown'", 6000, 'mirror thrown');
    await waitSnap(page, "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true", 6000, 'mirror throw landing');
    s = await snapshot(page);
    await logger.mark(`Mirrored throw landing: −15 HP, x=${Math.round(s.view.player.x)}, gap ${Math.round(Math.abs(s.view.player.x - s.view.boss.x))} px`);
    await page.waitForTimeout(650);
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'mirror getup');
    await logger.mark('Mirrored landing: Guan Yu gets up fully in frame');
    await page.waitForTimeout(250);

    // Wall extremes, facing the wall: the throw would not fit inside the
    // 232 px screen-safe band, so Grab is withheld by the simulation (no
    // warning, no throw, no position snapping). Exact reviewer coordinates.
    await freshDuel(page, { px: 92, py: 590, bx: 212, by: 590 });
    await logger.mark('Wall-trap grab scene (left extreme): Guan Yu 92, Lü Bu 212, both y=590');
    let forcedGrab = await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await logger.mark(`Left wall-trap Grab withheld by simulation (accepted=${forcedGrab}); no warning, no throw, positions unchanged`);
    await page.waitForTimeout(450);
    s = await snapshot(page);
    await logger.mark(`Left wall-trap result: HP ${s.view.player.hp}, Guan Yu x=${Math.round(s.view.player.x)}, Lü Bu x=${Math.round(s.view.boss.x)}`);

    await freshDuel(page, { px: 1188, py: 590, bx: 1068, by: 590 });
    await logger.mark('Mirrored wall-trap grab scene (right extreme): Guan Yu 1188, Lü Bu 1068, both y=590');
    forcedGrab = await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await logger.mark(`Right wall-trap Grab withheld by simulation (accepted=${forcedGrab}); no warning, no throw, positions unchanged`);
    await page.waitForTimeout(450);
    s = await snapshot(page);
    await logger.mark(`Right wall-trap result: HP ${s.view.player.hp}, Guan Yu x=${Math.round(s.view.player.x)}, Lü Bu x=${Math.round(s.view.boss.x)}`);

    // Extreme wall boss facing INTO the arena: the 444 px throw lands fully
    // on-screen (536 left / 744 right), no clamp and no snapping.
    await freshDuel(page, { px: 212, py: 590, bx: 92, by: 590 });
    await logger.mark('Extreme left-wall boss facing inward: Guan Yu 212, Lü Bu at wall x=92; force Grab');
    forcedGrab = await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await logger.mark(`Left wall throw allowed (accepted=${forcedGrab}); hold at 296, landing 536`);
    await waitSnap(page, "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true", 8000, 'left wall inward throw landing');
    s = await snapshot(page);
    await logger.mark(`Left wall inward throw landing: x=${Math.round(s.view.player.x)}, gap ${Math.round(Math.abs(s.view.player.x - s.view.boss.x))} px, fully on-screen`);
    await page.waitForTimeout(600);
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'left wall inward getup');
    await logger.mark('Left wall inward landing: Guan Yu gets up fully in frame');
    await page.waitForTimeout(200);

    await freshDuel(page, { px: 1068, py: 590, bx: 1188, by: 590 });
    await logger.mark('Extreme right-wall boss facing inward: Guan Yu 1068, Lü Bu at wall x=1188; force Grab');
    forcedGrab = await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await logger.mark(`Right wall throw allowed (accepted=${forcedGrab}); hold at 984, landing 744`);
    await waitSnap(page, "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true", 8000, 'right wall inward throw landing');
    s = await snapshot(page);
    await logger.mark(`Right wall inward throw landing: x=${Math.round(s.view.player.x)}, gap ${Math.round(Math.abs(s.view.player.x - s.view.boss.x))} px, fully on-screen`);
    await page.waitForTimeout(600);
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'right wall inward getup');
    await logger.mark('Right wall inward landing: Guan Yu gets up fully in frame');
    await page.waitForTimeout(200);

    // Broad Swing HIT confirmation: stand inside the warning, take exactly −14
    // once at contact, then recover; the rig-fallback weapon/contact are shown.
    await freshDuel(page, { px: 620, py: 590, bx: 820, by: 590 });
    await logger.mark('Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep');
    await page.evaluate(() => window.__duel.forceBossMove('broadSwing'));
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'broadSwing'", 4000, 'broad hit warning');
    await logger.mark('Broad Swing warning; Guan Yu stays in the reachable zone');
    await waitSnap(page, "s.view.player.hp === 86", 5000, 'broad hit');
    await logger.mark('Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 6000, 'broad hit recover');
    s = await snapshot(page);
    await logger.mark(`Broad Swing hit confirmation complete: HP ${s.view.player.hp} (single −14), recovery finished; no reset/reposition`);
    await page.waitForTimeout(450);

    seq = await logger.stop();
    logger = null;
    await context.close();
    videoPath = await video.path();
  } finally {
    await browser.close();
  }
  const rawCopy = path.join(RAW_DIR, 'exchange-both-ways.webm');
  renameSync(videoPath, rawCopy);
  const mp4 = path.join(OUT_DIR, 'exchange-both-ways.mp4');
  transcode(rawCopy, mp4);
  writeSequence('exchange-both-ways', seq, { notes: notes.join(' ') });
  console.log('wrote', mp4);
}

async function recordFullDuel() {
  const browser = await launchBrowser('chrome');
  const rawDir = path.join(RAW_DIR, 'full');
  mkdirSync(rawDir, { recursive: true });
  let videoPath = null;
  let seq = null;
  let logger = null;
  let fullPayload = null;
  let audioStop = null;
  let tEnter = 0;
  let tClose = 0;
  const muteChecks = [];
  let watched = new Set();
  let phasesSeen = [];
  try {
    const { context, page } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas', recordVideoDir: rawDir, videoSize: RECORD_SIZE, timeout: 60000 });
    const video = page.video();
    await pressKey(page, 'Enter');
    tEnter = Date.now();
    // Capture the real mixed game output (AudioEngine master → compressor →
    // MediaStreamDestination → MediaRecorder) as soon as Enter has unlocked
    // audio. This is muxed into the MP4 alongside the video.
    const audioStart = await startAudioCapture(page);
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    // Poll state transitions at 4 Hz during the long duel; polling faster
    // competes with the headless renderer and stretches wall time versus the
    // fixed 60 Hz simulation. Scripted exchange scenes use the denser 40 ms log.
    logger = await startLogger(page, { intervalMs: 250 });
    await logger.mark('Enter: full real-key duel starts');

    // Mute check at the start.
    let s = await snapshot(page);
    muteChecks.push({ at: 'start', before: s.audio.muted });
    await pressKey(page, 'KeyM');
    // Hold mute for a full second so the recorded audio has a clearly
    // measurable silent interval (gain ramp ~0.1 s) before unmuting.
    await page.waitForTimeout(1000);
    s = await snapshot(page);
    const mutedOn = s.audio.muted;
    await logger.mark(`M toggles sound OFF (audio.muted=${mutedOn}, unlock=${s.audio.unlocked}, context=${s.audio.contextState})`);
    await pressKey(page, 'KeyM');
    await page.waitForTimeout(350);
    s = await snapshot(page);
    muteChecks.push({ at: 'start', on: mutedOn, after: s.audio.muted });
    await logger.mark(`M toggles sound back ON (audio.muted=${s.audio.muted})`);

    let botMeta = null;
    for (let attempt = 0; attempt < 1; attempt++) {
      botMeta = await playWithKeyboard(page, {
        deadlineMs: 280_000,
        pollMs: 24,
        tapEveryTicks: 4,
        onSnapshot: async (view, meta) => {
          for (const ph of meta.phasesSeen) {
            if (!phasesSeen.includes(ph)) {
              phasesSeen.push(ph);
              await logger.mark(`phase ${ph} seen (HP ${view.boss.hp}/600, musicPhase ${(await snapshot(page)).audio.musicPhase})`);
              if (ph > 1) {
                // Audio + mute check at this phase transition while the boss holds his phase stance.
                const before = await snapshot(page);
                await page.keyboard.press('KeyM');
                await page.waitForTimeout(300);
                const offSnap = await snapshot(page);
                await logger.mark(`phase ${ph} mute check: M → muted=${offSnap.audio.muted}`);
                await page.keyboard.press('KeyM');
                await page.waitForTimeout(300);
                const onSnap = await snapshot(page);
                await logger.mark(`phase ${ph} mute check: M → muted=${onSnap.audio.muted}`);
                muteChecks.push({ at: `phase-${ph}`, before: before.audio.muted, on: offSnap.audio.muted, after: onSnap.audio.muted });
              }
            }
          }
          for (const kind of meta.warningsSeen) {
            if (!watched.has(kind)) {
              watched.add(kind);
              await logger.mark(`first ${kind} warning seen (tick ${view.tick})`);
            }
          }
          return undefined;
        },
      });
    }
    await logger.mark(`playthrough ended in mode=${botMeta.snap.mode} (sim tick ${botMeta.snap.view.tick}, HP Guan Yu ${botMeta.snap.view.player.hp}, Lü Bu ${botMeta.snap.view.boss.hp})`);
    await page.waitForTimeout(500);
    if (botMeta.reachedResultOverlay) {
      await pressKey(page, 'Enter');
      await waitMode(page, 'fighting');
      await waitTicks(page, 4);
      await logger.mark('Enter on result overlay: retry starts a fresh duel (100/600)');
      await page.waitForTimeout(350);
    }
    seq = await logger.stop();
    logger = null;
    audioStop = await stopAudioCapture(page);
    await context.close();
    tClose = Date.now();
    videoPath = await video.path();
    const result = botMeta;
    fullPayload = writeSequence('full-duel', seq, {
      notes:
        'Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.',
      bot: {
        phasesSeen: result.phasesSeen,
        warningsSeen: result.warningsSeen,
        movesSeen: result.movesSeen,
        iterations: result.iterations,
        wallSeconds: result.wallSeconds,
        reachedResultOverlay: result.reachedResultOverlay,
        finalMode: result.snap.mode,
        finalTick: result.snap.view.tick,
        finalHp: [result.snap.view.player.hp, result.snap.view.boss.hp],
        bestCombo: result.snap.view.bestCombo,
        finalCues: result.snap.audio.playedCues.slice(-12),
        muteChecks,
      },
    });
    console.log('full duel bot', JSON.stringify({ mode: result.snap.mode, wall: result.wallSeconds, tick: result.snap.view.tick, phases: result.phasesSeen, warnings: result.warningsSeen, muteChecks }));
  } finally {
    await browser.close();
  }
  if (!videoPath) throw new Error('full duel video missing');
  const rawCopy = path.join(RAW_DIR, 'full-duel.webm');
  renameSync(videoPath, rawCopy);
  let audioPath = null;
  let audioMeta = null;
  if (audioStop && audioStop.ok && audioStop.base64) {
    audioPath = path.join(RAW_DIR, 'full-duel-audio.webm');
    writeFileSync(audioPath, Buffer.from(audioStop.base64, 'base64'));
    // Align audio (started just after the Enter keydown that unlocks audio) to
    // the raw video clock. Playwright's video starts at page/context creation;
    // rawDuration - (close - enter) is the pre-Enter lead-in, and the recorder
    // start may trail Enter by a few ms.
    const rawDuration = probeDuration(rawCopy);
    const leadIn = Math.max(0, rawDuration - (tClose - tEnter) / 1000);
    const audioDelta = ((audioStop.started ?? tEnter) - tEnter) / 1000;
    const delaySeconds = Math.max(0, leadIn + audioDelta);
    audioMeta = {
      file: 'e2e/.artifacts/footage/full-duel-audio.webm (git-ignored; muxed into full-duel.mp4)',
      mime: audioStop.mime,
      bytes: audioStop.bytes,
      capturedFrom: 'AudioEngine master → compressor → MediaStreamDestination (post-compressor game mix)',
      startedAfterEnterMs: Math.round(audioDelta * 1000),
      rawVideoDurationSeconds: Math.round(rawDuration * 1000) / 1000,
      delayInRawVideoSeconds: Math.round(delaySeconds * 1000) / 1000,
      note: 'The audio track is the live procedural game mix (music, cues, silence during mute). It is delayed to the Enter/game-start point and time-compressed with the video (pitch-preserving atempo) when video playback is normalized to the 60 Hz simulation clock.',
    };
  }
  // The uninterrupted duel has no staged resets: wall time includes only the
  // headless renderer's frame clamping. Normalize playback to the 60 Hz
  // simulation clock and disclose the raw wall/sim numbers plus the retained
  // raw WebM. This makes the game's own timer match the footage's playback.
  const factor =
    fullPayload && fullPayload.realtime.simSeconds > 0
      ? fullPayload.realtime.wallSeconds / fullPayload.realtime.simSeconds
      : 1;
  const normalized = factor > 1.02;
  if (fullPayload) {
    fullPayload.video = {
      file: 'docs/media/full-duel.mp4',
      rawRecording: 'e2e/.artifacts/footage/full-duel.webm (git-ignored)',
      normalizedToSimClock: normalized,
      speedFactor: normalized ? Math.round(factor * 1000) / 1000 : 1,
      rawWallSeconds: fullPayload.realtime.wallSeconds,
      simulatedSeconds: fullPayload.realtime.simSeconds,
      note: normalized
        ? 'Headless software rendering stretched wall time versus the fixed 60 Hz simulation. The MP4 playback is time-compressed by wallSeconds/simSeconds so gameplay plays at the intended 60 Hz speed. No frames or events were fabricated; the sequence rows keep the raw wall and simulated times.'
        : 'Raw real-time capture.',
    };
    if (audioMeta) fullPayload.video.audio = audioMeta;
    writeFileSync(path.join(OUT_DIR, 'full-duel-sequence.json'), JSON.stringify(fullPayload, null, 1));
    const notes = [];
    if (normalized) {
      notes.push(
        `Video playback note: raw wall ${fullPayload.realtime.wallSeconds} s vs simulated ${fullPayload.realtime.simSeconds} s; the MP4 is time-compressed by factor ${fullPayload.video.speedFactor} to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.`,
      );
    }
    if (audioMeta) {
      notes.push(
        `Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video ${audioMeta.delayInRawVideoSeconds} s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.`,
      );
    }
    if (notes.length) appendFileSync(path.join(OUT_DIR, 'full-duel-sequence.md'), '\n' + notes.map((n) => `> ${n}`).join('\n>\n') + '\n');
  }
  const mp4 = path.join(OUT_DIR, 'full-duel.mp4');
  transcode(rawCopy, mp4, normalized ? factor : 1, audioPath ? { file: audioPath, delaySeconds: audioMeta.delayInRawVideoSeconds } : null);
  console.log('wrote', mp4, normalized ? `(normalized x${fullPayload.video.speedFactor})` : '(raw)', audioMeta ? `(audio ${audioMeta.bytes} bytes, delay ${audioMeta.delayInRawVideoSeconds}s)` : '(no audio)');
}

const mode = process.argv[2] || 'all';
if (mode === 'exchange' || mode === 'all') await recordExchange();
if (mode === 'full' || mode === 'all') await recordFullDuel();
