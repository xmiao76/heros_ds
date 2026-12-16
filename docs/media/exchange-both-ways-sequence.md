# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T11:53:26.558Z at 1280×720, Chrome (real keyboard events).
Wall 25.44 s · simulated 22.58 s across 7 scene(s) at 60 Hz · rows 451

Notes: Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, center and corner landings) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 3 | 4 | Title → Enter: real-key duel starts |
| 66 | 1 | Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen |
| 71 | 1 | ArrowRight down: Guan Yu approaches |
| 1548 | 46 | ArrowRight up: in attack range |
| 1629 | 49 | J tap: attack1 starts |
| 2755 | 73 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 3680 | 103 | attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition |
| 3899 | 105 | Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 3905 | 107 | S down: real depth sidestep |
| 3911 | 107 | Rolling Rush warning (locked lane) |
| 4288 | 139 | Rolling Rush charge starts |
| 4987 | 179 | Rolling Rush recovery starts (source clock continues forward) |
| 5882 | 228 | Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 225 |
| 6280 | 1 | Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590 |
| 6286 | 1 | ArrowLeft down: Guan Yu approaches from the right |
| 6818 | 33 | ArrowLeft up: in attack range |
| 6871 | 37 | J tap: left-facing attack1 starts |
| 7410 | 62 | left-facing attack1 contact: Lü Bu 600→594 |
| 7756 | 89 | left-facing attack1 finished: both recovered — no reset/reposition |
| 7759 | 89 | Mirrored Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 7943 | 93 | S down: real depth sidestep |
| 7948 | 93 | Mirrored Rolling Rush warning (locked lane) |
| 8375 | 126 | Mirrored Rolling Rush charge starts |
| 9023 | 165 | Mirrored Rolling Rush recovery starts |
| 9893 | 210 | Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 210 |
| 10291 | 1 | Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab |
| 11037 | 39 | Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand |
| 11506 | 70 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 11959 | 95 | Throw landing: −15 HP, x=256, gap 444 px (clear of Lü Bu) |
| 13105 | 167 | Guan Yu gets up at the landing spot, idle |
| 13428 | 1 | Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab |
| 14395 | 41 | Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand |
| 15319 | 95 | Mirrored throw landing: −15 HP, x=1044, gap 444 px |
| 16475 | 165 | Mirrored landing: Guan Yu gets up fully in frame |
| 16761 | 2 | Corner grab scene (left-facing, near left wall) staged: Guan Yu 380, Lü Bu 500 |
| 18677 | 97 | Corner throw landing (left): x=232 (>=232 safe margin), gap 268 px |
| 19776 | 165 | Corner landing (left): Guan Yu gets up fully in frame |
| 20012 | 2 | Corner grab scene (right-facing, near right wall) staged: Guan Yu 900, Lü Bu 780 |
| 21685 | 100 | Corner throw landing (right): x=1048 (<=1048 safe margin), gap 268 px |
| 22817 | 165 | Corner landing (right): Guan Yu gets up fully in frame |
| 23054 | 2 | Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep |
| 23062 | 2 | Broad Swing warning; Guan Yu stays in the reachable zone |
| 23926 | 45 | Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward |
| 24987 | 102 | Broad Swing hit confirmation complete: HP 86 (single −14), recovery finished; no reset/reposition |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 54 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 2 |
| 94 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 133 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 164 | 4 | fighting | 1 | walk/walk 2 | 100 | idle 4 | 600 | 0 | 2 |
| 212 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 242 | 6 | fighting | 1 | walk/walk 4 | 100 | idle 6 | 600 | 0 | 2 |
| 290 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 322 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 2 |
| 366 | 10 | fighting | 1 | walk/walk 8 | 100 | idle 10 | 600 | 0 | 2 |
| 411 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 2 |
| 446 | 12 | fighting | 1 | walk/walk 10 | 100 | idle 12 | 600 | 0 | 2 |
| 484 | 14 | fighting | 1 | walk/walk 12 | 100 | idle 14 | 600 | 0 | 2 |
| 524 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 2 |
| 575 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 2 |
| 602 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 2 |
| 656 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 3 |
| 683 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 3 |
| 734 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 760 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 3 |
| 813 | 24 | fighting | 1 | walk/walk 22 | 100 | idle 24 | 600 | 0 | 3 |
| 842 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 3 |
| 893 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 923 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 3 |
| 971 | 28 | fighting | 1 | walk/walk 26 | 100 | idle 28 | 600 | 0 | 3 |
| 1002 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 3 |
| 1048 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1094 | 32 | fighting | 1 | walk/walk 30 | 100 | idle 32 | 600 | 0 | 3 |
| 1125 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 3 |
| 1178 | 35 | fighting | 1 | walk/walk 33 | 100 | idle 35 | 600 | 0 | 4 |
| 1204 | 36 | fighting | 1 | walk/walk 34 | 100 | idle 36 | 600 | 0 | 4 |
| 1256 | 37 | fighting | 1 | walk/walk 35 | 100 | idle 37 | 600 | 0 | 4 |
| 1282 | 38 | fighting | 1 | walk/walk 36 | 100 | idle 38 | 600 | 0 | 4 |
| 1334 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1363 | 41 | fighting | 1 | walk/walk 39 | 100 | idle 41 | 600 | 0 | 4 |
| 1412 | 42 | fighting | 1 | walk/walk 40 | 100 | idle 42 | 600 | 0 | 4 |
| 1451 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1492 | 44 | fighting | 1 | walk/walk 42 | 100 | idle 44 | 600 | 0 | 4 |
| 1528 | 46 | fighting | 1 | walk/walk 44 | 100 | idle 46 | 600 | 0 | 4 |
| 1562 | 47 | fighting | 1 | idle | 100 | idle 47 | 600 | 0 | 4 |
| 1607 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1660 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1932 | 53 | fighting | 1 | attack/attack1 1 | 100 | idle 53 | 600 | 0 | 5 |
| 1962 | 54 | fighting | 1 | attack/attack1 2 | 100 | idle 54 | 600 | 0 | 5 |
| 2013 | 55 | fighting | 1 | attack/attack1 3 | 100 | idle 55 | 600 | 0 | 5 |
| 2044 | 56 | fighting | 1 | attack/attack1 4 | 100 | idle 56 | 600 | 0 | 5 |
| 2092 | 58 | fighting | 1 | attack/attack1 6 | 100 | idle 58 | 600 | 0 | 5 |
| 2124 | 59 | fighting | 1 | attack/attack1 7 | 100 | idle 59 | 600 | 0 | 5 |
| 2171 | 60 | fighting | 1 | attack/attack1 8 | 100 | idle 60 | 600 | 0 | 5 |
| 2213 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2248 | 63 | fighting | 1 | attack/attack1 11 | 100 | idle 63 | 600 | 0 | 5 |
| 2295 | 64 | fighting | 1 | attack/attack1 12 | 100 | idle 64 | 600 | 0 | 5 |
| 2327 | 65 | fighting | 1 | attack/attack1 13 | 100 | idle 65 | 600 | 0 | 5 |
| 2373 | 66 | fighting | 1 | attack/attack1 14 | 100 | idle 66 | 600 | 0 | 5 |
| 2406 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2442 | 69 | fighting | 1 | attack/attack1 17 | 100 | idle 69 | 600 | 0 | 5 |
| 2483 | 70 | fighting | 1 | attack/attack1 18 | 100 | idle 70 | 600 | 0 | 5 |
| 2534 | 71 | fighting | 1 | attack/attack1 19 | 100 | idle 71 | 600 | 0 | 5 |
| 2752 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2811 | 75 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 6 |
| 2840 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 2890 | 77 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 6 |
| 2933 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 2969 | 80 | fighting | 1 | attack/attack1 28 | 100 | hit 8 | 594 | 1 | 6 |
| 3012 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 3047 | 82 | fighting | 1 | attack/attack1 30 | 100 | hit 10 | 594 | 1 | 6 |
| 3091 | 83 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 6 |
| 3124 | 84 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 6 |
| 3177 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3203 | 87 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 6 |
| 3257 | 88 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 6 |
| 3283 | 89 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 6 |
| 3336 | 91 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 6 |
| 3361 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3413 | 93 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 6 |
| 3442 | 94 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 6 |
| 3494 | 96 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 6 |
| 3571 | 99 | fighting | 1 | attack/attack1 47 | 100 | idle 11 | 594 | 1 | 6 |
| 3614 | 100 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 6 |
| 3648 | 101 | fighting | 1 | attack/attack1 49 | 100 | idle 13 | 594 | 1 | 6 |
| 3681 | 103 | fighting | 1 | idle 1 | 100 | idle 15 | 594 | 1 | 6 |
| 3918 | 110 | fighting | 1 | walk/walk 2 | 100 | rushWindup 7 [rush] | 594 | 1 | 7 |
| 3967 | 113 | fighting | 1 | walk/walk 5 | 100 | rushWindup 10 [rush] | 594 | 1 | 7 |
| 4007 | 116 | fighting | 1 | walk/walk 8 | 100 | rushWindup 13 [rush] | 594 | 1 | 7 |
| 4049 | 122 | fighting | 1 | walk/walk 14 | 100 | rushWindup 19 [rush] | 594 | 1 | 7 |
| 4081 | 124 | fighting | 1 | walk/walk 16 | 100 | rushWindup 21 [rush] | 594 | 1 | 8 |
| 4127 | 127 | fighting | 1 | walk/walk 19 | 100 | rushWindup 24 [rush] | 594 | 1 | 8 |
| 4162 | 130 | fighting | 1 | walk/walk 22 | 100 | rushWindup 27 [rush] | 594 | 1 | 8 |
| 4207 | 133 | fighting | 1 | walk/walk 25 | 100 | rushWindup 30 [rush] | 594 | 1 | 8 |
| 4242 | 135 | fighting | 1 | walk/walk 27 | 100 | rushWindup 32 [rush] | 594 | 1 | 8 |
| 4285 | 139 | fighting | 1 | walk/walk 31 | 100 | rushCharge | 594 | 1 | 8 |
| 4321 | 141 | fighting | 1 | walk/walk 33 | 100 | rushCharge 2 | 594 | 1 | 9 |
| 4369 | 143 | fighting | 1 | walk/walk 35 | 100 | rushCharge 4 | 594 | 1 | 9 |
| 4407 | 147 | fighting | 1 | walk/walk 39 | 100 | rushCharge 8 | 594 | 1 | 9 |
| 4447 | 149 | fighting | 1 | walk/walk 41 | 100 | rushCharge 10 | 594 | 1 | 9 |
| 4490 | 151 | fighting | 1 | walk/walk 43 | 100 | rushCharge 12 | 594 | 1 | 9 |
| 4712 | 156 | fighting | 1 | walk/walk 48 | 100 | rushCharge 17 | 594 | 1 | 10 |
| 4773 | 162 | fighting | 1 | walk/walk 54 | 100 | rushCharge 23 | 594 | 1 | 10 |
| 4800 | 165 | fighting | 1 | walk/walk 57 | 100 | rushCharge 26 | 594 | 1 | 10 |
| 4853 | 168 | fighting | 1 | walk/walk 60 | 100 | rushCharge 29 | 594 | 1 | 10 |
| 4885 | 171 | fighting | 1 | walk/walk 63 | 100 | rushCharge 32 | 594 | 1 | 10 |
| 4933 | 176 | fighting | 1 | walk/walk 68 | 100 | rushCharge 37 | 594 | 1 | 11 |
| 5008 | 182 | fighting | 1 | walk/walk 74 | 100 | rushRecover 4 | 594 | 1 | 11 |
| 5045 | 184 | fighting | 1 | walk/walk 76 | 100 | rushRecover 6 | 594 | 1 | 11 |
| 5089 | 186 | fighting | 1 | walk/walk 78 | 100 | rushRecover 8 | 594 | 1 | 11 |
| 5124 | 188 | fighting | 1 | walk/walk 80 | 100 | rushRecover 10 | 594 | 1 | 12 |
| 5162 | 192 | fighting | 1 | walk/walk 84 | 100 | rushRecover 14 | 594 | 1 | 12 |
| 5202 | 194 | fighting | 1 | walk/walk 86 | 100 | rushRecover 16 | 594 | 1 | 12 |
| 5254 | 196 | fighting | 1 | walk/walk 88 | 100 | rushRecover 18 | 594 | 1 | 12 |
| 5292 | 200 | fighting | 1 | walk/walk 92 | 100 | rushRecover 22 | 594 | 1 | 12 |
| 5331 | 202 | fighting | 1 | walk/walk 94 | 100 | rushRecover 24 | 594 | 1 | 12 |
| 5372 | 204 | fighting | 1 | walk/walk 96 | 100 | rushRecover 26 | 594 | 1 | 13 |
| 5409 | 206 | fighting | 1 | walk/walk 98 | 100 | rushRecover 28 | 594 | 1 | 13 |
| 5450 | 208 | fighting | 1 | walk/walk 100 | 100 | rushRecover 30 | 594 | 1 | 13 |
| 5487 | 210 | fighting | 1 | walk/walk 102 | 100 | rushRecover 32 | 594 | 1 | 13 |
| 5521 | 214 | fighting | 1 | walk/walk 106 | 100 | rushRecover 36 | 594 | 1 | 13 |
| 5565 | 216 | fighting | 1 | walk/walk 108 | 100 | rushRecover 38 | 594 | 1 | 13 |
| 5617 | 218 | fighting | 1 | walk/walk 110 | 100 | rushRecover 40 | 594 | 1 | 13 |
| 5643 | 220 | fighting | 1 | walk/walk 112 | 100 | rushRecover 42 | 594 | 1 | 14 |
| 5871 | 225 | fighting | 1 | walk/walk 117 | 100 | idle 3 | 594 | 1 | 14 |
| 5882 | 228 | fighting | 1 | idle 2 | 100 | idle 6 | 594 | 1 | 14 |
| 5923 | 231 | fighting | 1 | idle 5 | 100 | idle 9 | 594 | 1 | 14 |
| 5967 | 233 | fighting | 1 | idle 7 | 100 | idle 11 | 594 | 1 | 14 |
| 6001 | 236 | fighting | 1 | idle 10 | 100 | idle 14 | 594 | 1 | 14 |
| 6045 | 242 | fighting | 1 | idle 16 | 100 | idle 20 | 594 | 1 | 14 |
| 6081 | 245 | fighting | 1 | idle 19 | 100 | idle 23 | 594 | 1 | 14 |
| 6129 | 248 | fighting | 1 | idle 22 | 100 | idle 26 | 594 | 1 | 14 |
| 6161 | 251 | fighting | 1 | idle 25 | 100 | idle 29 | 594 | 1 | 14 |
| 6207 | 253 | fighting | 1 | idle 27 | 100 | idle 31 | 594 | 0 | 14 |
| 6242 | 257 | fighting | 1 | idle 31 | 100 | idle 35 | 594 | 0 | 14 |
| 6281 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 15 |
| 6335 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 15 |
| 6368 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 15 |
| 6408 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 15 |
| 6447 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 15 |
| 6495 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 15 |
| 6527 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 15 |
| 6574 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 16 |
| 6607 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 16 |
| 6647 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 16 |
| 6686 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 16 |
| 6735 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 16 |
| 6763 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 16 |
| 6815 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 16 |
| 6848 | 35 | fighting | 1 | idle 1 | 100 | idle 35 | 600 | 0 | 16 |
| 6883 | 37 | fighting | 1 | idle 3 | 100 | idle 37 | 600 | 0 | 16 |
| 6931 | 39 | fighting | 1 | attack/attack1 | 100 | idle 39 | 600 | 0 | 17 |
| 6969 | 43 | fighting | 1 | attack/attack1 4 | 100 | idle 43 | 600 | 0 | 17 |
| 7010 | 45 | fighting | 1 | attack/attack1 6 | 100 | idle 45 | 600 | 0 | 17 |
| 7055 | 47 | fighting | 1 | attack/attack1 8 | 100 | idle 47 | 600 | 0 | 17 |
| 7088 | 49 | fighting | 1 | attack/attack1 10 | 100 | idle 49 | 600 | 0 | 17 |
| 7127 | 51 | fighting | 1 | attack/attack1 12 | 100 | idle 51 | 600 | 0 | 17 |
| 7167 | 55 | fighting | 1 | attack/attack1 16 | 100 | idle 55 | 600 | 0 | 17 |
| 7215 | 57 | fighting | 1 | attack/attack1 18 | 100 | idle 57 | 600 | 0 | 17 |
| 7408 | 62 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 18 |
| 7455 | 64 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 18 |
| 7490 | 67 | fighting | 1 | attack/attack1 28 | 100 | hit 8 | 594 | 1 | 18 |
| 7530 | 73 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 18 |
| 7570 | 76 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 18 |
| 7615 | 78 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 18 |
| 7648 | 81 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 18 |
| 7694 | 87 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 18 |
| 7942 | 93 | fighting | 1 | walk/walk 1 | 100 | rushWindup 4 [rush] | 594 | 1 | 19 |
| 7962 | 96 | fighting | 1 | walk/walk 4 | 100 | rushWindup 7 [rush] | 594 | 1 | 19 |
| 8003 | 99 | fighting | 1 | walk/walk 7 | 100 | rushWindup 10 [rush] | 594 | 1 | 19 |
| 8056 | 102 | fighting | 1 | walk/walk 10 | 100 | rushWindup 13 [rush] | 594 | 1 | 19 |
| 8083 | 104 | fighting | 1 | walk/walk 12 | 100 | rushWindup 15 [rush] | 594 | 1 | 19 |
| 8137 | 110 | fighting | 1 | walk/walk 18 | 100 | rushWindup 21 [rush] | 594 | 1 | 20 |
| 8163 | 113 | fighting | 1 | walk/walk 21 | 100 | rushWindup 24 [rush] | 594 | 1 | 20 |
| 8216 | 116 | fighting | 1 | walk/walk 24 | 100 | rushWindup 27 [rush] | 594 | 1 | 20 |
| 8243 | 118 | fighting | 1 | walk/walk 26 | 100 | rushWindup 29 [rush] | 594 | 1 | 20 |
| 8295 | 122 | fighting | 1 | walk/walk 30 | 100 | rushWindup 33 [rush] | 594 | 1 | 20 |
| 8322 | 124 | fighting | 1 | walk/walk 32 | 100 | rushWindup 35 [rush] | 594 | 1 | 20 |
| 8373 | 126 | fighting | 1 | walk/walk 34 | 100 | rushCharge 1 | 594 | 1 | 20 |
| 8404 | 128 | fighting | 1 | walk/walk 36 | 100 | rushCharge 3 | 594 | 1 | 20 |
| 8456 | 132 | fighting | 1 | walk/walk 40 | 100 | rushCharge 7 | 594 | 1 | 20 |
| 8535 | 136 | fighting | 1 | walk/walk 44 | 100 | rushCharge 11 | 594 | 1 | 20 |
| 8561 | 138 | fighting | 1 | walk/walk 46 | 100 | rushCharge 13 | 594 | 1 | 20 |
| 8782 | 143 | fighting | 1 | walk/walk 51 | 100 | rushCharge 18 | 594 | 1 | 20 |
| 8807 | 146 | fighting | 1 | walk/walk 54 | 100 | rushCharge 21 | 594 | 1 | 20 |
| 8841 | 148 | fighting | 1 | walk/walk 56 | 100 | rushCharge 23 | 594 | 1 | 20 |
| 8887 | 154 | fighting | 1 | walk/walk 62 | 100 | rushCharge 29 | 594 | 1 | 20 |
| 8921 | 157 | fighting | 1 | walk/walk 65 | 100 | rushCharge 32 | 594 | 1 | 20 |
| 8967 | 159 | fighting | 1 | walk/walk 67 | 100 | rushCharge 34 | 594 | 1 | 20 |
| 9001 | 162 | fighting | 1 | walk/walk 70 | 100 | rushCharge 37 | 594 | 1 | 20 |
| 9051 | 168 | fighting | 1 | walk/walk 76 | 100 | rushRecover 4 | 594 | 1 | 20 |
| 9080 | 170 | fighting | 1 | walk/walk 78 | 100 | rushRecover 6 | 594 | 1 | 20 |
| 9129 | 172 | fighting | 1 | walk/walk 80 | 100 | rushRecover 8 | 594 | 1 | 20 |
| 9161 | 174 | fighting | 1 | walk/walk 82 | 100 | rushRecover 10 | 594 | 1 | 20 |
| 9207 | 176 | fighting | 1 | walk/walk 84 | 100 | rushRecover 12 | 594 | 1 | 20 |
| 9241 | 178 | fighting | 1 | walk/walk 86 | 100 | rushRecover 14 | 594 | 1 | 20 |
| 9286 | 182 | fighting | 1 | walk/walk 90 | 100 | rushRecover 18 | 594 | 1 | 20 |
| 9335 | 184 | fighting | 1 | walk/walk 92 | 100 | rushRecover 20 | 594 | 1 | 20 |
| 9364 | 186 | fighting | 1 | walk/walk 94 | 100 | rushRecover 22 | 594 | 1 | 20 |
| 9416 | 190 | fighting | 1 | walk/walk 98 | 100 | rushRecover 26 | 594 | 1 | 20 |
| 9495 | 194 | fighting | 1 | walk/walk 102 | 100 | rushRecover 30 | 594 | 1 | 20 |
| 9521 | 196 | fighting | 1 | walk/walk 104 | 100 | rushRecover 32 | 594 | 1 | 20 |
| 9573 | 198 | fighting | 1 | walk/walk 106 | 100 | rushRecover 34 | 594 | 1 | 20 |
| 9600 | 199 | fighting | 1 | walk/walk 107 | 100 | rushRecover 35 | 594 | 1 | 20 |
| 9652 | 203 | fighting | 1 | walk/walk 111 | 100 | rushRecover 39 | 594 | 1 | 20 |
| 9685 | 205 | fighting | 1 | walk/walk 113 | 100 | rushRecover 41 | 594 | 1 | 20 |
| 9887 | 210 | fighting | 1 | walk/walk 118 | 100 | idle 2 | 594 | 1 | 20 |
| 9924 | 213 | fighting | 1 | idle 2 | 100 | idle 5 | 594 | 1 | 20 |
| 9967 | 216 | fighting | 1 | idle 5 | 100 | idle 8 | 594 | 1 | 20 |
| 10003 | 221 | fighting | 1 | idle 10 | 100 | idle 13 | 594 | 1 | 20 |
| 10050 | 224 | fighting | 1 | idle 13 | 100 | idle 16 | 594 | 1 | 20 |
| 10082 | 227 | fighting | 1 | idle 16 | 100 | idle 19 | 594 | 1 | 20 |
| 10130 | 230 | fighting | 1 | idle 19 | 100 | idle 22 | 594 | 1 | 20 |
| 10162 | 232 | fighting | 1 | idle 21 | 100 | idle 24 | 594 | 1 | 20 |
| 10201 | 237 | fighting | 1 | idle 26 | 100 | idle 29 | 594 | 1 | 20 |
| 10256 | 239 | fighting | 1 | idle 28 | 100 | idle 31 | 594 | 0 | 20 |
| 10287 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 10320 | 3 | fighting | 1 | idle 3 | 100 | grabWindup 2 [grab] | 600 | 0 | 20 |
| 10373 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 10401 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 10452 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 10496 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 10674 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 10727 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 10762 | 26 | fighting | 1 | idle 26 | 100 | grabWindup 25 [grab] | 600 | 0 | 20 |
| 10806 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 11007 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 11040 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 11092 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 11125 | 49 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 20 |
| 11170 | 52 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 11210 | 55 | fighting | 1 | grabbed/grabbed 24 | 100 | grabHold 24 | 600 | 0 | 20 |
| 11399 | 61 | fighting | 1 | grabbed/grabbed 30 | 100 | throw 4 | 600 | 0 | 20 |
| 11451 | 64 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 11490 | 70 | fighting | 1 | thrown/thrown 1 | 100 | throw 13 | 600 | 0 | 20 |
| 11534 | 73 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 11560 | 75 | fighting | 1 | thrown/thrown 6 | 100 | throw 18 | 600 | 0 | 20 |
| 11612 | 78 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 11654 | 84 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 11691 | 87 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 11731 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 11770 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 11954 | 95 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 12016 | 101 | fighting | 1 | knockdown/knockdown 8 | 85 | throw 44 | 600 | 0 | 20 |
| 12232 | 107 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 12248 | 111 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 12281 | 114 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 12333 | 118 | fighting | 1 | knockdown/knockdown 25 | 85 | idle 15 | 600 | 0 | 20 |
| 12365 | 121 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 12412 | 128 | fighting | 1 | getup/getup 3 | 85 | idle 25 | 600 | 0 | 20 |
| 12444 | 131 | fighting | 1 | getup/getup 6 | 85 | idle 28 | 600 | 0 | 20 |
| 12493 | 133 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 12525 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 12573 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 12605 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 12648 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 12683 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 12726 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 12763 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 12803 | 152 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 12856 | 156 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 12883 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 12936 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 13103 | 164 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 13128 | 167 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 13171 | 172 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 13204 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 13253 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 13285 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 13333 | 182 | fighting | 1 | idle 21 | 85 | idle 79 | 600 | 0 | 20 |
| 13365 | 185 | fighting | 1 | idle 24 | 85 | idle 82 | 600 | 0 | 20 |
| 13403 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 13669 | 5 | fighting | 1 | idle 5 | 100 | grabWindup 4 [grab] | 600 | 0 | 20 |
| 13721 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 13774 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 13801 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 14053 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 14094 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 14132 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 14160 | 30 | fighting | 1 | idle 30 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 14389 | 37 | fighting | 1 | grabbed/grabbed 6 | 100 | grabHold 6 | 600 | 0 | 20 |
| 14407 | 41 | fighting | 1 | grabbed/grabbed 10 | 100 | grabHold 10 | 600 | 0 | 20 |
| 14450 | 44 | fighting | 1 | grabbed/grabbed 13 | 100 | grabHold 13 | 600 | 0 | 20 |
| 14489 | 51 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 14528 | 54 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 14571 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 14775 | 63 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 14801 | 66 | fighting | 1 | grabbed/grabbed 35 | 100 | throw 9 | 600 | 0 | 20 |
| 14855 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 14933 | 77 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 14967 | 80 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 15014 | 83 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 15040 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 15093 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 15313 | 93 | fighting | 1 | knockdown/knockdown | 85 | throw 36 | 600 | 0 | 20 |
| 15333 | 95 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 15365 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 15638 | 104 | fighting | 1 | knockdown/knockdown 11 | 85 | idle 1 | 600 | 0 | 20 |
| 15641 | 108 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 15685 | 116 | fighting | 1 | knockdown/knockdown 23 | 85 | idle 13 | 600 | 0 | 20 |
| 15731 | 120 | fighting | 1 | knockdown/knockdown 27 | 85 | idle 17 | 600 | 0 | 20 |
| 15763 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 15809 | 131 | fighting | 1 | getup/getup 6 | 85 | idle 28 | 600 | 0 | 20 |
| 15844 | 134 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 15887 | 137 | fighting | 1 | getup/getup 12 | 85 | idle 34 | 600 | 0 | 20 |
| 15921 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 15970 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 16001 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 16053 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 16081 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 16133 | 152 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 16161 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 16211 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 16241 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 16473 | 165 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 16529 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 16561 | 171 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 16601 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 16641 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 16689 | 183 | fighting | 1 | idle 22 | 85 | idle 80 | 600 | 0 | 20 |
| 16721 | 186 | fighting | 1 | idle 25 | 85 | idle 83 | 600 | 0 | 20 |
| 16761 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 16962 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 17015 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 17244 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 17297 | 28 | fighting | 1 | idle 28 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 17614 | 35 | fighting | 1 | grabbed/grabbed 3 | 100 | grabHold 3 | 600 | 0 | 20 |
| 17640 | 39 | fighting | 1 | grabbed/grabbed 7 | 100 | grabHold 7 | 600 | 0 | 20 |
| 17692 | 45 | fighting | 1 | grabbed/grabbed 13 | 100 | grabHold 13 | 600 | 0 | 20 |
| 17724 | 48 | fighting | 1 | grabbed/grabbed 16 | 100 | grabHold 16 | 600 | 0 | 20 |
| 17770 | 51 | fighting | 1 | grabbed/grabbed 19 | 100 | grabHold 19 | 600 | 0 | 20 |
| 17816 | 53 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 17849 | 55 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 18065 | 59 | fighting | 1 | grabbed/grabbed 27 | 100 | throw 1 | 600 | 0 | 20 |
| 18093 | 64 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 18121 | 67 | fighting | 1 | grabbed/grabbed 35 | 100 | throw 9 | 600 | 0 | 20 |
| 18172 | 70 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 18214 | 73 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 18252 | 78 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 18284 | 81 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 18332 | 84 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 18374 | 87 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 18412 | 89 | fighting | 1 | thrown/thrown 19 | 100 | throw 31 | 600 | 0 | 20 |
| 18447 | 91 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 18672 | 97 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 18680 | 100 | fighting | 1 | knockdown/knockdown 6 | 85 | throw 42 | 600 | 0 | 20 |
| 18724 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 18948 | 109 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 19011 | 117 | fighting | 1 | knockdown/knockdown 23 | 85 | idle 13 | 600 | 0 | 20 |
| 19044 | 121 | fighting | 1 | knockdown/knockdown 27 | 85 | idle 17 | 600 | 0 | 20 |
| 19092 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 19124 | 128 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 19172 | 131 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 19204 | 134 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 19242 | 140 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 19284 | 142 | fighting | 1 | getup/getup 16 | 85 | idle 38 | 600 | 0 | 20 |
| 19330 | 144 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 19365 | 146 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 19407 | 150 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 19443 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 19495 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 19521 | 156 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 19575 | 160 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 19774 | 165 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 19802 | 167 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 19854 | 170 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 19886 | 173 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 19934 | 179 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 20012 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 20211 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 7 [grab] | 600 | 0 | 20 |
| 20252 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 9 [grab] | 600 | 0 | 20 |
| 20292 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 20473 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 20526 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 22 [grab] | 600 | 0 | 20 |
| 20563 | 31 | fighting | 1 | idle 31 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 20782 | 39 | fighting | 1 | grabbed/grabbed 7 | 100 | grabHold 7 | 600 | 0 | 20 |
| 20807 | 43 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 20842 | 46 | fighting | 1 | grabbed/grabbed 14 | 100 | grabHold 14 | 600 | 0 | 20 |
| 20885 | 50 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 20 |
| 20922 | 53 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 21116 | 62 | fighting | 1 | grabbed/grabbed 30 | 100 | throw 4 | 600 | 0 | 20 |
| 21123 | 66 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 20 |
| 21168 | 69 | fighting | 1 | grabbed/grabbed 37 | 100 | throw 11 | 600 | 0 | 20 |
| 21209 | 72 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 21246 | 74 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 21286 | 79 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 21325 | 82 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 21368 | 84 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 21405 | 87 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 21458 | 91 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 21484 | 93 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 21680 | 97 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 21733 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 21922 | 108 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 21967 | 112 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 22003 | 115 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 22045 | 122 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 22083 | 125 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 22130 | 128 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 22161 | 131 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 22210 | 136 | fighting | 1 | getup/getup 10 | 85 | idle 32 | 600 | 0 | 20 |
| 22289 | 140 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 22321 | 142 | fighting | 1 | getup/getup 16 | 85 | idle 38 | 600 | 0 | 20 |
| 22370 | 144 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 22401 | 146 | fighting | 1 | getup/getup 20 | 85 | idle 42 | 600 | 0 | 20 |
| 22449 | 150 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 22481 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 22530 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 22561 | 156 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 22609 | 160 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 22814 | 165 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 22849 | 168 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 22881 | 170 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 22928 | 173 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 22968 | 179 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 23002 | 182 | fighting | 1 | idle 20 | 85 | idle 78 | 600 | 0 | 20 |
| 23052 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 23237 | 9 | fighting | 1 | idle 9 | 100 | broadSwing 7 [broadSwing] | 600 | 0 | 20 |
| 23289 | 11 | fighting | 1 | idle 11 | 100 | broadSwing 9 [broadSwing] | 600 | 0 | 20 |
| 23324 | 14 | fighting | 1 | idle 14 | 100 | broadSwing 12 [broadSwing] | 600 | 0 | 20 |
| 23367 | 20 | fighting | 1 | idle 20 | 100 | broadSwing 18 [broadSwing] | 600 | 0 | 20 |
| 23404 | 22 | fighting | 1 | idle 22 | 100 | broadSwing 20 [broadSwing] | 600 | 0 | 20 |
| 23446 | 25 | fighting | 1 | idle 25 | 100 | broadSwing 23 [broadSwing] | 600 | 0 | 20 |
| 23484 | 28 | fighting | 1 | idle 28 | 100 | broadSwing 26 [broadSwing] | 600 | 0 | 20 |
| 23523 | 31 | fighting | 1 | idle 31 | 100 | broadSwing 29 [broadSwing] | 600 | 0 | 20 |
| 23575 | 36 | fighting | 1 | idle 36 | 100 | broadSwing 34 [broadSwing] | 600 | 0 | 20 |
| 23602 | 37 | fighting | 1 | idle 37 | 100 | broadSwing 35 [broadSwing] | 600 | 0 | 20 |
| 23654 | 39 | fighting | 1 | idle 39 | 100 | broadSwing 37 [broadSwing] | 600 | 0 | 20 |
| 23687 | 41 | fighting | 1 | idle 41 | 100 | broadSwing 39 [broadSwing] | 600 | 0 | 20 |
| 23921 | 43 | fighting | 1 | hit/hit 1 | 86 | broadSwing 41 [broadSwing] | 600 | 0 | 20 |
| 23960 | 47 | fighting | 1 | hit/hit 5 | 86 | broadSwing 45 | 600 | 0 | 20 |
| 24008 | 49 | fighting | 1 | hit/hit 7 | 86 | broadSwing 47 | 600 | 0 | 20 |
| 24373 | 54 | fighting | 1 | hit/hit 12 | 86 | broadSwing 52 | 600 | 0 | 20 |
| 24404 | 61 | fighting | 1 | idle 3 | 86 | broadSwing 59 | 600 | 0 | 20 |
| 24453 | 68 | fighting | 1 | idle 10 | 86 | broadSwing 66 | 600 | 0 | 20 |
| 24483 | 72 | fighting | 1 | idle 14 | 86 | broadSwing 70 | 600 | 0 | 20 |
| 24531 | 75 | fighting | 1 | idle 17 | 86 | broadSwing 73 | 600 | 0 | 20 |
| 24564 | 79 | fighting | 1 | idle 21 | 86 | broadSwing 77 | 600 | 0 | 20 |
| 24610 | 83 | fighting | 1 | idle 25 | 86 | broadSwing 81 | 600 | 0 | 20 |
| 24644 | 86 | fighting | 1 | idle 28 | 86 | broadSwing 84 | 600 | 0 | 20 |
| 24690 | 91 | fighting | 1 | idle 33 | 86 | broadSwing 89 | 600 | 0 | 20 |
| 24724 | 93 | fighting | 1 | idle 35 | 86 | broadSwing 91 | 600 | 0 | 20 |
| 24769 | 95 | fighting | 1 | idle 37 | 86 | broadSwing 93 | 600 | 0 | 20 |
| 24804 | 97 | fighting | 1 | idle 39 | 86 | broadSwing 95 | 600 | 0 | 20 |
| 24982 | 102 | fighting | 1 | idle 44 | 86 | idle 4 | 600 | 0 | 20 |
| 25010 | 104 | fighting | 1 | idle 46 | 86 | idle 6 | 600 | 0 | 20 |
| 25043 | 107 | fighting | 1 | idle 49 | 86 | idle 9 | 600 | 0 | 20 |
| 25092 | 110 | fighting | 1 | idle 52 | 86 | idle 12 | 600 | 0 | 20 |
| 25124 | 113 | fighting | 1 | idle 55 | 86 | idle 15 | 600 | 0 | 20 |
| 25172 | 115 | fighting | 1 | idle 57 | 86 | idle 17 | 600 | 0 | 20 |
| 25204 | 118 | fighting | 1 | idle 60 | 86 | idle 20 | 600 | 0 | 20 |
| 25241 | 124 | fighting | 1 | idle 66 | 86 | idle 26 | 600 | 0 | 20 |
| 25284 | 127 | fighting | 1 | idle 69 | 86 | idle 29 | 600 | 0 | 20 |
| 25332 | 129 | fighting | 1 | idle 71 | 86 | idle 31 | 600 | 0 | 20 |
| 25364 | 130 | fighting | 1 | idle 72 | 86 | idle 32 | 600 | 0 | 20 |
| 25406 | 134 | fighting | 1 | idle 76 | 86 | idle 36 | 600 | 0 | 20 |
| 25444 | 136 | fighting | 1 | idle 78 | 86 | idle 38 | 600 | 0 | 20 |
