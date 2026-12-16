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

function transcode(webm, mp4, speedFactor = 1) {
  const exe = ffmpegExe();
  const args = ['-y', '-i', webm, '-an'];
  // speedFactor > 1 compresses playback to the 60 Hz simulation clock. Used
  // only for the uninterrupted full duel, where the only difference between
  // wall and sim time is headless frame clamping (no staged resets).
  if (speedFactor > 1.02) args.push('-vf', `setpts=PTS/${speedFactor}`);
  args.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4);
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
    'Scripted/staged with the browser debug hooks for positions and forced boss moves; all strikes, movement, jump/attack and sidesteps use real Playwright keyboard events.',
    'Boss AI is frozen for the controlled exchange so each action is readable; a full AI-driven duel is in full-duel.mp4.',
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

    // A) right-facing approach → attack1 → hitstun → full recovery to idle.
    await freshDuel(page, { px: 424, py: 590, bx: 760, by: 590 });
    await logger.mark('Scene A staged (debug positions, boss AI frozen): Guan Yu 424, Lü Bu 760, both y=590');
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
    await logger.mark('attack1 finished: Guan Yu settles into idle ready (settle blend)');
    await page.waitForTimeout(550);

    // B) Lü Bu rush warning → charge → recovery while Guan Yu sidesteps in depth.
    await freshDuel(page, { px: 520, py: 590, bx: 800, by: 590 });
    await logger.mark('Scene B staged: Guan Yu 520, Lü Bu 800; force Rolling Rush');
    await page.evaluate(() => window.__duel.forceBossMove('rush'));
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'rush'", 4000, 'rush warning');
    await logger.mark('Rolling Rush warning (locked lane)');
    await page.keyboard.down('KeyS');
    await logger.mark('S down: depth sidestep');
    await waitSnap(page, "s.view.boss.state === 'rushCharge'", 4000, 'rush charge');
    await logger.mark('Rolling Rush charge starts');
    await waitSnap(page, "s.view.boss.state === 'rushRecover'", 5000, 'rush recover');
    await logger.mark('Rolling Rush recovery starts (no backward source clock)');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 6000, 'rush done');
    await page.keyboard.up('KeyS');
    let s = await snapshot(page);
    await logger.mark(`Rolling Rush finished; Guan Yu HP ${s.view.player.hp} (sidestep avoided damage)`);
    await page.waitForTimeout(350);

    // C) Grab → new arm-extended hold → throw → landing clear of Lü Bu.
    await freshDuel(page, { px: 500, py: 590, bx: 620, by: 590 });
    await logger.mark('Scene C staged: Guan Yu 500, Lü Bu 620; force Grab');
    await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.player.state === 'grabbed'", 5000, 'grab hold');
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.boss.stateTick >= 8", 3000, 'grab hold mid');
    await logger.mark('Grab hold: arm-extended lb-grab-hold-a2 pose, Guan Yu lifted at arm length');
    await waitSnap(page, "s.view.player.state === 'thrown'", 6000, 'thrown');
    await logger.mark('Throw release: Guan Yu leaves Lü Bu’s hand');
    await waitSnap(page, "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true", 6000, 'throw landing');
    s = await snapshot(page);
    await logger.mark(`Throw landing: −15 HP, gap ${Math.round(Math.abs(s.view.player.x - s.view.boss.x))} px (clear of Lü Bu)`);
    await page.waitForTimeout(650);
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'getup after throw');
    await logger.mark('Guan Yu gets up at the landing spot, idle');
    await page.waitForTimeout(250);

    // D) mirrored left-facing approach → attack1 → recovery.
    await freshDuel(page, { px: 770, py: 590, bx: 480, by: 590 });
    await logger.mark('Scene D staged mirrored: Guan Yu 770 (right), Lü Bu 480 (left); Guan Yu faces left');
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
    await logger.mark('left-facing attack1 finished: idle ready');
    await page.waitForTimeout(450);

    // E) Broad Swing rig weapon with a depth sidestep.
    await freshDuel(page, { px: 520, py: 590, bx: 700, by: 590 });
    await logger.mark('Scene E staged: Guan Yu 520, Lü Bu 700; force Broad Swing (rig-fallback weapon)');
    await page.evaluate(() => window.__duel.forceBossMove('broadSwing'));
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'broadSwing'", 4000, 'broad warning');
    await logger.mark('Broad Swing warning (textured rig fangtian halberd visible)');
    await page.keyboard.down('KeyS');
    await logger.mark('S down: depth sidestep');
    await waitSnap(page, "s.view.boss.state === 'broadSwing' && s.view.boss.stateTick >= 34", 4000, 'broad windup rise');
    await page.waitForTimeout(80);
    await waitSnap(page, "s.view.boss.state === 'broadSwing' && s.view.boss.stateTick >= 39 && s.view.boss.stateTick <= 44", 2000, 'broad contact');
    await logger.mark('Broad Swing contact window (stateTick ~40) with fangtian rig extended forward');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 6000, 'broad finished');
    await page.keyboard.up('KeyS');
    s = await snapshot(page);
    await logger.mark(`Broad Swing finished; Guan Yu HP ${s.view.player.hp} (sidestep avoided damage)`);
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
  const muteChecks = [];
  let watched = new Set();
  let phasesSeen = [];
  try {
    const { context, page } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas', recordVideoDir: rawDir, videoSize: RECORD_SIZE, timeout: 60000 });
    const video = page.video();
    await pressKey(page, 'Enter');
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
    await page.waitForTimeout(220);
    s = await snapshot(page);
    const mutedOn = s.audio.muted;
    await logger.mark(`M toggles sound OFF (audio.muted=${mutedOn}, unlock=${s.audio.unlocked}, context=${s.audio.contextState})`);
    await pressKey(page, 'KeyM');
    await page.waitForTimeout(220);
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
                await page.waitForTimeout(150);
                const offSnap = await snapshot(page);
                await logger.mark(`phase ${ph} mute check: M → muted=${offSnap.audio.muted}`);
                await page.keyboard.press('KeyM');
                await page.waitForTimeout(150);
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
    await context.close();
    videoPath = await video.path();
    const result = botMeta;
    fullPayload = writeSequence('full-duel', seq, {
      notes:
        'Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition; audio cues are procedural Web Audio (no audio track is captured in the video — cue counts and mute states are in this sequence and the e2e report).',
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
    writeFileSync(path.join(OUT_DIR, 'full-duel-sequence.json'), JSON.stringify(fullPayload, null, 1));
    if (normalized) {
      appendFileSync(
        path.join(OUT_DIR, 'full-duel-sequence.md'),
        `\n> Video playback note: raw wall ${fullPayload.realtime.wallSeconds} s vs simulated ${fullPayload.realtime.simSeconds} s; the MP4 is time-compressed by factor ${fullPayload.video.speedFactor} to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.\n`,
      );
    }
  }
  const mp4 = path.join(OUT_DIR, 'full-duel.mp4');
  transcode(rawCopy, mp4, normalized ? factor : 1);
  console.log('wrote', mp4, normalized ? `(normalized x${fullPayload.video.speedFactor})` : '(raw)');
}

const mode = process.argv[2] || 'all';
if (mode === 'exchange' || mode === 'all') await recordExchange();
if (mode === 'full' || mode === 'all') await recordFullDuel();
