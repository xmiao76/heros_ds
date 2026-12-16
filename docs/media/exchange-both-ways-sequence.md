# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T19:48:11.303Z at 1280×720, Chrome (real keyboard events).
Wall 26.13 s · simulated 23.12 s across 5 scene(s) at 60 Hz · rows 482

Notes: Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, centered plus wall-extreme withheld/inward-throw cases) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 5 | 6 | Title → Enter: real-key duel starts |
| 97 | 1 | Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen |
| 100 | 1 | ArrowRight down: Guan Yu approaches |
| 1555 | 46 | ArrowRight up: in attack range |
| 1661 | 49 | J tap: attack1 starts |
| 2881 | 74 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 3891 | 105 | attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition |
| 3894 | 105 | Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 4057 | 111 | S down: real depth sidestep |
| 4063 | 114 | Rolling Rush warning (locked lane) |
| 4383 | 142 | Rolling Rush charge starts |
| 5080 | 182 | Rolling Rush recovery starts (source clock continues forward) |
| 5910 | 228 | Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 226 |
| 6310 | 1 | Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590 |
| 6313 | 1 | ArrowLeft down: Guan Yu approaches from the right |
| 6840 | 33 | ArrowLeft up: in attack range |
| 6884 | 35 | J tap: left-facing attack1 starts |
| 7548 | 65 | left-facing attack1 contact: Lü Bu 600→594 |
| 7959 | 93 | left-facing attack1 finished: both recovered — no reset/reposition |
| 7962 | 93 | Mirrored Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 7965 | 93 | S down: real depth sidestep |
| 7969 | 93 | Mirrored Rolling Rush warning (locked lane) |
| 8451 | 130 | Mirrored Rolling Rush charge starts |
| 9131 | 170 | Mirrored Rolling Rush recovery starts |
| 9934 | 214 | Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 214 |
| 10292 | 1 | Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab |
| 11048 | 39 | Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand |
| 11484 | 69 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 11974 | 96 | Throw landing: −15 HP, x=256, gap 444 px (clear of Lü Bu) |
| 13200 | 164 | Guan Yu gets up at the landing spot, idle |
| 13500 | 1 | Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab |
| 14285 | 41 | Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand |
| 15243 | 97 | Mirrored throw landing: −15 HP, x=1044, gap 444 px |
| 16286 | 163 | Mirrored landing: Guan Yu gets up fully in frame |
| 16576 | 2 | Wall-trap grab scene (left extreme): Guan Yu 92, Lü Bu 212, both y=590 |
| 16580 | 2 | Left wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17042 | 30 | Left wall-trap result: HP 100, Guan Yu x=92, Lü Bu x=212 |
| 17074 | 1 | Mirrored wall-trap grab scene (right extreme): Guan Yu 1188, Lü Bu 1068, both y=590 |
| 17076 | 1 | Right wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17538 | 29 | Right wall-trap result: HP 100, Guan Yu x=1188, Lü Bu x=1068 |
| 17571 | 1 | Extreme left-wall boss facing inward: Guan Yu 212, Lü Bu at wall x=92; force Grab |
| 17575 | 1 | Left wall throw allowed (accepted=true); hold at 296, landing 536 |
| 19255 | 97 | Left wall inward throw landing: x=536, gap 444 px, fully on-screen |
| 20373 | 164 | Left wall inward landing: Guan Yu gets up fully in frame |
| 20620 | 2 | Extreme right-wall boss facing inward: Guan Yu 1068, Lü Bu at wall x=1188; force Grab |
| 20622 | 2 | Right wall throw allowed (accepted=true); hold at 984, landing 744 |
| 22264 | 97 | Right wall inward throw landing: x=744, gap 444 px, fully on-screen |
| 23377 | 164 | Right wall inward landing: Guan Yu gets up fully in frame |
| 23616 | 2 | Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep |
| 23620 | 2 | Broad Swing warning; Guan Yu stays in the reachable zone |
| 24410 | 45 | Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward |
| 25687 | 100 | Broad Swing hit confirmation complete: HP 86 (single −14), recovery finished; no reset/reposition |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 42 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 2 |
| 95 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 2 |
| 130 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 167 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 209 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 246 | 6 | fighting | 1 | walk/walk 4 | 100 | idle 6 | 600 | 0 | 2 |
| 287 | 7 | fighting | 1 | walk/walk 5 | 100 | idle 7 | 600 | 0 | 2 |
| 324 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 366 | 10 | fighting | 1 | walk/walk 8 | 100 | idle 10 | 600 | 0 | 2 |
| 404 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 2 |
| 445 | 12 | fighting | 1 | walk/walk 10 | 100 | idle 12 | 600 | 0 | 2 |
| 497 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 2 |
| 524 | 14 | fighting | 1 | walk/walk 12 | 100 | idle 14 | 600 | 0 | 2 |
| 577 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 2 |
| 604 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 2 |
| 656 | 18 | fighting | 1 | walk/walk 16 | 100 | idle 18 | 600 | 0 | 3 |
| 687 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 3 |
| 729 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 766 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 3 |
| 807 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 3 |
| 845 | 24 | fighting | 1 | walk/walk 22 | 100 | idle 24 | 600 | 0 | 3 |
| 893 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 976 | 28 | fighting | 1 | walk/walk 26 | 100 | idle 28 | 600 | 0 | 3 |
| 1002 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 3 |
| 1055 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 3 |
| 1081 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1133 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 3 |
| 1167 | 34 | fighting | 1 | walk/walk 32 | 100 | idle 34 | 600 | 0 | 4 |
| 1212 | 35 | fighting | 1 | walk/walk 33 | 100 | idle 35 | 600 | 0 | 4 |
| 1247 | 36 | fighting | 1 | walk/walk 34 | 100 | idle 36 | 600 | 0 | 4 |
| 1293 | 38 | fighting | 1 | walk/walk 36 | 100 | idle 38 | 600 | 0 | 4 |
| 1322 | 39 | fighting | 1 | walk/walk 37 | 100 | idle 39 | 600 | 0 | 4 |
| 1371 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1406 | 41 | fighting | 1 | walk/walk 39 | 100 | idle 41 | 600 | 0 | 4 |
| 1448 | 42 | fighting | 1 | walk/walk 40 | 100 | idle 42 | 600 | 0 | 4 |
| 1485 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1526 | 45 | fighting | 1 | walk/walk 43 | 100 | idle 45 | 600 | 0 | 4 |
| 1586 | 47 | fighting | 1 | idle | 100 | idle 47 | 600 | 0 | 4 |
| 1641 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1693 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1721 | 51 | fighting | 1 | idle 4 | 100 | idle 51 | 600 | 0 | 4 |
| 1933 | 53 | fighting | 1 | attack/attack1 1 | 100 | idle 53 | 600 | 0 | 5 |
| 1961 | 54 | fighting | 1 | attack/attack1 2 | 100 | idle 54 | 600 | 0 | 5 |
| 2012 | 55 | fighting | 1 | attack/attack1 3 | 100 | idle 55 | 600 | 0 | 5 |
| 2041 | 56 | fighting | 1 | attack/attack1 4 | 100 | idle 56 | 600 | 0 | 5 |
| 2091 | 58 | fighting | 1 | attack/attack1 6 | 100 | idle 58 | 600 | 0 | 5 |
| 2135 | 59 | fighting | 1 | attack/attack1 7 | 100 | idle 59 | 600 | 0 | 5 |
| 2171 | 60 | fighting | 1 | attack/attack1 8 | 100 | idle 60 | 600 | 0 | 5 |
| 2212 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2249 | 63 | fighting | 1 | attack/attack1 11 | 100 | idle 63 | 600 | 0 | 5 |
| 2293 | 64 | fighting | 1 | attack/attack1 12 | 100 | idle 64 | 600 | 0 | 5 |
| 2327 | 65 | fighting | 1 | attack/attack1 13 | 100 | idle 65 | 600 | 0 | 5 |
| 2373 | 66 | fighting | 1 | attack/attack1 14 | 100 | idle 66 | 600 | 0 | 5 |
| 2408 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2443 | 69 | fighting | 1 | attack/attack1 17 | 100 | idle 69 | 600 | 0 | 5 |
| 2487 | 70 | fighting | 1 | attack/attack1 18 | 100 | idle 70 | 600 | 0 | 5 |
| 2531 | 71 | fighting | 1 | attack/attack1 19 | 100 | idle 71 | 600 | 0 | 5 |
| 2877 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2881 | 74 | fighting | 1 | attack/attack1 22 | 100 | hit 2 | 594 | 1 | 6 |
| 2937 | 75 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 6 |
| 2964 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 3017 | 78 | fighting | 1 | attack/attack1 26 | 100 | hit 6 | 594 | 1 | 6 |
| 3044 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 3097 | 80 | fighting | 1 | attack/attack1 28 | 100 | hit 8 | 594 | 1 | 6 |
| 3124 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 3176 | 83 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 6 |
| 3203 | 84 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 6 |
| 3249 | 85 | fighting | 1 | attack/attack1 33 | 100 | hit 13 | 594 | 1 | 6 |
| 3284 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3337 | 88 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 6 |
| 3417 | 90 | fighting | 1 | attack/attack1 38 | 100 | idle 2 | 594 | 1 | 6 |
| 3443 | 91 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 6 |
| 3497 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3524 | 94 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 6 |
| 3577 | 96 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 6 |
| 3604 | 97 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 6 |
| 3649 | 99 | fighting | 1 | attack/attack1 47 | 100 | idle 11 | 594 | 1 | 6 |
| 3684 | 101 | fighting | 1 | attack/attack1 49 | 100 | idle 13 | 594 | 1 | 6 |
| 3886 | 105 | fighting | 1 | idle 3 | 100 | idle 17 | 594 | 1 | 6 |
| 4057 | 111 | fighting | 1 | walk/walk 3 | 100 | rushWindup 6 [rush] | 594 | 1 | 7 |
| 4091 | 114 | fighting | 1 | walk/walk 6 | 100 | rushWindup 9 [rush] | 594 | 1 | 7 |
| 4125 | 118 | fighting | 1 | walk/walk 10 | 100 | rushWindup 13 [rush] | 594 | 1 | 7 |
| 4170 | 124 | fighting | 1 | walk/walk 16 | 100 | rushWindup 19 [rush] | 594 | 1 | 8 |
| 4203 | 128 | fighting | 1 | walk/walk 20 | 100 | rushWindup 23 [rush] | 594 | 1 | 8 |
| 4249 | 131 | fighting | 1 | walk/walk 23 | 100 | rushWindup 26 [rush] | 594 | 1 | 8 |
| 4287 | 134 | fighting | 1 | walk/walk 26 | 100 | rushWindup 29 [rush] | 594 | 1 | 8 |
| 4329 | 140 | fighting | 1 | walk/walk 32 | 100 | rushWindup 35 [rush] | 594 | 1 | 9 |
| 4373 | 142 | fighting | 1 | walk/walk 34 | 100 | rushCharge 1 | 594 | 1 | 9 |
| 4411 | 144 | fighting | 1 | walk/walk 36 | 100 | rushCharge 3 | 594 | 1 | 9 |
| 4447 | 146 | fighting | 1 | walk/walk 38 | 100 | rushCharge 5 | 594 | 1 | 9 |
| 4490 | 149 | fighting | 1 | walk/walk 41 | 100 | rushCharge 8 | 594 | 1 | 9 |
| 4524 | 151 | fighting | 1 | walk/walk 43 | 100 | rushCharge 10 | 594 | 1 | 9 |
| 4568 | 153 | fighting | 1 | walk/walk 45 | 100 | rushCharge 12 | 594 | 1 | 9 |
| 4788 | 158 | fighting | 1 | walk/walk 50 | 100 | rushCharge 17 | 594 | 1 | 10 |
| 4842 | 161 | fighting | 1 | walk/walk 53 | 100 | rushCharge 20 | 594 | 1 | 10 |
| 4891 | 167 | fighting | 1 | walk/walk 59 | 100 | rushCharge 26 | 594 | 1 | 10 |
| 4922 | 170 | fighting | 1 | walk/walk 62 | 100 | rushCharge 29 | 594 | 1 | 10 |
| 4970 | 173 | fighting | 1 | walk/walk 65 | 100 | rushCharge 32 | 594 | 1 | 11 |
| 5002 | 176 | fighting | 1 | walk/walk 68 | 100 | rushCharge 35 | 594 | 1 | 11 |
| 5048 | 179 | fighting | 1 | walk/walk 71 | 100 | rushCharge 38 | 594 | 1 | 11 |
| 5081 | 182 | fighting | 1 | walk/walk 74 | 100 | rushRecover 2 | 594 | 1 | 11 |
| 5135 | 187 | fighting | 1 | walk/walk 79 | 100 | rushRecover 7 | 594 | 1 | 11 |
| 5161 | 189 | fighting | 1 | walk/walk 81 | 100 | rushRecover 9 | 594 | 1 | 12 |
| 5214 | 191 | fighting | 1 | walk/walk 83 | 100 | rushRecover 11 | 594 | 1 | 12 |
| 5241 | 193 | fighting | 1 | walk/walk 85 | 100 | rushRecover 13 | 594 | 1 | 12 |
| 5293 | 197 | fighting | 1 | walk/walk 89 | 100 | rushRecover 17 | 594 | 1 | 12 |
| 5322 | 199 | fighting | 1 | walk/walk 91 | 100 | rushRecover 19 | 594 | 1 | 12 |
| 5372 | 201 | fighting | 1 | walk/walk 93 | 100 | rushRecover 21 | 594 | 1 | 12 |
| 5402 | 203 | fighting | 1 | walk/walk 95 | 100 | rushRecover 23 | 594 | 1 | 12 |
| 5451 | 207 | fighting | 1 | walk/walk 99 | 100 | rushRecover 27 | 594 | 1 | 13 |
| 5494 | 209 | fighting | 1 | walk/walk 101 | 100 | rushRecover 29 | 594 | 1 | 13 |
| 5530 | 211 | fighting | 1 | walk/walk 103 | 100 | rushRecover 31 | 594 | 1 | 13 |
| 5574 | 213 | fighting | 1 | walk/walk 105 | 100 | rushRecover 33 | 594 | 1 | 13 |
| 5609 | 215 | fighting | 1 | walk/walk 107 | 100 | rushRecover 35 | 594 | 1 | 13 |
| 5644 | 219 | fighting | 1 | walk/walk 111 | 100 | rushRecover 39 | 594 | 1 | 13 |
| 5687 | 221 | fighting | 1 | walk/walk 113 | 100 | rushRecover 41 | 594 | 1 | 14 |
| 5902 | 226 | fighting | 1 | walk/walk 118 | 100 | idle 2 | 594 | 1 | 14 |
| 5926 | 228 | fighting | 1 | idle 1 | 100 | idle 4 | 594 | 1 | 14 |
| 5975 | 234 | fighting | 1 | idle 7 | 100 | idle 10 | 594 | 1 | 14 |
| 6041 | 239 | fighting | 1 | idle 12 | 100 | idle 15 | 594 | 1 | 14 |
| 6086 | 242 | fighting | 1 | idle 15 | 100 | idle 18 | 594 | 1 | 14 |
| 6134 | 245 | fighting | 1 | idle 18 | 100 | idle 21 | 594 | 1 | 14 |
| 6166 | 248 | fighting | 1 | idle 21 | 100 | idle 24 | 594 | 1 | 14 |
| 6206 | 252 | fighting | 1 | idle 25 | 100 | idle 28 | 594 | 0 | 14 |
| 6244 | 254 | fighting | 1 | idle 27 | 100 | idle 30 | 594 | 0 | 14 |
| 6281 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 15 |
| 6338 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 15 |
| 6402 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 15 |
| 6445 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 15 |
| 6497 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 15 |
| 6524 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 15 |
| 6577 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 15 |
| 6602 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 16 |
| 6653 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 16 |
| 6688 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 16 |
| 6731 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 16 |
| 6765 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 16 |
| 6810 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 16 |
| 6864 | 35 | fighting | 1 | idle 1 | 100 | idle 35 | 600 | 0 | 16 |
| 6897 | 37 | fighting | 1 | idle 3 | 100 | idle 37 | 600 | 0 | 16 |
| 6967 | 41 | fighting | 1 | attack/attack1 2 | 100 | idle 41 | 600 | 0 | 17 |
| 7008 | 43 | fighting | 1 | attack/attack1 4 | 100 | idle 43 | 600 | 0 | 17 |
| 7045 | 45 | fighting | 1 | attack/attack1 6 | 100 | idle 45 | 600 | 0 | 17 |
| 7097 | 49 | fighting | 1 | attack/attack1 10 | 100 | idle 49 | 600 | 0 | 17 |
| 7176 | 53 | fighting | 1 | attack/attack1 14 | 100 | idle 53 | 600 | 0 | 17 |
| 7202 | 55 | fighting | 1 | attack/attack1 16 | 100 | idle 55 | 600 | 0 | 17 |
| 7255 | 57 | fighting | 1 | attack/attack1 18 | 100 | idle 57 | 600 | 0 | 17 |
| 7546 | 61 | fighting | 1 | attack/attack1 22 | 100 | hit 2 | 594 | 1 | 18 |
| 7577 | 68 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 18 |
| 7604 | 71 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 18 |
| 7656 | 77 | fighting | 1 | attack/attack1 38 | 100 | idle 2 | 594 | 1 | 18 |
| 7734 | 84 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 18 |
| 7761 | 87 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 18 |
| 7955 | 93 | fighting | 1 | idle 4 | 100 | idle 18 | 594 | 1 | 18 |
| 7961 | 93 | fighting | 1 | idle 4 | 100 | rushWindup [rush] | 594 | 1 | 18 |
| 8160 | 100 | fighting | 1 | walk/walk 6 | 100 | rushWindup 7 [rush] | 594 | 1 | 19 |
| 8212 | 103 | fighting | 1 | walk/walk 9 | 100 | rushWindup 10 [rush] | 594 | 1 | 19 |
| 8248 | 107 | fighting | 1 | walk/walk 13 | 100 | rushWindup 14 [rush] | 594 | 1 | 19 |
| 8292 | 114 | fighting | 1 | walk/walk 20 | 100 | rushWindup 21 [rush] | 594 | 1 | 20 |
| 8326 | 117 | fighting | 1 | walk/walk 23 | 100 | rushWindup 24 [rush] | 594 | 1 | 20 |
| 8370 | 121 | fighting | 1 | walk/walk 27 | 100 | rushWindup 28 [rush] | 594 | 1 | 20 |
| 8406 | 124 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 20 |
| 8448 | 130 | fighting | 1 | walk/walk 36 | 100 | rushCharge 1 | 594 | 1 | 20 |
| 8481 | 132 | fighting | 1 | walk/walk 38 | 100 | rushCharge 3 | 594 | 1 | 20 |
| 8533 | 134 | fighting | 1 | walk/walk 40 | 100 | rushCharge 5 | 594 | 1 | 20 |
| 8564 | 136 | fighting | 1 | walk/walk 42 | 100 | rushCharge 7 | 594 | 1 | 20 |
| 8612 | 140 | fighting | 1 | walk/walk 46 | 100 | rushCharge 11 | 594 | 1 | 20 |
| 8814 | 146 | fighting | 1 | walk/walk 52 | 100 | rushCharge 17 | 594 | 1 | 20 |
| 8843 | 149 | fighting | 1 | walk/walk 55 | 100 | rushCharge 20 | 594 | 1 | 20 |
| 8892 | 152 | fighting | 1 | walk/walk 58 | 100 | rushCharge 23 | 594 | 1 | 20 |
| 8930 | 154 | fighting | 1 | walk/walk 60 | 100 | rushCharge 25 | 594 | 1 | 20 |
| 8970 | 157 | fighting | 1 | walk/walk 63 | 100 | rushCharge 28 | 594 | 1 | 20 |
| 9008 | 162 | fighting | 1 | walk/walk 68 | 100 | rushCharge 33 | 594 | 1 | 20 |
| 9048 | 164 | fighting | 1 | walk/walk 70 | 100 | rushCharge 35 | 594 | 1 | 20 |
| 9087 | 167 | fighting | 1 | walk/walk 73 | 100 | rushCharge 38 | 594 | 1 | 20 |
| 9126 | 170 | fighting | 1 | walk/walk 76 | 100 | rushRecover 2 | 594 | 1 | 20 |
| 9166 | 172 | fighting | 1 | walk/walk 78 | 100 | rushRecover 4 | 594 | 1 | 20 |
| 9209 | 176 | fighting | 1 | walk/walk 82 | 100 | rushRecover 8 | 594 | 1 | 20 |
| 9245 | 178 | fighting | 1 | walk/walk 84 | 100 | rushRecover 10 | 594 | 1 | 20 |
| 9287 | 180 | fighting | 1 | walk/walk 86 | 100 | rushRecover 12 | 594 | 1 | 20 |
| 9323 | 181 | fighting | 1 | walk/walk 87 | 100 | rushRecover 13 | 594 | 1 | 20 |
| 9367 | 183 | fighting | 1 | walk/walk 89 | 100 | rushRecover 15 | 594 | 1 | 20 |
| 9404 | 187 | fighting | 1 | walk/walk 93 | 100 | rushRecover 19 | 594 | 1 | 20 |
| 9445 | 189 | fighting | 1 | walk/walk 95 | 100 | rushRecover 21 | 594 | 1 | 20 |
| 9483 | 191 | fighting | 1 | walk/walk 97 | 100 | rushRecover 23 | 594 | 1 | 20 |
| 9523 | 193 | fighting | 1 | walk/walk 99 | 100 | rushRecover 25 | 594 | 1 | 20 |
| 9577 | 197 | fighting | 1 | walk/walk 103 | 100 | rushRecover 29 | 594 | 1 | 20 |
| 9603 | 199 | fighting | 1 | walk/walk 105 | 100 | rushRecover 31 | 594 | 1 | 20 |
| 9657 | 201 | fighting | 1 | walk/walk 107 | 100 | rushRecover 33 | 594 | 1 | 20 |
| 9683 | 203 | fighting | 1 | walk/walk 109 | 100 | rushRecover 35 | 594 | 1 | 20 |
| 9736 | 207 | fighting | 1 | walk/walk 113 | 100 | rushRecover 39 | 594 | 1 | 20 |
| 9928 | 212 | fighting | 1 | walk/walk 118 | 100 | idle | 594 | 1 | 20 |
| 9962 | 217 | fighting | 1 | idle 2 | 100 | idle 5 | 594 | 1 | 20 |
| 10002 | 219 | fighting | 1 | idle 4 | 100 | idle 7 | 594 | 1 | 20 |
| 10049 | 222 | fighting | 1 | idle 7 | 100 | idle 10 | 594 | 1 | 20 |
| 10081 | 225 | fighting | 1 | idle 10 | 100 | idle 13 | 594 | 1 | 20 |
| 10126 | 230 | fighting | 1 | idle 15 | 100 | idle 18 | 594 | 1 | 20 |
| 10161 | 232 | fighting | 1 | idle 17 | 100 | idle 20 | 594 | 1 | 20 |
| 10208 | 235 | fighting | 1 | idle 20 | 100 | idle 23 | 594 | 1 | 20 |
| 10255 | 237 | fighting | 1 | idle 22 | 100 | idle 25 | 594 | 1 | 20 |
| 10286 | 239 | fighting | 1 | idle 24 | 100 | idle 27 | 594 | 0 | 20 |
| 10321 | 1 | fighting | 1 | idle 1 | 100 | grabWindup [grab] | 600 | 0 | 20 |
| 10373 | 5 | fighting | 1 | idle 5 | 100 | grabWindup 4 [grab] | 600 | 0 | 20 |
| 10406 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 10452 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 10487 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 10687 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 10726 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 10765 | 23 | fighting | 1 | idle 23 | 100 | grabWindup 22 [grab] | 600 | 0 | 20 |
| 10817 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 11016 | 35 | fighting | 1 | grabbed/grabbed 4 | 100 | grabHold 4 | 600 | 0 | 20 |
| 11046 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 11088 | 42 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 11129 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 11167 | 49 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 20 |
| 11205 | 54 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 11377 | 60 | fighting | 1 | grabbed/grabbed 29 | 100 | throw 3 | 600 | 0 | 20 |
| 11403 | 64 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 11457 | 66 | fighting | 1 | grabbed/grabbed 35 | 100 | throw 9 | 600 | 0 | 20 |
| 11483 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 11531 | 71 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 11566 | 76 | fighting | 1 | thrown/thrown 7 | 100 | throw 19 | 600 | 0 | 20 |
| 11611 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 11643 | 81 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 11695 | 84 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 11721 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 11774 | 90 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 11810 | 92 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 11970 | 96 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 12006 | 99 | fighting | 1 | knockdown/knockdown 6 | 85 | throw 42 | 600 | 0 | 20 |
| 12045 | 101 | fighting | 1 | knockdown/knockdown 8 | 85 | throw 44 | 600 | 0 | 20 |
| 12225 | 107 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 12284 | 114 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 12326 | 117 | fighting | 1 | knockdown/knockdown 24 | 85 | idle 14 | 600 | 0 | 20 |
| 12373 | 121 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 12404 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 12446 | 129 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 12483 | 132 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 12530 | 135 | fighting | 1 | getup/getup 10 | 85 | idle 32 | 600 | 0 | 20 |
| 12567 | 137 | fighting | 1 | getup/getup 12 | 85 | idle 34 | 600 | 0 | 20 |
| 12606 | 139 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 12644 | 143 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 12685 | 145 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 12736 | 147 | fighting | 1 | getup/getup 22 | 85 | idle 44 | 600 | 0 | 20 |
| 12762 | 149 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 12814 | 153 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 12856 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 12891 | 156 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 12933 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 13197 | 162 | fighting | 1 | idle 1 | 85 | idle 59 | 600 | 0 | 20 |
| 13200 | 164 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 13250 | 166 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 13296 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 13328 | 170 | fighting | 1 | idle 9 | 85 | idle 67 | 600 | 0 | 20 |
| 13363 | 174 | fighting | 1 | idle 13 | 85 | idle 71 | 600 | 0 | 20 |
| 13405 | 176 | fighting | 1 | idle 15 | 85 | idle 73 | 600 | 0 | 20 |
| 13452 | 178 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 13497 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 13702 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 13728 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 13764 | 12 | fighting | 1 | idle 12 | 100 | grabWindup 11 [grab] | 600 | 0 | 20 |
| 13807 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 13969 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 19 [grab] | 600 | 0 | 20 |
| 14016 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 14048 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 14229 | 35 | fighting | 1 | grabbed/grabbed 4 | 100 | grabHold 4 | 600 | 0 | 20 |
| 14246 | 38 | fighting | 1 | grabbed/grabbed 7 | 100 | grabHold 7 | 600 | 0 | 20 |
| 14284 | 41 | fighting | 1 | grabbed/grabbed 10 | 100 | grabHold 10 | 600 | 0 | 20 |
| 14330 | 45 | fighting | 1 | grabbed/grabbed 14 | 100 | grabHold 14 | 600 | 0 | 20 |
| 14361 | 48 | fighting | 1 | grabbed/grabbed 17 | 100 | grabHold 17 | 600 | 0 | 20 |
| 14407 | 51 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 14610 | 60 | fighting | 1 | grabbed/grabbed 29 | 100 | throw 3 | 600 | 0 | 20 |
| 14642 | 64 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 14688 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 14734 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 14767 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 14803 | 78 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 14843 | 80 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 14895 | 83 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 14922 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 14973 | 90 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 15004 | 92 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 15237 | 97 | fighting | 1 | knockdown/knockdown 4 | 85 | throw 40 | 600 | 0 | 20 |
| 15286 | 100 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 15492 | 107 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 15569 | 114 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 15601 | 118 | fighting | 1 | knockdown/knockdown 25 | 85 | idle 15 | 600 | 0 | 20 |
| 15649 | 122 | fighting | 1 | knockdown/knockdown 29 | 85 | idle 19 | 600 | 0 | 20 |
| 15681 | 126 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 15721 | 133 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 15775 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 15806 | 139 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 15851 | 143 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 15884 | 145 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 15927 | 147 | fighting | 1 | getup/getup 22 | 85 | idle 44 | 600 | 0 | 20 |
| 15961 | 149 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 16005 | 151 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 16058 | 155 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 16084 | 157 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 16135 | 159 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 16284 | 163 | fighting | 1 | idle 2 | 85 | idle 60 | 600 | 0 | 20 |
| 16323 | 166 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 16369 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 16408 | 173 | fighting | 1 | idle 12 | 85 | idle 70 | 600 | 0 | 20 |
| 16441 | 176 | fighting | 1 | idle 15 | 85 | idle 73 | 600 | 0 | 20 |
| 16496 | 178 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 16528 | 181 | fighting | 1 | idle 20 | 85 | idle 78 | 600 | 0 | 20 |
| 16573 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 16605 | 4 | fighting | 1 | idle 4 | 100 | idle 4 | 600 | 0 | 20 |
| 16654 | 6 | fighting | 1 | idle 6 | 100 | idle 6 | 600 | 0 | 20 |
| 16684 | 8 | fighting | 1 | idle 8 | 100 | idle 8 | 600 | 0 | 20 |
| 16732 | 10 | fighting | 1 | idle 10 | 100 | idle 10 | 600 | 0 | 20 |
| 16764 | 12 | fighting | 1 | idle 12 | 100 | idle 12 | 600 | 0 | 20 |
| 16802 | 16 | fighting | 1 | idle 16 | 100 | idle 16 | 600 | 0 | 20 |
| 16844 | 18 | fighting | 1 | idle 18 | 100 | idle 18 | 600 | 0 | 20 |
| 16892 | 20 | fighting | 1 | idle 20 | 100 | idle 20 | 600 | 0 | 20 |
| 16924 | 22 | fighting | 1 | idle 22 | 100 | idle 22 | 600 | 0 | 20 |
| 16966 | 26 | fighting | 1 | idle 26 | 100 | idle 26 | 600 | 0 | 20 |
| 17004 | 28 | fighting | 1 | idle 28 | 100 | idle 28 | 600 | 0 | 20 |
| 17042 | 30 | fighting | 1 | idle 30 | 100 | idle 30 | 600 | 0 | 20 |
| 17082 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17130 | 3 | fighting | 1 | idle 3 | 100 | idle 3 | 600 | 0 | 20 |
| 17162 | 5 | fighting | 1 | idle 5 | 100 | idle 5 | 600 | 0 | 20 |
| 17210 | 9 | fighting | 1 | idle 9 | 100 | idle 9 | 600 | 0 | 20 |
| 17242 | 11 | fighting | 1 | idle 11 | 100 | idle 11 | 600 | 0 | 20 |
| 17290 | 13 | fighting | 1 | idle 13 | 100 | idle 13 | 600 | 0 | 20 |
| 17322 | 15 | fighting | 1 | idle 15 | 100 | idle 15 | 600 | 0 | 20 |
| 17363 | 19 | fighting | 1 | idle 19 | 100 | idle 19 | 600 | 0 | 20 |
| 17402 | 21 | fighting | 1 | idle 21 | 100 | idle 21 | 600 | 0 | 20 |
| 17450 | 23 | fighting | 1 | idle 23 | 100 | idle 23 | 600 | 0 | 20 |
| 17481 | 25 | fighting | 1 | idle 25 | 100 | idle 25 | 600 | 0 | 20 |
| 17527 | 29 | fighting | 1 | idle 29 | 100 | idle 29 | 600 | 0 | 20 |
| 17569 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17773 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 17816 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 17850 | 12 | fighting | 1 | idle 12 | 100 | grabWindup 11 [grab] | 600 | 0 | 20 |
| 18050 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 18086 | 22 | fighting | 1 | idle 22 | 100 | grabWindup 21 [grab] | 600 | 0 | 20 |
| 18128 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 18332 | 37 | fighting | 1 | grabbed/grabbed 6 | 100 | grabHold 6 | 600 | 0 | 20 |
| 18374 | 40 | fighting | 1 | grabbed/grabbed 9 | 100 | grabHold 9 | 600 | 0 | 20 |
| 18410 | 44 | fighting | 1 | grabbed/grabbed 13 | 100 | grabHold 13 | 600 | 0 | 20 |
| 18452 | 51 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 18489 | 54 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 18668 | 60 | fighting | 1 | grabbed/grabbed 29 | 100 | throw 3 | 600 | 0 | 20 |
| 18694 | 63 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 18725 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 18773 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 18805 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 18851 | 77 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 18885 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 18930 | 82 | fighting | 1 | thrown/thrown 13 | 100 | throw 25 | 600 | 0 | 20 |
| 18963 | 85 | fighting | 1 | thrown/thrown 16 | 100 | throw 28 | 600 | 0 | 20 |
| 19008 | 87 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 19041 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 19086 | 92 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 19250 | 97 | fighting | 1 | knockdown/knockdown 4 | 85 | throw 40 | 600 | 0 | 20 |
| 19295 | 100 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 19327 | 102 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 19498 | 108 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 19534 | 111 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 19566 | 114 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 19605 | 121 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 19646 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 19694 | 126 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 19726 | 129 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 19769 | 134 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 19802 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 19852 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 19888 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 19930 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 19966 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 20010 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 20045 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 20098 | 152 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 20125 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 20177 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 20203 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 20371 | 164 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 20409 | 167 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 20441 | 169 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 20489 | 172 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 20522 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 20561 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 20616 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 20767 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 20809 | 10 | fighting | 1 | idle 10 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 20846 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 11 [grab] | 600 | 0 | 20 |
| 21010 | 19 | fighting | 1 | idle 19 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 21048 | 22 | fighting | 1 | idle 22 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 21088 | 28 | fighting | 1 | idle 28 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 21122 | 31 | fighting | 1 | idle 31 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 21305 | 38 | fighting | 1 | grabbed/grabbed 6 | 100 | grabHold 6 | 600 | 0 | 20 |
| 21331 | 41 | fighting | 1 | grabbed/grabbed 9 | 100 | grabHold 9 | 600 | 0 | 20 |
| 21366 | 44 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 21409 | 47 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 21446 | 50 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 20 |
| 21488 | 55 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 21524 | 57 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 21696 | 63 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 21722 | 66 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 20 |
| 21774 | 68 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 21812 | 71 | fighting | 1 | thrown/thrown 1 | 100 | throw 13 | 600 | 0 | 20 |
| 21852 | 76 | fighting | 1 | thrown/thrown 6 | 100 | throw 18 | 600 | 0 | 20 |
| 21892 | 79 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 21932 | 81 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 21972 | 84 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 22012 | 88 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 22045 | 90 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 22090 | 92 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 22260 | 97 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 22292 | 99 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 22324 | 102 | fighting | 1 | knockdown/knockdown 8 | 85 | throw 44 | 600 | 0 | 20 |
| 22491 | 108 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 22530 | 111 | fighting | 1 | knockdown/knockdown 17 | 85 | idle 7 | 600 | 0 | 20 |
| 22562 | 114 | fighting | 1 | knockdown/knockdown 20 | 85 | idle 10 | 600 | 0 | 20 |
| 22607 | 120 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 22642 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 22690 | 126 | fighting | 1 | getup/getup | 85 | idle 22 | 600 | 0 | 20 |
| 22722 | 129 | fighting | 1 | getup/getup 3 | 85 | idle 25 | 600 | 0 | 20 |
| 22770 | 131 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 22802 | 134 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 22846 | 138 | fighting | 1 | getup/getup 12 | 85 | idle 34 | 600 | 0 | 20 |
| 22893 | 140 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 22928 | 142 | fighting | 1 | getup/getup 16 | 85 | idle 38 | 600 | 0 | 20 |
| 22972 | 146 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 23003 | 148 | fighting | 1 | getup/getup 22 | 85 | idle 44 | 600 | 0 | 20 |
| 23051 | 150 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 23088 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 23130 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 23167 | 158 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 23210 | 160 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 23375 | 164 | fighting | 1 | idle 2 | 85 | idle 60 | 600 | 0 | 20 |
| 23408 | 167 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 23455 | 169 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 23487 | 172 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 23529 | 177 | fighting | 1 | idle 15 | 85 | idle 73 | 600 | 0 | 20 |
| 23563 | 180 | fighting | 1 | idle 18 | 85 | idle 76 | 600 | 0 | 20 |
| 23615 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 23776 | 8 | fighting | 1 | idle 8 | 100 | broadSwing 6 [broadSwing] | 600 | 0 | 20 |
| 23802 | 10 | fighting | 1 | idle 10 | 100 | broadSwing 8 [broadSwing] | 600 | 0 | 20 |
| 23854 | 13 | fighting | 1 | idle 13 | 100 | broadSwing 11 [broadSwing] | 600 | 0 | 20 |
| 23885 | 16 | fighting | 1 | idle 16 | 100 | broadSwing 14 [broadSwing] | 600 | 0 | 20 |
| 23932 | 21 | fighting | 1 | idle 21 | 100 | broadSwing 19 [broadSwing] | 600 | 0 | 20 |
| 23964 | 23 | fighting | 1 | idle 23 | 100 | broadSwing 21 [broadSwing] | 600 | 0 | 20 |
| 24011 | 26 | fighting | 1 | idle 26 | 100 | broadSwing 24 [broadSwing] | 600 | 0 | 20 |
| 24044 | 28 | fighting | 1 | idle 28 | 100 | broadSwing 26 [broadSwing] | 600 | 0 | 20 |
| 24089 | 31 | fighting | 1 | idle 31 | 100 | broadSwing 29 [broadSwing] | 600 | 0 | 20 |
| 24123 | 35 | fighting | 1 | idle 35 | 100 | broadSwing 33 [broadSwing] | 600 | 0 | 20 |
| 24169 | 37 | fighting | 1 | idle 37 | 100 | broadSwing 35 [broadSwing] | 600 | 0 | 20 |
| 24204 | 39 | fighting | 1 | idle 39 | 100 | broadSwing 37 [broadSwing] | 600 | 0 | 20 |
| 24247 | 41 | fighting | 1 | idle 41 | 100 | broadSwing 39 [broadSwing] | 600 | 0 | 20 |
| 24408 | 45 | fighting | 1 | hit/hit 3 | 86 | broadSwing 43 [broadSwing] | 600 | 0 | 20 |
| 24442 | 48 | fighting | 1 | hit/hit 6 | 86 | broadSwing 46 | 600 | 0 | 20 |
| 24808 | 56 | fighting | 1 | hit/hit 14 | 86 | broadSwing 54 | 600 | 0 | 20 |
| 24852 | 61 | fighting | 1 | idle 3 | 86 | broadSwing 59 | 600 | 0 | 20 |
| 24887 | 63 | fighting | 1 | idle 5 | 86 | broadSwing 61 | 600 | 0 | 20 |
| 24921 | 66 | fighting | 1 | idle 8 | 86 | broadSwing 64 | 600 | 0 | 20 |
| 24964 | 69 | fighting | 1 | idle 11 | 86 | broadSwing 67 | 600 | 0 | 20 |
| 25017 | 73 | fighting | 1 | idle 15 | 86 | broadSwing 71 | 600 | 0 | 20 |
| 25097 | 77 | fighting | 1 | idle 19 | 86 | broadSwing 75 | 600 | 0 | 20 |
| 25123 | 79 | fighting | 1 | idle 21 | 86 | broadSwing 77 | 600 | 0 | 20 |
| 25174 | 80 | fighting | 1 | idle 22 | 86 | broadSwing 78 | 600 | 0 | 20 |
| 25201 | 82 | fighting | 1 | idle 24 | 86 | broadSwing 80 | 600 | 0 | 20 |
| 25255 | 86 | fighting | 1 | idle 28 | 86 | broadSwing 84 | 600 | 0 | 20 |
| 25288 | 88 | fighting | 1 | idle 30 | 86 | broadSwing 86 | 600 | 0 | 20 |
| 25331 | 90 | fighting | 1 | idle 32 | 86 | broadSwing 88 | 600 | 0 | 20 |
| 25366 | 92 | fighting | 1 | idle 34 | 86 | broadSwing 90 | 600 | 0 | 20 |
| 25409 | 94 | fighting | 1 | idle 36 | 86 | broadSwing 92 | 600 | 0 | 20 |
| 25675 | 98 | fighting | 1 | idle 40 | 86 | idle | 600 | 0 | 20 |
| 25682 | 100 | fighting | 1 | idle 42 | 86 | idle 2 | 600 | 0 | 20 |
| 25733 | 102 | fighting | 1 | idle 44 | 86 | idle 4 | 600 | 0 | 20 |
| 25765 | 104 | fighting | 1 | idle 46 | 86 | idle 6 | 600 | 0 | 20 |
| 25806 | 108 | fighting | 1 | idle 50 | 86 | idle 10 | 600 | 0 | 20 |
| 25845 | 110 | fighting | 1 | idle 52 | 86 | idle 12 | 600 | 0 | 20 |
| 25893 | 112 | fighting | 1 | idle 54 | 86 | idle 14 | 600 | 0 | 20 |
| 25925 | 114 | fighting | 1 | idle 56 | 86 | idle 16 | 600 | 0 | 20 |
| 25970 | 118 | fighting | 1 | idle 60 | 86 | idle 20 | 600 | 0 | 20 |
| 26004 | 120 | fighting | 1 | idle 62 | 86 | idle 22 | 600 | 0 | 20 |
| 26049 | 122 | fighting | 1 | idle 64 | 86 | idle 24 | 600 | 0 | 20 |
| 26081 | 124 | fighting | 1 | idle 66 | 86 | idle 26 | 600 | 0 | 20 |
| 26126 | 126 | fighting | 1 | idle 68 | 86 | idle 28 | 600 | 0 | 20 |
