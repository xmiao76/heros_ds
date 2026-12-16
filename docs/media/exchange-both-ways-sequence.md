# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T20:45:40.530Z at 1280×720, Chrome (real keyboard events).
Wall 26.25 s · simulated 23.55 s across 5 scene(s) at 60 Hz · rows 474

Notes: Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, centered plus wall-extreme withheld/inward-throw cases) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 2 | 4 | Title → Enter: real-key duel starts |
| 72 | 1 | Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen |
| 75 | 1 | ArrowRight down: Guan Yu approaches |
| 1551 | 46 | ArrowRight up: in attack range |
| 1640 | 49 | J tap: attack1 starts |
| 2900 | 74 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 3938 | 104 | attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition |
| 3944 | 106 | Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 3958 | 106 | S down: real depth sidestep |
| 3962 | 106 | Rolling Rush warning (locked lane) |
| 4482 | 142 | Rolling Rush charge starts |
| 5140 | 181 | Rolling Rush recovery starts (source clock continues forward) |
| 6128 | 229 | Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 229 |
| 6520 | 1 | Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590 |
| 6525 | 1 | ArrowLeft down: Guan Yu approaches from the right |
| 7054 | 33 | ArrowLeft up: in attack range |
| 7105 | 35 | J tap: left-facing attack1 starts |
| 7766 | 65 | left-facing attack1 contact: Lü Bu 600→594 |
| 8147 | 93 | left-facing attack1 finished: both recovered — no reset/reposition |
| 8151 | 93 | Mirrored Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 8161 | 93 | S down: real depth sidestep |
| 8323 | 99 | Mirrored Rolling Rush warning (locked lane) |
| 8667 | 130 | Mirrored Rolling Rush charge starts |
| 9345 | 170 | Mirrored Rolling Rush recovery starts |
| 10139 | 212 | Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 212 |
| 10532 | 1 | Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab |
| 11274 | 39 | Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand |
| 11716 | 69 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 12171 | 95 | Throw landing: −15 HP, x=256, gap 444 px (clear of Lü Bu) |
| 13340 | 167 | Guan Yu gets up at the landing spot, idle |
| 13629 | 2 | Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab |
| 14404 | 41 | Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand |
| 15313 | 98 | Mirrored throw landing: −15 HP, x=1044, gap 444 px |
| 16414 | 165 | Mirrored landing: Guan Yu gets up fully in frame |
| 16710 | 2 | Wall-trap grab scene (left extreme): Guan Yu 92, Lü Bu 212, both y=590 |
| 16714 | 2 | Left wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17173 | 30 | Left wall-trap result: HP 100, Guan Yu x=92, Lü Bu x=212 |
| 17205 | 1 | Mirrored wall-trap grab scene (right extreme): Guan Yu 1188, Lü Bu 1068, both y=590 |
| 17208 | 1 | Right wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17666 | 29 | Right wall-trap result: HP 100, Guan Yu x=1188, Lü Bu x=1068 |
| 17698 | 1 | Extreme left-wall boss facing inward: Guan Yu 212, Lü Bu at wall x=92; force Grab |
| 17700 | 1 | Left wall throw allowed (accepted=true); hold at 296, landing 536 |
| 19427 | 97 | Left wall inward throw landing: x=536, gap 444 px, fully on-screen |
| 20508 | 164 | Left wall inward landing: Guan Yu gets up fully in frame |
| 20746 | 2 | Extreme right-wall boss facing inward: Guan Yu 1068, Lü Bu at wall x=1188; force Grab |
| 20749 | 2 | Right wall throw allowed (accepted=true); hold at 984, landing 744 |
| 22419 | 97 | Right wall inward throw landing: x=744, gap 444 px, fully on-screen |
| 23564 | 166 | Right wall inward landing: Guan Yu gets up fully in frame |
| 23800 | 2 | Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep |
| 23806 | 2 | Broad Swing warning; Guan Yu stays in the reachable zone |
| 24599 | 46 | Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward |
| 25791 | 101 | Broad Swing hit confirmation complete: HP 86 (single −14), recovery finished; no reset/reposition |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 44 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 2 |
| 83 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 132 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 174 | 4 | fighting | 1 | walk/walk 2 | 100 | idle 4 | 600 | 0 | 2 |
| 210 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 245 | 6 | fighting | 1 | walk/walk 4 | 100 | idle 6 | 600 | 0 | 2 |
| 288 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 325 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 2 |
| 365 | 10 | fighting | 1 | walk/walk 8 | 100 | idle 10 | 600 | 0 | 2 |
| 412 | 12 | fighting | 1 | walk/walk 10 | 100 | idle 12 | 600 | 0 | 2 |
| 496 | 14 | fighting | 1 | walk/walk 12 | 100 | idle 14 | 600 | 0 | 2 |
| 522 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 2 |
| 575 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 2 |
| 602 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 2 |
| 655 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 3 |
| 681 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 3 |
| 733 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 766 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 3 |
| 812 | 24 | fighting | 1 | walk/walk 22 | 100 | idle 24 | 600 | 0 | 3 |
| 841 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 3 |
| 892 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 926 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 3 |
| 972 | 28 | fighting | 1 | walk/walk 26 | 100 | idle 28 | 600 | 0 | 3 |
| 1007 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 3 |
| 1050 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1086 | 32 | fighting | 1 | walk/walk 30 | 100 | idle 32 | 600 | 0 | 3 |
| 1129 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 3 |
| 1165 | 34 | fighting | 1 | walk/walk 32 | 100 | idle 34 | 600 | 0 | 4 |
| 1208 | 36 | fighting | 1 | walk/walk 34 | 100 | idle 36 | 600 | 0 | 4 |
| 1242 | 37 | fighting | 1 | walk/walk 35 | 100 | idle 37 | 600 | 0 | 4 |
| 1286 | 38 | fighting | 1 | walk/walk 36 | 100 | idle 38 | 600 | 0 | 4 |
| 1322 | 39 | fighting | 1 | walk/walk 37 | 100 | idle 39 | 600 | 0 | 4 |
| 1365 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1417 | 42 | fighting | 1 | walk/walk 40 | 100 | idle 42 | 600 | 0 | 4 |
| 1443 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1495 | 44 | fighting | 1 | walk/walk 42 | 100 | idle 44 | 600 | 0 | 4 |
| 1521 | 45 | fighting | 1 | walk/walk 43 | 100 | idle 45 | 600 | 0 | 4 |
| 1569 | 47 | fighting | 1 | idle | 100 | idle 47 | 600 | 0 | 4 |
| 1609 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1666 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1724 | 51 | fighting | 1 | idle 4 | 100 | idle 51 | 600 | 0 | 4 |
| 1895 | 52 | fighting | 1 | attack/attack1 | 100 | idle 52 | 600 | 0 | 5 |
| 1924 | 53 | fighting | 1 | attack/attack1 1 | 100 | idle 53 | 600 | 0 | 5 |
| 1977 | 55 | fighting | 1 | attack/attack1 3 | 100 | idle 55 | 600 | 0 | 5 |
| 2003 | 56 | fighting | 1 | attack/attack1 4 | 100 | idle 56 | 600 | 0 | 5 |
| 2056 | 57 | fighting | 1 | attack/attack1 5 | 100 | idle 57 | 600 | 0 | 5 |
| 2082 | 58 | fighting | 1 | attack/attack1 6 | 100 | idle 58 | 600 | 0 | 5 |
| 2135 | 60 | fighting | 1 | attack/attack1 8 | 100 | idle 60 | 600 | 0 | 5 |
| 2161 | 61 | fighting | 1 | attack/attack1 9 | 100 | idle 61 | 600 | 0 | 5 |
| 2214 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2242 | 63 | fighting | 1 | attack/attack1 11 | 100 | idle 63 | 600 | 0 | 5 |
| 2292 | 65 | fighting | 1 | attack/attack1 13 | 100 | idle 65 | 600 | 0 | 5 |
| 2369 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2402 | 68 | fighting | 1 | attack/attack1 16 | 100 | idle 68 | 600 | 0 | 5 |
| 2448 | 69 | fighting | 1 | attack/attack1 17 | 100 | idle 69 | 600 | 0 | 5 |
| 2482 | 70 | fighting | 1 | attack/attack1 18 | 100 | idle 70 | 600 | 0 | 5 |
| 2895 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2933 | 75 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 6 |
| 2976 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 3011 | 77 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 6 |
| 3051 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 3089 | 80 | fighting | 1 | attack/attack1 28 | 100 | hit 8 | 594 | 1 | 6 |
| 3134 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 3168 | 82 | fighting | 1 | attack/attack1 30 | 100 | hit 10 | 594 | 1 | 6 |
| 3214 | 83 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 6 |
| 3247 | 84 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 6 |
| 3281 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3326 | 87 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 6 |
| 3370 | 88 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 6 |
| 3404 | 89 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 6 |
| 3457 | 91 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 6 |
| 3483 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3536 | 93 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 6 |
| 3562 | 94 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 6 |
| 3615 | 96 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 6 |
| 3694 | 98 | fighting | 1 | attack/attack1 46 | 100 | idle 10 | 594 | 1 | 6 |
| 3721 | 100 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 6 |
| 3773 | 101 | fighting | 1 | attack/attack1 49 | 100 | idle 13 | 594 | 1 | 6 |
| 3931 | 104 | fighting | 1 | idle 2 | 100 | idle 16 | 594 | 1 | 6 |
| 4141 | 111 | fighting | 1 | walk/walk 4 | 100 | rushWindup 5 [rush] | 594 | 1 | 7 |
| 4205 | 118 | fighting | 1 | walk/walk 11 | 100 | rushWindup 12 [rush] | 594 | 1 | 7 |
| 4245 | 121 | fighting | 1 | walk/walk 14 | 100 | rushWindup 15 [rush] | 594 | 1 | 7 |
| 4286 | 125 | fighting | 1 | walk/walk 18 | 100 | rushWindup 19 [rush] | 594 | 1 | 8 |
| 4325 | 128 | fighting | 1 | walk/walk 21 | 100 | rushWindup 22 [rush] | 594 | 1 | 8 |
| 4377 | 134 | fighting | 1 | walk/walk 27 | 100 | rushWindup 28 [rush] | 594 | 1 | 8 |
| 4403 | 137 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 8 |
| 4455 | 140 | fighting | 1 | walk/walk 33 | 100 | rushWindup 34 [rush] | 594 | 1 | 9 |
| 4481 | 142 | fighting | 1 | walk/walk 35 | 100 | rushCharge | 594 | 1 | 9 |
| 4526 | 144 | fighting | 1 | walk/walk 37 | 100 | rushCharge 2 | 594 | 1 | 9 |
| 4564 | 146 | fighting | 1 | walk/walk 39 | 100 | rushCharge 4 | 594 | 1 | 9 |
| 4618 | 150 | fighting | 1 | walk/walk 43 | 100 | rushCharge 8 | 594 | 1 | 9 |
| 4644 | 152 | fighting | 1 | walk/walk 45 | 100 | rushCharge 10 | 594 | 1 | 9 |
| 4698 | 153 | fighting | 1 | walk/walk 46 | 100 | rushCharge 11 | 594 | 1 | 9 |
| 4724 | 155 | fighting | 1 | walk/walk 48 | 100 | rushCharge 13 | 594 | 1 | 10 |
| 4895 | 160 | fighting | 1 | walk/walk 53 | 100 | rushCharge 18 | 594 | 1 | 10 |
| 4921 | 163 | fighting | 1 | walk/walk 56 | 100 | rushCharge 21 | 594 | 1 | 10 |
| 4973 | 168 | fighting | 1 | walk/walk 61 | 100 | rushCharge 26 | 594 | 1 | 10 |
| 5002 | 170 | fighting | 1 | walk/walk 63 | 100 | rushCharge 28 | 594 | 1 | 10 |
| 5057 | 173 | fighting | 1 | walk/walk 66 | 100 | rushCharge 31 | 594 | 1 | 11 |
| 5083 | 175 | fighting | 1 | walk/walk 68 | 100 | rushCharge 33 | 594 | 1 | 11 |
| 5135 | 181 | fighting | 1 | walk/walk 74 | 100 | rushRecover | 594 | 1 | 11 |
| 5170 | 183 | fighting | 1 | walk/walk 76 | 100 | rushRecover 2 | 594 | 1 | 11 |
| 5210 | 185 | fighting | 1 | walk/walk 78 | 100 | rushRecover 4 | 594 | 1 | 11 |
| 5248 | 187 | fighting | 1 | walk/walk 80 | 100 | rushRecover 6 | 594 | 1 | 12 |
| 5289 | 189 | fighting | 1 | walk/walk 82 | 100 | rushRecover 8 | 594 | 1 | 12 |
| 5327 | 193 | fighting | 1 | walk/walk 86 | 100 | rushRecover 12 | 594 | 1 | 12 |
| 5368 | 195 | fighting | 1 | walk/walk 88 | 100 | rushRecover 14 | 594 | 1 | 12 |
| 5406 | 197 | fighting | 1 | walk/walk 90 | 100 | rushRecover 16 | 594 | 1 | 12 |
| 5446 | 199 | fighting | 1 | walk/walk 92 | 100 | rushRecover 18 | 594 | 1 | 12 |
| 5484 | 201 | fighting | 1 | walk/walk 94 | 100 | rushRecover 20 | 594 | 1 | 12 |
| 5537 | 205 | fighting | 1 | walk/walk 98 | 100 | rushRecover 24 | 594 | 1 | 13 |
| 5563 | 207 | fighting | 1 | walk/walk 100 | 100 | rushRecover 26 | 594 | 1 | 13 |
| 5615 | 209 | fighting | 1 | walk/walk 102 | 100 | rushRecover 28 | 594 | 1 | 13 |
| 5642 | 211 | fighting | 1 | walk/walk 104 | 100 | rushRecover 30 | 594 | 1 | 13 |
| 5695 | 215 | fighting | 1 | walk/walk 108 | 100 | rushRecover 34 | 594 | 1 | 13 |
| 5774 | 219 | fighting | 1 | walk/walk 112 | 100 | rushRecover 38 | 594 | 1 | 14 |
| 5947 | 223 | fighting | 1 | walk/walk 116 | 100 | rushRecover 42 | 594 | 1 | 14 |
| 6117 | 226 | fighting | 1 | walk/walk 119 | 100 | idle 1 | 594 | 1 | 14 |
| 6153 | 233 | fighting | 1 | idle 3 | 100 | idle 8 | 594 | 1 | 14 |
| 6212 | 236 | fighting | 1 | idle 6 | 100 | idle 11 | 594 | 1 | 14 |
| 6243 | 239 | fighting | 1 | idle 9 | 100 | idle 14 | 594 | 1 | 14 |
| 6284 | 246 | fighting | 1 | idle 16 | 100 | idle 21 | 594 | 1 | 14 |
| 6322 | 250 | fighting | 1 | idle 20 | 100 | idle 25 | 594 | 1 | 14 |
| 6370 | 253 | fighting | 1 | idle 23 | 100 | idle 28 | 594 | 0 | 14 |
| 6402 | 256 | fighting | 1 | idle 26 | 100 | idle 31 | 594 | 0 | 14 |
| 6449 | 260 | fighting | 1 | idle 30 | 100 | idle 35 | 594 | 0 | 14 |
| 6482 | 262 | fighting | 1 | idle 32 | 100 | idle 37 | 594 | 0 | 14 |
| 6521 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 15 |
| 6562 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 15 |
| 6605 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 15 |
| 6657 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 15 |
| 6683 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 15 |
| 6735 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 15 |
| 6761 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 15 |
| 6813 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 16 |
| 6845 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 16 |
| 6891 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 16 |
| 6926 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 16 |
| 6970 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 16 |
| 7006 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 16 |
| 7049 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 16 |
| 7086 | 35 | fighting | 1 | idle 1 | 100 | idle 35 | 600 | 0 | 16 |
| 7132 | 37 | fighting | 1 | idle 3 | 100 | idle 37 | 600 | 0 | 16 |
| 7161 | 39 | fighting | 1 | attack/attack1 | 100 | idle 39 | 600 | 0 | 17 |
| 7213 | 43 | fighting | 1 | attack/attack1 4 | 100 | idle 43 | 600 | 0 | 17 |
| 7241 | 45 | fighting | 1 | attack/attack1 6 | 100 | idle 45 | 600 | 0 | 17 |
| 7291 | 47 | fighting | 1 | attack/attack1 8 | 100 | idle 47 | 600 | 0 | 17 |
| 7324 | 49 | fighting | 1 | attack/attack1 10 | 100 | idle 49 | 600 | 0 | 17 |
| 7370 | 51 | fighting | 1 | attack/attack1 12 | 100 | idle 51 | 600 | 0 | 17 |
| 7404 | 53 | fighting | 1 | attack/attack1 14 | 100 | idle 53 | 600 | 0 | 17 |
| 7449 | 57 | fighting | 1 | attack/attack1 18 | 100 | idle 57 | 600 | 0 | 17 |
| 7763 | 61 | fighting | 1 | attack/attack1 22 | 100 | hit 2 | 594 | 1 | 18 |
| 7801 | 71 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 18 |
| 7846 | 74 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 18 |
| 7883 | 77 | fighting | 1 | attack/attack1 38 | 100 | idle 2 | 594 | 1 | 18 |
| 7924 | 80 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 18 |
| 7976 | 87 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 18 |
| 8140 | 93 | fighting | 1 | idle 4 | 100 | idle 18 | 594 | 1 | 18 |
| 8322 | 99 | fighting | 1 | walk/walk 5 | 100 | rushWindup 6 [rush] | 594 | 1 | 19 |
| 8363 | 105 | fighting | 1 | walk/walk 11 | 100 | rushWindup 12 [rush] | 594 | 1 | 19 |
| 8403 | 108 | fighting | 1 | walk/walk 14 | 100 | rushWindup 15 [rush] | 594 | 1 | 19 |
| 8456 | 112 | fighting | 1 | walk/walk 18 | 100 | rushWindup 19 [rush] | 594 | 1 | 20 |
| 8482 | 115 | fighting | 1 | walk/walk 21 | 100 | rushWindup 22 [rush] | 594 | 1 | 20 |
| 8534 | 121 | fighting | 1 | walk/walk 27 | 100 | rushWindup 28 [rush] | 594 | 1 | 20 |
| 8560 | 124 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 20 |
| 8612 | 126 | fighting | 1 | walk/walk 32 | 100 | rushWindup 33 [rush] | 594 | 1 | 20 |
| 8642 | 128 | fighting | 1 | walk/walk 34 | 100 | rushWindup 35 [rush] | 594 | 1 | 20 |
| 8694 | 132 | fighting | 1 | walk/walk 38 | 100 | rushCharge 3 | 594 | 1 | 20 |
| 8772 | 136 | fighting | 1 | walk/walk 42 | 100 | rushCharge 7 | 594 | 1 | 20 |
| 8801 | 138 | fighting | 1 | walk/walk 44 | 100 | rushCharge 9 | 594 | 1 | 20 |
| 8849 | 140 | fighting | 1 | walk/walk 46 | 100 | rushCharge 11 | 594 | 1 | 20 |
| 8881 | 142 | fighting | 1 | walk/walk 48 | 100 | rushCharge 13 | 594 | 1 | 20 |
| 9029 | 146 | fighting | 1 | walk/walk 52 | 100 | rushCharge 17 | 594 | 1 | 20 |
| 9056 | 149 | fighting | 1 | walk/walk 55 | 100 | rushCharge 20 | 594 | 1 | 20 |
| 9134 | 154 | fighting | 1 | walk/walk 60 | 100 | rushCharge 25 | 594 | 1 | 20 |
| 9160 | 157 | fighting | 1 | walk/walk 63 | 100 | rushCharge 28 | 594 | 1 | 20 |
| 9211 | 159 | fighting | 1 | walk/walk 65 | 100 | rushCharge 30 | 594 | 1 | 20 |
| 9245 | 162 | fighting | 1 | walk/walk 68 | 100 | rushCharge 33 | 594 | 1 | 20 |
| 9290 | 167 | fighting | 1 | walk/walk 73 | 100 | rushCharge 38 | 594 | 1 | 20 |
| 9325 | 170 | fighting | 1 | walk/walk 76 | 100 | rushRecover 2 | 594 | 1 | 20 |
| 9374 | 172 | fighting | 1 | walk/walk 78 | 100 | rushRecover 4 | 594 | 1 | 20 |
| 9405 | 174 | fighting | 1 | walk/walk 80 | 100 | rushRecover 6 | 594 | 1 | 20 |
| 9452 | 178 | fighting | 1 | walk/walk 84 | 100 | rushRecover 10 | 594 | 1 | 20 |
| 9483 | 180 | fighting | 1 | walk/walk 86 | 100 | rushRecover 12 | 594 | 1 | 20 |
| 9531 | 182 | fighting | 1 | walk/walk 88 | 100 | rushRecover 14 | 594 | 1 | 20 |
| 9565 | 183 | fighting | 1 | walk/walk 89 | 100 | rushRecover 15 | 594 | 1 | 20 |
| 9610 | 185 | fighting | 1 | walk/walk 91 | 100 | rushRecover 17 | 594 | 1 | 20 |
| 9645 | 187 | fighting | 1 | walk/walk 93 | 100 | rushRecover 19 | 594 | 1 | 20 |
| 9690 | 191 | fighting | 1 | walk/walk 97 | 100 | rushRecover 23 | 594 | 1 | 20 |
| 9725 | 193 | fighting | 1 | walk/walk 99 | 100 | rushRecover 25 | 594 | 1 | 20 |
| 9768 | 195 | fighting | 1 | walk/walk 101 | 100 | rushRecover 27 | 594 | 1 | 20 |
| 9805 | 197 | fighting | 1 | walk/walk 103 | 100 | rushRecover 29 | 594 | 1 | 20 |
| 9847 | 201 | fighting | 1 | walk/walk 107 | 100 | rushRecover 33 | 594 | 1 | 20 |
| 9885 | 203 | fighting | 1 | walk/walk 109 | 100 | rushRecover 35 | 594 | 1 | 20 |
| 9925 | 205 | fighting | 1 | walk/walk 111 | 100 | rushRecover 37 | 594 | 1 | 20 |
| 9962 | 207 | fighting | 1 | walk/walk 113 | 100 | rushRecover 39 | 594 | 1 | 20 |
| 10132 | 212 | fighting | 1 | walk/walk 118 | 100 | idle | 594 | 1 | 20 |
| 10169 | 214 | fighting | 1 | idle 1 | 100 | idle 2 | 594 | 1 | 20 |
| 10208 | 219 | fighting | 1 | idle 6 | 100 | idle 7 | 594 | 1 | 20 |
| 10241 | 222 | fighting | 1 | idle 9 | 100 | idle 10 | 594 | 1 | 20 |
| 10295 | 225 | fighting | 1 | idle 12 | 100 | idle 13 | 594 | 1 | 20 |
| 10325 | 227 | fighting | 1 | idle 14 | 100 | idle 15 | 594 | 1 | 20 |
| 10373 | 232 | fighting | 1 | idle 19 | 100 | idle 20 | 594 | 1 | 20 |
| 10413 | 235 | fighting | 1 | idle 22 | 100 | idle 23 | 594 | 1 | 20 |
| 10451 | 237 | fighting | 1 | idle 24 | 100 | idle 25 | 594 | 1 | 20 |
| 10481 | 239 | fighting | 1 | idle 26 | 100 | idle 27 | 594 | 0 | 20 |
| 10527 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 10562 | 3 | fighting | 1 | idle 3 | 100 | grabWindup 2 [grab] | 600 | 0 | 20 |
| 10616 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 10642 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 10695 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 10722 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 10922 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 10975 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 11000 | 26 | fighting | 1 | idle 26 | 100 | grabWindup 25 [grab] | 600 | 0 | 20 |
| 11053 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 11263 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 11284 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 11336 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 11364 | 49 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 20 |
| 11417 | 52 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 11444 | 55 | fighting | 1 | grabbed/grabbed 24 | 100 | grabHold 24 | 600 | 0 | 20 |
| 11609 | 61 | fighting | 1 | grabbed/grabbed 30 | 100 | throw 4 | 600 | 0 | 20 |
| 11654 | 64 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 11686 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 11727 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 11771 | 74 | fighting | 1 | thrown/thrown 5 | 100 | throw 17 | 600 | 0 | 20 |
| 11814 | 77 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 11850 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 11891 | 85 | fighting | 1 | thrown/thrown 16 | 100 | throw 28 | 600 | 0 | 20 |
| 11930 | 87 | fighting | 1 | thrown/thrown 18 | 100 | throw 30 | 600 | 0 | 20 |
| 11973 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 12008 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 12167 | 95 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 12206 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 12243 | 100 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 12404 | 106 | fighting | 1 | knockdown/knockdown 13 | 85 | idle 3 | 600 | 0 | 20 |
| 12450 | 112 | fighting | 1 | knockdown/knockdown 19 | 85 | idle 9 | 600 | 0 | 20 |
| 12528 | 119 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 12575 | 122 | fighting | 1 | knockdown/knockdown 29 | 85 | idle 19 | 600 | 0 | 20 |
| 12606 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 12648 | 130 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 12681 | 132 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 12733 | 134 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 12765 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 12812 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 12857 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 12883 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 12936 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 12963 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 13015 | 152 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 13093 | 156 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 13131 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 13171 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 13338 | 164 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 13369 | 167 | fighting | 1 | idle 6 | 85 | idle 64 | 600 | 0 | 20 |
| 13401 | 169 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 13447 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 13495 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 13527 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 13571 | 185 | fighting | 1 | idle 24 | 85 | idle 82 | 600 | 0 | 20 |
| 13605 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 13798 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 13850 | 12 | fighting | 1 | idle 12 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 13886 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 14077 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 14129 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 22 [grab] | 600 | 0 | 20 |
| 14166 | 30 | fighting | 1 | idle 30 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 14374 | 37 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 14402 | 41 | fighting | 1 | grabbed/grabbed 9 | 100 | grabHold 9 | 600 | 0 | 20 |
| 14453 | 44 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 14484 | 48 | fighting | 1 | grabbed/grabbed 16 | 100 | grabHold 16 | 600 | 0 | 20 |
| 14536 | 54 | fighting | 1 | grabbed/grabbed 22 | 100 | grabHold 22 | 600 | 0 | 20 |
| 14561 | 57 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 14754 | 63 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 14762 | 67 | fighting | 1 | grabbed/grabbed 35 | 100 | throw 9 | 600 | 0 | 20 |
| 14805 | 69 | fighting | 1 | grabbed/grabbed 37 | 100 | throw 11 | 600 | 0 | 20 |
| 14851 | 72 | fighting | 1 | thrown/thrown 2 | 100 | throw 14 | 600 | 0 | 20 |
| 14887 | 74 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 14925 | 79 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 14966 | 82 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 15011 | 85 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 15044 | 87 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 15097 | 91 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 15123 | 93 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 15309 | 98 | fighting | 1 | knockdown/knockdown 4 | 85 | throw 40 | 600 | 0 | 20 |
| 15321 | 100 | fighting | 1 | knockdown/knockdown 6 | 85 | throw 42 | 600 | 0 | 20 |
| 15361 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 15540 | 109 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 15567 | 112 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 15605 | 115 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 15647 | 118 | fighting | 1 | knockdown/knockdown 24 | 85 | idle 14 | 600 | 0 | 20 |
| 15682 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 15727 | 127 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 15776 | 130 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 15807 | 132 | fighting | 1 | getup/getup 6 | 85 | idle 28 | 600 | 0 | 20 |
| 15847 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 15881 | 139 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 15935 | 141 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 15967 | 143 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 16012 | 147 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 16048 | 149 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 16095 | 151 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 16126 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 16175 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 16203 | 156 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 16255 | 160 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 16412 | 165 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 16447 | 167 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 16495 | 170 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 16526 | 173 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 16571 | 178 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 16650 | 183 | fighting | 1 | idle 21 | 85 | idle 79 | 600 | 0 | 20 |
| 16681 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 16726 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 16770 | 6 | fighting | 1 | idle 6 | 100 | idle 6 | 600 | 0 | 20 |
| 16804 | 8 | fighting | 1 | idle 8 | 100 | idle 8 | 600 | 0 | 20 |
| 16854 | 10 | fighting | 1 | idle 10 | 100 | idle 10 | 600 | 0 | 20 |
| 16886 | 12 | fighting | 1 | idle 12 | 100 | idle 12 | 600 | 0 | 20 |
| 16934 | 14 | fighting | 1 | idle 14 | 100 | idle 14 | 600 | 0 | 20 |
| 16964 | 16 | fighting | 1 | idle 16 | 100 | idle 16 | 600 | 0 | 20 |
| 17001 | 20 | fighting | 1 | idle 20 | 100 | idle 20 | 600 | 0 | 20 |
| 17042 | 22 | fighting | 1 | idle 22 | 100 | idle 22 | 600 | 0 | 20 |
| 17090 | 24 | fighting | 1 | idle 24 | 100 | idle 24 | 600 | 0 | 20 |
| 17122 | 26 | fighting | 1 | idle 26 | 100 | idle 26 | 600 | 0 | 20 |
| 17166 | 30 | fighting | 1 | idle 30 | 100 | idle 30 | 600 | 0 | 20 |
| 17202 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17249 | 3 | fighting | 1 | idle 3 | 100 | idle 3 | 600 | 0 | 20 |
| 17281 | 5 | fighting | 1 | idle 5 | 100 | idle 5 | 600 | 0 | 20 |
| 17329 | 9 | fighting | 1 | idle 9 | 100 | idle 9 | 600 | 0 | 20 |
| 17405 | 13 | fighting | 1 | idle 13 | 100 | idle 13 | 600 | 0 | 20 |
| 17454 | 15 | fighting | 1 | idle 15 | 100 | idle 15 | 600 | 0 | 20 |
| 17485 | 17 | fighting | 1 | idle 17 | 100 | idle 17 | 600 | 0 | 20 |
| 17527 | 21 | fighting | 1 | idle 21 | 100 | idle 21 | 600 | 0 | 20 |
| 17560 | 23 | fighting | 1 | idle 23 | 100 | idle 23 | 600 | 0 | 20 |
| 17613 | 25 | fighting | 1 | idle 25 | 100 | idle 25 | 600 | 0 | 20 |
| 17645 | 27 | fighting | 1 | idle 27 | 100 | idle 27 | 600 | 0 | 20 |
| 17695 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17865 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 17891 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 17923 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 17969 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 18139 | 19 | fighting | 1 | idle 19 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 18165 | 23 | fighting | 1 | idle 23 | 100 | grabWindup 22 [grab] | 600 | 0 | 20 |
| 18203 | 26 | fighting | 1 | idle 26 | 100 | grabWindup 25 [grab] | 600 | 0 | 20 |
| 18243 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 28 [grab] | 600 | 0 | 20 |
| 18413 | 35 | fighting | 1 | grabbed/grabbed 4 | 100 | grabHold 4 | 600 | 0 | 20 |
| 18445 | 38 | fighting | 1 | grabbed/grabbed 7 | 100 | grabHold 7 | 600 | 0 | 20 |
| 18491 | 45 | fighting | 1 | grabbed/grabbed 14 | 100 | grabHold 14 | 600 | 0 | 20 |
| 18535 | 48 | fighting | 1 | grabbed/grabbed 17 | 100 | grabHold 17 | 600 | 0 | 20 |
| 18569 | 50 | fighting | 1 | grabbed/grabbed 19 | 100 | grabHold 19 | 600 | 0 | 20 |
| 18614 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 18814 | 62 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 18894 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 18920 | 70 | fighting | 1 | thrown/thrown 1 | 100 | throw 13 | 600 | 0 | 20 |
| 18972 | 73 | fighting | 1 | thrown/thrown 4 | 100 | throw 16 | 600 | 0 | 20 |
| 19010 | 78 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 19051 | 81 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 19080 | 84 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 19127 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 19172 | 88 | fighting | 1 | thrown/thrown 19 | 100 | throw 31 | 600 | 0 | 20 |
| 19205 | 90 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 19423 | 97 | fighting | 1 | knockdown/knockdown 4 | 85 | throw 40 | 600 | 0 | 20 |
| 19455 | 100 | fighting | 1 | knockdown/knockdown 7 | 85 | throw 43 | 600 | 0 | 20 |
| 19654 | 106 | fighting | 1 | knockdown/knockdown 13 | 85 | idle 3 | 600 | 0 | 20 |
| 19692 | 110 | fighting | 1 | knockdown/knockdown 17 | 85 | idle 7 | 600 | 0 | 20 |
| 19724 | 113 | fighting | 1 | knockdown/knockdown 20 | 85 | idle 10 | 600 | 0 | 20 |
| 19770 | 121 | fighting | 1 | knockdown/knockdown 28 | 85 | idle 18 | 600 | 0 | 20 |
| 19803 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 19852 | 128 | fighting | 1 | getup/getup 3 | 85 | idle 25 | 600 | 0 | 20 |
| 19884 | 130 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 19926 | 133 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 19964 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 20001 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 20043 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 20084 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 20136 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 20214 | 152 | fighting | 1 | getup/getup 27 | 85 | idle 49 | 600 | 0 | 20 |
| 20249 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 20292 | 156 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 20329 | 160 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 20506 | 164 | fighting | 1 | idle 3 | 85 | idle 61 | 600 | 0 | 20 |
| 20560 | 169 | fighting | 1 | idle 8 | 85 | idle 66 | 600 | 0 | 20 |
| 20616 | 172 | fighting | 1 | idle 11 | 85 | idle 69 | 600 | 0 | 20 |
| 20647 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 20692 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 20726 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 20912 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 6 [grab] | 600 | 0 | 20 |
| 20924 | 10 | fighting | 1 | idle 10 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 20964 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 11 [grab] | 600 | 0 | 20 |
| 21181 | 19 | fighting | 1 | idle 19 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 21206 | 22 | fighting | 1 | idle 22 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 21253 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 27 [grab] | 600 | 0 | 20 |
| 21494 | 37 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 21527 | 40 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 21571 | 44 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 21606 | 48 | fighting | 1 | grabbed/grabbed 16 | 100 | grabHold 16 | 600 | 0 | 20 |
| 21650 | 55 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 21895 | 58 | fighting | 1 | grabbed/grabbed 26 | 100 | throw | 600 | 0 | 20 |
| 21923 | 66 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 20 |
| 21977 | 70 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 22003 | 73 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 22057 | 78 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 22084 | 81 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 22136 | 84 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 22162 | 87 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 22214 | 92 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 22417 | 97 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 22452 | 100 | fighting | 1 | knockdown/knockdown 6 | 85 | throw 42 | 600 | 0 | 20 |
| 22484 | 103 | fighting | 1 | knockdown/knockdown 9 | 85 | throw 45 | 600 | 0 | 20 |
| 22685 | 109 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 22722 | 112 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 22769 | 120 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 22801 | 123 | fighting | 1 | knockdown/knockdown 29 | 85 | idle 19 | 600 | 0 | 20 |
| 22850 | 127 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 22882 | 129 | fighting | 1 | getup/getup 3 | 85 | idle 25 | 600 | 0 | 20 |
| 22930 | 132 | fighting | 1 | getup/getup 6 | 85 | idle 28 | 600 | 0 | 20 |
| 22962 | 135 | fighting | 1 | getup/getup 9 | 85 | idle 31 | 600 | 0 | 20 |
| 23009 | 140 | fighting | 1 | getup/getup 14 | 85 | idle 36 | 600 | 0 | 20 |
| 23052 | 142 | fighting | 1 | getup/getup 16 | 85 | idle 38 | 600 | 0 | 20 |
| 23088 | 144 | fighting | 1 | getup/getup 18 | 85 | idle 40 | 600 | 0 | 20 |
| 23131 | 148 | fighting | 1 | getup/getup 22 | 85 | idle 44 | 600 | 0 | 20 |
| 23164 | 150 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 23210 | 152 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 23248 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 23288 | 156 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 23328 | 158 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 23366 | 161 | fighting | 1 | getup/getup 35 | 85 | idle 57 | 600 | 0 | 20 |
| 23562 | 166 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 23612 | 169 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 23644 | 172 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 23692 | 177 | fighting | 1 | idle 15 | 85 | idle 73 | 600 | 0 | 20 |
| 23770 | 183 | fighting | 1 | idle 21 | 85 | idle 79 | 600 | 0 | 20 |
| 23801 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 23991 | 9 | fighting | 1 | idle 9 | 100 | broadSwing 7 [broadSwing] | 600 | 0 | 20 |
| 24043 | 11 | fighting | 1 | idle 11 | 100 | broadSwing 9 [broadSwing] | 600 | 0 | 20 |
| 24095 | 17 | fighting | 1 | idle 17 | 100 | broadSwing 15 [broadSwing] | 600 | 0 | 20 |
| 24122 | 20 | fighting | 1 | idle 20 | 100 | broadSwing 18 [broadSwing] | 600 | 0 | 20 |
| 24173 | 22 | fighting | 1 | idle 22 | 100 | broadSwing 20 [broadSwing] | 600 | 0 | 20 |
| 24216 | 25 | fighting | 1 | idle 25 | 100 | broadSwing 23 [broadSwing] | 600 | 0 | 20 |
| 24252 | 28 | fighting | 1 | idle 28 | 100 | broadSwing 26 [broadSwing] | 600 | 0 | 20 |
| 24286 | 34 | fighting | 1 | idle 34 | 100 | broadSwing 32 [broadSwing] | 600 | 0 | 20 |
| 24331 | 36 | fighting | 1 | idle 36 | 100 | broadSwing 34 [broadSwing] | 600 | 0 | 20 |
| 24375 | 38 | fighting | 1 | idle 38 | 100 | broadSwing 36 [broadSwing] | 600 | 0 | 20 |
| 24409 | 39 | fighting | 1 | idle 39 | 100 | broadSwing 37 [broadSwing] | 600 | 0 | 20 |
| 24445 | 41 | fighting | 1 | idle 41 | 100 | broadSwing 39 [broadSwing] | 600 | 0 | 20 |
| 24597 | 46 | fighting | 1 | hit/hit 4 | 86 | broadSwing 44 | 600 | 0 | 20 |
| 24653 | 51 | fighting | 1 | hit/hit 9 | 86 | broadSwing 49 | 600 | 0 | 20 |
| 24996 | 54 | fighting | 1 | hit/hit 12 | 86 | broadSwing 52 | 600 | 0 | 20 |
| 25010 | 56 | fighting | 1 | hit/hit 14 | 86 | broadSwing 54 | 600 | 0 | 20 |
| 25191 | 62 | fighting | 1 | idle 4 | 86 | broadSwing 60 | 600 | 0 | 20 |
| 25217 | 66 | fighting | 1 | idle 8 | 86 | broadSwing 64 | 600 | 0 | 20 |
| 25243 | 69 | fighting | 1 | idle 11 | 86 | broadSwing 67 | 600 | 0 | 20 |
| 25296 | 72 | fighting | 1 | idle 14 | 86 | broadSwing 70 | 600 | 0 | 20 |
| 25322 | 75 | fighting | 1 | idle 17 | 86 | broadSwing 73 | 600 | 0 | 20 |
| 25375 | 81 | fighting | 1 | idle 23 | 86 | broadSwing 79 | 600 | 0 | 20 |
| 25454 | 86 | fighting | 1 | idle 28 | 86 | broadSwing 84 | 600 | 0 | 20 |
| 25488 | 89 | fighting | 1 | idle 31 | 86 | broadSwing 87 | 600 | 0 | 20 |
| 25533 | 91 | fighting | 1 | idle 33 | 86 | broadSwing 89 | 600 | 0 | 20 |
| 25567 | 93 | fighting | 1 | idle 35 | 86 | broadSwing 91 | 600 | 0 | 20 |
| 25612 | 97 | fighting | 1 | idle 39 | 86 | broadSwing 95 | 600 | 0 | 20 |
| 25787 | 101 | fighting | 1 | idle 43 | 86 | idle 3 | 600 | 0 | 20 |
| 25804 | 104 | fighting | 1 | idle 46 | 86 | idle 6 | 600 | 0 | 20 |
| 25854 | 107 | fighting | 1 | idle 49 | 86 | idle 9 | 600 | 0 | 20 |
| 25886 | 109 | fighting | 1 | idle 51 | 86 | idle 11 | 600 | 0 | 20 |
| 25934 | 112 | fighting | 1 | idle 54 | 86 | idle 14 | 600 | 0 | 20 |
| 25965 | 114 | fighting | 1 | idle 56 | 86 | idle 16 | 600 | 0 | 20 |
| 26000 | 119 | fighting | 1 | idle 61 | 86 | idle 21 | 600 | 0 | 20 |
| 26041 | 122 | fighting | 1 | idle 64 | 86 | idle 24 | 600 | 0 | 20 |
| 26089 | 125 | fighting | 1 | idle 67 | 86 | idle 27 | 600 | 0 | 20 |
| 26130 | 128 | fighting | 1 | idle 70 | 86 | idle 30 | 600 | 0 | 20 |
| 26162 | 130 | fighting | 1 | idle 72 | 86 | idle 32 | 600 | 0 | 20 |
| 26214 | 132 | fighting | 1 | idle 74 | 86 | idle 34 | 600 | 0 | 20 |
| 26245 | 134 | fighting | 1 | idle 76 | 86 | idle 36 | 600 | 0 | 20 |
