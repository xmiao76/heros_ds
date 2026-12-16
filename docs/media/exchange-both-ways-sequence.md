# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T20:10:01.625Z at 1280×720, Chrome (real keyboard events).
Wall 26.77 s · simulated 23.43 s across 5 scene(s) at 60 Hz · rows 489

Notes: Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, centered plus wall-extreme withheld/inward-throw cases) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 4 | 4 | Title → Enter: real-key duel starts |
| 70 | 1 | Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen |
| 73 | 1 | ArrowRight down: Guan Yu approaches |
| 1469 | 46 | ArrowRight up: in attack range |
| 1542 | 48 | J tap: attack1 starts |
| 2685 | 74 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 3670 | 103 | attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition |
| 3674 | 103 | Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 3835 | 108 | S down: real depth sidestep |
| 3840 | 108 | Rolling Rush warning (locked lane) |
| 4213 | 140 | Rolling Rush charge starts |
| 4889 | 179 | Rolling Rush recovery starts (source clock continues forward) |
| 5721 | 223 | Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 223 |
| 6109 | 1 | Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590 |
| 6111 | 1 | ArrowLeft down: Guan Yu approaches from the right |
| 6640 | 33 | ArrowLeft up: in attack range |
| 6666 | 35 | J tap: left-facing attack1 starts |
| 7217 | 62 | left-facing attack1 contact: Lü Bu 600→594 |
| 7563 | 90 | left-facing attack1 finished: both recovered — no reset/reposition |
| 7565 | 90 | Mirrored Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 7568 | 90 | S down: real depth sidestep |
| 7571 | 90 | Mirrored Rolling Rush warning (locked lane) |
| 8201 | 127 | Mirrored Rolling Rush charge starts |
| 8822 | 165 | Mirrored Rolling Rush recovery starts |
| 9801 | 217 | Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 214 |
| 10189 | 1 | Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab |
| 11574 | 39 | Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand |
| 12058 | 70 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 12528 | 95 | Throw landing: −15 HP, x=256, gap 444 px (clear of Lü Bu) |
| 13682 | 164 | Guan Yu gets up at the landing spot, idle |
| 13978 | 2 | Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab |
| 14742 | 41 | Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand |
| 15660 | 98 | Mirrored throw landing: −15 HP, x=1044, gap 444 px |
| 16775 | 165 | Mirrored landing: Guan Yu gets up fully in frame |
| 17069 | 2 | Wall-trap grab scene (left extreme): Guan Yu 92, Lü Bu 212, both y=590 |
| 17071 | 2 | Left wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17534 | 30 | Left wall-trap result: HP 100, Guan Yu x=92, Lü Bu x=212 |
| 17567 | 1 | Mirrored wall-trap grab scene (right extreme): Guan Yu 1188, Lü Bu 1068, both y=590 |
| 17569 | 1 | Right wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 18028 | 29 | Right wall-trap result: HP 100, Guan Yu x=1188, Lü Bu x=1068 |
| 18059 | 1 | Extreme left-wall boss facing inward: Guan Yu 212, Lü Bu at wall x=92; force Grab |
| 18061 | 1 | Left wall throw allowed (accepted=true); hold at 296, landing 536 |
| 19715 | 95 | Left wall inward throw landing: x=536, gap 444 px, fully on-screen |
| 20918 | 165 | Left wall inward landing: Guan Yu gets up fully in frame |
| 21162 | 2 | Extreme right-wall boss facing inward: Guan Yu 1068, Lü Bu at wall x=1188; force Grab |
| 21165 | 2 | Right wall throw allowed (accepted=true); hold at 984, landing 744 |
| 23013 | 98 | Right wall inward throw landing: x=744, gap 444 px, fully on-screen |
| 24130 | 165 | Right wall inward landing: Guan Yu gets up fully in frame |
| 24366 | 2 | Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep |
| 24374 | 2 | Broad Swing warning; Guan Yu stays in the reachable zone |
| 25156 | 45 | Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward |
| 26318 | 101 | Broad Swing hit confirmation complete: HP 86 (single −14), recovery finished; no reset/reposition |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 42 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 2 |
| 83 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 127 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 176 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 208 | 6 | fighting | 1 | walk/walk 4 | 100 | idle 6 | 600 | 0 | 2 |
| 254 | 7 | fighting | 1 | walk/walk 5 | 100 | idle 7 | 600 | 0 | 2 |
| 285 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 331 | 10 | fighting | 1 | walk/walk 8 | 100 | idle 10 | 600 | 0 | 2 |
| 364 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 2 |
| 416 | 12 | fighting | 1 | walk/walk 10 | 100 | idle 12 | 600 | 0 | 2 |
| 442 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 2 |
| 495 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 2 |
| 522 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 2 |
| 575 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 2 |
| 600 | 18 | fighting | 1 | walk/walk 16 | 100 | idle 18 | 600 | 0 | 3 |
| 653 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 3 |
| 680 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 733 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 3 |
| 760 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 3 |
| 813 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 3 |
| 840 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 891 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 3 |
| 925 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 3 |
| 969 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 3 |
| 1015 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1047 | 32 | fighting | 1 | walk/walk 30 | 100 | idle 32 | 600 | 0 | 3 |
| 1082 | 34 | fighting | 1 | walk/walk 32 | 100 | idle 34 | 600 | 0 | 4 |
| 1126 | 35 | fighting | 1 | walk/walk 33 | 100 | idle 35 | 600 | 0 | 4 |
| 1174 | 36 | fighting | 1 | walk/walk 34 | 100 | idle 36 | 600 | 0 | 4 |
| 1205 | 37 | fighting | 1 | walk/walk 35 | 100 | idle 37 | 600 | 0 | 4 |
| 1254 | 39 | fighting | 1 | walk/walk 37 | 100 | idle 39 | 600 | 0 | 4 |
| 1285 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1333 | 42 | fighting | 1 | walk/walk 40 | 100 | idle 42 | 600 | 0 | 4 |
| 1363 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1414 | 44 | fighting | 1 | walk/walk 42 | 100 | idle 44 | 600 | 0 | 4 |
| 1441 | 45 | fighting | 1 | walk/walk 43 | 100 | idle 45 | 600 | 0 | 4 |
| 1489 | 47 | fighting | 1 | idle | 100 | idle 47 | 600 | 0 | 4 |
| 1526 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1569 | 49 | fighting | 1 | idle 2 | 100 | idle 49 | 600 | 0 | 4 |
| 1600 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1787 | 53 | fighting | 1 | attack/attack1 1 | 100 | idle 53 | 600 | 0 | 5 |
| 1817 | 54 | fighting | 1 | attack/attack1 2 | 100 | idle 54 | 600 | 0 | 5 |
| 1844 | 55 | fighting | 1 | attack/attack1 3 | 100 | idle 55 | 600 | 0 | 5 |
| 1898 | 57 | fighting | 1 | attack/attack1 5 | 100 | idle 57 | 600 | 0 | 5 |
| 1964 | 59 | fighting | 1 | attack/attack1 7 | 100 | idle 59 | 600 | 0 | 5 |
| 2003 | 60 | fighting | 1 | attack/attack1 8 | 100 | idle 60 | 600 | 0 | 5 |
| 2055 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2081 | 63 | fighting | 1 | attack/attack1 11 | 100 | idle 63 | 600 | 0 | 5 |
| 2134 | 64 | fighting | 1 | attack/attack1 12 | 100 | idle 64 | 600 | 0 | 5 |
| 2161 | 65 | fighting | 1 | attack/attack1 13 | 100 | idle 65 | 600 | 0 | 5 |
| 2214 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2241 | 68 | fighting | 1 | attack/attack1 16 | 100 | idle 68 | 600 | 0 | 5 |
| 2293 | 69 | fighting | 1 | attack/attack1 17 | 100 | idle 69 | 600 | 0 | 5 |
| 2328 | 70 | fighting | 1 | attack/attack1 18 | 100 | idle 70 | 600 | 0 | 5 |
| 2681 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2724 | 75 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 6 |
| 2766 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 2802 | 78 | fighting | 1 | attack/attack1 26 | 100 | hit 6 | 594 | 1 | 6 |
| 2845 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 2897 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 2976 | 83 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 6 |
| 3002 | 84 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 6 |
| 3055 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3132 | 88 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 6 |
| 3167 | 89 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 6 |
| 3210 | 91 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 6 |
| 3247 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3289 | 93 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 6 |
| 3326 | 94 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 6 |
| 3367 | 96 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 6 |
| 3406 | 97 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 6 |
| 3444 | 98 | fighting | 1 | attack/attack1 46 | 100 | idle 10 | 594 | 1 | 6 |
| 3497 | 100 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 6 |
| 3665 | 103 | fighting | 1 | idle 1 | 100 | idle 15 | 594 | 1 | 6 |
| 3834 | 108 | fighting | 1 | walk/walk 2 | 100 | rushWindup 5 [rush] | 594 | 1 | 7 |
| 3896 | 113 | fighting | 1 | walk/walk 7 | 100 | rushWindup 10 [rush] | 594 | 1 | 7 |
| 3975 | 119 | fighting | 1 | walk/walk 13 | 100 | rushWindup 16 [rush] | 594 | 1 | 7 |
| 4001 | 122 | fighting | 1 | walk/walk 16 | 100 | rushWindup 19 [rush] | 594 | 1 | 8 |
| 4054 | 129 | fighting | 1 | walk/walk 23 | 100 | rushWindup 26 [rush] | 594 | 1 | 8 |
| 4132 | 134 | fighting | 1 | walk/walk 28 | 100 | rushWindup 31 [rush] | 594 | 1 | 8 |
| 4161 | 136 | fighting | 1 | walk/walk 30 | 100 | rushWindup 33 [rush] | 594 | 1 | 8 |
| 4209 | 140 | fighting | 1 | walk/walk 34 | 100 | rushCharge 1 | 594 | 1 | 9 |
| 4241 | 142 | fighting | 1 | walk/walk 36 | 100 | rushCharge 3 | 594 | 1 | 9 |
| 4294 | 143 | fighting | 1 | walk/walk 37 | 100 | rushCharge 4 | 594 | 1 | 9 |
| 4320 | 145 | fighting | 1 | walk/walk 39 | 100 | rushCharge 6 | 594 | 1 | 9 |
| 4372 | 149 | fighting | 1 | walk/walk 43 | 100 | rushCharge 10 | 594 | 1 | 9 |
| 4411 | 151 | fighting | 1 | walk/walk 45 | 100 | rushCharge 12 | 594 | 1 | 9 |
| 4571 | 155 | fighting | 1 | walk/walk 49 | 100 | rushCharge 16 | 594 | 1 | 10 |
| 4602 | 158 | fighting | 1 | walk/walk 52 | 100 | rushCharge 19 | 594 | 1 | 10 |
| 4650 | 163 | fighting | 1 | walk/walk 57 | 100 | rushCharge 24 | 594 | 1 | 10 |
| 4682 | 165 | fighting | 1 | walk/walk 59 | 100 | rushCharge 26 | 594 | 1 | 10 |
| 4728 | 167 | fighting | 1 | walk/walk 61 | 100 | rushCharge 28 | 594 | 1 | 10 |
| 4762 | 170 | fighting | 1 | walk/walk 64 | 100 | rushCharge 31 | 594 | 1 | 11 |
| 4807 | 175 | fighting | 1 | walk/walk 69 | 100 | rushCharge 36 | 594 | 1 | 11 |
| 4841 | 177 | fighting | 1 | walk/walk 71 | 100 | rushCharge 38 | 594 | 1 | 11 |
| 4886 | 179 | fighting | 1 | walk/walk 73 | 100 | rushRecover 1 | 594 | 1 | 11 |
| 4925 | 183 | fighting | 1 | walk/walk 77 | 100 | rushRecover 5 | 594 | 1 | 11 |
| 4968 | 185 | fighting | 1 | walk/walk 79 | 100 | rushRecover 7 | 594 | 1 | 11 |
| 5014 | 187 | fighting | 1 | walk/walk 81 | 100 | rushRecover 9 | 594 | 1 | 12 |
| 5046 | 188 | fighting | 1 | walk/walk 82 | 100 | rushRecover 10 | 594 | 1 | 12 |
| 5082 | 192 | fighting | 1 | walk/walk 86 | 100 | rushRecover 14 | 594 | 1 | 12 |
| 5124 | 194 | fighting | 1 | walk/walk 88 | 100 | rushRecover 16 | 594 | 1 | 12 |
| 5176 | 198 | fighting | 1 | walk/walk 92 | 100 | rushRecover 20 | 594 | 1 | 12 |
| 5254 | 202 | fighting | 1 | walk/walk 96 | 100 | rushRecover 24 | 594 | 1 | 13 |
| 5281 | 203 | fighting | 1 | walk/walk 97 | 100 | rushRecover 25 | 594 | 1 | 13 |
| 5334 | 207 | fighting | 1 | walk/walk 101 | 100 | rushRecover 29 | 594 | 1 | 13 |
| 5363 | 209 | fighting | 1 | walk/walk 103 | 100 | rushRecover 31 | 594 | 1 | 13 |
| 5412 | 211 | fighting | 1 | walk/walk 105 | 100 | rushRecover 33 | 594 | 1 | 13 |
| 5441 | 213 | fighting | 1 | walk/walk 107 | 100 | rushRecover 35 | 594 | 1 | 13 |
| 5490 | 217 | fighting | 1 | walk/walk 111 | 100 | rushRecover 39 | 594 | 1 | 13 |
| 5521 | 218 | fighting | 1 | walk/walk 112 | 100 | rushRecover 40 | 594 | 1 | 14 |
| 5715 | 223 | fighting | 1 | walk/walk 117 | 100 | idle 1 | 594 | 1 | 14 |
| 5739 | 226 | fighting | 1 | idle 2 | 100 | idle 4 | 594 | 1 | 14 |
| 5770 | 228 | fighting | 1 | idle 4 | 100 | idle 6 | 594 | 1 | 14 |
| 5801 | 231 | fighting | 1 | idle 7 | 100 | idle 9 | 594 | 1 | 14 |
| 5853 | 233 | fighting | 1 | idle 9 | 100 | idle 11 | 594 | 1 | 14 |
| 5883 | 236 | fighting | 1 | idle 12 | 100 | idle 14 | 594 | 1 | 14 |
| 5927 | 241 | fighting | 1 | idle 17 | 100 | idle 19 | 594 | 1 | 14 |
| 5961 | 244 | fighting | 1 | idle 20 | 100 | idle 22 | 594 | 1 | 14 |
| 6009 | 247 | fighting | 1 | idle 23 | 100 | idle 25 | 594 | 1 | 14 |
| 6041 | 248 | fighting | 1 | idle 24 | 100 | idle 26 | 594 | 1 | 14 |
| 6082 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 15 |
| 6122 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 15 |
| 6166 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 15 |
| 6202 | 7 | fighting | 1 | walk/walk 5 | 100 | idle 7 | 600 | 0 | 15 |
| 6245 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 15 |
| 6295 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 15 |
| 6322 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 15 |
| 6373 | 18 | fighting | 1 | walk/walk 16 | 100 | idle 18 | 600 | 0 | 16 |
| 6409 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 16 |
| 6451 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 16 |
| 6485 | 24 | fighting | 1 | walk/walk 22 | 100 | idle 24 | 600 | 0 | 16 |
| 6531 | 28 | fighting | 1 | walk/walk 26 | 100 | idle 28 | 600 | 0 | 16 |
| 6567 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 16 |
| 6612 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 16 |
| 6646 | 35 | fighting | 1 | idle 1 | 100 | idle 35 | 600 | 0 | 16 |
| 6695 | 37 | fighting | 1 | idle 3 | 100 | idle 37 | 600 | 0 | 16 |
| 6721 | 39 | fighting | 1 | attack/attack1 | 100 | idle 39 | 600 | 0 | 17 |
| 6770 | 43 | fighting | 1 | attack/attack1 4 | 100 | idle 43 | 600 | 0 | 17 |
| 6801 | 45 | fighting | 1 | attack/attack1 6 | 100 | idle 45 | 600 | 0 | 17 |
| 6853 | 46 | fighting | 1 | attack/attack1 7 | 100 | idle 46 | 600 | 0 | 17 |
| 6894 | 50 | fighting | 1 | attack/attack1 11 | 100 | idle 50 | 600 | 0 | 17 |
| 6930 | 52 | fighting | 1 | attack/attack1 13 | 100 | idle 52 | 600 | 0 | 17 |
| 6974 | 54 | fighting | 1 | attack/attack1 15 | 100 | idle 54 | 600 | 0 | 17 |
| 7010 | 56 | fighting | 1 | attack/attack1 17 | 100 | idle 56 | 600 | 0 | 17 |
| 7212 | 60 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 18 |
| 7245 | 65 | fighting | 1 | attack/attack1 26 | 100 | hit 6 | 594 | 1 | 18 |
| 7296 | 67 | fighting | 1 | attack/attack1 28 | 100 | hit 8 | 594 | 1 | 18 |
| 7323 | 70 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 18 |
| 7375 | 75 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 18 |
| 7402 | 78 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 18 |
| 7454 | 81 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 18 |
| 7481 | 83 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 18 |
| 7533 | 88 | fighting | 1 | attack/attack1 49 | 100 | idle 13 | 594 | 1 | 18 |
| 7560 | 90 | fighting | 1 | idle 1 | 100 | idle 15 | 594 | 1 | 18 |
| 7754 | 94 | fighting | 1 | walk/walk 3 | 100 | rushWindup 4 [rush] | 594 | 1 | 19 |
| 7808 | 99 | fighting | 1 | walk/walk 8 | 100 | rushWindup 9 [rush] | 594 | 1 | 19 |
| 7855 | 102 | fighting | 1 | walk/walk 11 | 100 | rushWindup 12 [rush] | 594 | 1 | 19 |
| 7886 | 105 | fighting | 1 | walk/walk 14 | 100 | rushWindup 15 [rush] | 594 | 1 | 19 |
| 7927 | 110 | fighting | 1 | walk/walk 19 | 100 | rushWindup 20 [rush] | 594 | 1 | 20 |
| 7964 | 112 | fighting | 1 | walk/walk 21 | 100 | rushWindup 22 [rush] | 594 | 1 | 20 |
| 8016 | 115 | fighting | 1 | walk/walk 24 | 100 | rushWindup 25 [rush] | 594 | 1 | 20 |
| 8042 | 118 | fighting | 1 | walk/walk 27 | 100 | rushWindup 28 [rush] | 594 | 1 | 20 |
| 8094 | 121 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 20 |
| 8120 | 123 | fighting | 1 | walk/walk 32 | 100 | rushWindup 33 [rush] | 594 | 1 | 20 |
| 8173 | 125 | fighting | 1 | walk/walk 34 | 100 | rushWindup 35 [rush] | 594 | 1 | 20 |
| 8200 | 127 | fighting | 1 | walk/walk 36 | 100 | rushCharge 1 | 594 | 1 | 20 |
| 8254 | 131 | fighting | 1 | walk/walk 40 | 100 | rushCharge 5 | 594 | 1 | 20 |
| 8280 | 133 | fighting | 1 | walk/walk 42 | 100 | rushCharge 7 | 594 | 1 | 20 |
| 8332 | 136 | fighting | 1 | walk/walk 45 | 100 | rushCharge 10 | 594 | 1 | 20 |
| 8530 | 143 | fighting | 1 | walk/walk 52 | 100 | rushCharge 17 | 594 | 1 | 20 |
| 8569 | 145 | fighting | 1 | walk/walk 54 | 100 | rushCharge 19 | 594 | 1 | 20 |
| 8609 | 147 | fighting | 1 | walk/walk 56 | 100 | rushCharge 21 | 594 | 1 | 20 |
| 8645 | 152 | fighting | 1 | walk/walk 61 | 100 | rushCharge 26 | 594 | 1 | 20 |
| 8687 | 155 | fighting | 1 | walk/walk 64 | 100 | rushCharge 29 | 594 | 1 | 20 |
| 8728 | 157 | fighting | 1 | walk/walk 66 | 100 | rushCharge 31 | 594 | 1 | 20 |
| 8766 | 160 | fighting | 1 | walk/walk 69 | 100 | rushCharge 34 | 594 | 1 | 20 |
| 8801 | 165 | fighting | 1 | walk/walk 74 | 100 | rushRecover | 594 | 1 | 20 |
| 8850 | 166 | fighting | 1 | walk/walk 75 | 100 | rushRecover 1 | 594 | 1 | 20 |
| 8887 | 168 | fighting | 1 | walk/walk 77 | 100 | rushRecover 3 | 594 | 1 | 20 |
| 8929 | 172 | fighting | 1 | walk/walk 81 | 100 | rushRecover 7 | 594 | 1 | 20 |
| 8966 | 174 | fighting | 1 | walk/walk 83 | 100 | rushRecover 9 | 594 | 1 | 20 |
| 9007 | 176 | fighting | 1 | walk/walk 85 | 100 | rushRecover 11 | 594 | 1 | 20 |
| 9045 | 178 | fighting | 1 | walk/walk 87 | 100 | rushRecover 13 | 594 | 1 | 20 |
| 9086 | 181 | fighting | 1 | walk/walk 90 | 100 | rushRecover 16 | 594 | 1 | 20 |
| 9123 | 183 | fighting | 1 | walk/walk 92 | 100 | rushRecover 18 | 594 | 1 | 20 |
| 9164 | 185 | fighting | 1 | walk/walk 94 | 100 | rushRecover 20 | 594 | 1 | 20 |
| 9203 | 187 | fighting | 1 | walk/walk 96 | 100 | rushRecover 22 | 594 | 1 | 20 |
| 9243 | 191 | fighting | 1 | walk/walk 100 | 100 | rushRecover 26 | 594 | 1 | 20 |
| 9295 | 193 | fighting | 1 | walk/walk 102 | 100 | rushRecover 28 | 594 | 1 | 20 |
| 9321 | 195 | fighting | 1 | walk/walk 104 | 100 | rushRecover 30 | 594 | 1 | 20 |
| 9373 | 198 | fighting | 1 | walk/walk 107 | 100 | rushRecover 33 | 594 | 1 | 20 |
| 9409 | 200 | fighting | 1 | walk/walk 109 | 100 | rushRecover 35 | 594 | 1 | 20 |
| 9451 | 202 | fighting | 1 | walk/walk 111 | 100 | rushRecover 37 | 594 | 1 | 20 |
| 9629 | 206 | fighting | 1 | walk/walk 115 | 100 | rushRecover 41 | 594 | 1 | 20 |
| 9795 | 214 | fighting | 1 | walk/walk 123 | 100 | idle 5 | 594 | 1 | 20 |
| 9802 | 217 | fighting | 1 | idle 2 | 100 | idle 8 | 594 | 1 | 20 |
| 9853 | 220 | fighting | 1 | idle 5 | 100 | idle 11 | 594 | 1 | 20 |
| 9885 | 223 | fighting | 1 | idle 8 | 100 | idle 14 | 594 | 1 | 20 |
| 9927 | 229 | fighting | 1 | idle 14 | 100 | idle 20 | 594 | 1 | 20 |
| 9965 | 232 | fighting | 1 | idle 17 | 100 | idle 23 | 594 | 1 | 20 |
| 10012 | 235 | fighting | 1 | idle 20 | 100 | idle 26 | 594 | 1 | 20 |
| 10043 | 237 | fighting | 1 | idle 22 | 100 | idle 28 | 594 | 1 | 20 |
| 10082 | 241 | fighting | 1 | idle 26 | 100 | idle 32 | 594 | 0 | 20 |
| 10122 | 243 | fighting | 1 | idle 28 | 100 | idle 34 | 594 | 0 | 20 |
| 10169 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 10201 | 1 | fighting | 1 | idle 1 | 100 | grabWindup [grab] | 600 | 0 | 20 |
| 10244 | 5 | fighting | 1 | idle 5 | 100 | grabWindup 4 [grab] | 600 | 0 | 20 |
| 10281 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 10323 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 10376 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 10403 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 10650 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 10692 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 19 [grab] | 600 | 0 | 20 |
| 10729 | 22 | fighting | 1 | idle 22 | 100 | grabWindup 21 [grab] | 600 | 0 | 20 |
| 10770 | 26 | fighting | 1 | idle 26 | 100 | grabWindup 25 [grab] | 600 | 0 | 20 |
| 10808 | 28 | fighting | 1 | idle 28 | 100 | grabWindup 27 [grab] | 600 | 0 | 20 |
| 11083 | 28 | fighting | 1 | idle 28 | 100 | grabWindup 27 [grab] | 600 | 0 | 20 |
| 11488 | 34 | fighting | 1 | grabbed/grabbed 3 | 100 | grabHold 3 | 600 | 0 | 20 |
| 11534 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 11568 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 11601 | 41 | fighting | 1 | grabbed/grabbed 10 | 100 | grabHold 10 | 600 | 0 | 20 |
| 11654 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 11680 | 49 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 20 |
| 11731 | 52 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 11772 | 54 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 11925 | 59 | fighting | 1 | grabbed/grabbed 28 | 100 | throw 2 | 600 | 0 | 20 |
| 11975 | 62 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 12004 | 65 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 20 |
| 12056 | 70 | fighting | 1 | thrown/thrown 1 | 100 | throw 13 | 600 | 0 | 20 |
| 12086 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 12134 | 75 | fighting | 1 | thrown/thrown 6 | 100 | throw 18 | 600 | 0 | 20 |
| 12163 | 77 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 12215 | 83 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 12241 | 85 | fighting | 1 | thrown/thrown 16 | 100 | throw 28 | 600 | 0 | 20 |
| 12293 | 87 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 12325 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 12372 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 12523 | 95 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 12564 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 12754 | 103 | fighting | 1 | knockdown/knockdown 10 | 85 | idle | 600 | 0 | 20 |
| 12770 | 109 | fighting | 1 | knockdown/knockdown 16 | 85 | idle 6 | 600 | 0 | 20 |
| 12801 | 112 | fighting | 1 | knockdown/knockdown 19 | 85 | idle 9 | 600 | 0 | 20 |
| 12850 | 115 | fighting | 1 | knockdown/knockdown 22 | 85 | idle 12 | 600 | 0 | 20 |
| 12882 | 119 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 12928 | 122 | fighting | 1 | knockdown/knockdown 29 | 85 | idle 19 | 600 | 0 | 20 |
| 12968 | 127 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 13006 | 130 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 13043 | 132 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 13082 | 134 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 13130 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 13162 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 13210 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 13242 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 13295 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 13322 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 13375 | 152 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 13401 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 13453 | 156 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 13482 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 13680 | 164 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 13722 | 167 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 13769 | 172 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 13800 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 13848 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 13880 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 13924 | 185 | fighting | 1 | idle 24 | 85 | idle 82 | 600 | 0 | 20 |
| 13975 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 14180 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 14205 | 10 | fighting | 1 | idle 10 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 14245 | 12 | fighting | 1 | idle 12 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 14283 | 15 | fighting | 1 | idle 15 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 14447 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 19 [grab] | 600 | 0 | 20 |
| 14485 | 28 | fighting | 1 | idle 28 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 14525 | 31 | fighting | 1 | idle 31 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 14712 | 38 | fighting | 1 | grabbed/grabbed 6 | 100 | grabHold 6 | 600 | 0 | 20 |
| 14724 | 41 | fighting | 1 | grabbed/grabbed 9 | 100 | grabHold 9 | 600 | 0 | 20 |
| 14769 | 44 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 14803 | 47 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 14847 | 53 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 14881 | 56 | fighting | 1 | grabbed/grabbed 24 | 100 | grabHold 24 | 600 | 0 | 20 |
| 15062 | 61 | fighting | 1 | grabbed/grabbed 29 | 100 | throw 3 | 600 | 0 | 20 |
| 15088 | 65 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 15123 | 67 | fighting | 1 | grabbed/grabbed 35 | 100 | throw 9 | 600 | 0 | 20 |
| 15166 | 70 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 15203 | 72 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 15246 | 77 | fighting | 1 | thrown/thrown 7 | 100 | throw 19 | 600 | 0 | 20 |
| 15283 | 80 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 15326 | 83 | fighting | 1 | thrown/thrown 13 | 100 | throw 25 | 600 | 0 | 20 |
| 15361 | 85 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 15404 | 87 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 15457 | 91 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 15483 | 93 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 15655 | 98 | fighting | 1 | knockdown/knockdown 4 | 85 | throw 40 | 600 | 0 | 20 |
| 15692 | 100 | fighting | 1 | knockdown/knockdown 6 | 85 | throw 42 | 600 | 0 | 20 |
| 15723 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 15899 | 109 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 15931 | 112 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 15962 | 115 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 16002 | 121 | fighting | 1 | knockdown/knockdown 27 | 85 | idle 17 | 600 | 0 | 20 |
| 16055 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 16087 | 127 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 16135 | 132 | fighting | 1 | getup/getup 6 | 85 | idle 28 | 600 | 0 | 20 |
| 16167 | 135 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 16200 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 16247 | 139 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 16295 | 141 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 16324 | 143 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 16376 | 147 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 16403 | 149 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 16456 | 151 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 16482 | 153 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 16535 | 156 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 16614 | 160 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 16773 | 165 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 16801 | 168 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 16848 | 170 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 16893 | 175 | fighting | 1 | idle 13 | 85 | idle 71 | 600 | 0 | 20 |
| 16926 | 178 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 16975 | 180 | fighting | 1 | idle 18 | 85 | idle 76 | 600 | 0 | 20 |
| 17007 | 183 | fighting | 1 | idle 21 | 85 | idle 79 | 600 | 0 | 20 |
| 17040 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 17085 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 17124 | 6 | fighting | 1 | idle 6 | 100 | idle 6 | 600 | 0 | 20 |
| 17165 | 8 | fighting | 1 | idle 8 | 100 | idle 8 | 600 | 0 | 20 |
| 17213 | 10 | fighting | 1 | idle 10 | 100 | idle 10 | 600 | 0 | 20 |
| 17245 | 12 | fighting | 1 | idle 12 | 100 | idle 12 | 600 | 0 | 20 |
| 17289 | 16 | fighting | 1 | idle 16 | 100 | idle 16 | 600 | 0 | 20 |
| 17322 | 18 | fighting | 1 | idle 18 | 100 | idle 18 | 600 | 0 | 20 |
| 17371 | 20 | fighting | 1 | idle 20 | 100 | idle 20 | 600 | 0 | 20 |
| 17403 | 22 | fighting | 1 | idle 22 | 100 | idle 22 | 600 | 0 | 20 |
| 17451 | 24 | fighting | 1 | idle 24 | 100 | idle 24 | 600 | 0 | 20 |
| 17483 | 26 | fighting | 1 | idle 26 | 100 | idle 26 | 600 | 0 | 20 |
| 17520 | 30 | fighting | 1 | idle 30 | 100 | idle 30 | 600 | 0 | 20 |
| 17565 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17611 | 3 | fighting | 1 | idle 3 | 100 | idle 3 | 600 | 0 | 20 |
| 17643 | 5 | fighting | 1 | idle 5 | 100 | idle 5 | 600 | 0 | 20 |
| 17684 | 9 | fighting | 1 | idle 9 | 100 | idle 9 | 600 | 0 | 20 |
| 17722 | 11 | fighting | 1 | idle 11 | 100 | idle 11 | 600 | 0 | 20 |
| 17769 | 13 | fighting | 1 | idle 13 | 100 | idle 13 | 600 | 0 | 20 |
| 17801 | 15 | fighting | 1 | idle 15 | 100 | idle 15 | 600 | 0 | 20 |
| 17849 | 19 | fighting | 1 | idle 19 | 100 | idle 19 | 600 | 0 | 20 |
| 17881 | 21 | fighting | 1 | idle 21 | 100 | idle 21 | 600 | 0 | 20 |
| 17929 | 23 | fighting | 1 | idle 23 | 100 | idle 23 | 600 | 0 | 20 |
| 17961 | 25 | fighting | 1 | idle 25 | 100 | idle 25 | 600 | 0 | 20 |
| 18009 | 27 | fighting | 1 | idle 27 | 100 | idle 27 | 600 | 0 | 20 |
| 18043 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 18230 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 18246 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 18281 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 18334 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 18572 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 19 [grab] | 600 | 0 | 20 |
| 18608 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 18839 | 35 | fighting | 1 | grabbed/grabbed 4 | 100 | grabHold 4 | 600 | 0 | 20 |
| 18892 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 18929 | 43 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 18970 | 51 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 19003 | 55 | fighting | 1 | grabbed/grabbed 24 | 100 | grabHold 24 | 600 | 0 | 20 |
| 19186 | 61 | fighting | 1 | grabbed/grabbed 30 | 100 | throw 4 | 600 | 0 | 20 |
| 19212 | 65 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 20 |
| 19247 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 19291 | 71 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 19327 | 74 | fighting | 1 | thrown/thrown 5 | 100 | throw 17 | 600 | 0 | 20 |
| 19371 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 19407 | 81 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 19449 | 84 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 19486 | 87 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 19527 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 19709 | 93 | fighting | 1 | knockdown/knockdown | 85 | throw 36 | 600 | 0 | 20 |
| 19723 | 95 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 19762 | 100 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 19954 | 106 | fighting | 1 | knockdown/knockdown 13 | 85 | idle 3 | 600 | 0 | 20 |
| 19960 | 109 | fighting | 1 | knockdown/knockdown 16 | 85 | idle 6 | 600 | 0 | 20 |
| 20008 | 112 | fighting | 1 | knockdown/knockdown 19 | 85 | idle 9 | 600 | 0 | 20 |
| 20056 | 116 | fighting | 1 | knockdown/knockdown 23 | 85 | idle 13 | 600 | 0 | 20 |
| 20086 | 119 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 20125 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 20166 | 127 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 20214 | 130 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 20246 | 132 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 20289 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 20322 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 20374 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 20406 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 20454 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 20520 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 20565 | 152 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 20610 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 20643 | 156 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 20695 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 20915 | 162 | fighting | 1 | idle 1 | 85 | idle 59 | 600 | 0 | 20 |
| 20926 | 165 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 20972 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 21003 | 171 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 21048 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 21082 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 21131 | 183 | fighting | 1 | idle 22 | 85 | idle 80 | 600 | 0 | 20 |
| 21160 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 21361 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 7 [grab] | 600 | 0 | 20 |
| 21412 | 15 | fighting | 1 | idle 15 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 21696 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 16 [grab] | 600 | 0 | 20 |
| 21723 | 23 | fighting | 1 | idle 23 | 100 | grabWindup 21 [grab] | 600 | 0 | 20 |
| 21776 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 27 [grab] | 600 | 0 | 20 |
| 22016 | 37 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 22043 | 40 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 22095 | 42 | fighting | 1 | grabbed/grabbed 10 | 100 | grabHold 10 | 600 | 0 | 20 |
| 22122 | 45 | fighting | 1 | grabbed/grabbed 13 | 100 | grabHold 13 | 600 | 0 | 20 |
| 22174 | 51 | fighting | 1 | grabbed/grabbed 19 | 100 | grabHold 19 | 600 | 0 | 20 |
| 22253 | 56 | fighting | 1 | grabbed/grabbed 24 | 100 | grabHold 24 | 600 | 0 | 20 |
| 22413 | 62 | fighting | 1 | grabbed/grabbed 30 | 100 | throw 4 | 600 | 0 | 20 |
| 22440 | 65 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 22491 | 68 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 22520 | 70 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 22571 | 75 | fighting | 1 | thrown/thrown 5 | 100 | throw 17 | 600 | 0 | 20 |
| 22600 | 78 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 22651 | 80 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 22680 | 83 | fighting | 1 | thrown/thrown 13 | 100 | throw 25 | 600 | 0 | 20 |
| 22730 | 88 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 22808 | 92 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 22845 | 93 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 23009 | 98 | fighting | 1 | knockdown/knockdown 4 | 85 | throw 40 | 600 | 0 | 20 |
| 23045 | 101 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 23091 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 23249 | 109 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 23280 | 112 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 23324 | 118 | fighting | 1 | knockdown/knockdown 24 | 85 | idle 14 | 600 | 0 | 20 |
| 23373 | 122 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 23405 | 125 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 23453 | 127 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 23485 | 130 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 23522 | 135 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 23563 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 23611 | 139 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 23654 | 143 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 23688 | 145 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 23731 | 147 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 23770 | 149 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 23809 | 151 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 23850 | 153 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 23888 | 157 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 23930 | 159 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 23967 | 161 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 24129 | 165 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 24164 | 168 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 24212 | 170 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 24244 | 173 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 24280 | 178 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 24324 | 181 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 24364 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 24529 | 8 | fighting | 1 | idle 8 | 100 | broadSwing 6 [broadSwing] | 600 | 0 | 20 |
| 24562 | 10 | fighting | 1 | idle 10 | 100 | broadSwing 8 [broadSwing] | 600 | 0 | 20 |
| 24607 | 13 | fighting | 1 | idle 13 | 100 | broadSwing 11 [broadSwing] | 600 | 0 | 20 |
| 24642 | 16 | fighting | 1 | idle 16 | 100 | broadSwing 14 [broadSwing] | 600 | 0 | 20 |
| 24685 | 21 | fighting | 1 | idle 21 | 100 | broadSwing 19 [broadSwing] | 600 | 0 | 20 |
| 24722 | 23 | fighting | 1 | idle 23 | 100 | broadSwing 21 [broadSwing] | 600 | 0 | 20 |
| 24765 | 26 | fighting | 1 | idle 26 | 100 | broadSwing 24 [broadSwing] | 600 | 0 | 20 |
| 24800 | 28 | fighting | 1 | idle 28 | 100 | broadSwing 26 [broadSwing] | 600 | 0 | 20 |
| 24845 | 33 | fighting | 1 | idle 33 | 100 | broadSwing 31 [broadSwing] | 600 | 0 | 20 |
| 24895 | 35 | fighting | 1 | idle 35 | 100 | broadSwing 33 [broadSwing] | 600 | 0 | 20 |
| 24924 | 37 | fighting | 1 | idle 37 | 100 | broadSwing 35 [broadSwing] | 600 | 0 | 20 |
| 24976 | 41 | fighting | 1 | idle 41 | 100 | broadSwing 39 [broadSwing] | 600 | 0 | 20 |
| 25153 | 45 | fighting | 1 | hit/hit 3 | 86 | broadSwing 43 [broadSwing] | 600 | 0 | 20 |
| 25209 | 51 | fighting | 1 | hit/hit 9 | 86 | broadSwing 49 | 600 | 0 | 20 |
| 25520 | 56 | fighting | 1 | hit/hit 14 | 86 | broadSwing 54 | 600 | 0 | 20 |
| 25689 | 61 | fighting | 1 | idle 3 | 86 | broadSwing 59 | 600 | 0 | 20 |
| 25724 | 65 | fighting | 1 | idle 7 | 86 | broadSwing 63 | 600 | 0 | 20 |
| 25767 | 71 | fighting | 1 | idle 13 | 86 | broadSwing 69 | 600 | 0 | 20 |
| 25804 | 74 | fighting | 1 | idle 16 | 86 | broadSwing 72 | 600 | 0 | 20 |
| 25845 | 76 | fighting | 1 | idle 18 | 86 | broadSwing 74 | 600 | 0 | 20 |
| 25884 | 79 | fighting | 1 | idle 21 | 86 | broadSwing 77 | 600 | 0 | 20 |
| 25922 | 81 | fighting | 1 | idle 23 | 86 | broadSwing 79 | 600 | 0 | 20 |
| 25975 | 86 | fighting | 1 | idle 28 | 86 | broadSwing 84 | 600 | 0 | 20 |
| 26001 | 88 | fighting | 1 | idle 30 | 86 | broadSwing 86 | 600 | 0 | 20 |
| 26053 | 90 | fighting | 1 | idle 32 | 86 | broadSwing 88 | 600 | 0 | 20 |
| 26090 | 92 | fighting | 1 | idle 34 | 86 | broadSwing 90 | 600 | 0 | 20 |
| 26131 | 96 | fighting | 1 | idle 38 | 86 | broadSwing 94 | 600 | 0 | 20 |
| 26312 | 101 | fighting | 1 | idle 43 | 86 | idle 3 | 600 | 0 | 20 |
| 26326 | 103 | fighting | 1 | idle 45 | 86 | idle 5 | 600 | 0 | 20 |
| 26361 | 106 | fighting | 1 | idle 48 | 86 | idle 8 | 600 | 0 | 20 |
| 26407 | 109 | fighting | 1 | idle 51 | 86 | idle 11 | 600 | 0 | 20 |
| 26455 | 111 | fighting | 1 | idle 53 | 86 | idle 13 | 600 | 0 | 20 |
| 26487 | 114 | fighting | 1 | idle 56 | 86 | idle 16 | 600 | 0 | 20 |
| 26522 | 119 | fighting | 1 | idle 61 | 86 | idle 21 | 600 | 0 | 20 |
| 26567 | 121 | fighting | 1 | idle 63 | 86 | idle 23 | 600 | 0 | 20 |
| 26615 | 124 | fighting | 1 | idle 66 | 86 | idle 26 | 600 | 0 | 20 |
| 26647 | 126 | fighting | 1 | idle 68 | 86 | idle 28 | 600 | 0 | 20 |
| 26687 | 130 | fighting | 1 | idle 72 | 86 | idle 32 | 600 | 0 | 20 |
| 26720 | 132 | fighting | 1 | idle 74 | 86 | idle 34 | 600 | 0 | 20 |
| 26774 | 134 | fighting | 1 | idle 76 | 86 | idle 36 | 600 | 0 | 20 |
