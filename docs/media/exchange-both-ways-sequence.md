# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T18:30:14.822Z at 1280×720, Chrome (real keyboard events).
Wall 25.96 s · simulated 23.52 s across 5 scene(s) at 60 Hz · rows 495

Notes: Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, centered plus wall-extreme withheld/inward-throw cases) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 9 | 4 | Title → Enter: real-key duel starts |
| 63 | 1 | Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen |
| 67 | 1 | ArrowRight down: Guan Yu approaches |
| 1487 | 46 | ArrowRight up: in attack range |
| 1568 | 49 | J tap: attack1 starts |
| 2750 | 75 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 3674 | 105 | attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition |
| 3678 | 105 | Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 3827 | 107 | S down: real depth sidestep |
| 3836 | 110 | Rolling Rush warning (locked lane) |
| 4187 | 141 | Rolling Rush charge starts |
| 4847 | 181 | Rolling Rush recovery starts (source clock continues forward) |
| 5887 | 229 | Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 229 |
| 6278 | 1 | Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590 |
| 6281 | 1 | ArrowLeft down: Guan Yu approaches from the right |
| 6828 | 33 | ArrowLeft up: in attack range |
| 6873 | 37 | J tap: left-facing attack1 starts |
| 7554 | 65 | left-facing attack1 contact: Lü Bu 600→594 |
| 7945 | 94 | left-facing attack1 finished: both recovered — no reset/reposition |
| 7949 | 94 | Mirrored Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 7952 | 94 | S down: real depth sidestep |
| 7956 | 94 | Mirrored Rolling Rush warning (locked lane) |
| 8454 | 131 | Mirrored Rolling Rush charge starts |
| 9098 | 170 | Mirrored Rolling Rush recovery starts |
| 9933 | 217 | Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 214 |
| 10328 | 1 | Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab |
| 11076 | 39 | Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand |
| 11534 | 70 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 12032 | 98 | Throw landing: −15 HP, x=256, gap 444 px (clear of Lü Bu) |
| 13105 | 163 | Guan Yu gets up at the landing spot, idle |
| 13393 | 2 | Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab |
| 14123 | 40 | Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand |
| 15051 | 96 | Mirrored throw landing: −15 HP, x=1044, gap 444 px |
| 16199 | 166 | Mirrored landing: Guan Yu gets up fully in frame |
| 16489 | 2 | Wall-trap grab scene (left extreme): Guan Yu 92, Lü Bu 212, both y=590 |
| 16491 | 2 | Left wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 16953 | 30 | Left wall-trap result: HP 100, Guan Yu x=92, Lü Bu x=212 |
| 16985 | 1 | Mirrored wall-trap grab scene (right extreme): Guan Yu 1188, Lü Bu 1068, both y=590 |
| 16987 | 1 | Right wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17456 | 30 | Right wall-trap result: HP 100, Guan Yu x=1188, Lü Bu x=1068 |
| 17488 | 1 | Extreme left-wall boss facing inward: Guan Yu 212, Lü Bu at wall x=92; force Grab |
| 17490 | 1 | Left wall throw allowed (accepted=true); hold at 296, landing 536 |
| 19141 | 96 | Left wall inward throw landing: x=536, gap 444 px, fully on-screen |
| 20277 | 163 | Left wall inward landing: Guan Yu gets up fully in frame |
| 20521 | 2 | Extreme right-wall boss facing inward: Guan Yu 1068, Lü Bu at wall x=1188; force Grab |
| 20523 | 2 | Right wall throw allowed (accepted=true); hold at 984, landing 744 |
| 22148 | 96 | Right wall inward throw landing: x=744, gap 444 px, fully on-screen |
| 23298 | 165 | Right wall inward landing: Guan Yu gets up fully in frame |
| 23541 | 2 | Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep |
| 23547 | 2 | Broad Swing warning; Guan Yu stays in the reachable zone |
| 24331 | 44 | Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward |
| 25530 | 101 | Broad Swing hit confirmation complete: HP 86 (single −14), recovery finished; no reset/reposition |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 58 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 2 |
| 96 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 123 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 175 | 4 | fighting | 1 | walk/walk 2 | 100 | idle 4 | 600 | 0 | 2 |
| 201 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 253 | 7 | fighting | 1 | walk/walk 5 | 100 | idle 7 | 600 | 0 | 2 |
| 289 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 331 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 2 |
| 369 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 2 |
| 409 | 12 | fighting | 1 | walk/walk 10 | 100 | idle 12 | 600 | 0 | 2 |
| 452 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 2 |
| 489 | 14 | fighting | 1 | walk/walk 12 | 100 | idle 14 | 600 | 0 | 2 |
| 525 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 2 |
| 568 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 2 |
| 612 | 18 | fighting | 1 | walk/walk 16 | 100 | idle 18 | 600 | 0 | 3 |
| 644 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 3 |
| 695 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 721 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 3 |
| 773 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 3 |
| 802 | 24 | fighting | 1 | walk/walk 22 | 100 | idle 24 | 600 | 0 | 3 |
| 851 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 882 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 3 |
| 931 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 3 |
| 963 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 3 |
| 1009 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1041 | 32 | fighting | 1 | walk/walk 30 | 100 | idle 32 | 600 | 0 | 3 |
| 1088 | 34 | fighting | 1 | walk/walk 32 | 100 | idle 34 | 600 | 0 | 4 |
| 1134 | 35 | fighting | 1 | walk/walk 33 | 100 | idle 35 | 600 | 0 | 4 |
| 1167 | 36 | fighting | 1 | walk/walk 34 | 100 | idle 36 | 600 | 0 | 4 |
| 1209 | 37 | fighting | 1 | walk/walk 35 | 100 | idle 37 | 600 | 0 | 4 |
| 1244 | 39 | fighting | 1 | walk/walk 37 | 100 | idle 39 | 600 | 0 | 4 |
| 1297 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1324 | 41 | fighting | 1 | walk/walk 39 | 100 | idle 41 | 600 | 0 | 4 |
| 1377 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1403 | 44 | fighting | 1 | walk/walk 42 | 100 | idle 44 | 600 | 0 | 4 |
| 1455 | 45 | fighting | 1 | walk/walk 43 | 100 | idle 45 | 600 | 0 | 4 |
| 1481 | 46 | fighting | 1 | walk/walk 44 | 100 | idle 46 | 600 | 0 | 4 |
| 1527 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1563 | 49 | fighting | 1 | idle 2 | 100 | idle 49 | 600 | 0 | 4 |
| 1611 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1851 | 52 | fighting | 1 | attack/attack1 | 100 | idle 52 | 600 | 0 | 5 |
| 1881 | 54 | fighting | 1 | attack/attack1 2 | 100 | idle 54 | 600 | 0 | 5 |
| 1932 | 56 | fighting | 1 | attack/attack1 4 | 100 | idle 56 | 600 | 0 | 5 |
| 2013 | 58 | fighting | 1 | attack/attack1 6 | 100 | idle 58 | 600 | 0 | 5 |
| 2040 | 59 | fighting | 1 | attack/attack1 7 | 100 | idle 59 | 600 | 0 | 5 |
| 2093 | 61 | fighting | 1 | attack/attack1 9 | 100 | idle 61 | 600 | 0 | 5 |
| 2122 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2175 | 63 | fighting | 1 | attack/attack1 11 | 100 | idle 63 | 600 | 0 | 5 |
| 2202 | 64 | fighting | 1 | attack/attack1 12 | 100 | idle 64 | 600 | 0 | 5 |
| 2254 | 66 | fighting | 1 | attack/attack1 14 | 100 | idle 66 | 600 | 0 | 5 |
| 2280 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2332 | 68 | fighting | 1 | attack/attack1 16 | 100 | idle 68 | 600 | 0 | 5 |
| 2361 | 69 | fighting | 1 | attack/attack1 17 | 100 | idle 69 | 600 | 0 | 5 |
| 2411 | 71 | fighting | 1 | attack/attack1 19 | 100 | idle 71 | 600 | 0 | 5 |
| 2740 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2776 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 2809 | 77 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 6 |
| 2849 | 78 | fighting | 1 | attack/attack1 26 | 100 | hit 6 | 594 | 1 | 6 |
| 2888 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 2931 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 2967 | 82 | fighting | 1 | attack/attack1 30 | 100 | hit 10 | 594 | 1 | 6 |
| 3010 | 83 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 6 |
| 3044 | 84 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 6 |
| 3097 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3124 | 87 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 6 |
| 3176 | 88 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 6 |
| 3203 | 89 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 6 |
| 3255 | 91 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 6 |
| 3281 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3332 | 93 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 6 |
| 3369 | 96 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 6 |
| 3410 | 97 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 6 |
| 3455 | 98 | fighting | 1 | attack/attack1 46 | 100 | idle 10 | 594 | 1 | 6 |
| 3488 | 99 | fighting | 1 | attack/attack1 47 | 100 | idle 11 | 594 | 1 | 6 |
| 3668 | 102 | fighting | 1 | idle | 100 | idle 14 | 594 | 1 | 6 |
| 3831 | 110 | fighting | 1 | walk/walk 4 | 100 | rushWindup 5 [rush] | 594 | 1 | 7 |
| 3843 | 113 | fighting | 1 | walk/walk 7 | 100 | rushWindup 8 [rush] | 594 | 1 | 7 |
| 3886 | 116 | fighting | 1 | walk/walk 10 | 100 | rushWindup 11 [rush] | 594 | 1 | 7 |
| 3923 | 119 | fighting | 1 | walk/walk 13 | 100 | rushWindup 14 [rush] | 594 | 1 | 7 |
| 3975 | 125 | fighting | 1 | walk/walk 19 | 100 | rushWindup 20 [rush] | 594 | 1 | 8 |
| 4001 | 128 | fighting | 1 | walk/walk 22 | 100 | rushWindup 23 [rush] | 594 | 1 | 8 |
| 4054 | 131 | fighting | 1 | walk/walk 25 | 100 | rushWindup 26 [rush] | 594 | 1 | 8 |
| 4087 | 136 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 8 |
| 4132 | 137 | fighting | 1 | walk/walk 31 | 100 | rushWindup 32 [rush] | 594 | 1 | 8 |
| 4172 | 139 | fighting | 1 | walk/walk 33 | 100 | rushWindup 34 [rush] | 594 | 1 | 9 |
| 4204 | 141 | fighting | 1 | walk/walk 35 | 100 | rushCharge | 594 | 1 | 9 |
| 4246 | 145 | fighting | 1 | walk/walk 39 | 100 | rushCharge 4 | 594 | 1 | 9 |
| 4297 | 147 | fighting | 1 | walk/walk 41 | 100 | rushCharge 6 | 594 | 1 | 9 |
| 4323 | 149 | fighting | 1 | walk/walk 43 | 100 | rushCharge 8 | 594 | 1 | 9 |
| 4376 | 152 | fighting | 1 | walk/walk 46 | 100 | rushCharge 11 | 594 | 1 | 9 |
| 4403 | 154 | fighting | 1 | walk/walk 48 | 100 | rushCharge 13 | 594 | 1 | 10 |
| 4581 | 159 | fighting | 1 | walk/walk 53 | 100 | rushCharge 18 | 594 | 1 | 10 |
| 4607 | 161 | fighting | 1 | walk/walk 55 | 100 | rushCharge 20 | 594 | 1 | 10 |
| 4650 | 166 | fighting | 1 | walk/walk 60 | 100 | rushCharge 25 | 594 | 1 | 10 |
| 4687 | 168 | fighting | 1 | walk/walk 62 | 100 | rushCharge 27 | 594 | 1 | 10 |
| 4729 | 171 | fighting | 1 | walk/walk 65 | 100 | rushCharge 30 | 594 | 1 | 11 |
| 4765 | 173 | fighting | 1 | walk/walk 67 | 100 | rushCharge 32 | 594 | 1 | 11 |
| 4806 | 178 | fighting | 1 | walk/walk 72 | 100 | rushCharge 37 | 594 | 1 | 11 |
| 4844 | 181 | fighting | 1 | walk/walk 75 | 100 | rushRecover 1 | 594 | 1 | 11 |
| 4886 | 182 | fighting | 1 | walk/walk 76 | 100 | rushRecover 2 | 594 | 1 | 11 |
| 4932 | 186 | fighting | 1 | walk/walk 80 | 100 | rushRecover 6 | 594 | 1 | 12 |
| 4962 | 188 | fighting | 1 | walk/walk 82 | 100 | rushRecover 8 | 594 | 1 | 12 |
| 5011 | 190 | fighting | 1 | walk/walk 84 | 100 | rushRecover 10 | 594 | 1 | 12 |
| 5044 | 192 | fighting | 1 | walk/walk 86 | 100 | rushRecover 12 | 594 | 1 | 12 |
| 5092 | 196 | fighting | 1 | walk/walk 90 | 100 | rushRecover 16 | 594 | 1 | 12 |
| 5124 | 197 | fighting | 1 | walk/walk 91 | 100 | rushRecover 17 | 594 | 1 | 12 |
| 5170 | 199 | fighting | 1 | walk/walk 93 | 100 | rushRecover 19 | 594 | 1 | 12 |
| 5203 | 201 | fighting | 1 | walk/walk 95 | 100 | rushRecover 21 | 594 | 1 | 12 |
| 5249 | 205 | fighting | 1 | walk/walk 99 | 100 | rushRecover 25 | 594 | 1 | 13 |
| 5283 | 207 | fighting | 1 | walk/walk 101 | 100 | rushRecover 27 | 594 | 1 | 13 |
| 5327 | 209 | fighting | 1 | walk/walk 103 | 100 | rushRecover 29 | 594 | 1 | 13 |
| 5363 | 211 | fighting | 1 | walk/walk 105 | 100 | rushRecover 31 | 594 | 1 | 13 |
| 5405 | 214 | fighting | 1 | walk/walk 108 | 100 | rushRecover 34 | 594 | 1 | 13 |
| 5457 | 216 | fighting | 1 | walk/walk 110 | 100 | rushRecover 36 | 594 | 1 | 13 |
| 5483 | 218 | fighting | 1 | walk/walk 112 | 100 | rushRecover 38 | 594 | 1 | 14 |
| 5659 | 223 | fighting | 1 | walk/walk 117 | 100 | rushRecover 43 | 594 | 1 | 14 |
| 5879 | 229 | fighting | 1 | walk/walk 123 | 100 | idle 5 | 594 | 1 | 14 |
| 5928 | 232 | fighting | 1 | idle 2 | 100 | idle 8 | 594 | 1 | 14 |
| 5962 | 239 | fighting | 1 | idle 9 | 100 | idle 15 | 594 | 1 | 14 |
| 6007 | 243 | fighting | 1 | idle 13 | 100 | idle 19 | 594 | 1 | 14 |
| 6054 | 247 | fighting | 1 | idle 17 | 100 | idle 23 | 594 | 1 | 14 |
| 6085 | 250 | fighting | 1 | idle 20 | 100 | idle 26 | 594 | 1 | 14 |
| 6132 | 257 | fighting | 1 | idle 27 | 100 | idle 33 | 594 | 0 | 14 |
| 6164 | 259 | fighting | 1 | idle 29 | 100 | idle 35 | 594 | 0 | 14 |
| 6211 | 261 | fighting | 1 | idle 31 | 100 | idle 37 | 594 | 0 | 14 |
| 6244 | 265 | fighting | 1 | idle 35 | 100 | idle 41 | 594 | 0 | 14 |
| 6306 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 15 |
| 6361 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 15 |
| 6413 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 15 |
| 6448 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 15 |
| 6491 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 15 |
| 6524 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 15 |
| 6568 | 18 | fighting | 1 | walk/walk 16 | 100 | idle 18 | 600 | 0 | 16 |
| 6603 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 16 |
| 6644 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 16 |
| 6695 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 16 |
| 6721 | 28 | fighting | 1 | walk/walk 26 | 100 | idle 28 | 600 | 0 | 16 |
| 6774 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 16 |
| 6805 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 16 |
| 6849 | 35 | fighting | 1 | idle 1 | 100 | idle 35 | 600 | 0 | 16 |
| 6902 | 39 | fighting | 1 | attack/attack1 | 100 | idle 39 | 600 | 0 | 17 |
| 6962 | 43 | fighting | 1 | attack/attack1 4 | 100 | idle 43 | 600 | 0 | 17 |
| 7007 | 44 | fighting | 1 | attack/attack1 5 | 100 | idle 44 | 600 | 0 | 17 |
| 7040 | 46 | fighting | 1 | attack/attack1 7 | 100 | idle 46 | 600 | 0 | 17 |
| 7084 | 48 | fighting | 1 | attack/attack1 9 | 100 | idle 48 | 600 | 0 | 17 |
| 7135 | 52 | fighting | 1 | attack/attack1 13 | 100 | idle 52 | 600 | 0 | 17 |
| 7161 | 54 | fighting | 1 | attack/attack1 15 | 100 | idle 54 | 600 | 0 | 17 |
| 7213 | 58 | fighting | 1 | attack/attack1 19 | 100 | idle 58 | 600 | 0 | 17 |
| 7394 | 59 | fighting | 1 | attack/attack1 20 | 100 | hit | 594 | 1 | 18 |
| 7553 | 65 | fighting | 1 | attack/attack1 26 | 100 | hit 6 | 594 | 1 | 18 |
| 7562 | 68 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 18 |
| 7608 | 71 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 18 |
| 7650 | 78 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 18 |
| 7686 | 81 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 18 |
| 7731 | 84 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 18 |
| 7765 | 87 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 18 |
| 7941 | 94 | fighting | 1 | idle 5 | 100 | idle 19 | 594 | 1 | 18 |
| 8117 | 100 | fighting | 1 | walk/walk 5 | 100 | rushWindup 6 [rush] | 594 | 1 | 19 |
| 8124 | 103 | fighting | 1 | walk/walk 8 | 100 | rushWindup 9 [rush] | 594 | 1 | 19 |
| 8169 | 106 | fighting | 1 | walk/walk 11 | 100 | rushWindup 12 [rush] | 594 | 1 | 19 |
| 8201 | 109 | fighting | 1 | walk/walk 14 | 100 | rushWindup 15 [rush] | 594 | 1 | 19 |
| 8247 | 116 | fighting | 1 | walk/walk 21 | 100 | rushWindup 22 [rush] | 594 | 1 | 20 |
| 8293 | 119 | fighting | 1 | walk/walk 24 | 100 | rushWindup 25 [rush] | 594 | 1 | 20 |
| 8324 | 122 | fighting | 1 | walk/walk 27 | 100 | rushWindup 28 [rush] | 594 | 1 | 20 |
| 8375 | 127 | fighting | 1 | walk/walk 32 | 100 | rushWindup 33 [rush] | 594 | 1 | 20 |
| 8402 | 129 | fighting | 1 | walk/walk 34 | 100 | rushWindup 35 [rush] | 594 | 1 | 20 |
| 8452 | 131 | fighting | 1 | walk/walk 36 | 100 | rushCharge 1 | 594 | 1 | 20 |
| 8481 | 133 | fighting | 1 | walk/walk 38 | 100 | rushCharge 3 | 594 | 1 | 20 |
| 8534 | 136 | fighting | 1 | walk/walk 41 | 100 | rushCharge 6 | 594 | 1 | 20 |
| 8574 | 138 | fighting | 1 | walk/walk 43 | 100 | rushCharge 8 | 594 | 1 | 20 |
| 8612 | 140 | fighting | 1 | walk/walk 45 | 100 | rushCharge 10 | 594 | 1 | 20 |
| 8833 | 144 | fighting | 1 | walk/walk 49 | 100 | rushCharge 14 | 594 | 1 | 20 |
| 8842 | 149 | fighting | 1 | walk/walk 54 | 100 | rushCharge 19 | 594 | 1 | 20 |
| 8888 | 152 | fighting | 1 | walk/walk 57 | 100 | rushCharge 22 | 594 | 1 | 20 |
| 8932 | 157 | fighting | 1 | walk/walk 62 | 100 | rushCharge 27 | 594 | 1 | 20 |
| 8967 | 160 | fighting | 1 | walk/walk 65 | 100 | rushCharge 30 | 594 | 1 | 20 |
| 9010 | 162 | fighting | 1 | walk/walk 67 | 100 | rushCharge 32 | 594 | 1 | 20 |
| 9044 | 165 | fighting | 1 | walk/walk 70 | 100 | rushCharge 35 | 594 | 1 | 20 |
| 9095 | 170 | fighting | 1 | walk/walk 75 | 100 | rushRecover 1 | 594 | 1 | 20 |
| 9127 | 172 | fighting | 1 | walk/walk 77 | 100 | rushRecover 3 | 594 | 1 | 20 |
| 9166 | 174 | fighting | 1 | walk/walk 79 | 100 | rushRecover 5 | 594 | 1 | 20 |
| 9207 | 176 | fighting | 1 | walk/walk 81 | 100 | rushRecover 7 | 594 | 1 | 20 |
| 9244 | 179 | fighting | 1 | walk/walk 84 | 100 | rushRecover 10 | 594 | 1 | 20 |
| 9286 | 181 | fighting | 1 | walk/walk 86 | 100 | rushRecover 12 | 594 | 1 | 20 |
| 9323 | 183 | fighting | 1 | walk/walk 88 | 100 | rushRecover 14 | 594 | 1 | 20 |
| 9363 | 185 | fighting | 1 | walk/walk 90 | 100 | rushRecover 16 | 594 | 1 | 20 |
| 9414 | 189 | fighting | 1 | walk/walk 94 | 100 | rushRecover 20 | 594 | 1 | 20 |
| 9448 | 191 | fighting | 1 | walk/walk 96 | 100 | rushRecover 22 | 594 | 1 | 20 |
| 9491 | 193 | fighting | 1 | walk/walk 98 | 100 | rushRecover 24 | 594 | 1 | 20 |
| 9525 | 196 | fighting | 1 | walk/walk 101 | 100 | rushRecover 27 | 594 | 1 | 20 |
| 9568 | 198 | fighting | 1 | walk/walk 103 | 100 | rushRecover 29 | 594 | 1 | 20 |
| 9604 | 200 | fighting | 1 | walk/walk 105 | 100 | rushRecover 31 | 594 | 1 | 20 |
| 9645 | 202 | fighting | 1 | walk/walk 107 | 100 | rushRecover 33 | 594 | 1 | 20 |
| 9681 | 206 | fighting | 1 | walk/walk 111 | 100 | rushRecover 37 | 594 | 1 | 20 |
| 9723 | 208 | fighting | 1 | walk/walk 113 | 100 | rushRecover 39 | 594 | 1 | 20 |
| 9900 | 212 | fighting | 1 | walk/walk 117 | 100 | rushRecover 43 | 594 | 1 | 20 |
| 9926 | 214 | fighting | 1 | walk/walk 119 | 100 | idle 1 | 594 | 1 | 20 |
| 9962 | 219 | fighting | 1 | idle 4 | 100 | idle 6 | 594 | 1 | 20 |
| 10013 | 222 | fighting | 1 | idle 7 | 100 | idle 9 | 594 | 1 | 20 |
| 10045 | 224 | fighting | 1 | idle 9 | 100 | idle 11 | 594 | 1 | 20 |
| 10088 | 229 | fighting | 1 | idle 14 | 100 | idle 16 | 594 | 1 | 20 |
| 10122 | 231 | fighting | 1 | idle 16 | 100 | idle 18 | 594 | 1 | 20 |
| 10167 | 234 | fighting | 1 | idle 19 | 100 | idle 21 | 594 | 1 | 20 |
| 10212 | 238 | fighting | 1 | idle 23 | 100 | idle 25 | 594 | 1 | 20 |
| 10244 | 239 | fighting | 1 | idle 24 | 100 | idle 26 | 594 | 0 | 20 |
| 10292 | 241 | fighting | 1 | idle 26 | 100 | idle 28 | 594 | 0 | 20 |
| 10326 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 10369 | 5 | fighting | 1 | idle 5 | 100 | grabWindup 4 [grab] | 600 | 0 | 20 |
| 10411 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 10449 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 10489 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 10525 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 10718 | 19 | fighting | 1 | idle 19 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 10770 | 22 | fighting | 1 | idle 22 | 100 | grabWindup 21 [grab] | 600 | 0 | 20 |
| 10805 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 10847 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 11047 | 35 | fighting | 1 | grabbed/grabbed 4 | 100 | grabHold 4 | 600 | 0 | 20 |
| 11088 | 42 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 11130 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 11166 | 48 | fighting | 1 | grabbed/grabbed 17 | 100 | grabHold 17 | 600 | 0 | 20 |
| 11207 | 51 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 11243 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 11452 | 62 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 11494 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 11530 | 70 | fighting | 1 | thrown/thrown 1 | 100 | throw 13 | 600 | 0 | 20 |
| 11563 | 73 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 11614 | 75 | fighting | 1 | thrown/thrown 6 | 100 | throw 18 | 600 | 0 | 20 |
| 11649 | 80 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 11693 | 83 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 11730 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 11771 | 88 | fighting | 1 | thrown/thrown 19 | 100 | throw 31 | 600 | 0 | 20 |
| 11806 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 12025 | 96 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 12043 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 12255 | 104 | fighting | 1 | knockdown/knockdown 11 | 85 | idle 1 | 600 | 0 | 20 |
| 12289 | 110 | fighting | 1 | knockdown/knockdown 17 | 85 | idle 7 | 600 | 0 | 20 |
| 12325 | 114 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 12369 | 121 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 12405 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 12453 | 127 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 12485 | 129 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 12525 | 134 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 12563 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 12611 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 12643 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 12682 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 12723 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 12772 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 12803 | 149 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 12849 | 153 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 12883 | 155 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 12930 | 157 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 13100 | 161 | fighting | 1 | idle | 85 | idle 58 | 600 | 0 | 20 |
| 13123 | 166 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 13169 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 13201 | 170 | fighting | 1 | idle 9 | 85 | idle 67 | 600 | 0 | 20 |
| 13243 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 13296 | 178 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 13327 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 13363 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 13546 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 4 [grab] | 600 | 0 | 20 |
| 13572 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 7 [grab] | 600 | 0 | 20 |
| 13615 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 9 [grab] | 600 | 0 | 20 |
| 13794 | 16 | fighting | 1 | idle 16 | 100 | grabWindup 14 [grab] | 600 | 0 | 20 |
| 13805 | 22 | fighting | 1 | idle 22 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 13846 | 25 | fighting | 1 | idle 25 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 13886 | 28 | fighting | 1 | idle 28 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 13924 | 31 | fighting | 1 | idle 31 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 14089 | 37 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 14122 | 40 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 14177 | 43 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 14203 | 46 | fighting | 1 | grabbed/grabbed 14 | 100 | grabHold 14 | 600 | 0 | 20 |
| 14256 | 51 | fighting | 1 | grabbed/grabbed 19 | 100 | grabHold 19 | 600 | 0 | 20 |
| 14282 | 54 | fighting | 1 | grabbed/grabbed 22 | 100 | grabHold 22 | 600 | 0 | 20 |
| 14335 | 57 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 14474 | 62 | fighting | 1 | grabbed/grabbed 30 | 100 | throw 4 | 600 | 0 | 20 |
| 14525 | 67 | fighting | 1 | grabbed/grabbed 35 | 100 | throw 9 | 600 | 0 | 20 |
| 14562 | 70 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 14610 | 72 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 14650 | 77 | fighting | 1 | thrown/thrown 7 | 100 | throw 19 | 600 | 0 | 20 |
| 14687 | 80 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 14735 | 82 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 14765 | 84 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 14817 | 88 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 14843 | 90 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 14895 | 92 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 15045 | 96 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 15088 | 101 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 15267 | 107 | fighting | 1 | knockdown/knockdown 13 | 85 | idle 3 | 600 | 0 | 20 |
| 15289 | 110 | fighting | 1 | knockdown/knockdown 16 | 85 | idle 6 | 600 | 0 | 20 |
| 15326 | 113 | fighting | 1 | knockdown/knockdown 19 | 85 | idle 9 | 600 | 0 | 20 |
| 15369 | 119 | fighting | 1 | knockdown/knockdown 25 | 85 | idle 15 | 600 | 0 | 20 |
| 15400 | 122 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 15452 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 15485 | 126 | fighting | 1 | getup/getup | 85 | idle 22 | 600 | 0 | 20 |
| 15525 | 131 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 15564 | 133 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 15612 | 135 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 15643 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 15681 | 141 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 15735 | 143 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 15761 | 144 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 15815 | 148 | fighting | 1 | getup/getup 22 | 85 | idle 44 | 600 | 0 | 20 |
| 15841 | 150 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 15893 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 15920 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 15973 | 158 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 16000 | 159 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 16052 | 161 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 16197 | 166 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 16212 | 168 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 16243 | 171 | fighting | 1 | idle 9 | 85 | idle 67 | 600 | 0 | 20 |
| 16296 | 173 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 16328 | 175 | fighting | 1 | idle 13 | 85 | idle 71 | 600 | 0 | 20 |
| 16368 | 180 | fighting | 1 | idle 18 | 85 | idle 76 | 600 | 0 | 20 |
| 16400 | 183 | fighting | 1 | idle 21 | 85 | idle 79 | 600 | 0 | 20 |
| 16455 | 185 | fighting | 1 | idle 23 | 85 | idle 81 | 600 | 0 | 20 |
| 16485 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 16524 | 6 | fighting | 1 | idle 6 | 100 | idle 6 | 600 | 0 | 20 |
| 16567 | 8 | fighting | 1 | idle 8 | 100 | idle 8 | 600 | 0 | 20 |
| 16614 | 9 | fighting | 1 | idle 9 | 100 | idle 9 | 600 | 0 | 20 |
| 16646 | 11 | fighting | 1 | idle 11 | 100 | idle 11 | 600 | 0 | 20 |
| 16681 | 15 | fighting | 1 | idle 15 | 100 | idle 15 | 600 | 0 | 20 |
| 16726 | 17 | fighting | 1 | idle 17 | 100 | idle 17 | 600 | 0 | 20 |
| 16774 | 19 | fighting | 1 | idle 19 | 100 | idle 19 | 600 | 0 | 20 |
| 16805 | 23 | fighting | 1 | idle 23 | 100 | idle 23 | 600 | 0 | 20 |
| 16854 | 24 | fighting | 1 | idle 24 | 100 | idle 24 | 600 | 0 | 20 |
| 16885 | 26 | fighting | 1 | idle 26 | 100 | idle 26 | 600 | 0 | 20 |
| 16931 | 30 | fighting | 1 | idle 30 | 100 | idle 30 | 600 | 0 | 20 |
| 16964 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17011 | 3 | fighting | 1 | idle 3 | 100 | idle 3 | 600 | 0 | 20 |
| 17043 | 5 | fighting | 1 | idle 5 | 100 | idle 5 | 600 | 0 | 20 |
| 17088 | 9 | fighting | 1 | idle 9 | 100 | idle 9 | 600 | 0 | 20 |
| 17123 | 11 | fighting | 1 | idle 11 | 100 | idle 11 | 600 | 0 | 20 |
| 17169 | 13 | fighting | 1 | idle 13 | 100 | idle 13 | 600 | 0 | 20 |
| 17201 | 15 | fighting | 1 | idle 15 | 100 | idle 15 | 600 | 0 | 20 |
| 17244 | 18 | fighting | 1 | idle 18 | 100 | idle 18 | 600 | 0 | 20 |
| 17295 | 20 | fighting | 1 | idle 20 | 100 | idle 20 | 600 | 0 | 20 |
| 17326 | 22 | fighting | 1 | idle 22 | 100 | idle 22 | 600 | 0 | 20 |
| 17369 | 26 | fighting | 1 | idle 26 | 100 | idle 26 | 600 | 0 | 20 |
| 17404 | 28 | fighting | 1 | idle 28 | 100 | idle 28 | 600 | 0 | 20 |
| 17451 | 30 | fighting | 1 | idle 30 | 100 | idle 30 | 600 | 0 | 20 |
| 17486 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17636 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 17649 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 7 [grab] | 600 | 0 | 20 |
| 17687 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 17730 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 17897 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 17923 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 17975 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 18001 | 30 | fighting | 1 | idle 30 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 18192 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 18244 | 42 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 18296 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 18322 | 48 | fighting | 1 | grabbed/grabbed 17 | 100 | grabHold 17 | 600 | 0 | 20 |
| 18374 | 54 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 18401 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 18572 | 62 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 18604 | 64 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 18651 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 18681 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 18730 | 74 | fighting | 1 | thrown/thrown 5 | 100 | throw 17 | 600 | 0 | 20 |
| 18775 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 18809 | 81 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 18853 | 84 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 18889 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 18930 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 18967 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 19136 | 96 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 19167 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 19398 | 103 | fighting | 1 | knockdown/knockdown 10 | 85 | idle | 600 | 0 | 20 |
| 19402 | 109 | fighting | 1 | knockdown/knockdown 16 | 85 | idle 6 | 600 | 0 | 20 |
| 19450 | 113 | fighting | 1 | knockdown/knockdown 20 | 85 | idle 10 | 600 | 0 | 20 |
| 19485 | 116 | fighting | 1 | knockdown/knockdown 23 | 85 | idle 13 | 600 | 0 | 20 |
| 19525 | 122 | fighting | 1 | knockdown/knockdown 29 | 85 | idle 19 | 600 | 0 | 20 |
| 19564 | 125 | fighting | 1 | getup/getup | 85 | idle 22 | 600 | 0 | 20 |
| 19612 | 127 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 19644 | 130 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 19681 | 134 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 19724 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 19773 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 19803 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 19851 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 19883 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 19930 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 19963 | 151 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 20010 | 153 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 20043 | 155 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 20087 | 159 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 20276 | 163 | fighting | 1 | idle 2 | 85 | idle 60 | 600 | 0 | 20 |
| 20328 | 166 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 20369 | 171 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 20400 | 174 | fighting | 1 | idle 13 | 85 | idle 71 | 600 | 0 | 20 |
| 20455 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 20487 | 179 | fighting | 1 | idle 18 | 85 | idle 76 | 600 | 0 | 20 |
| 20520 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 20671 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 20693 | 10 | fighting | 1 | idle 10 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 20727 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 11 [grab] | 600 | 0 | 20 |
| 20771 | 15 | fighting | 1 | idle 15 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 20932 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 19 [grab] | 600 | 0 | 20 |
| 20963 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 22 [grab] | 600 | 0 | 20 |
| 21009 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 25 [grab] | 600 | 0 | 20 |
| 21041 | 30 | fighting | 1 | idle 30 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 21213 | 37 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 21243 | 40 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 21291 | 44 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 21328 | 47 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 21368 | 53 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 21401 | 56 | fighting | 1 | grabbed/grabbed 24 | 100 | grabHold 24 | 600 | 0 | 20 |
| 21576 | 61 | fighting | 1 | grabbed/grabbed 29 | 100 | throw 3 | 600 | 0 | 20 |
| 21603 | 65 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 21654 | 70 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 21682 | 72 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 21733 | 74 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 21773 | 77 | fighting | 1 | thrown/thrown 7 | 100 | throw 19 | 600 | 0 | 20 |
| 21811 | 82 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 21853 | 84 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 21889 | 86 | fighting | 1 | thrown/thrown 16 | 100 | throw 28 | 600 | 0 | 20 |
| 21929 | 88 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 21969 | 92 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 22144 | 96 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 22166 | 99 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 22212 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 22400 | 106 | fighting | 1 | knockdown/knockdown 12 | 85 | idle 2 | 600 | 0 | 20 |
| 22449 | 112 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 22483 | 115 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 22525 | 122 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 22561 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 22607 | 127 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 22650 | 132 | fighting | 1 | getup/getup 6 | 85 | idle 28 | 600 | 0 | 20 |
| 22680 | 135 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 22735 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 22767 | 139 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 22805 | 141 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 22847 | 144 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 22885 | 146 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 22927 | 148 | fighting | 1 | getup/getup 22 | 85 | idle 44 | 600 | 0 | 20 |
| 22965 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 23007 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 23044 | 155 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 23096 | 159 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 23122 | 161 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 23296 | 165 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 23321 | 168 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 23369 | 173 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 23416 | 175 | fighting | 1 | idle 13 | 85 | idle 71 | 600 | 0 | 20 |
| 23447 | 178 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 23493 | 180 | fighting | 1 | idle 18 | 85 | idle 76 | 600 | 0 | 20 |
| 23525 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 23700 | 7 | fighting | 1 | idle 7 | 100 | broadSwing 5 [broadSwing] | 600 | 0 | 20 |
| 23726 | 9 | fighting | 1 | idle 9 | 100 | broadSwing 7 [broadSwing] | 600 | 0 | 20 |
| 23764 | 12 | fighting | 1 | idle 12 | 100 | broadSwing 10 [broadSwing] | 600 | 0 | 20 |
| 23806 | 17 | fighting | 1 | idle 17 | 100 | broadSwing 15 [broadSwing] | 600 | 0 | 20 |
| 23844 | 19 | fighting | 1 | idle 19 | 100 | broadSwing 17 [broadSwing] | 600 | 0 | 20 |
| 23885 | 21 | fighting | 1 | idle 21 | 100 | broadSwing 19 [broadSwing] | 600 | 0 | 20 |
| 23936 | 26 | fighting | 1 | idle 26 | 100 | broadSwing 24 [broadSwing] | 600 | 0 | 20 |
| 23963 | 29 | fighting | 1 | idle 29 | 100 | broadSwing 27 [broadSwing] | 600 | 0 | 20 |
| 24014 | 31 | fighting | 1 | idle 31 | 100 | broadSwing 29 [broadSwing] | 600 | 0 | 20 |
| 24049 | 33 | fighting | 1 | idle 33 | 100 | broadSwing 31 [broadSwing] | 600 | 0 | 20 |
| 24092 | 36 | fighting | 1 | idle 36 | 100 | broadSwing 34 [broadSwing] | 600 | 0 | 20 |
| 24130 | 38 | fighting | 1 | idle 38 | 100 | broadSwing 36 [broadSwing] | 600 | 0 | 20 |
| 24173 | 40 | fighting | 1 | idle 40 | 100 | broadSwing 38 [broadSwing] | 600 | 0 | 20 |
| 24329 | 44 | fighting | 1 | hit/hit 2 | 86 | broadSwing 42 [broadSwing] | 600 | 0 | 20 |
| 24369 | 49 | fighting | 1 | hit/hit 7 | 86 | broadSwing 47 | 600 | 0 | 20 |
| 24411 | 52 | fighting | 1 | hit/hit 10 | 86 | broadSwing 50 | 600 | 0 | 20 |
| 24734 | 57 | fighting | 1 | hit/hit 15 | 86 | broadSwing 55 | 600 | 0 | 20 |
| 24762 | 59 | fighting | 1 | idle 1 | 86 | broadSwing 57 | 600 | 0 | 20 |
| 24812 | 64 | fighting | 1 | idle 6 | 86 | broadSwing 62 | 600 | 0 | 20 |
| 24842 | 66 | fighting | 1 | idle 8 | 86 | broadSwing 64 | 600 | 0 | 20 |
| 24891 | 68 | fighting | 1 | idle 10 | 86 | broadSwing 66 | 600 | 0 | 20 |
| 24923 | 70 | fighting | 1 | idle 12 | 86 | broadSwing 68 | 600 | 0 | 20 |
| 24972 | 74 | fighting | 1 | idle 16 | 86 | broadSwing 72 | 600 | 0 | 20 |
| 25001 | 76 | fighting | 1 | idle 18 | 86 | broadSwing 74 | 600 | 0 | 20 |
| 25049 | 77 | fighting | 1 | idle 19 | 86 | broadSwing 75 | 600 | 0 | 20 |
| 25087 | 81 | fighting | 1 | idle 23 | 86 | broadSwing 79 | 600 | 0 | 20 |
| 25128 | 83 | fighting | 1 | idle 25 | 86 | broadSwing 81 | 600 | 0 | 20 |
| 25175 | 85 | fighting | 1 | idle 27 | 86 | broadSwing 83 | 600 | 0 | 20 |
| 25206 | 87 | fighting | 1 | idle 29 | 86 | broadSwing 85 | 600 | 0 | 20 |
| 25244 | 91 | fighting | 1 | idle 33 | 86 | broadSwing 89 | 600 | 0 | 20 |
| 25286 | 92 | fighting | 1 | idle 34 | 86 | broadSwing 90 | 600 | 0 | 20 |
| 25332 | 94 | fighting | 1 | idle 36 | 86 | broadSwing 92 | 600 | 0 | 20 |
| 25365 | 96 | fighting | 1 | idle 38 | 86 | broadSwing 94 | 600 | 0 | 20 |
| 25525 | 101 | fighting | 1 | idle 43 | 86 | idle 3 | 600 | 0 | 20 |
| 25571 | 103 | fighting | 1 | idle 45 | 86 | idle 5 | 600 | 0 | 20 |
| 25603 | 106 | fighting | 1 | idle 48 | 86 | idle 8 | 600 | 0 | 20 |
| 25649 | 111 | fighting | 1 | idle 53 | 86 | idle 13 | 600 | 0 | 20 |
| 25681 | 114 | fighting | 1 | idle 56 | 86 | idle 16 | 600 | 0 | 20 |
| 25729 | 116 | fighting | 1 | idle 58 | 86 | idle 18 | 600 | 0 | 20 |
| 25769 | 119 | fighting | 1 | idle 61 | 86 | idle 21 | 600 | 0 | 20 |
| 25806 | 124 | fighting | 1 | idle 66 | 86 | idle 26 | 600 | 0 | 20 |
| 25853 | 126 | fighting | 1 | idle 68 | 86 | idle 28 | 600 | 0 | 20 |
| 25884 | 128 | fighting | 1 | idle 70 | 86 | idle 30 | 600 | 0 | 20 |
| 25932 | 132 | fighting | 1 | idle 74 | 86 | idle 34 | 600 | 0 | 20 |
| 25962 | 134 | fighting | 1 | idle 76 | 86 | idle 36 | 600 | 0 | 20 |
