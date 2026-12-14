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

- `muse_quota`: Muse account `xmiao08@gmail.com`, Free plan; weekly quota 93 % used
  before the second clip. No purchases, upgrades or billing changes.
- `muse_draw_video` call 1 (Guan Yu): reference `work/refs/guan-yu-ref.png`, 960×960,
  4 s → task `muse-mxnqdm69-3va7wf`, library file `muse-mxnqejsp-zz4y31.mp4`, 44 s
  generation time. Archived as `clips/raw/muse/guan-yu-slash-01.mp4`; drives Guan Yu
  `dragon_burst`.
- `muse_draw_video` call 2 (Lü Bu): reference `work/refs/lu-bu-ref.png`, 960×960,
  4 s → task `muse-mxnqft06-5e8xq0`, library file `muse-mxnqhr5b-rxbptr.mp4`, ~91 s
  generation time. Archived as `clips/raw/muse/lu-bu-swing-01.mp4`; drives Lü Bu
  `broad_swing`.

Only those two clips were generated (weekly free quota nearly exhausted); the remaining
37 of 39 actions still use the textured rig. Muse was used for those two complete actions
only; no further Muse calls were made. Prompts, settings and checksums are in `clips.json`.
