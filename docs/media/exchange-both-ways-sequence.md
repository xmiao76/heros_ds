# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T12:22:46.631Z at 1280×720, Chrome (real keyboard events).
Wall 28.01 s · simulated 23.93 s across 5 scene(s) at 60 Hz · rows 475

Notes: Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, centered plus wall-extreme withheld/inward-throw cases) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 3 | 4 | Title → Enter: real-key duel starts |
| 71 | 1 | Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen |
| 75 | 1 | ArrowRight down: Guan Yu approaches |
| 1545 | 46 | ArrowRight up: in attack range |
| 1620 | 49 | J tap: attack1 starts |
| 2921 | 74 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 4039 | 105 | attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition |
| 4045 | 107 | Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 4051 | 107 | S down: real depth sidestep |
| 4061 | 107 | Rolling Rush warning (locked lane) |
| 4585 | 144 | Rolling Rush charge starts |
| 5244 | 183 | Rolling Rush recovery starts (source clock continues forward) |
| 6101 | 226 | Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 226 |
| 6472 | 1 | Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590 |
| 6475 | 1 | ArrowLeft down: Guan Yu approaches from the right |
| 7001 | 33 | ArrowLeft up: in attack range |
| 7056 | 37 | J tap: left-facing attack1 starts |
| 7690 | 62 | left-facing attack1 contact: Lü Bu 600→594 |
| 8146 | 90 | left-facing attack1 finished: both recovered — no reset/reposition |
| 8150 | 90 | Mirrored Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 8153 | 90 | S down: real depth sidestep |
| 8156 | 90 | Mirrored Rolling Rush warning (locked lane) |
| 8783 | 127 | Mirrored Rolling Rush charge starts |
| 9436 | 165 | Mirrored Rolling Rush recovery starts |
| 10456 | 214 | Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 214 |
| 10849 | 1 | Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab |
| 11636 | 39 | Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand |
| 12108 | 70 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 12588 | 98 | Throw landing: −15 HP, x=256, gap 444 px (clear of Lü Bu) |
| 13896 | 165 | Guan Yu gets up at the landing spot, idle |
| 14183 | 2 | Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab |
| 15036 | 42 | Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand |
| 15941 | 98 | Mirrored throw landing: −15 HP, x=1044, gap 444 px |
| 17051 | 165 | Mirrored landing: Guan Yu gets up fully in frame |
| 17341 | 2 | Wall-trap grab scene (left extreme): Guan Yu 92, Lü Bu 212, both y=590 |
| 17345 | 2 | Left wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17814 | 30 | Left wall-trap result: HP 100, Guan Yu x=92, Lü Bu x=212 |
| 17874 | 1 | Mirrored wall-trap grab scene (right extreme): Guan Yu 1188, Lü Bu 1068, both y=590 |
| 17878 | 1 | Right wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 18335 | 29 | Right wall-trap result: HP 100, Guan Yu x=1188, Lü Bu x=1068 |
| 18399 | 1 | Extreme left-wall boss facing inward: Guan Yu 212, Lü Bu at wall x=92; force Grab |
| 18402 | 1 | Left wall throw allowed (accepted=true); hold at 296, landing 536 |
| 20136 | 97 | Left wall inward throw landing: x=536, gap 444 px, fully on-screen |
| 21475 | 165 | Left wall inward landing: Guan Yu gets up fully in frame |
| 21717 | 2 | Extreme right-wall boss facing inward: Guan Yu 1068, Lü Bu at wall x=1188; force Grab |
| 21723 | 2 | Right wall throw allowed (accepted=true); hold at 984, landing 744 |
| 23635 | 97 | Right wall inward throw landing: x=744, gap 444 px, fully on-screen |
| 24970 | 166 | Right wall inward landing: Guan Yu gets up fully in frame |
| 25204 | 2 | Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep |
| 25212 | 2 | Broad Swing warning; Guan Yu stays in the reachable zone |
| 26035 | 45 | Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward |
| 27548 | 102 | Broad Swing hit confirmation complete: HP 86 (single −14), recovery finished; no reset/reposition |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 42 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 2 |
| 81 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 129 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 163 | 4 | fighting | 1 | walk/walk 2 | 100 | idle 4 | 600 | 0 | 2 |
| 207 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 243 | 6 | fighting | 1 | walk/walk 4 | 100 | idle 6 | 600 | 0 | 2 |
| 287 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 323 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 2 |
| 366 | 10 | fighting | 1 | walk/walk 8 | 100 | idle 10 | 600 | 0 | 2 |
| 403 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 2 |
| 446 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 2 |
| 483 | 14 | fighting | 1 | walk/walk 12 | 100 | idle 14 | 600 | 0 | 2 |
| 524 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 2 |
| 575 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 2 |
| 653 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 3 |
| 683 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 3 |
| 731 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 767 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 3 |
| 809 | 24 | fighting | 1 | walk/walk 22 | 100 | idle 24 | 600 | 0 | 3 |
| 855 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 3 |
| 888 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 930 | 28 | fighting | 1 | walk/walk 26 | 100 | idle 28 | 600 | 0 | 3 |
| 965 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 3 |
| 1016 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 3 |
| 1042 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1095 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 3 |
| 1174 | 35 | fighting | 1 | walk/walk 33 | 100 | idle 35 | 600 | 0 | 4 |
| 1200 | 36 | fighting | 1 | walk/walk 34 | 100 | idle 36 | 600 | 0 | 4 |
| 1252 | 37 | fighting | 1 | walk/walk 35 | 100 | idle 37 | 600 | 0 | 4 |
| 1291 | 39 | fighting | 1 | walk/walk 37 | 100 | idle 39 | 600 | 0 | 4 |
| 1330 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1374 | 41 | fighting | 1 | walk/walk 39 | 100 | idle 41 | 600 | 0 | 4 |
| 1409 | 42 | fighting | 1 | walk/walk 40 | 100 | idle 42 | 600 | 0 | 4 |
| 1454 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1488 | 45 | fighting | 1 | walk/walk 43 | 100 | idle 45 | 600 | 0 | 4 |
| 1531 | 46 | fighting | 1 | walk/walk 44 | 100 | idle 46 | 600 | 0 | 4 |
| 1562 | 47 | fighting | 1 | idle | 100 | idle 47 | 600 | 0 | 4 |
| 1607 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1652 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1683 | 51 | fighting | 1 | idle 4 | 100 | idle 51 | 600 | 0 | 4 |
| 1912 | 53 | fighting | 1 | attack/attack1 1 | 100 | idle 53 | 600 | 0 | 5 |
| 1922 | 54 | fighting | 1 | attack/attack1 2 | 100 | idle 54 | 600 | 0 | 5 |
| 1968 | 55 | fighting | 1 | attack/attack1 3 | 100 | idle 55 | 600 | 0 | 5 |
| 2007 | 56 | fighting | 1 | attack/attack1 4 | 100 | idle 56 | 600 | 0 | 5 |
| 2048 | 58 | fighting | 1 | attack/attack1 6 | 100 | idle 58 | 600 | 0 | 5 |
| 2095 | 59 | fighting | 1 | attack/attack1 7 | 100 | idle 59 | 600 | 0 | 5 |
| 2126 | 60 | fighting | 1 | attack/attack1 8 | 100 | idle 60 | 600 | 0 | 5 |
| 2174 | 61 | fighting | 1 | attack/attack1 9 | 100 | idle 61 | 600 | 0 | 5 |
| 2206 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2243 | 64 | fighting | 1 | attack/attack1 12 | 100 | idle 64 | 600 | 0 | 5 |
| 2284 | 65 | fighting | 1 | attack/attack1 13 | 100 | idle 65 | 600 | 0 | 5 |
| 2337 | 66 | fighting | 1 | attack/attack1 14 | 100 | idle 66 | 600 | 0 | 5 |
| 2363 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2414 | 69 | fighting | 1 | attack/attack1 17 | 100 | idle 69 | 600 | 0 | 5 |
| 2441 | 70 | fighting | 1 | attack/attack1 18 | 100 | idle 70 | 600 | 0 | 5 |
| 2491 | 71 | fighting | 1 | attack/attack1 19 | 100 | idle 71 | 600 | 0 | 5 |
| 2916 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2921 | 74 | fighting | 1 | attack/attack1 22 | 100 | hit 2 | 594 | 1 | 6 |
| 2977 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 3003 | 77 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 6 |
| 3055 | 78 | fighting | 1 | attack/attack1 26 | 100 | hit 6 | 594 | 1 | 6 |
| 3081 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 3133 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 3176 | 82 | fighting | 1 | attack/attack1 30 | 100 | hit 10 | 594 | 1 | 6 |
| 3213 | 83 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 6 |
| 3253 | 84 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 6 |
| 3290 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3322 | 87 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 6 |
| 3367 | 88 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 6 |
| 3411 | 89 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 6 |
| 3446 | 90 | fighting | 1 | attack/attack1 38 | 100 | idle 2 | 594 | 1 | 6 |
| 3484 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3524 | 93 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 6 |
| 3575 | 94 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 6 |
| 3602 | 95 | fighting | 1 | attack/attack1 43 | 100 | idle 7 | 594 | 1 | 6 |
| 3655 | 97 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 6 |
| 3682 | 98 | fighting | 1 | attack/attack1 46 | 100 | idle 10 | 594 | 1 | 6 |
| 3733 | 99 | fighting | 1 | attack/attack1 47 | 100 | idle 11 | 594 | 1 | 6 |
| 3776 | 100 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 6 |
| 3812 | 101 | fighting | 1 | attack/attack1 49 | 100 | idle 13 | 594 | 1 | 6 |
| 4032 | 105 | fighting | 1 | idle 3 | 100 | idle 17 | 594 | 1 | 6 |
| 4041 | 107 | fighting | 1 | idle 5 | 100 | idle 19 | 594 | 1 | 6 |
| 4296 | 113 | fighting | 1 | walk/walk 5 | 100 | rushWindup 6 [rush] | 594 | 1 | 7 |
| 4321 | 116 | fighting | 1 | walk/walk 8 | 100 | rushWindup 9 [rush] | 594 | 1 | 7 |
| 4373 | 124 | fighting | 1 | walk/walk 16 | 100 | rushWindup 17 [rush] | 594 | 1 | 8 |
| 4403 | 128 | fighting | 1 | walk/walk 20 | 100 | rushWindup 21 [rush] | 594 | 1 | 8 |
| 4452 | 131 | fighting | 1 | walk/walk 23 | 100 | rushWindup 24 [rush] | 594 | 1 | 8 |
| 4486 | 135 | fighting | 1 | walk/walk 27 | 100 | rushWindup 28 [rush] | 594 | 1 | 8 |
| 4532 | 138 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 8 |
| 4564 | 141 | fighting | 1 | walk/walk 33 | 100 | rushWindup 34 [rush] | 594 | 1 | 9 |
| 4613 | 146 | fighting | 1 | walk/walk 38 | 100 | rushCharge 3 | 594 | 1 | 9 |
| 4642 | 148 | fighting | 1 | walk/walk 40 | 100 | rushCharge 5 | 594 | 1 | 9 |
| 4691 | 150 | fighting | 1 | walk/walk 42 | 100 | rushCharge 7 | 594 | 1 | 9 |
| 4728 | 154 | fighting | 1 | walk/walk 46 | 100 | rushCharge 11 | 594 | 1 | 9 |
| 4768 | 156 | fighting | 1 | walk/walk 48 | 100 | rushCharge 13 | 594 | 1 | 10 |
| 4976 | 161 | fighting | 1 | walk/walk 53 | 100 | rushCharge 18 | 594 | 1 | 10 |
| 5002 | 163 | fighting | 1 | walk/walk 55 | 100 | rushCharge 20 | 594 | 1 | 10 |
| 5057 | 169 | fighting | 1 | walk/walk 61 | 100 | rushCharge 26 | 594 | 1 | 10 |
| 5134 | 174 | fighting | 1 | walk/walk 66 | 100 | rushCharge 31 | 594 | 1 | 11 |
| 5176 | 177 | fighting | 1 | walk/walk 69 | 100 | rushCharge 34 | 594 | 1 | 11 |
| 5215 | 180 | fighting | 1 | walk/walk 72 | 100 | rushCharge 37 | 594 | 1 | 11 |
| 5241 | 183 | fighting | 1 | walk/walk 75 | 100 | rushRecover 1 | 594 | 1 | 11 |
| 5286 | 187 | fighting | 1 | walk/walk 79 | 100 | rushRecover 5 | 594 | 1 | 11 |
| 5327 | 189 | fighting | 1 | walk/walk 81 | 100 | rushRecover 7 | 594 | 1 | 12 |
| 5362 | 191 | fighting | 1 | walk/walk 83 | 100 | rushRecover 9 | 594 | 1 | 12 |
| 5405 | 193 | fighting | 1 | walk/walk 85 | 100 | rushRecover 11 | 594 | 1 | 12 |
| 5457 | 197 | fighting | 1 | walk/walk 89 | 100 | rushRecover 15 | 594 | 1 | 12 |
| 5482 | 199 | fighting | 1 | walk/walk 91 | 100 | rushRecover 17 | 594 | 1 | 12 |
| 5534 | 201 | fighting | 1 | walk/walk 93 | 100 | rushRecover 19 | 594 | 1 | 12 |
| 5562 | 203 | fighting | 1 | walk/walk 95 | 100 | rushRecover 21 | 594 | 1 | 12 |
| 5612 | 207 | fighting | 1 | walk/walk 99 | 100 | rushRecover 25 | 594 | 1 | 13 |
| 5689 | 211 | fighting | 1 | walk/walk 103 | 100 | rushRecover 29 | 594 | 1 | 13 |
| 5735 | 213 | fighting | 1 | walk/walk 105 | 100 | rushRecover 31 | 594 | 1 | 13 |
| 5768 | 215 | fighting | 1 | walk/walk 107 | 100 | rushRecover 33 | 594 | 1 | 13 |
| 5809 | 219 | fighting | 1 | walk/walk 111 | 100 | rushRecover 37 | 594 | 1 | 13 |
| 5846 | 221 | fighting | 1 | walk/walk 113 | 100 | rushRecover 39 | 594 | 1 | 14 |
| 6088 | 226 | fighting | 1 | walk/walk 118 | 100 | idle | 594 | 1 | 14 |
| 6132 | 229 | fighting | 1 | idle 2 | 100 | idle 3 | 594 | 1 | 14 |
| 6164 | 232 | fighting | 1 | idle 5 | 100 | idle 6 | 594 | 1 | 14 |
| 6204 | 238 | fighting | 1 | idle 11 | 100 | idle 12 | 594 | 1 | 14 |
| 6243 | 241 | fighting | 1 | idle 14 | 100 | idle 15 | 594 | 1 | 14 |
| 6288 | 244 | fighting | 1 | idle 17 | 100 | idle 18 | 594 | 1 | 14 |
| 6334 | 249 | fighting | 1 | idle 22 | 100 | idle 23 | 594 | 1 | 14 |
| 6367 | 252 | fighting | 1 | idle 25 | 100 | idle 26 | 594 | 0 | 14 |
| 6411 | 254 | fighting | 1 | idle 27 | 100 | idle 28 | 594 | 0 | 14 |
| 6441 | 256 | fighting | 1 | idle 29 | 100 | idle 30 | 594 | 0 | 14 |
| 6496 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 15 |
| 6529 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 15 |
| 6561 | 7 | fighting | 1 | walk/walk 5 | 100 | idle 7 | 600 | 0 | 15 |
| 6608 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 15 |
| 6644 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 15 |
| 6686 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 15 |
| 6724 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 15 |
| 6765 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 16 |
| 6816 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 16 |
| 6842 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 16 |
| 6894 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 16 |
| 6922 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 16 |
| 6972 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 16 |
| 7022 | 35 | fighting | 1 | idle 1 | 100 | idle 35 | 600 | 0 | 16 |
| 7087 | 39 | fighting | 1 | attack/attack1 | 100 | idle 39 | 600 | 0 | 17 |
| 7133 | 41 | fighting | 1 | attack/attack1 2 | 100 | idle 41 | 600 | 0 | 17 |
| 7168 | 43 | fighting | 1 | attack/attack1 4 | 100 | idle 43 | 600 | 0 | 17 |
| 7212 | 45 | fighting | 1 | attack/attack1 6 | 100 | idle 45 | 600 | 0 | 17 |
| 7245 | 47 | fighting | 1 | attack/attack1 8 | 100 | idle 47 | 600 | 0 | 17 |
| 7297 | 50 | fighting | 1 | attack/attack1 11 | 100 | idle 50 | 600 | 0 | 17 |
| 7324 | 52 | fighting | 1 | attack/attack1 13 | 100 | idle 52 | 600 | 0 | 17 |
| 7377 | 54 | fighting | 1 | attack/attack1 15 | 100 | idle 54 | 600 | 0 | 17 |
| 7403 | 56 | fighting | 1 | attack/attack1 17 | 100 | idle 56 | 600 | 0 | 17 |
| 7687 | 62 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 18 |
| 7732 | 64 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 18 |
| 7770 | 66 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 18 |
| 7806 | 70 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 18 |
| 7848 | 72 | fighting | 1 | attack/attack1 33 | 100 | hit 13 | 594 | 1 | 18 |
| 7888 | 74 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 18 |
| 7926 | 76 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 18 |
| 7966 | 78 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 18 |
| 8006 | 82 | fighting | 1 | attack/attack1 43 | 100 | idle 7 | 594 | 1 | 18 |
| 8045 | 84 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 18 |
| 8087 | 86 | fighting | 1 | attack/attack1 47 | 100 | idle 11 | 594 | 1 | 18 |
| 8126 | 88 | fighting | 1 | attack/attack1 49 | 100 | idle 13 | 594 | 1 | 18 |
| 8362 | 94 | fighting | 1 | walk/walk 3 | 100 | rushWindup 4 [rush] | 594 | 1 | 19 |
| 8416 | 100 | fighting | 1 | walk/walk 9 | 100 | rushWindup 10 [rush] | 594 | 1 | 19 |
| 8443 | 103 | fighting | 1 | walk/walk 12 | 100 | rushWindup 13 [rush] | 594 | 1 | 19 |
| 8496 | 106 | fighting | 1 | walk/walk 15 | 100 | rushWindup 16 [rush] | 594 | 1 | 19 |
| 8522 | 108 | fighting | 1 | walk/walk 17 | 100 | rushWindup 18 [rush] | 594 | 1 | 20 |
| 8574 | 114 | fighting | 1 | walk/walk 23 | 100 | rushWindup 24 [rush] | 594 | 1 | 20 |
| 8602 | 117 | fighting | 1 | walk/walk 26 | 100 | rushWindup 27 [rush] | 594 | 1 | 20 |
| 8652 | 119 | fighting | 1 | walk/walk 28 | 100 | rushWindup 29 [rush] | 594 | 1 | 20 |
| 8681 | 121 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 20 |
| 8729 | 125 | fighting | 1 | walk/walk 34 | 100 | rushWindup 35 [rush] | 594 | 1 | 20 |
| 8762 | 127 | fighting | 1 | walk/walk 36 | 100 | rushCharge 1 | 594 | 1 | 20 |
| 8813 | 129 | fighting | 1 | walk/walk 38 | 100 | rushCharge 3 | 594 | 1 | 20 |
| 8856 | 131 | fighting | 1 | walk/walk 40 | 100 | rushCharge 5 | 594 | 1 | 20 |
| 8892 | 133 | fighting | 1 | walk/walk 42 | 100 | rushCharge 7 | 594 | 1 | 20 |
| 8926 | 137 | fighting | 1 | walk/walk 46 | 100 | rushCharge 11 | 594 | 1 | 20 |
| 8969 | 139 | fighting | 1 | walk/walk 48 | 100 | rushCharge 13 | 594 | 1 | 20 |
| 9222 | 144 | fighting | 1 | walk/walk 53 | 100 | rushCharge 18 | 594 | 1 | 20 |
| 9249 | 147 | fighting | 1 | walk/walk 56 | 100 | rushCharge 21 | 594 | 1 | 20 |
| 9288 | 150 | fighting | 1 | walk/walk 59 | 100 | rushCharge 24 | 594 | 1 | 20 |
| 9329 | 156 | fighting | 1 | walk/walk 65 | 100 | rushCharge 30 | 594 | 1 | 20 |
| 9368 | 159 | fighting | 1 | walk/walk 68 | 100 | rushCharge 33 | 594 | 1 | 20 |
| 9408 | 162 | fighting | 1 | walk/walk 71 | 100 | rushCharge 36 | 594 | 1 | 20 |
| 9446 | 165 | fighting | 1 | walk/walk 74 | 100 | rushRecover | 594 | 1 | 20 |
| 9490 | 171 | fighting | 1 | walk/walk 80 | 100 | rushRecover 6 | 594 | 1 | 20 |
| 9524 | 173 | fighting | 1 | walk/walk 82 | 100 | rushRecover 8 | 594 | 1 | 20 |
| 9569 | 175 | fighting | 1 | walk/walk 84 | 100 | rushRecover 10 | 594 | 1 | 20 |
| 9604 | 177 | fighting | 1 | walk/walk 86 | 100 | rushRecover 12 | 594 | 1 | 20 |
| 9649 | 179 | fighting | 1 | walk/walk 88 | 100 | rushRecover 14 | 594 | 1 | 20 |
| 9684 | 181 | fighting | 1 | walk/walk 90 | 100 | rushRecover 16 | 594 | 1 | 20 |
| 9727 | 185 | fighting | 1 | walk/walk 94 | 100 | rushRecover 20 | 594 | 1 | 20 |
| 9764 | 187 | fighting | 1 | walk/walk 96 | 100 | rushRecover 22 | 594 | 1 | 20 |
| 9804 | 189 | fighting | 1 | walk/walk 98 | 100 | rushRecover 24 | 594 | 1 | 20 |
| 9856 | 193 | fighting | 1 | walk/walk 102 | 100 | rushRecover 28 | 594 | 1 | 20 |
| 9935 | 197 | fighting | 1 | walk/walk 106 | 100 | rushRecover 32 | 594 | 1 | 20 |
| 9962 | 199 | fighting | 1 | walk/walk 108 | 100 | rushRecover 34 | 594 | 1 | 20 |
| 10015 | 203 | fighting | 1 | walk/walk 112 | 100 | rushRecover 38 | 594 | 1 | 20 |
| 10230 | 207 | fighting | 1 | walk/walk 116 | 100 | rushRecover 42 | 594 | 1 | 20 |
| 10450 | 214 | fighting | 1 | walk/walk 123 | 100 | idle 5 | 594 | 1 | 20 |
| 10495 | 218 | fighting | 1 | idle 3 | 100 | idle 9 | 594 | 1 | 20 |
| 10527 | 221 | fighting | 1 | idle 6 | 100 | idle 12 | 594 | 1 | 20 |
| 10576 | 229 | fighting | 1 | idle 14 | 100 | idle 20 | 594 | 1 | 20 |
| 10641 | 236 | fighting | 1 | idle 21 | 100 | idle 27 | 594 | 1 | 20 |
| 10686 | 240 | fighting | 1 | idle 25 | 100 | idle 31 | 594 | 0 | 20 |
| 10733 | 243 | fighting | 1 | idle 28 | 100 | idle 34 | 594 | 0 | 20 |
| 10764 | 246 | fighting | 1 | idle 31 | 100 | idle 37 | 594 | 0 | 20 |
| 10805 | 250 | fighting | 1 | idle 35 | 100 | idle 41 | 594 | 0 | 20 |
| 10846 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 10881 | 3 | fighting | 1 | idle 3 | 100 | grabWindup 2 [grab] | 600 | 0 | 20 |
| 10933 | 5 | fighting | 1 | idle 5 | 100 | grabWindup 4 [grab] | 600 | 0 | 20 |
| 10967 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 11013 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 11052 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 11243 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 11296 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 11322 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 11375 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 11629 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 11652 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 11690 | 43 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 11730 | 50 | fighting | 1 | grabbed/grabbed 19 | 100 | grabHold 19 | 600 | 0 | 20 |
| 11768 | 53 | fighting | 1 | grabbed/grabbed 22 | 100 | grabHold 22 | 600 | 0 | 20 |
| 11812 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 12029 | 63 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 12084 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 12126 | 73 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 12164 | 76 | fighting | 1 | thrown/thrown 7 | 100 | throw 19 | 600 | 0 | 20 |
| 12216 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 12243 | 82 | fighting | 1 | thrown/thrown 13 | 100 | throw 25 | 600 | 0 | 20 |
| 12296 | 88 | fighting | 1 | thrown/thrown 19 | 100 | throw 31 | 600 | 0 | 20 |
| 12324 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 12582 | 96 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 12610 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 12641 | 101 | fighting | 1 | knockdown/knockdown 8 | 85 | throw 44 | 600 | 0 | 20 |
| 12904 | 107 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 12921 | 110 | fighting | 1 | knockdown/knockdown 17 | 85 | idle 7 | 600 | 0 | 20 |
| 12972 | 113 | fighting | 1 | knockdown/knockdown 20 | 85 | idle 10 | 600 | 0 | 20 |
| 13004 | 116 | fighting | 1 | knockdown/knockdown 23 | 85 | idle 13 | 600 | 0 | 20 |
| 13050 | 122 | fighting | 1 | knockdown/knockdown 29 | 85 | idle 19 | 600 | 0 | 20 |
| 13083 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 13130 | 126 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 13162 | 128 | fighting | 1 | getup/getup 3 | 85 | idle 25 | 600 | 0 | 20 |
| 13210 | 130 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 13248 | 134 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 13289 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 13327 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 13367 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 13413 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 13446 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 13497 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 13523 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 13578 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 13655 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 13681 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 13893 | 165 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 13924 | 167 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 13972 | 170 | fighting | 1 | idle 9 | 85 | idle 67 | 600 | 0 | 20 |
| 14004 | 173 | fighting | 1 | idle 12 | 85 | idle 70 | 600 | 0 | 20 |
| 14052 | 178 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 14084 | 181 | fighting | 1 | idle 20 | 85 | idle 78 | 600 | 0 | 20 |
| 14132 | 184 | fighting | 1 | idle 23 | 85 | idle 81 | 600 | 0 | 20 |
| 14163 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 14423 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 14450 | 10 | fighting | 1 | idle 10 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 14486 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 11 [grab] | 600 | 0 | 20 |
| 14725 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 14778 | 28 | fighting | 1 | idle 28 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 15006 | 37 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 15041 | 42 | fighting | 1 | grabbed/grabbed 10 | 100 | grabHold 10 | 600 | 0 | 20 |
| 15084 | 46 | fighting | 1 | grabbed/grabbed 14 | 100 | grabHold 14 | 600 | 0 | 20 |
| 15128 | 53 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 15171 | 57 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 15396 | 64 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 15448 | 68 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 15482 | 72 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 15529 | 78 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 15562 | 81 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 15608 | 84 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 15641 | 87 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 15686 | 90 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 15930 | 95 | fighting | 1 | knockdown/knockdown 1 | 85 | throw 37 | 600 | 0 | 20 |
| 15967 | 101 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 16199 | 108 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 16244 | 116 | fighting | 1 | knockdown/knockdown 22 | 85 | idle 12 | 600 | 0 | 20 |
| 16285 | 120 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 16333 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 16365 | 127 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 16409 | 134 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 16441 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 16492 | 140 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 16524 | 142 | fighting | 1 | getup/getup 16 | 85 | idle 38 | 600 | 0 | 20 |
| 16570 | 144 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 16602 | 146 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 16653 | 150 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 16694 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 16733 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 16768 | 158 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 16810 | 160 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 17049 | 165 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 17092 | 168 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 17124 | 171 | fighting | 1 | idle 9 | 85 | idle 67 | 600 | 0 | 20 |
| 17163 | 177 | fighting | 1 | idle 15 | 85 | idle 73 | 600 | 0 | 20 |
| 17202 | 180 | fighting | 1 | idle 18 | 85 | idle 76 | 600 | 0 | 20 |
| 17248 | 182 | fighting | 1 | idle 20 | 85 | idle 78 | 600 | 0 | 20 |
| 17293 | 188 | fighting | 1 | idle 26 | 85 | idle 84 | 600 | 0 | 20 |
| 17325 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 17372 | 4 | fighting | 1 | idle 4 | 100 | idle 4 | 600 | 0 | 20 |
| 17404 | 6 | fighting | 1 | idle 6 | 100 | idle 6 | 600 | 0 | 20 |
| 17450 | 8 | fighting | 1 | idle 8 | 100 | idle 8 | 600 | 0 | 20 |
| 17482 | 10 | fighting | 1 | idle 10 | 100 | idle 10 | 600 | 0 | 20 |
| 17529 | 14 | fighting | 1 | idle 14 | 100 | idle 14 | 600 | 0 | 20 |
| 17567 | 16 | fighting | 1 | idle 16 | 100 | idle 16 | 600 | 0 | 20 |
| 17607 | 18 | fighting | 1 | idle 18 | 100 | idle 18 | 600 | 0 | 20 |
| 17651 | 22 | fighting | 1 | idle 22 | 100 | idle 22 | 600 | 0 | 20 |
| 17685 | 24 | fighting | 1 | idle 24 | 100 | idle 24 | 600 | 0 | 20 |
| 17732 | 26 | fighting | 1 | idle 26 | 100 | idle 26 | 600 | 0 | 20 |
| 17764 | 28 | fighting | 1 | idle 28 | 100 | idle 28 | 600 | 0 | 20 |
| 17811 | 30 | fighting | 1 | idle 30 | 100 | idle 30 | 600 | 0 | 20 |
| 17846 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 17882 | 3 | fighting | 1 | idle 3 | 100 | idle 3 | 600 | 0 | 20 |
| 17922 | 5 | fighting | 1 | idle 5 | 100 | idle 5 | 600 | 0 | 20 |
| 17969 | 7 | fighting | 1 | idle 7 | 100 | idle 7 | 600 | 0 | 20 |
| 18012 | 11 | fighting | 1 | idle 11 | 100 | idle 11 | 600 | 0 | 20 |
| 18045 | 13 | fighting | 1 | idle 13 | 100 | idle 13 | 600 | 0 | 20 |
| 18087 | 15 | fighting | 1 | idle 15 | 100 | idle 15 | 600 | 0 | 20 |
| 18124 | 17 | fighting | 1 | idle 17 | 100 | idle 17 | 600 | 0 | 20 |
| 18171 | 19 | fighting | 1 | idle 19 | 100 | idle 19 | 600 | 0 | 20 |
| 18203 | 21 | fighting | 1 | idle 21 | 100 | idle 21 | 600 | 0 | 20 |
| 18251 | 25 | fighting | 1 | idle 25 | 100 | idle 25 | 600 | 0 | 20 |
| 18283 | 27 | fighting | 1 | idle 27 | 100 | idle 27 | 600 | 0 | 20 |
| 18331 | 29 | fighting | 1 | idle 29 | 100 | idle 29 | 600 | 0 | 20 |
| 18369 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 18401 | 1 | fighting | 1 | idle 1 | 100 | grabWindup [grab] | 600 | 0 | 20 |
| 18607 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 18655 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 18681 | 12 | fighting | 1 | idle 12 | 100 | grabWindup 11 [grab] | 600 | 0 | 20 |
| 18905 | 19 | fighting | 1 | idle 19 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 18931 | 23 | fighting | 1 | idle 23 | 100 | grabWindup 22 [grab] | 600 | 0 | 20 |
| 18963 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 19206 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 19251 | 41 | fighting | 1 | grabbed/grabbed 10 | 100 | grabHold 10 | 600 | 0 | 20 |
| 19284 | 45 | fighting | 1 | grabbed/grabbed 14 | 100 | grabHold 14 | 600 | 0 | 20 |
| 19335 | 52 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 19375 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 19581 | 63 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 19607 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 19650 | 73 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 19686 | 76 | fighting | 1 | thrown/thrown 7 | 100 | throw 19 | 600 | 0 | 20 |
| 19733 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 19764 | 81 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 19816 | 87 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 19896 | 92 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 20131 | 97 | fighting | 1 | knockdown/knockdown 4 | 85 | throw 40 | 600 | 0 | 20 |
| 20173 | 102 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 20434 | 105 | fighting | 1 | knockdown/knockdown 12 | 85 | idle 2 | 600 | 0 | 20 |
| 20455 | 108 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 20484 | 111 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 20533 | 117 | fighting | 1 | knockdown/knockdown 24 | 85 | idle 14 | 600 | 0 | 20 |
| 20566 | 120 | fighting | 1 | knockdown/knockdown 27 | 85 | idle 17 | 600 | 0 | 20 |
| 20615 | 123 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 20647 | 125 | fighting | 1 | getup/getup | 85 | idle 22 | 600 | 0 | 20 |
| 20695 | 127 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 20726 | 129 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 20769 | 133 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 20805 | 135 | fighting | 1 | getup/getup 10 | 85 | idle 32 | 600 | 0 | 20 |
| 20848 | 137 | fighting | 1 | getup/getup 12 | 85 | idle 34 | 600 | 0 | 20 |
| 20885 | 139 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 20925 | 141 | fighting | 1 | getup/getup 16 | 85 | idle 38 | 600 | 0 | 20 |
| 20977 | 145 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 21002 | 147 | fighting | 1 | getup/getup 22 | 85 | idle 44 | 600 | 0 | 20 |
| 21054 | 149 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 21081 | 151 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 21133 | 155 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 21167 | 157 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 21210 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 21246 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 21472 | 165 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 21483 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 21530 | 171 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 21562 | 174 | fighting | 1 | idle 13 | 85 | idle 71 | 600 | 0 | 20 |
| 21609 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 21641 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 21680 | 186 | fighting | 1 | idle 25 | 85 | idle 83 | 600 | 0 | 20 |
| 21721 | 2 | fighting | 1 | idle 2 | 100 | grabWindup [grab] | 600 | 0 | 20 |
| 21966 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 22006 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 22260 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 19 [grab] | 600 | 0 | 20 |
| 22286 | 25 | fighting | 1 | idle 25 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 22575 | 33 | fighting | 1 | grabbed/grabbed 1 | 100 | grabHold 1 | 600 | 0 | 20 |
| 22604 | 41 | fighting | 1 | grabbed/grabbed 9 | 100 | grabHold 9 | 600 | 0 | 20 |
| 22655 | 44 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 22680 | 47 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 22733 | 52 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 22773 | 54 | fighting | 1 | grabbed/grabbed 22 | 100 | grabHold 22 | 600 | 0 | 20 |
| 22809 | 56 | fighting | 1 | grabbed/grabbed 24 | 100 | grabHold 24 | 600 | 0 | 20 |
| 23030 | 61 | fighting | 1 | grabbed/grabbed 29 | 100 | throw 3 | 600 | 0 | 20 |
| 23057 | 64 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 23085 | 67 | fighting | 1 | grabbed/grabbed 35 | 100 | throw 9 | 600 | 0 | 20 |
| 23136 | 70 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 23164 | 73 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 23217 | 79 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 23296 | 85 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 23323 | 88 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 23375 | 90 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 23401 | 92 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 23628 | 97 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 23643 | 100 | fighting | 1 | knockdown/knockdown 6 | 85 | throw 42 | 600 | 0 | 20 |
| 23686 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 23941 | 108 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 24003 | 114 | fighting | 1 | knockdown/knockdown 20 | 85 | idle 10 | 600 | 0 | 20 |
| 24052 | 117 | fighting | 1 | knockdown/knockdown 23 | 85 | idle 13 | 600 | 0 | 20 |
| 24084 | 120 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 24131 | 123 | fighting | 1 | knockdown/knockdown 29 | 85 | idle 19 | 600 | 0 | 20 |
| 24162 | 125 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 24200 | 129 | fighting | 1 | getup/getup 3 | 85 | idle 25 | 600 | 0 | 20 |
| 24241 | 131 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 24294 | 133 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 24332 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 24372 | 139 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 24415 | 141 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 24450 | 143 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 24492 | 145 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 24530 | 149 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 24564 | 151 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 24608 | 153 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 24652 | 155 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 24687 | 157 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 24728 | 161 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 24966 | 166 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 25014 | 169 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 25046 | 172 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 25091 | 178 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 25125 | 181 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 25172 | 184 | fighting | 1 | idle 22 | 85 | idle 80 | 600 | 0 | 20 |
| 25202 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 25430 | 9 | fighting | 1 | idle 9 | 100 | broadSwing 7 [broadSwing] | 600 | 0 | 20 |
| 25456 | 12 | fighting | 1 | idle 12 | 100 | broadSwing 10 [broadSwing] | 600 | 0 | 20 |
| 25534 | 18 | fighting | 1 | idle 18 | 100 | broadSwing 16 [broadSwing] | 600 | 0 | 20 |
| 25561 | 21 | fighting | 1 | idle 21 | 100 | broadSwing 19 [broadSwing] | 600 | 0 | 20 |
| 25612 | 24 | fighting | 1 | idle 24 | 100 | broadSwing 22 [broadSwing] | 600 | 0 | 20 |
| 25649 | 27 | fighting | 1 | idle 27 | 100 | broadSwing 25 [broadSwing] | 600 | 0 | 20 |
| 25692 | 33 | fighting | 1 | idle 33 | 100 | broadSwing 31 [broadSwing] | 600 | 0 | 20 |
| 25727 | 36 | fighting | 1 | idle 36 | 100 | broadSwing 34 [broadSwing] | 600 | 0 | 20 |
| 25771 | 38 | fighting | 1 | idle 38 | 100 | broadSwing 36 [broadSwing] | 600 | 0 | 20 |
| 25806 | 40 | fighting | 1 | idle 40 | 100 | broadSwing 38 [broadSwing] | 600 | 0 | 20 |
| 26032 | 45 | fighting | 1 | hit/hit 3 | 86 | broadSwing 43 [broadSwing] | 600 | 0 | 20 |
| 26091 | 51 | fighting | 1 | hit/hit 9 | 86 | broadSwing 49 | 600 | 0 | 20 |
| 26529 | 57 | fighting | 1 | hit/hit 15 | 86 | broadSwing 55 | 600 | 0 | 20 |
| 26779 | 63 | fighting | 1 | idle 5 | 86 | broadSwing 61 | 600 | 0 | 20 |
| 26854 | 69 | fighting | 1 | idle 11 | 86 | broadSwing 67 | 600 | 0 | 20 |
| 26884 | 72 | fighting | 1 | idle 14 | 86 | broadSwing 70 | 600 | 0 | 20 |
| 26936 | 74 | fighting | 1 | idle 16 | 86 | broadSwing 72 | 600 | 0 | 20 |
| 26962 | 76 | fighting | 1 | idle 18 | 86 | broadSwing 74 | 600 | 0 | 20 |
| 27014 | 80 | fighting | 1 | idle 22 | 86 | broadSwing 78 | 600 | 0 | 20 |
| 27041 | 82 | fighting | 1 | idle 24 | 86 | broadSwing 80 | 600 | 0 | 20 |
| 27093 | 84 | fighting | 1 | idle 26 | 86 | broadSwing 82 | 600 | 0 | 20 |
| 27121 | 86 | fighting | 1 | idle 28 | 86 | broadSwing 84 | 600 | 0 | 20 |
| 27172 | 90 | fighting | 1 | idle 32 | 86 | broadSwing 88 | 600 | 0 | 20 |
| 27201 | 92 | fighting | 1 | idle 34 | 86 | broadSwing 90 | 600 | 0 | 20 |
| 27250 | 94 | fighting | 1 | idle 36 | 86 | broadSwing 92 | 600 | 0 | 20 |
| 27282 | 95 | fighting | 1 | idle 37 | 86 | broadSwing 93 | 600 | 0 | 20 |
| 27329 | 97 | fighting | 1 | idle 39 | 86 | broadSwing 95 | 600 | 0 | 20 |
| 27542 | 102 | fighting | 1 | idle 44 | 86 | idle 4 | 600 | 0 | 20 |
| 27563 | 105 | fighting | 1 | idle 47 | 86 | idle 7 | 600 | 0 | 20 |
| 27616 | 108 | fighting | 1 | idle 50 | 86 | idle 10 | 600 | 0 | 20 |
| 27648 | 111 | fighting | 1 | idle 53 | 86 | idle 13 | 600 | 0 | 20 |
| 27694 | 117 | fighting | 1 | idle 59 | 86 | idle 19 | 600 | 0 | 20 |
| 27728 | 120 | fighting | 1 | idle 62 | 86 | idle 22 | 600 | 0 | 20 |
| 27762 | 123 | fighting | 1 | idle 65 | 86 | idle 25 | 600 | 0 | 20 |
| 27804 | 126 | fighting | 1 | idle 68 | 86 | idle 28 | 600 | 0 | 20 |
| 27851 | 129 | fighting | 1 | idle 71 | 86 | idle 31 | 600 | 0 | 20 |
| 27882 | 131 | fighting | 1 | idle 73 | 86 | idle 33 | 600 | 0 | 20 |
| 27926 | 135 | fighting | 1 | idle 77 | 86 | idle 37 | 600 | 0 | 20 |
| 27962 | 137 | fighting | 1 | idle 79 | 86 | idle 39 | 600 | 0 | 20 |
| 28010 | 139 | fighting | 1 | idle 81 | 86 | idle 41 | 600 | 0 | 20 |
