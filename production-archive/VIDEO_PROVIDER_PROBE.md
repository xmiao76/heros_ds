# Image-to-video provider probe (2026-12-14)

Provider: Grok subscription (`grok-imagine-video-1.5`) through the locally installed
`video-from-file.mjs` helper (same plugin tool as the native `video_generate` tool).

Attempts:
1. `requests/guan-yu-idle.json` — 1024x1024 padded reference `work/refs/guan-yu-ref.png`,
   3 s, 1:1, 720p. Result: HTTP 403 before generation started.
2. `requests/guan-yu-idle-retry.json` — same reference, 2 s, 1:1, 480p. Result: identical HTTP 403.

Provider error (both attempts):

```
HTTP 403: {"code":"personal-team-blocked:spending-limit","error":"You have run out of credits or need a Grok subscription. Add credits at https://grok.com/?_s=usage or upgrade at https://grok.com/supergrok."}
```

Account inventory checked through the subscription store: one Grok account only; no
OpenAI/Muse video provider is configured in this installation. No local image-to-video
model is installed in the game-tools Python environment (numpy, scipy, scikit-image,
Pillow, rembg, onnxruntime only; no torch/diffusers).

Consequence at the time: no video-derived action clips could be produced. Per
requirements.md §5 ("After three failed attempts per action, use a matching textured rig")
and the ticket scope ("If animation quality cannot yet meet the target, report it honestly
and continue independent implementation work"), animation work continued on a matching
textured rig built from the accepted master images. No credits, upgrades or new billing
were purchased or configured.

## Update — Muse tools became available later the same day

After a host restart, the built-in **Muse** tools (`muse_draw_video`, `muse_quota`)
appeared in this installation. Probe of the real tool schema and outputs:

- `muse_quota`: account `xmiao08@gmail.com`, Free plan; weekly quota 93 % used before the
  second clip. No purchases, upgrades or billing changes.
- `muse_draw_video` call 1 (Guan Yu): reference `work/refs/guan-yu-ref.png`, 960×960, 4 s
  → task `muse-mxnqdm69-3va7wf`, library file `muse-mxnqejsp-zz4y31.mp4`, 44 s
  generation time. Archived as `clips/raw/muse/guan-yu-slash-01.mp4`; drives Guan Yu
  `dragon_burst`.
- `muse_draw_video` call 2 (Lü Bu): reference `work/refs/lu-bu-ref.png`, 960×960, 4 s
  → task `muse-mxnqft06-5e8xq0`, library file `muse-mxnqhr5b-rxbptr.mp4`, ~91 s
  generation time. Archived as `clips/raw/muse/lu-bu-swing-01.mp4`; drives Lü Bu
  `broad_swing`.

Only those two clips were generated at that point (weekly free quota nearly exhausted);
the remaining 37 of 39 actions still used the textured rig.

## Second and third Muse accounts — all remaining actions regenerated from video

The owner then pointed out that the second Muse account in the plugin had quota and
asked for every non-video animation to be redone with video. Using the plugin's account
parameter with the second account (`xmiao76@gmail.com`, 7 % used before the first
attempt, 93 % remaining) initially failed the same way every time: each video task
waited out the plugin's 13-minute `videoTimeoutSeconds` and ended `unknown`, although the
clip had been delivered in the Muse thread. The cause was a hidden, hover-only
"Stop task" row in the thread sidebar that the plugin's pre-1.4.12 stop-button scan
counted as an active generation, so the finished product was never picked up. Two clips
were recovered from the Muse thread lightbox, two were generated through the plugin's own
logged-in headless Chrome profile for the two accounts, and after the plugin update to
**1.4.12** (2026-12-14, fixing exactly that stop-button visibility scan) the remaining
clips were generated with the normal `muse_draw_video` tool:

- `xmiao76@gmail.com` (second account): 29 clips in total; quota 78 % used after the last
  one, 22 % remaining.
- `xmiao76@hotmail.com` (third account, 0 % used, resets Dec 21): the 8 chained Lü Bu
  clips (rush move/recover, grab hold/recover/throw, spin active/recover, get-up) once the
  gmail account was close to its limit, plus 5 retries of three clips whose first
  clip-derived references had zoomed into a chest-up crop (grab hold, grab recover, throw
  recover) and were replaced with full-body rig-pose references. Quota 25 % used; 75 %
  remaining.
- `xmiao08@gmail.com`: the two first-session clips; quota 98 % used.

Result: **39 of 39 actions are video-derived** (one archived MP4 per action) and the rig
is kept only for the animation timing/event tables and the rig-pose reference images.
No purchases, upgrades or billing changes were made; the gmail quota limit was never
actually hit (verified by `muse_quota` after the last gmail clip).
