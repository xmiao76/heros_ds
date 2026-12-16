# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T20:29:33.977Z at 1280×720, Chrome (real keyboard events).
Wall 26.12 s · simulated 23.53 s across 5 scene(s) at 60 Hz · rows 491

Notes: Scenes 1–2 are complete unbroken exchanges (approach → J → hit reaction/recovery → rush warning/charge → real S sidestep → recovery); initial positions are staged once per exchange and the rush is forced in place after recovery, with no reset/teleport in between. Later scenes stage Grab/Broad Swing to show the new hold art (both facings, centered plus wall-extreme withheld/inward-throw cases) and a confirmed Broad Swing hit. All movement, attacks and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchanges so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 3 | 4 | Title → Enter: real-key duel starts |
| 69 | 1 | Exchange 1 (right-facing) staged once: Guan Yu 424, Lü Bu 760, y=590; boss AI frozen |
| 75 | 1 | ArrowRight down: Guan Yu approaches |
| 1499 | 46 | ArrowRight up: in attack range |
| 1579 | 48 | J tap: attack1 starts |
| 2753 | 74 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 3751 | 106 | attack1 finished: Guan Yu settles into idle; Lü Bu has recovered — no reset/reposition |
| 3760 | 106 | Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 3765 | 106 | S down: real depth sidestep |
| 3769 | 106 | Rolling Rush warning (locked lane) |
| 4329 | 143 | Rolling Rush charge starts |
| 4973 | 183 | Rolling Rush recovery starts (source clock continues forward) |
| 5790 | 225 | Exchange 1 complete: Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 225 |
| 6186 | 2 | Exchange 2 (left-facing) staged once after a between-exchange reset: Guan Yu 770, Lü Bu 480, y=590 |
| 6188 | 2 | ArrowLeft down: Guan Yu approaches from the right |
| 6724 | 35 | ArrowLeft up: in attack range |
| 6781 | 39 | J tap: left-facing attack1 starts |
| 7447 | 64 | left-facing attack1 contact: Lü Bu 600→594 |
| 7840 | 98 | left-facing attack1 finished: both recovered — no reset/reposition |
| 7845 | 98 | Mirrored Rolling Rush forced in place after recovery (accepted=true); no reset/reposition |
| 7850 | 98 | S down: real depth sidestep |
| 7861 | 98 | Mirrored Rolling Rush warning (locked lane) |
| 8384 | 134 | Mirrored Rolling Rush charge starts |
| 9050 | 173 | Mirrored Rolling Rush recovery starts |
| 10036 | 222 | Exchange 2 complete: mirrored Rolling Rush sidestepped; Guan Yu HP 100, continuous tick 222 |
| 10404 | 1 | Grab scene (left-facing, centered) staged: Guan Yu 600, Lü Bu 700; force Grab |
| 11175 | 39 | Grab hold (left-facing): full-body lb-grab-hold-a3 (mirrored), Guan Yu lifted at the hand |
| 11638 | 70 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 12096 | 96 | Throw landing: −15 HP, x=256, gap 444 px (clear of Lü Bu) |
| 13216 | 166 | Guan Yu gets up at the landing spot, idle |
| 13510 | 1 | Mirrored grab scene (right-facing, centered) staged: Guan Yu 720, Lü Bu 600; force Grab |
| 14256 | 39 | Mirrored grab hold (right-facing): full-body art, Guan Yu lifted at the hand |
| 15175 | 96 | Mirrored throw landing: −15 HP, x=1044, gap 444 px |
| 16294 | 163 | Mirrored landing: Guan Yu gets up fully in frame |
| 16584 | 2 | Wall-trap grab scene (left extreme): Guan Yu 92, Lü Bu 212, both y=590 |
| 16586 | 2 | Left wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17047 | 30 | Left wall-trap result: HP 100, Guan Yu x=92, Lü Bu x=212 |
| 17078 | 1 | Mirrored wall-trap grab scene (right extreme): Guan Yu 1188, Lü Bu 1068, both y=590 |
| 17080 | 1 | Right wall-trap Grab withheld by simulation (accepted=false); no warning, no throw, positions unchanged |
| 17549 | 29 | Right wall-trap result: HP 100, Guan Yu x=1188, Lü Bu x=1068 |
| 17579 | 1 | Extreme left-wall boss facing inward: Guan Yu 212, Lü Bu at wall x=92; force Grab |
| 17581 | 1 | Left wall throw allowed (accepted=true); hold at 296, landing 536 |
| 19244 | 98 | Left wall inward throw landing: x=536, gap 444 px, fully on-screen |
| 20352 | 163 | Left wall inward landing: Guan Yu gets up fully in frame |
| 20592 | 2 | Extreme right-wall boss facing inward: Guan Yu 1068, Lü Bu at wall x=1188; force Grab |
| 20595 | 2 | Right wall throw allowed (accepted=true); hold at 984, landing 744 |
| 22340 | 100 | Right wall inward throw landing: x=744, gap 444 px, fully on-screen |
| 23386 | 164 | Right wall inward landing: Guan Yu gets up fully in frame |
| 23628 | 2 | Broad Swing hit scene staged: Guan Yu 620, Lü Bu 820; no sidestep |
| 23634 | 2 | Broad Swing warning; Guan Yu stays in the reachable zone |
| 24431 | 44 | Broad Swing HIT: Guan Yu 100→86 (−14 once) at contact; rig fangtian halberd extended forward |
| 25697 | 101 | Broad Swing hit confirmation complete: HP 86 (single −14), recovery finished; no reset/reposition |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 43 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 2 |
| 90 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 164 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 206 | 4 | fighting | 1 | walk/walk 2 | 100 | idle 4 | 600 | 0 | 2 |
| 241 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 283 | 7 | fighting | 1 | walk/walk 5 | 100 | idle 7 | 600 | 0 | 2 |
| 336 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 363 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 2 |
| 417 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 2 |
| 444 | 12 | fighting | 1 | walk/walk 10 | 100 | idle 12 | 600 | 0 | 2 |
| 497 | 14 | fighting | 1 | walk/walk 12 | 100 | idle 14 | 600 | 0 | 2 |
| 576 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 2 |
| 601 | 17 | fighting | 1 | walk/walk 15 | 100 | idle 17 | 600 | 0 | 2 |
| 655 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 3 |
| 682 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 3 |
| 736 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 762 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 3 |
| 813 | 24 | fighting | 1 | walk/walk 22 | 100 | idle 24 | 600 | 0 | 3 |
| 843 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 3 |
| 891 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 923 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 3 |
| 969 | 29 | fighting | 1 | walk/walk 27 | 100 | idle 29 | 600 | 0 | 3 |
| 1003 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 3 |
| 1048 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1083 | 32 | fighting | 1 | walk/walk 30 | 100 | idle 32 | 600 | 0 | 3 |
| 1127 | 34 | fighting | 1 | walk/walk 32 | 100 | idle 34 | 600 | 0 | 4 |
| 1163 | 35 | fighting | 1 | walk/walk 33 | 100 | idle 35 | 600 | 0 | 4 |
| 1206 | 36 | fighting | 1 | walk/walk 34 | 100 | idle 36 | 600 | 0 | 4 |
| 1240 | 37 | fighting | 1 | walk/walk 35 | 100 | idle 37 | 600 | 0 | 4 |
| 1285 | 39 | fighting | 1 | walk/walk 37 | 100 | idle 39 | 600 | 0 | 4 |
| 1323 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1363 | 41 | fighting | 1 | walk/walk 39 | 100 | idle 41 | 600 | 0 | 4 |
| 1416 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1442 | 44 | fighting | 1 | walk/walk 42 | 100 | idle 44 | 600 | 0 | 4 |
| 1495 | 46 | fighting | 1 | walk/walk 44 | 100 | idle 46 | 600 | 0 | 4 |
| 1526 | 47 | fighting | 1 | idle | 100 | idle 47 | 600 | 0 | 4 |
| 1561 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1608 | 49 | fighting | 1 | idle 2 | 100 | idle 49 | 600 | 0 | 4 |
| 1642 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1866 | 53 | fighting | 1 | attack/attack1 1 | 100 | idle 53 | 600 | 0 | 5 |
| 1896 | 54 | fighting | 1 | attack/attack1 2 | 100 | idle 54 | 600 | 0 | 5 |
| 1921 | 55 | fighting | 1 | attack/attack1 3 | 100 | idle 55 | 600 | 0 | 5 |
| 1973 | 57 | fighting | 1 | attack/attack1 5 | 100 | idle 57 | 600 | 0 | 5 |
| 2000 | 58 | fighting | 1 | attack/attack1 6 | 100 | idle 58 | 600 | 0 | 5 |
| 2052 | 59 | fighting | 1 | attack/attack1 7 | 100 | idle 59 | 600 | 0 | 5 |
| 2087 | 61 | fighting | 1 | attack/attack1 9 | 100 | idle 61 | 600 | 0 | 5 |
| 2131 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2168 | 63 | fighting | 1 | attack/attack1 11 | 100 | idle 63 | 600 | 0 | 5 |
| 2210 | 64 | fighting | 1 | attack/attack1 12 | 100 | idle 64 | 600 | 0 | 5 |
| 2245 | 66 | fighting | 1 | attack/attack1 14 | 100 | idle 66 | 600 | 0 | 5 |
| 2290 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2323 | 68 | fighting | 1 | attack/attack1 16 | 100 | idle 68 | 600 | 0 | 5 |
| 2370 | 70 | fighting | 1 | attack/attack1 18 | 100 | idle 70 | 600 | 0 | 5 |
| 2401 | 71 | fighting | 1 | attack/attack1 19 | 100 | idle 71 | 600 | 0 | 5 |
| 2749 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2764 | 74 | fighting | 1 | attack/attack1 22 | 100 | hit 2 | 594 | 1 | 6 |
| 2809 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 2842 | 77 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 6 |
| 2887 | 78 | fighting | 1 | attack/attack1 26 | 100 | hit 6 | 594 | 1 | 6 |
| 2922 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 2964 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 3015 | 82 | fighting | 1 | attack/attack1 30 | 100 | hit 10 | 594 | 1 | 6 |
| 3041 | 83 | fighting | 1 | attack/attack1 31 | 100 | hit 11 | 594 | 1 | 6 |
| 3093 | 85 | fighting | 1 | attack/attack1 33 | 100 | hit 13 | 594 | 1 | 6 |
| 3120 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3171 | 87 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 6 |
| 3205 | 88 | fighting | 1 | attack/attack1 36 | 100 | idle | 594 | 1 | 6 |
| 3251 | 90 | fighting | 1 | attack/attack1 38 | 100 | idle 2 | 594 | 1 | 6 |
| 3284 | 91 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 6 |
| 3328 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3363 | 93 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 6 |
| 3406 | 95 | fighting | 1 | attack/attack1 43 | 100 | idle 7 | 594 | 1 | 6 |
| 3456 | 96 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 6 |
| 3483 | 97 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 6 |
| 3535 | 100 | fighting | 1 | attack/attack1 48 | 100 | idle 12 | 594 | 1 | 6 |
| 3560 | 101 | fighting | 1 | attack/attack1 49 | 100 | idle 13 | 594 | 1 | 6 |
| 3738 | 104 | fighting | 1 | idle 2 | 100 | idle 16 | 594 | 1 | 6 |
| 3761 | 106 | fighting | 1 | idle 4 | 100 | rushWindup [rush] | 594 | 1 | 6 |
| 3932 | 111 | fighting | 1 | walk/walk 4 | 100 | rushWindup 5 [rush] | 594 | 1 | 7 |
| 3960 | 114 | fighting | 1 | walk/walk 7 | 100 | rushWindup 8 [rush] | 594 | 1 | 7 |
| 4011 | 120 | fighting | 1 | walk/walk 13 | 100 | rushWindup 14 [rush] | 594 | 1 | 7 |
| 4041 | 123 | fighting | 1 | walk/walk 16 | 100 | rushWindup 17 [rush] | 594 | 1 | 8 |
| 4091 | 129 | fighting | 1 | walk/walk 22 | 100 | rushWindup 23 [rush] | 594 | 1 | 8 |
| 4121 | 131 | fighting | 1 | walk/walk 24 | 100 | rushWindup 25 [rush] | 594 | 1 | 8 |
| 4170 | 133 | fighting | 1 | walk/walk 26 | 100 | rushWindup 27 [rush] | 594 | 1 | 8 |
| 4214 | 138 | fighting | 1 | walk/walk 31 | 100 | rushWindup 32 [rush] | 594 | 1 | 8 |
| 4248 | 140 | fighting | 1 | walk/walk 33 | 100 | rushWindup 34 [rush] | 594 | 1 | 9 |
| 4293 | 141 | fighting | 1 | walk/walk 34 | 100 | rushWindup 35 [rush] | 594 | 1 | 9 |
| 4326 | 143 | fighting | 1 | walk/walk 36 | 100 | rushCharge 1 | 594 | 1 | 9 |
| 4370 | 147 | fighting | 1 | walk/walk 40 | 100 | rushCharge 5 | 594 | 1 | 9 |
| 4410 | 149 | fighting | 1 | walk/walk 42 | 100 | rushCharge 7 | 594 | 1 | 9 |
| 4448 | 151 | fighting | 1 | walk/walk 44 | 100 | rushCharge 9 | 594 | 1 | 9 |
| 4489 | 153 | fighting | 1 | walk/walk 46 | 100 | rushCharge 11 | 594 | 1 | 9 |
| 4682 | 156 | fighting | 1 | walk/walk 49 | 100 | rushCharge 14 | 594 | 1 | 10 |
| 4736 | 162 | fighting | 1 | walk/walk 55 | 100 | rushCharge 20 | 594 | 1 | 10 |
| 4762 | 164 | fighting | 1 | walk/walk 57 | 100 | rushCharge 22 | 594 | 1 | 10 |
| 4813 | 170 | fighting | 1 | walk/walk 63 | 100 | rushCharge 28 | 594 | 1 | 10 |
| 4847 | 172 | fighting | 1 | walk/walk 65 | 100 | rushCharge 30 | 594 | 1 | 11 |
| 4890 | 175 | fighting | 1 | walk/walk 68 | 100 | rushCharge 33 | 594 | 1 | 11 |
| 4927 | 177 | fighting | 1 | walk/walk 70 | 100 | rushCharge 35 | 594 | 1 | 11 |
| 4970 | 183 | fighting | 1 | walk/walk 76 | 100 | rushRecover 2 | 594 | 1 | 11 |
| 5002 | 185 | fighting | 1 | walk/walk 78 | 100 | rushRecover 4 | 594 | 1 | 11 |
| 5054 | 186 | fighting | 1 | walk/walk 79 | 100 | rushRecover 5 | 594 | 1 | 11 |
| 5080 | 188 | fighting | 1 | walk/walk 81 | 100 | rushRecover 7 | 594 | 1 | 12 |
| 5133 | 192 | fighting | 1 | walk/walk 85 | 100 | rushRecover 11 | 594 | 1 | 12 |
| 5161 | 194 | fighting | 1 | walk/walk 87 | 100 | rushRecover 13 | 594 | 1 | 12 |
| 5213 | 198 | fighting | 1 | walk/walk 91 | 100 | rushRecover 17 | 594 | 1 | 12 |
| 5244 | 200 | fighting | 1 | walk/walk 93 | 100 | rushRecover 19 | 594 | 1 | 12 |
| 5292 | 201 | fighting | 1 | walk/walk 94 | 100 | rushRecover 20 | 594 | 1 | 12 |
| 5324 | 203 | fighting | 1 | walk/walk 96 | 100 | rushRecover 22 | 594 | 1 | 13 |
| 5371 | 207 | fighting | 1 | walk/walk 100 | 100 | rushRecover 26 | 594 | 1 | 13 |
| 5401 | 209 | fighting | 1 | walk/walk 102 | 100 | rushRecover 28 | 594 | 1 | 13 |
| 5450 | 211 | fighting | 1 | walk/walk 104 | 100 | rushRecover 30 | 594 | 1 | 13 |
| 5494 | 215 | fighting | 1 | walk/walk 108 | 100 | rushRecover 34 | 594 | 1 | 13 |
| 5528 | 216 | fighting | 1 | walk/walk 109 | 100 | rushRecover 35 | 594 | 1 | 13 |
| 5574 | 218 | fighting | 1 | walk/walk 111 | 100 | rushRecover 37 | 594 | 1 | 13 |
| 5606 | 220 | fighting | 1 | walk/walk 113 | 100 | rushRecover 39 | 594 | 1 | 14 |
| 5783 | 225 | fighting | 1 | walk/walk 118 | 100 | idle | 594 | 1 | 14 |
| 5809 | 227 | fighting | 1 | idle 1 | 100 | idle 2 | 594 | 1 | 14 |
| 5845 | 230 | fighting | 1 | idle 4 | 100 | idle 5 | 594 | 1 | 14 |
| 5893 | 233 | fighting | 1 | idle 7 | 100 | idle 8 | 594 | 1 | 14 |
| 5925 | 235 | fighting | 1 | idle 9 | 100 | idle 10 | 594 | 1 | 14 |
| 5963 | 240 | fighting | 1 | idle 14 | 100 | idle 15 | 594 | 1 | 14 |
| 6005 | 243 | fighting | 1 | idle 17 | 100 | idle 18 | 594 | 1 | 14 |
| 6053 | 246 | fighting | 1 | idle 20 | 100 | idle 21 | 594 | 1 | 14 |
| 6085 | 248 | fighting | 1 | idle 22 | 100 | idle 23 | 594 | 1 | 14 |
| 6132 | 250 | fighting | 1 | idle 24 | 100 | idle 25 | 594 | 1 | 14 |
| 6164 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 15 |
| 6215 | 4 | fighting | 1 | walk/walk 1 | 100 | idle 4 | 600 | 0 | 15 |
| 6296 | 8 | fighting | 1 | walk/walk 5 | 100 | idle 8 | 600 | 0 | 15 |
| 6322 | 10 | fighting | 1 | walk/walk 7 | 100 | idle 10 | 600 | 0 | 15 |
| 6374 | 14 | fighting | 1 | walk/walk 11 | 100 | idle 14 | 600 | 0 | 15 |
| 6401 | 16 | fighting | 1 | walk/walk 13 | 100 | idle 16 | 600 | 0 | 15 |
| 6453 | 18 | fighting | 1 | walk/walk 15 | 100 | idle 18 | 600 | 0 | 15 |
| 6494 | 22 | fighting | 1 | walk/walk 19 | 100 | idle 22 | 600 | 0 | 16 |
| 6531 | 24 | fighting | 1 | walk/walk 21 | 100 | idle 24 | 600 | 0 | 16 |
| 6562 | 26 | fighting | 1 | walk/walk 23 | 100 | idle 26 | 600 | 0 | 16 |
| 6611 | 27 | fighting | 1 | walk/walk 24 | 100 | idle 27 | 600 | 0 | 16 |
| 6651 | 31 | fighting | 1 | walk/walk 28 | 100 | idle 31 | 600 | 0 | 16 |
| 6690 | 33 | fighting | 1 | walk/walk 30 | 100 | idle 33 | 600 | 0 | 16 |
| 6746 | 37 | fighting | 1 | idle 1 | 100 | idle 37 | 600 | 0 | 17 |
| 6810 | 41 | fighting | 1 | attack/attack1 | 100 | idle 41 | 600 | 0 | 18 |
| 6841 | 42 | fighting | 1 | attack/attack1 1 | 100 | idle 42 | 600 | 0 | 18 |
| 6891 | 44 | fighting | 1 | attack/attack1 3 | 100 | idle 44 | 600 | 0 | 18 |
| 6921 | 46 | fighting | 1 | attack/attack1 5 | 100 | idle 46 | 600 | 0 | 18 |
| 6970 | 50 | fighting | 1 | attack/attack1 9 | 100 | idle 50 | 600 | 0 | 18 |
| 7015 | 52 | fighting | 1 | attack/attack1 11 | 100 | idle 52 | 600 | 0 | 18 |
| 7047 | 54 | fighting | 1 | attack/attack1 13 | 100 | idle 54 | 600 | 0 | 18 |
| 7088 | 57 | fighting | 1 | attack/attack1 16 | 100 | idle 57 | 600 | 0 | 18 |
| 7124 | 59 | fighting | 1 | attack/attack1 18 | 100 | idle 59 | 600 | 0 | 18 |
| 7447 | 64 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 19 |
| 7490 | 70 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 19 |
| 7529 | 76 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 19 |
| 7570 | 80 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 19 |
| 7602 | 83 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 19 |
| 7649 | 86 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 19 |
| 7834 | 96 | fighting | 1 | idle 5 | 100 | idle 19 | 594 | 1 | 19 |
| 7841 | 98 | fighting | 1 | idle 7 | 100 | idle 21 | 594 | 1 | 19 |
| 8021 | 103 | fighting | 1 | walk/walk 4 | 100 | rushWindup 5 [rush] | 594 | 1 | 20 |
| 8047 | 106 | fighting | 1 | walk/walk 7 | 100 | rushWindup 8 [rush] | 594 | 1 | 20 |
| 8081 | 109 | fighting | 1 | walk/walk 10 | 100 | rushWindup 11 [rush] | 594 | 1 | 20 |
| 8124 | 115 | fighting | 1 | walk/walk 16 | 100 | rushWindup 17 [rush] | 594 | 1 | 20 |
| 8175 | 118 | fighting | 1 | walk/walk 19 | 100 | rushWindup 20 [rush] | 594 | 1 | 20 |
| 8201 | 121 | fighting | 1 | walk/walk 22 | 100 | rushWindup 23 [rush] | 594 | 1 | 20 |
| 8254 | 126 | fighting | 1 | walk/walk 27 | 100 | rushWindup 28 [rush] | 594 | 1 | 20 |
| 8294 | 129 | fighting | 1 | walk/walk 30 | 100 | rushWindup 31 [rush] | 594 | 1 | 20 |
| 8331 | 131 | fighting | 1 | walk/walk 32 | 100 | rushWindup 33 [rush] | 594 | 1 | 20 |
| 8370 | 134 | fighting | 1 | walk/walk 35 | 100 | rushCharge | 594 | 1 | 20 |
| 8411 | 136 | fighting | 1 | walk/walk 37 | 100 | rushCharge 2 | 594 | 1 | 20 |
| 8451 | 138 | fighting | 1 | walk/walk 39 | 100 | rushCharge 4 | 594 | 1 | 20 |
| 8489 | 140 | fighting | 1 | walk/walk 41 | 100 | rushCharge 6 | 594 | 1 | 20 |
| 8526 | 144 | fighting | 1 | walk/walk 45 | 100 | rushCharge 10 | 594 | 1 | 20 |
| 8567 | 146 | fighting | 1 | walk/walk 47 | 100 | rushCharge 12 | 594 | 1 | 20 |
| 8608 | 147 | fighting | 1 | walk/walk 48 | 100 | rushCharge 13 | 594 | 1 | 20 |
| 8788 | 152 | fighting | 1 | walk/walk 53 | 100 | rushCharge 18 | 594 | 1 | 20 |
| 8813 | 155 | fighting | 1 | walk/walk 56 | 100 | rushCharge 21 | 594 | 1 | 20 |
| 8843 | 157 | fighting | 1 | walk/walk 58 | 100 | rushCharge 23 | 594 | 1 | 20 |
| 8890 | 160 | fighting | 1 | walk/walk 61 | 100 | rushCharge 26 | 594 | 1 | 20 |
| 8920 | 162 | fighting | 1 | walk/walk 63 | 100 | rushCharge 28 | 594 | 1 | 20 |
| 8968 | 168 | fighting | 1 | walk/walk 69 | 100 | rushCharge 34 | 594 | 1 | 20 |
| 9014 | 170 | fighting | 1 | walk/walk 71 | 100 | rushCharge 36 | 594 | 1 | 20 |
| 9046 | 173 | fighting | 1 | walk/walk 74 | 100 | rushRecover | 594 | 1 | 20 |
| 9088 | 177 | fighting | 1 | walk/walk 78 | 100 | rushRecover 4 | 594 | 1 | 20 |
| 9128 | 179 | fighting | 1 | walk/walk 80 | 100 | rushRecover 6 | 594 | 1 | 20 |
| 9171 | 181 | fighting | 1 | walk/walk 82 | 100 | rushRecover 8 | 594 | 1 | 20 |
| 9206 | 183 | fighting | 1 | walk/walk 84 | 100 | rushRecover 10 | 594 | 1 | 20 |
| 9240 | 185 | fighting | 1 | walk/walk 86 | 100 | rushRecover 12 | 594 | 1 | 20 |
| 9283 | 189 | fighting | 1 | walk/walk 90 | 100 | rushRecover 16 | 594 | 1 | 20 |
| 9336 | 191 | fighting | 1 | walk/walk 92 | 100 | rushRecover 18 | 594 | 1 | 20 |
| 9362 | 192 | fighting | 1 | walk/walk 93 | 100 | rushRecover 19 | 594 | 1 | 20 |
| 9413 | 196 | fighting | 1 | walk/walk 97 | 100 | rushRecover 23 | 594 | 1 | 20 |
| 9451 | 198 | fighting | 1 | walk/walk 99 | 100 | rushRecover 25 | 594 | 1 | 20 |
| 9489 | 200 | fighting | 1 | walk/walk 101 | 100 | rushRecover 27 | 594 | 1 | 20 |
| 9520 | 202 | fighting | 1 | walk/walk 103 | 100 | rushRecover 29 | 594 | 1 | 20 |
| 9568 | 206 | fighting | 1 | walk/walk 107 | 100 | rushRecover 33 | 594 | 1 | 20 |
| 9611 | 207 | fighting | 1 | walk/walk 108 | 100 | rushRecover 34 | 594 | 1 | 20 |
| 9645 | 209 | fighting | 1 | walk/walk 110 | 100 | rushRecover 36 | 594 | 1 | 20 |
| 9851 | 213 | fighting | 1 | walk/walk 114 | 100 | rushRecover 40 | 594 | 1 | 20 |
| 10030 | 222 | fighting | 1 | walk/walk 123 | 100 | idle 5 | 594 | 1 | 20 |
| 10058 | 225 | fighting | 1 | idle 2 | 100 | idle 8 | 594 | 1 | 20 |
| 10129 | 232 | fighting | 1 | idle 9 | 100 | idle 15 | 594 | 1 | 20 |
| 10176 | 235 | fighting | 1 | idle 12 | 100 | idle 18 | 594 | 1 | 20 |
| 10208 | 239 | fighting | 1 | idle 16 | 100 | idle 22 | 594 | 1 | 20 |
| 10244 | 245 | fighting | 1 | idle 22 | 100 | idle 28 | 594 | 0 | 20 |
| 10281 | 248 | fighting | 1 | idle 25 | 100 | idle 31 | 594 | 0 | 20 |
| 10333 | 251 | fighting | 1 | idle 28 | 100 | idle 34 | 594 | 0 | 20 |
| 10365 | 252 | fighting | 1 | idle 29 | 100 | idle 35 | 594 | 0 | 20 |
| 10402 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 10441 | 3 | fighting | 1 | idle 3 | 100 | grabWindup 2 [grab] | 600 | 0 | 20 |
| 10486 | 5 | fighting | 1 | idle 5 | 100 | grabWindup 4 [grab] | 600 | 0 | 20 |
| 10526 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 20 |
| 10564 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 10615 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 10641 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 13 [grab] | 600 | 0 | 20 |
| 10812 | 19 | fighting | 1 | idle 19 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 10850 | 22 | fighting | 1 | idle 22 | 100 | grabWindup 21 [grab] | 600 | 0 | 20 |
| 10890 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 10921 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 11143 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 11173 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 11202 | 42 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 11242 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 11281 | 51 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 11333 | 53 | fighting | 1 | grabbed/grabbed 22 | 100 | grabHold 22 | 600 | 0 | 20 |
| 11368 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 11531 | 62 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 11571 | 65 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 20 |
| 11608 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 11641 | 70 | fighting | 1 | thrown/thrown 1 | 100 | throw 13 | 600 | 0 | 20 |
| 11692 | 75 | fighting | 1 | thrown/thrown 6 | 100 | throw 18 | 600 | 0 | 20 |
| 11726 | 78 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 11769 | 80 | fighting | 1 | thrown/thrown 11 | 100 | throw 23 | 600 | 0 | 20 |
| 11805 | 83 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 11847 | 88 | fighting | 1 | thrown/thrown 19 | 100 | throw 31 | 600 | 0 | 20 |
| 11884 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 11927 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 12090 | 96 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 12121 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 12165 | 101 | fighting | 1 | knockdown/knockdown 8 | 85 | throw 44 | 600 | 0 | 20 |
| 12347 | 107 | fighting | 1 | knockdown/knockdown 14 | 85 | idle 4 | 600 | 0 | 20 |
| 12370 | 110 | fighting | 1 | knockdown/knockdown 17 | 85 | idle 7 | 600 | 0 | 20 |
| 12401 | 114 | fighting | 1 | knockdown/knockdown 21 | 85 | idle 11 | 600 | 0 | 20 |
| 12446 | 117 | fighting | 1 | knockdown/knockdown 24 | 85 | idle 14 | 600 | 0 | 20 |
| 12495 | 124 | fighting | 1 | knockdown/knockdown 31 | 85 | idle 21 | 600 | 0 | 20 |
| 12527 | 127 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 12574 | 129 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 12606 | 132 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 12644 | 135 | fighting | 1 | getup/getup 10 | 85 | idle 32 | 600 | 0 | 20 |
| 12683 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 12728 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 12776 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 12854 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 12884 | 149 | fighting | 1 | getup/getup 24 | 85 | idle 46 | 600 | 0 | 20 |
| 12932 | 153 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 13012 | 157 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 13041 | 159 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 13214 | 163 | fighting | 1 | idle 2 | 85 | idle 60 | 600 | 0 | 20 |
| 13245 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 13291 | 171 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 13322 | 173 | fighting | 1 | idle 12 | 85 | idle 70 | 600 | 0 | 20 |
| 13369 | 178 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 13401 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 13447 | 183 | fighting | 1 | idle 22 | 85 | idle 80 | 600 | 0 | 20 |
| 13481 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 13676 | 3 | fighting | 1 | idle 3 | 100 | grabWindup 2 [grab] | 600 | 0 | 20 |
| 13682 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 7 [grab] | 600 | 0 | 20 |
| 13730 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 13760 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 13925 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 13977 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 14003 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 20 |
| 14054 | 30 | fighting | 1 | idle 30 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 14226 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 14255 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 14284 | 42 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 14337 | 46 | fighting | 1 | grabbed/grabbed 15 | 100 | grabHold 15 | 600 | 0 | 20 |
| 14364 | 48 | fighting | 1 | grabbed/grabbed 17 | 100 | grabHold 17 | 600 | 0 | 20 |
| 14416 | 54 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 14442 | 56 | fighting | 1 | grabbed/grabbed 25 | 100 | grabHold 25 | 600 | 0 | 20 |
| 14606 | 62 | fighting | 1 | grabbed/grabbed 31 | 100 | throw 5 | 600 | 0 | 20 |
| 14651 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 14685 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 14730 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 14767 | 74 | fighting | 1 | thrown/thrown 5 | 100 | throw 17 | 600 | 0 | 20 |
| 14807 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 14846 | 81 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 14886 | 84 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 14925 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 14963 | 90 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 15006 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 15170 | 96 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 15203 | 98 | fighting | 1 | knockdown/knockdown 5 | 85 | throw 41 | 600 | 0 | 20 |
| 15388 | 103 | fighting | 1 | knockdown/knockdown 10 | 85 | idle | 600 | 0 | 20 |
| 15401 | 109 | fighting | 1 | knockdown/knockdown 16 | 85 | idle 6 | 600 | 0 | 20 |
| 15442 | 112 | fighting | 1 | knockdown/knockdown 19 | 85 | idle 9 | 600 | 0 | 20 |
| 15481 | 115 | fighting | 1 | knockdown/knockdown 22 | 85 | idle 12 | 600 | 0 | 20 |
| 15521 | 118 | fighting | 1 | knockdown/knockdown 25 | 85 | idle 15 | 600 | 0 | 20 |
| 15568 | 123 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 15615 | 126 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 15646 | 128 | fighting | 1 | getup/getup 3 | 85 | idle 25 | 600 | 0 | 20 |
| 15682 | 133 | fighting | 1 | getup/getup 8 | 85 | idle 30 | 600 | 0 | 20 |
| 15725 | 135 | fighting | 1 | getup/getup 10 | 85 | idle 32 | 600 | 0 | 20 |
| 15772 | 136 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 15803 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 15851 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 15890 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 15931 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 15968 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 16000 | 151 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 16047 | 153 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 16089 | 157 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 16125 | 159 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 16292 | 163 | fighting | 1 | idle 2 | 85 | idle 60 | 600 | 0 | 20 |
| 16329 | 166 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 16361 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 16400 | 173 | fighting | 1 | idle 12 | 85 | idle 70 | 600 | 0 | 20 |
| 16441 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 16488 | 178 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 16525 | 183 | fighting | 1 | idle 22 | 85 | idle 80 | 600 | 0 | 20 |
| 16567 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 16614 | 4 | fighting | 1 | idle 4 | 100 | idle 4 | 600 | 0 | 20 |
| 16646 | 6 | fighting | 1 | idle 6 | 100 | idle 6 | 600 | 0 | 20 |
| 16682 | 9 | fighting | 1 | idle 9 | 100 | idle 9 | 600 | 0 | 20 |
| 16726 | 11 | fighting | 1 | idle 11 | 100 | idle 11 | 600 | 0 | 20 |
| 16774 | 13 | fighting | 1 | idle 13 | 100 | idle 13 | 600 | 0 | 20 |
| 16806 | 15 | fighting | 1 | idle 15 | 100 | idle 15 | 600 | 0 | 20 |
| 16850 | 19 | fighting | 1 | idle 19 | 100 | idle 19 | 600 | 0 | 20 |
| 16884 | 21 | fighting | 1 | idle 21 | 100 | idle 21 | 600 | 0 | 20 |
| 16930 | 23 | fighting | 1 | idle 23 | 100 | idle 23 | 600 | 0 | 20 |
| 16962 | 24 | fighting | 1 | idle 24 | 100 | idle 24 | 600 | 0 | 20 |
| 17010 | 28 | fighting | 1 | idle 28 | 100 | idle 28 | 600 | 0 | 20 |
| 17042 | 30 | fighting | 1 | idle 30 | 100 | idle 30 | 600 | 0 | 20 |
| 17080 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17122 | 5 | fighting | 1 | idle 5 | 100 | idle 5 | 600 | 0 | 20 |
| 17170 | 7 | fighting | 1 | idle 7 | 100 | idle 7 | 600 | 0 | 20 |
| 17202 | 9 | fighting | 1 | idle 9 | 100 | idle 9 | 600 | 0 | 20 |
| 17244 | 13 | fighting | 1 | idle 13 | 100 | idle 13 | 600 | 0 | 20 |
| 17280 | 14 | fighting | 1 | idle 14 | 100 | idle 14 | 600 | 0 | 20 |
| 17325 | 16 | fighting | 1 | idle 16 | 100 | idle 16 | 600 | 0 | 20 |
| 17369 | 20 | fighting | 1 | idle 20 | 100 | idle 20 | 600 | 0 | 20 |
| 17400 | 22 | fighting | 1 | idle 22 | 100 | idle 22 | 600 | 0 | 20 |
| 17452 | 24 | fighting | 1 | idle 24 | 100 | idle 24 | 600 | 0 | 20 |
| 17484 | 26 | fighting | 1 | idle 26 | 100 | idle 26 | 600 | 0 | 20 |
| 17525 | 29 | fighting | 1 | idle 29 | 100 | idle 29 | 600 | 0 | 20 |
| 17561 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 17733 | 6 | fighting | 1 | idle 6 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 17766 | 8 | fighting | 1 | idle 8 | 100 | grabWindup 7 [grab] | 600 | 0 | 20 |
| 17813 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 17985 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 20 |
| 18011 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 20 [grab] | 600 | 0 | 20 |
| 18051 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 20 |
| 18089 | 30 | fighting | 1 | idle 30 | 100 | grabWindup 29 [grab] | 600 | 0 | 20 |
| 18279 | 36 | fighting | 1 | grabbed/grabbed 5 | 100 | grabHold 5 | 600 | 0 | 20 |
| 18331 | 39 | fighting | 1 | grabbed/grabbed 8 | 100 | grabHold 8 | 600 | 0 | 20 |
| 18367 | 42 | fighting | 1 | grabbed/grabbed 11 | 100 | grabHold 11 | 600 | 0 | 20 |
| 18409 | 48 | fighting | 1 | grabbed/grabbed 17 | 100 | grabHold 17 | 600 | 0 | 20 |
| 18446 | 51 | fighting | 1 | grabbed/grabbed 20 | 100 | grabHold 20 | 600 | 0 | 20 |
| 18487 | 54 | fighting | 1 | grabbed/grabbed 23 | 100 | grabHold 23 | 600 | 0 | 20 |
| 18666 | 59 | fighting | 1 | grabbed/grabbed 28 | 100 | throw 2 | 600 | 0 | 20 |
| 18693 | 64 | fighting | 1 | grabbed/grabbed 33 | 100 | throw 7 | 600 | 0 | 20 |
| 18733 | 67 | fighting | 1 | grabbed/grabbed 36 | 100 | throw 10 | 600 | 0 | 20 |
| 18772 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 18807 | 74 | fighting | 1 | thrown/thrown 5 | 100 | throw 17 | 600 | 0 | 20 |
| 18850 | 77 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 18890 | 79 | fighting | 1 | thrown/thrown 10 | 100 | throw 22 | 600 | 0 | 20 |
| 18927 | 81 | fighting | 1 | thrown/thrown 12 | 100 | throw 24 | 600 | 0 | 20 |
| 18963 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 19007 | 88 | fighting | 1 | thrown/thrown 19 | 100 | throw 31 | 600 | 0 | 20 |
| 19040 | 90 | fighting | 1 | thrown/thrown 21 | 100 | throw 33 | 600 | 0 | 20 |
| 19085 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 19239 | 96 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 19288 | 101 | fighting | 1 | knockdown/knockdown 8 | 85 | throw 44 | 600 | 0 | 20 |
| 19463 | 103 | fighting | 1 | knockdown/knockdown 10 | 85 | idle | 600 | 0 | 20 |
| 19495 | 109 | fighting | 1 | knockdown/knockdown 16 | 85 | idle 6 | 600 | 0 | 20 |
| 19574 | 116 | fighting | 1 | knockdown/knockdown 23 | 85 | idle 13 | 600 | 0 | 20 |
| 19606 | 119 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 19651 | 125 | fighting | 1 | getup/getup | 85 | idle 22 | 600 | 0 | 20 |
| 19682 | 127 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 19732 | 130 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 19763 | 132 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 19801 | 135 | fighting | 1 | getup/getup 10 | 85 | idle 32 | 600 | 0 | 20 |
| 19843 | 138 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 19888 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 19921 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 19968 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 20001 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 20048 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 20081 | 151 | fighting | 1 | getup/getup 26 | 85 | idle 48 | 600 | 0 | 20 |
| 20126 | 155 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 20175 | 157 | fighting | 1 | getup/getup 32 | 85 | idle 54 | 600 | 0 | 20 |
| 20204 | 159 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 20350 | 163 | fighting | 1 | idle 2 | 85 | idle 60 | 600 | 0 | 20 |
| 20401 | 168 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 20445 | 170 | fighting | 1 | idle 9 | 85 | idle 67 | 600 | 0 | 20 |
| 20493 | 173 | fighting | 1 | idle 12 | 85 | idle 70 | 600 | 0 | 20 |
| 20523 | 175 | fighting | 1 | idle 14 | 85 | idle 72 | 600 | 0 | 20 |
| 20563 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 20603 | 2 | fighting | 1 | idle 2 | 100 | grabWindup [grab] | 600 | 0 | 20 |
| 20765 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 5 [grab] | 600 | 0 | 20 |
| 20816 | 12 | fighting | 1 | idle 12 | 100 | grabWindup 10 [grab] | 600 | 0 | 20 |
| 20842 | 14 | fighting | 1 | idle 14 | 100 | grabWindup 12 [grab] | 600 | 0 | 20 |
| 21022 | 20 | fighting | 1 | idle 20 | 100 | grabWindup 18 [grab] | 600 | 0 | 20 |
| 21048 | 23 | fighting | 1 | idle 23 | 100 | grabWindup 21 [grab] | 600 | 0 | 20 |
| 21089 | 29 | fighting | 1 | idle 29 | 100 | grabWindup 27 [grab] | 600 | 0 | 20 |
| 21280 | 35 | fighting | 1 | grabbed/grabbed 3 | 100 | grabHold 3 | 600 | 0 | 20 |
| 21331 | 38 | fighting | 1 | grabbed/grabbed 6 | 100 | grabHold 6 | 600 | 0 | 20 |
| 21371 | 44 | fighting | 1 | grabbed/grabbed 12 | 100 | grabHold 12 | 600 | 0 | 20 |
| 21409 | 48 | fighting | 1 | grabbed/grabbed 16 | 100 | grabHold 16 | 600 | 0 | 20 |
| 21455 | 50 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 20 |
| 21486 | 53 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 20 |
| 21675 | 58 | fighting | 1 | grabbed/grabbed 26 | 100 | throw | 600 | 0 | 20 |
| 21681 | 64 | fighting | 1 | grabbed/grabbed 32 | 100 | throw 6 | 600 | 0 | 20 |
| 21729 | 66 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 20 |
| 21761 | 69 | fighting | 1 | grabbed/grabbed 37 | 100 | throw 11 | 600 | 0 | 20 |
| 21807 | 73 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 21854 | 76 | fighting | 1 | thrown/thrown 6 | 100 | throw 18 | 600 | 0 | 20 |
| 21886 | 78 | fighting | 1 | thrown/thrown 8 | 100 | throw 20 | 600 | 0 | 20 |
| 21932 | 83 | fighting | 1 | thrown/thrown 13 | 100 | throw 25 | 600 | 0 | 20 |
| 21965 | 85 | fighting | 1 | thrown/thrown 15 | 100 | throw 27 | 600 | 0 | 20 |
| 22017 | 87 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 22044 | 89 | fighting | 1 | thrown/thrown 19 | 100 | throw 31 | 600 | 0 | 20 |
| 22096 | 93 | fighting | 1 | thrown/thrown 23 | 100 | throw 35 | 600 | 0 | 20 |
| 22333 | 97 | fighting | 1 | knockdown/knockdown 3 | 85 | throw 39 | 600 | 0 | 20 |
| 22360 | 100 | fighting | 1 | knockdown/knockdown 6 | 85 | throw 42 | 600 | 0 | 20 |
| 22610 | 109 | fighting | 1 | knockdown/knockdown 15 | 85 | idle 5 | 600 | 0 | 20 |
| 22645 | 113 | fighting | 1 | knockdown/knockdown 19 | 85 | idle 9 | 600 | 0 | 20 |
| 22683 | 121 | fighting | 1 | knockdown/knockdown 27 | 85 | idle 17 | 600 | 0 | 20 |
| 22725 | 124 | fighting | 1 | knockdown/knockdown 30 | 85 | idle 20 | 600 | 0 | 20 |
| 22772 | 128 | fighting | 1 | getup/getup 2 | 85 | idle 24 | 600 | 0 | 20 |
| 22803 | 131 | fighting | 1 | getup/getup 5 | 85 | idle 27 | 600 | 0 | 20 |
| 22851 | 137 | fighting | 1 | getup/getup 11 | 85 | idle 33 | 600 | 0 | 20 |
| 22883 | 139 | fighting | 1 | getup/getup 13 | 85 | idle 35 | 600 | 0 | 20 |
| 22931 | 143 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 22963 | 145 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 23004 | 147 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 23042 | 149 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 23084 | 151 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 23136 | 154 | fighting | 1 | getup/getup 28 | 85 | idle 50 | 600 | 0 | 20 |
| 23162 | 156 | fighting | 1 | getup/getup 30 | 85 | idle 52 | 600 | 0 | 20 |
| 23215 | 160 | fighting | 1 | getup/getup 34 | 85 | idle 56 | 600 | 0 | 20 |
| 23384 | 164 | fighting | 1 | idle 2 | 85 | idle 60 | 600 | 0 | 20 |
| 23400 | 167 | fighting | 1 | idle 5 | 85 | idle 63 | 600 | 0 | 20 |
| 23455 | 169 | fighting | 1 | idle 7 | 85 | idle 65 | 600 | 0 | 20 |
| 23487 | 172 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 23525 | 177 | fighting | 1 | idle 15 | 85 | idle 73 | 600 | 0 | 20 |
| 23565 | 179 | fighting | 1 | idle 17 | 85 | idle 75 | 600 | 0 | 20 |
| 23600 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 23645 | 2 | fighting | 1 | idle 2 | 100 | broadSwing [broadSwing] | 600 | 0 | 20 |
| 23796 | 7 | fighting | 1 | idle 7 | 100 | broadSwing 5 [broadSwing] | 600 | 0 | 20 |
| 23849 | 12 | fighting | 1 | idle 12 | 100 | broadSwing 10 [broadSwing] | 600 | 0 | 20 |
| 23881 | 14 | fighting | 1 | idle 14 | 100 | broadSwing 12 [broadSwing] | 600 | 0 | 20 |
| 23926 | 17 | fighting | 1 | idle 17 | 100 | broadSwing 15 [broadSwing] | 600 | 0 | 20 |
| 23962 | 19 | fighting | 1 | idle 19 | 100 | broadSwing 17 [broadSwing] | 600 | 0 | 20 |
| 24004 | 24 | fighting | 1 | idle 24 | 100 | broadSwing 22 [broadSwing] | 600 | 0 | 20 |
| 24056 | 26 | fighting | 1 | idle 26 | 100 | broadSwing 24 [broadSwing] | 600 | 0 | 20 |
| 24082 | 29 | fighting | 1 | idle 29 | 100 | broadSwing 27 [broadSwing] | 600 | 0 | 20 |
| 24135 | 33 | fighting | 1 | idle 33 | 100 | broadSwing 31 [broadSwing] | 600 | 0 | 20 |
| 24161 | 34 | fighting | 1 | idle 34 | 100 | broadSwing 32 [broadSwing] | 600 | 0 | 20 |
| 24214 | 38 | fighting | 1 | idle 38 | 100 | broadSwing 36 [broadSwing] | 600 | 0 | 20 |
| 24245 | 40 | fighting | 1 | idle 40 | 100 | broadSwing 38 [broadSwing] | 600 | 0 | 20 |
| 24429 | 44 | fighting | 1 | hit/hit 2 | 86 | broadSwing 42 [broadSwing] | 600 | 0 | 20 |
| 24441 | 47 | fighting | 1 | hit/hit 5 | 86 | broadSwing 45 | 600 | 0 | 20 |
| 24487 | 49 | fighting | 1 | hit/hit 7 | 86 | broadSwing 47 | 600 | 0 | 20 |
| 24863 | 54 | fighting | 1 | hit/hit 12 | 86 | broadSwing 52 | 600 | 0 | 20 |
| 24891 | 59 | fighting | 1 | idle 1 | 86 | broadSwing 57 | 600 | 0 | 20 |
| 24927 | 61 | fighting | 1 | idle 3 | 86 | broadSwing 59 | 600 | 0 | 20 |
| 24969 | 66 | fighting | 1 | idle 8 | 86 | broadSwing 64 | 600 | 0 | 20 |
| 25007 | 68 | fighting | 1 | idle 10 | 86 | broadSwing 66 | 600 | 0 | 20 |
| 25049 | 70 | fighting | 1 | idle 12 | 86 | broadSwing 68 | 600 | 0 | 20 |
| 25085 | 72 | fighting | 1 | idle 14 | 86 | broadSwing 70 | 600 | 0 | 20 |
| 25129 | 76 | fighting | 1 | idle 18 | 86 | broadSwing 74 | 600 | 0 | 20 |
| 25163 | 77 | fighting | 1 | idle 19 | 86 | broadSwing 75 | 600 | 0 | 20 |
| 25208 | 79 | fighting | 1 | idle 21 | 86 | broadSwing 77 | 600 | 0 | 20 |
| 25243 | 81 | fighting | 1 | idle 23 | 86 | broadSwing 79 | 600 | 0 | 20 |
| 25286 | 85 | fighting | 1 | idle 27 | 86 | broadSwing 83 | 600 | 0 | 20 |
| 25321 | 87 | fighting | 1 | idle 29 | 86 | broadSwing 85 | 600 | 0 | 20 |
| 25364 | 89 | fighting | 1 | idle 31 | 86 | broadSwing 87 | 600 | 0 | 20 |
| 25401 | 92 | fighting | 1 | idle 34 | 86 | broadSwing 90 | 600 | 0 | 20 |
| 25444 | 94 | fighting | 1 | idle 36 | 86 | broadSwing 92 | 600 | 0 | 20 |
| 25483 | 96 | fighting | 1 | idle 38 | 86 | broadSwing 94 | 600 | 0 | 20 |
| 25691 | 101 | fighting | 1 | idle 43 | 86 | idle 3 | 600 | 0 | 20 |
| 25722 | 104 | fighting | 1 | idle 46 | 86 | idle 6 | 600 | 0 | 20 |
| 25771 | 107 | fighting | 1 | idle 49 | 86 | idle 9 | 600 | 0 | 20 |
| 25802 | 109 | fighting | 1 | idle 51 | 86 | idle 11 | 600 | 0 | 20 |
| 25850 | 115 | fighting | 1 | idle 57 | 86 | idle 17 | 600 | 0 | 20 |
| 25881 | 118 | fighting | 1 | idle 60 | 86 | idle 20 | 600 | 0 | 20 |
| 25934 | 123 | fighting | 1 | idle 65 | 86 | idle 25 | 600 | 0 | 20 |
| 26010 | 128 | fighting | 1 | idle 70 | 86 | idle 30 | 600 | 0 | 20 |
| 26042 | 130 | fighting | 1 | idle 72 | 86 | idle 32 | 600 | 0 | 20 |
| 26088 | 134 | fighting | 1 | idle 76 | 86 | idle 36 | 600 | 0 | 20 |
| 26121 | 136 | fighting | 1 | idle 78 | 86 | idle 38 | 600 | 0 | 20 |
