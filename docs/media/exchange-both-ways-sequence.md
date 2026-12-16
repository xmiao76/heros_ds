# exchange-both-ways — timestamped gameplay sequence

Recorded 2026-12-16T11:27:53.052Z at 1280×720, Chrome (real keyboard events).
Wall 15.41 s · simulated 12.4 s across 5 scene(s) at 60 Hz · rows 281

Notes: Scripted/staged with the browser debug hooks for positions and forced boss moves; all strikes, movement, jump/attack and sidesteps use real Playwright keyboard events. Boss AI is frozen for the controlled exchange so each action is readable; a full AI-driven duel is in full-duel.mp4.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 2 | 4 | Title → Enter: real-key duel starts |
| 68 | 1 | Scene A staged (debug positions, boss AI frozen): Guan Yu 424, Lü Bu 760, both y=590 |
| 73 | 1 | ArrowRight down: Guan Yu approaches |
| 1547 | 46 | ArrowRight up: in attack range |
| 1633 | 49 | J tap: attack1 starts |
| 2939 | 74 | attack1 contact: Lü Bu 600→594, hitstun reaction |
| 3986 | 104 | attack1 finished: Guan Yu settles into idle ready (settle blend) |
| 4579 | 1 | Scene B staged: Guan Yu 520, Lü Bu 800; force Rolling Rush |
| 4585 | 1 | Rolling Rush warning (locked lane) |
| 4588 | 1 | S down: depth sidestep |
| 5171 | 37 | Rolling Rush charge starts |
| 5868 | 78 | Rolling Rush recovery starts (no backward source clock) |
| 6955 | 130 | Rolling Rush finished; Guan Yu HP 100 (sidestep avoided damage) |
| 7355 | 1 | Scene C staged: Guan Yu 500, Lü Bu 620; force Grab |
| 8195 | 41 | Grab hold: arm-extended lb-grab-hold-a2 pose, Guan Yu lifted at arm length |
| 8571 | 69 | Throw release: Guan Yu leaves Lü Bu’s hand |
| 9044 | 95 | Throw landing: −15 HP, gap 444 px (clear of Lü Bu) |
| 10243 | 165 | Guan Yu gets up at the landing spot, idle |
| 10530 | 2 | Scene D staged mirrored: Guan Yu 770 (right), Lü Bu 480 (left); Guan Yu faces left |
| 10535 | 2 | ArrowLeft down: Guan Yu approaches from the right |
| 11072 | 36 | ArrowLeft up: in attack range |
| 11130 | 38 | J tap: left-facing attack1 starts |
| 12182 | 68 | left-facing attack1 contact: Lü Bu 600→594 |
| 12653 | 95 | left-facing attack1 finished: idle ready |
| 13176 | 1 | Scene E staged: Guan Yu 520, Lü Bu 700; force Broad Swing (rig-fallback weapon) |
| 13423 | 5 | Broad Swing warning (textured rig fangtian halberd visible) |
| 13427 | 5 | S down: depth sidestep |
| 14027 | 41 | Broad Swing contact window (stateTick ~40) with fangtian rig extended forward |
| 14947 | 97 | Broad Swing finished; Guan Yu HP 100 (sidestep avoided damage) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 45 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 2 |
| 88 | 2 | fighting | 1 | walk/walk | 100 | idle 2 | 600 | 0 | 2 |
| 128 | 3 | fighting | 1 | walk/walk 1 | 100 | idle 3 | 600 | 0 | 2 |
| 172 | 4 | fighting | 1 | walk/walk 2 | 100 | idle 4 | 600 | 0 | 2 |
| 206 | 5 | fighting | 1 | walk/walk 3 | 100 | idle 5 | 600 | 0 | 2 |
| 251 | 7 | fighting | 1 | walk/walk 5 | 100 | idle 7 | 600 | 0 | 2 |
| 283 | 8 | fighting | 1 | walk/walk 6 | 100 | idle 8 | 600 | 0 | 2 |
| 335 | 9 | fighting | 1 | walk/walk 7 | 100 | idle 9 | 600 | 0 | 2 |
| 361 | 10 | fighting | 1 | walk/walk 8 | 100 | idle 10 | 600 | 0 | 2 |
| 414 | 11 | fighting | 1 | walk/walk 9 | 100 | idle 11 | 600 | 0 | 2 |
| 448 | 13 | fighting | 1 | walk/walk 11 | 100 | idle 13 | 600 | 0 | 2 |
| 493 | 14 | fighting | 1 | walk/walk 12 | 100 | idle 14 | 600 | 0 | 2 |
| 535 | 15 | fighting | 1 | walk/walk 13 | 100 | idle 15 | 600 | 0 | 2 |
| 573 | 16 | fighting | 1 | walk/walk 14 | 100 | idle 16 | 600 | 0 | 2 |
| 615 | 18 | fighting | 1 | walk/walk 16 | 100 | idle 18 | 600 | 0 | 3 |
| 650 | 19 | fighting | 1 | walk/walk 17 | 100 | idle 19 | 600 | 0 | 3 |
| 680 | 20 | fighting | 1 | walk/walk 18 | 100 | idle 20 | 600 | 0 | 3 |
| 726 | 21 | fighting | 1 | walk/walk 19 | 100 | idle 21 | 600 | 0 | 3 |
| 773 | 22 | fighting | 1 | walk/walk 20 | 100 | idle 22 | 600 | 0 | 3 |
| 806 | 23 | fighting | 1 | walk/walk 21 | 100 | idle 23 | 600 | 0 | 3 |
| 842 | 25 | fighting | 1 | walk/walk 23 | 100 | idle 25 | 600 | 0 | 3 |
| 885 | 26 | fighting | 1 | walk/walk 24 | 100 | idle 26 | 600 | 0 | 3 |
| 933 | 27 | fighting | 1 | walk/walk 25 | 100 | idle 27 | 600 | 0 | 3 |
| 963 | 28 | fighting | 1 | walk/walk 26 | 100 | idle 28 | 600 | 0 | 3 |
| 1015 | 30 | fighting | 1 | walk/walk 28 | 100 | idle 30 | 600 | 0 | 3 |
| 1042 | 31 | fighting | 1 | walk/walk 29 | 100 | idle 31 | 600 | 0 | 3 |
| 1094 | 32 | fighting | 1 | walk/walk 30 | 100 | idle 32 | 600 | 0 | 3 |
| 1121 | 33 | fighting | 1 | walk/walk 31 | 100 | idle 33 | 600 | 0 | 3 |
| 1173 | 35 | fighting | 1 | walk/walk 33 | 100 | idle 35 | 600 | 0 | 4 |
| 1252 | 37 | fighting | 1 | walk/walk 35 | 100 | idle 37 | 600 | 0 | 4 |
| 1283 | 38 | fighting | 1 | walk/walk 36 | 100 | idle 38 | 600 | 0 | 4 |
| 1329 | 39 | fighting | 1 | walk/walk 37 | 100 | idle 39 | 600 | 0 | 4 |
| 1363 | 40 | fighting | 1 | walk/walk 38 | 100 | idle 40 | 600 | 0 | 4 |
| 1408 | 42 | fighting | 1 | walk/walk 40 | 100 | idle 42 | 600 | 0 | 4 |
| 1442 | 43 | fighting | 1 | walk/walk 41 | 100 | idle 43 | 600 | 0 | 4 |
| 1487 | 44 | fighting | 1 | walk/walk 42 | 100 | idle 44 | 600 | 0 | 4 |
| 1534 | 46 | fighting | 1 | walk/walk 44 | 100 | idle 46 | 600 | 0 | 4 |
| 1568 | 47 | fighting | 1 | idle | 100 | idle 47 | 600 | 0 | 4 |
| 1606 | 48 | fighting | 1 | idle 1 | 100 | idle 48 | 600 | 0 | 4 |
| 1647 | 49 | fighting | 1 | idle 2 | 100 | idle 49 | 600 | 0 | 4 |
| 1689 | 50 | fighting | 1 | idle 3 | 100 | idle 50 | 600 | 0 | 4 |
| 1727 | 51 | fighting | 1 | idle 4 | 100 | idle 51 | 600 | 0 | 4 |
| 1937 | 53 | fighting | 1 | attack/attack1 1 | 100 | idle 53 | 600 | 0 | 5 |
| 1966 | 54 | fighting | 1 | attack/attack1 2 | 100 | idle 54 | 600 | 0 | 5 |
| 2009 | 55 | fighting | 1 | attack/attack1 3 | 100 | idle 55 | 600 | 0 | 5 |
| 2044 | 56 | fighting | 1 | attack/attack1 4 | 100 | idle 56 | 600 | 0 | 5 |
| 2096 | 58 | fighting | 1 | attack/attack1 6 | 100 | idle 58 | 600 | 0 | 5 |
| 2174 | 60 | fighting | 1 | attack/attack1 8 | 100 | idle 60 | 600 | 0 | 5 |
| 2200 | 61 | fighting | 1 | attack/attack1 9 | 100 | idle 61 | 600 | 0 | 5 |
| 2252 | 62 | fighting | 1 | attack/attack1 10 | 100 | idle 62 | 600 | 0 | 5 |
| 2283 | 63 | fighting | 1 | attack/attack1 11 | 100 | idle 63 | 600 | 0 | 5 |
| 2330 | 65 | fighting | 1 | attack/attack1 13 | 100 | idle 65 | 600 | 0 | 5 |
| 2363 | 66 | fighting | 1 | attack/attack1 14 | 100 | idle 66 | 600 | 0 | 5 |
| 2409 | 67 | fighting | 1 | attack/attack1 15 | 100 | idle 67 | 600 | 0 | 5 |
| 2441 | 68 | fighting | 1 | attack/attack1 16 | 100 | idle 68 | 600 | 0 | 5 |
| 2489 | 69 | fighting | 1 | attack/attack1 17 | 100 | idle 69 | 600 | 0 | 5 |
| 2522 | 70 | fighting | 1 | attack/attack1 18 | 100 | idle 70 | 600 | 0 | 5 |
| 2936 | 73 | fighting | 1 | attack/attack1 21 | 100 | hit 1 | 594 | 1 | 6 |
| 2968 | 75 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 6 |
| 3015 | 76 | fighting | 1 | attack/attack1 24 | 100 | hit 4 | 594 | 1 | 6 |
| 3046 | 77 | fighting | 1 | attack/attack1 25 | 100 | hit 5 | 594 | 1 | 6 |
| 3085 | 79 | fighting | 1 | attack/attack1 27 | 100 | hit 7 | 594 | 1 | 6 |
| 3126 | 80 | fighting | 1 | attack/attack1 28 | 100 | hit 8 | 594 | 1 | 6 |
| 3175 | 81 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 6 |
| 3205 | 82 | fighting | 1 | attack/attack1 30 | 100 | hit 10 | 594 | 1 | 6 |
| 3251 | 84 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 6 |
| 3283 | 85 | fighting | 1 | attack/attack1 33 | 100 | hit 13 | 594 | 1 | 6 |
| 3335 | 86 | fighting | 1 | attack/attack1 34 | 100 | hit 14 | 594 | 1 | 6 |
| 3361 | 87 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 6 |
| 3415 | 89 | fighting | 1 | attack/attack1 37 | 100 | idle 1 | 594 | 1 | 6 |
| 3492 | 91 | fighting | 1 | attack/attack1 39 | 100 | idle 3 | 594 | 1 | 6 |
| 3525 | 92 | fighting | 1 | attack/attack1 40 | 100 | idle 4 | 594 | 1 | 6 |
| 3571 | 93 | fighting | 1 | attack/attack1 41 | 100 | idle 5 | 594 | 1 | 6 |
| 3605 | 94 | fighting | 1 | attack/attack1 42 | 100 | idle 6 | 594 | 1 | 6 |
| 3650 | 96 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 6 |
| 3681 | 97 | fighting | 1 | attack/attack1 45 | 100 | idle 9 | 594 | 1 | 6 |
| 3733 | 98 | fighting | 1 | attack/attack1 46 | 100 | idle 10 | 594 | 1 | 6 |
| 3765 | 99 | fighting | 1 | attack/attack1 47 | 100 | idle 11 | 594 | 1 | 6 |
| 3984 | 104 | fighting | 1 | idle 2 | 100 | idle 16 | 594 | 1 | 6 |
| 4042 | 108 | fighting | 1 | idle 6 | 100 | idle 20 | 594 | 1 | 6 |
| 4085 | 110 | fighting | 1 | idle 8 | 100 | idle 22 | 594 | 1 | 6 |
| 4133 | 113 | fighting | 1 | idle 11 | 100 | idle 25 | 594 | 1 | 6 |
| 4164 | 115 | fighting | 1 | idle 13 | 100 | idle 27 | 594 | 1 | 6 |
| 4207 | 120 | fighting | 1 | idle 18 | 100 | idle 32 | 594 | 1 | 6 |
| 4240 | 123 | fighting | 1 | idle 21 | 100 | idle 35 | 594 | 1 | 6 |
| 4289 | 126 | fighting | 1 | idle 24 | 100 | idle 38 | 594 | 1 | 6 |
| 4323 | 128 | fighting | 1 | idle 26 | 100 | idle 40 | 594 | 1 | 6 |
| 4372 | 132 | fighting | 1 | idle 30 | 100 | idle 44 | 594 | 1 | 6 |
| 4451 | 136 | fighting | 1 | idle 34 | 100 | idle 48 | 594 | 1 | 6 |
| 4483 | 138 | fighting | 1 | idle 36 | 100 | idle 50 | 594 | 1 | 6 |
| 4531 | 140 | fighting | 1 | idle 38 | 100 | idle 52 | 594 | 1 | 6 |
| 4576 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 7 |
| 4770 | 6 | fighting | 1 | walk/walk 4 | 100 | rushWindup 5 [rush] | 600 | 0 | 8 |
| 4801 | 9 | fighting | 1 | walk/walk 7 | 100 | rushWindup 8 [rush] | 600 | 0 | 8 |
| 4847 | 12 | fighting | 1 | walk/walk 10 | 100 | rushWindup 11 [rush] | 600 | 0 | 8 |
| 4881 | 15 | fighting | 1 | walk/walk 13 | 100 | rushWindup 14 [rush] | 600 | 0 | 8 |
| 4926 | 17 | fighting | 1 | walk/walk 15 | 100 | rushWindup 16 [rush] | 600 | 0 | 8 |
| 4961 | 20 | fighting | 1 | walk/walk 18 | 100 | rushWindup 19 [rush] | 600 | 0 | 9 |
| 5005 | 26 | fighting | 1 | walk/walk 24 | 100 | rushWindup 25 [rush] | 600 | 0 | 9 |
| 5041 | 28 | fighting | 1 | walk/walk 26 | 100 | rushWindup 27 [rush] | 600 | 0 | 9 |
| 5084 | 31 | fighting | 1 | walk/walk 29 | 100 | rushWindup 30 [rush] | 600 | 0 | 9 |
| 5137 | 35 | fighting | 1 | walk/walk 33 | 100 | rushWindup 34 [rush] | 600 | 0 | 10 |
| 5166 | 37 | fighting | 1 | walk/walk 35 | 100 | rushCharge | 600 | 0 | 10 |
| 5201 | 39 | fighting | 1 | walk/walk 37 | 100 | rushCharge 2 | 600 | 0 | 10 |
| 5254 | 41 | fighting | 1 | walk/walk 39 | 100 | rushCharge 4 | 600 | 0 | 10 |
| 5280 | 43 | fighting | 1 | walk/walk 41 | 100 | rushCharge 6 | 600 | 0 | 10 |
| 5334 | 47 | fighting | 1 | walk/walk 45 | 100 | rushCharge 10 | 600 | 0 | 10 |
| 5603 | 54 | fighting | 1 | walk/walk 52 | 100 | rushCharge 17 | 600 | 0 | 11 |
| 5655 | 57 | fighting | 1 | walk/walk 55 | 100 | rushCharge 20 | 600 | 0 | 11 |
| 5682 | 60 | fighting | 1 | walk/walk 58 | 100 | rushCharge 23 | 600 | 0 | 11 |
| 5735 | 66 | fighting | 1 | walk/walk 64 | 100 | rushCharge 29 | 600 | 0 | 12 |
| 5761 | 69 | fighting | 1 | walk/walk 67 | 100 | rushCharge 32 | 600 | 0 | 12 |
| 5814 | 72 | fighting | 1 | walk/walk 70 | 100 | rushCharge 35 | 600 | 0 | 12 |
| 5840 | 75 | fighting | 1 | walk/walk 73 | 100 | rushCharge 38 | 600 | 0 | 12 |
| 5897 | 81 | fighting | 1 | walk/walk 79 | 100 | rushRecover 5 | 600 | 0 | 12 |
| 5923 | 83 | fighting | 1 | walk/walk 81 | 100 | rushRecover 7 | 600 | 0 | 13 |
| 5975 | 85 | fighting | 1 | walk/walk 83 | 100 | rushRecover 9 | 600 | 0 | 13 |
| 6002 | 87 | fighting | 1 | walk/walk 85 | 100 | rushRecover 11 | 600 | 0 | 13 |
| 6055 | 91 | fighting | 1 | walk/walk 89 | 100 | rushRecover 15 | 600 | 0 | 13 |
| 6134 | 95 | fighting | 1 | walk/walk 93 | 100 | rushRecover 19 | 600 | 0 | 13 |
| 6175 | 97 | fighting | 1 | walk/walk 95 | 100 | rushRecover 21 | 600 | 0 | 13 |
| 6212 | 98 | fighting | 1 | walk/walk 96 | 100 | rushRecover 22 | 600 | 0 | 14 |
| 6249 | 100 | fighting | 1 | walk/walk 98 | 100 | rushRecover 24 | 600 | 0 | 14 |
| 6289 | 104 | fighting | 1 | walk/walk 102 | 100 | rushRecover 28 | 600 | 0 | 14 |
| 6335 | 106 | fighting | 1 | walk/walk 104 | 100 | rushRecover 30 | 600 | 0 | 14 |
| 6369 | 108 | fighting | 1 | walk/walk 106 | 100 | rushRecover 32 | 600 | 0 | 14 |
| 6409 | 110 | fighting | 1 | walk/walk 108 | 100 | rushRecover 34 | 600 | 0 | 14 |
| 6448 | 112 | fighting | 1 | walk/walk 110 | 100 | rushRecover 36 | 600 | 0 | 14 |
| 6703 | 116 | fighting | 1 | walk/walk 114 | 100 | rushRecover 40 | 600 | 0 | 15 |
| 6944 | 126 | fighting | 1 | walk/walk 124 | 100 | idle 6 | 600 | 0 | 15 |
| 6979 | 134 | fighting | 1 | idle 3 | 100 | idle 14 | 600 | 0 | 16 |
| 7044 | 142 | fighting | 1 | idle 11 | 100 | idle 22 | 600 | 0 | 16 |
| 7083 | 146 | fighting | 1 | idle 15 | 100 | idle 26 | 600 | 0 | 16 |
| 7131 | 150 | fighting | 1 | idle 19 | 100 | idle 30 | 600 | 0 | 16 |
| 7163 | 154 | fighting | 1 | idle 23 | 100 | idle 34 | 600 | 0 | 16 |
| 7209 | 160 | fighting | 1 | idle 29 | 100 | idle 40 | 600 | 0 | 16 |
| 7243 | 162 | fighting | 1 | idle 31 | 100 | idle 42 | 600 | 0 | 16 |
| 7291 | 164 | fighting | 1 | idle 33 | 100 | idle 44 | 600 | 0 | 16 |
| 7323 | 166 | fighting | 1 | idle 35 | 100 | idle 46 | 600 | 0 | 16 |
| 7360 | 1 | fighting | 1 | idle 1 | 100 | grabWindup [grab] | 600 | 0 | 17 |
| 7411 | 5 | fighting | 1 | idle 5 | 100 | grabWindup 4 [grab] | 600 | 0 | 18 |
| 7441 | 7 | fighting | 1 | idle 7 | 100 | grabWindup 6 [grab] | 600 | 0 | 18 |
| 7490 | 9 | fighting | 1 | idle 9 | 100 | grabWindup 8 [grab] | 600 | 0 | 18 |
| 7531 | 11 | fighting | 1 | idle 11 | 100 | grabWindup 10 [grab] | 600 | 0 | 18 |
| 7569 | 13 | fighting | 1 | idle 13 | 100 | grabWindup 12 [grab] | 600 | 0 | 18 |
| 7790 | 18 | fighting | 1 | idle 18 | 100 | grabWindup 17 [grab] | 600 | 0 | 18 |
| 7816 | 21 | fighting | 1 | idle 21 | 100 | grabWindup 20 [grab] | 600 | 0 | 18 |
| 7842 | 24 | fighting | 1 | idle 24 | 100 | grabWindup 23 [grab] | 600 | 0 | 18 |
| 7896 | 27 | fighting | 1 | idle 27 | 100 | grabWindup 26 [grab] | 600 | 0 | 18 |
| 7923 | 30 | fighting | 1 | idle 30 | 100 | grabWindup 29 [grab] | 600 | 0 | 18 |
| 8161 | 37 | fighting | 1 | grabbed/grabbed 6 | 100 | grabHold 6 | 600 | 0 | 19 |
| 8201 | 45 | fighting | 1 | grabbed/grabbed 14 | 100 | grabHold 14 | 600 | 0 | 19 |
| 8251 | 49 | fighting | 1 | grabbed/grabbed 18 | 100 | grabHold 18 | 600 | 0 | 19 |
| 8289 | 52 | fighting | 1 | grabbed/grabbed 21 | 100 | grabHold 21 | 600 | 0 | 19 |
| 8514 | 58 | fighting | 1 | grabbed/grabbed 27 | 100 | throw 1 | 600 | 0 | 19 |
| 8530 | 65 | fighting | 1 | grabbed/grabbed 34 | 100 | throw 8 | 600 | 0 | 19 |
| 8567 | 69 | fighting | 1 | thrown/thrown | 100 | throw 12 | 600 | 0 | 20 |
| 8615 | 72 | fighting | 1 | thrown/thrown 3 | 100 | throw 15 | 600 | 0 | 20 |
| 8652 | 75 | fighting | 1 | thrown/thrown 6 | 100 | throw 18 | 600 | 0 | 20 |
| 8689 | 78 | fighting | 1 | thrown/thrown 9 | 100 | throw 21 | 600 | 0 | 20 |
| 8730 | 83 | fighting | 1 | thrown/thrown 14 | 100 | throw 26 | 600 | 0 | 20 |
| 8762 | 86 | fighting | 1 | thrown/thrown 17 | 100 | throw 29 | 600 | 0 | 20 |
| 8808 | 89 | fighting | 1 | thrown/thrown 20 | 100 | throw 32 | 600 | 0 | 20 |
| 8849 | 91 | fighting | 1 | thrown/thrown 22 | 100 | throw 34 | 600 | 0 | 20 |
| 9037 | 95 | fighting | 1 | knockdown/knockdown 2 | 85 | throw 38 | 600 | 0 | 20 |
| 9091 | 101 | fighting | 1 | knockdown/knockdown 8 | 85 | throw 44 | 600 | 0 | 20 |
| 9327 | 104 | fighting | 1 | knockdown/knockdown 11 | 85 | idle 1 | 600 | 0 | 20 |
| 9367 | 111 | fighting | 1 | knockdown/knockdown 18 | 85 | idle 8 | 600 | 0 | 20 |
| 9415 | 115 | fighting | 1 | knockdown/knockdown 22 | 85 | idle 12 | 600 | 0 | 20 |
| 9447 | 119 | fighting | 1 | knockdown/knockdown 26 | 85 | idle 16 | 600 | 0 | 20 |
| 9488 | 126 | fighting | 1 | getup/getup 1 | 85 | idle 23 | 600 | 0 | 20 |
| 9527 | 129 | fighting | 1 | getup/getup 4 | 85 | idle 26 | 600 | 0 | 20 |
| 9574 | 132 | fighting | 1 | getup/getup 7 | 85 | idle 29 | 600 | 0 | 20 |
| 9605 | 135 | fighting | 1 | getup/getup 10 | 85 | idle 32 | 600 | 0 | 20 |
| 9652 | 140 | fighting | 1 | getup/getup 15 | 85 | idle 37 | 600 | 0 | 20 |
| 9684 | 142 | fighting | 1 | getup/getup 17 | 85 | idle 39 | 600 | 0 | 20 |
| 9728 | 144 | fighting | 1 | getup/getup 19 | 85 | idle 41 | 600 | 0 | 20 |
| 9765 | 146 | fighting | 1 | getup/getup 21 | 85 | idle 43 | 600 | 0 | 20 |
| 9807 | 148 | fighting | 1 | getup/getup 23 | 85 | idle 45 | 600 | 0 | 20 |
| 9845 | 150 | fighting | 1 | getup/getup 25 | 85 | idle 47 | 600 | 0 | 20 |
| 9885 | 154 | fighting | 1 | getup/getup 29 | 85 | idle 51 | 600 | 0 | 20 |
| 9923 | 156 | fighting | 1 | getup/getup 31 | 85 | idle 53 | 600 | 0 | 20 |
| 9963 | 158 | fighting | 1 | getup/getup 33 | 85 | idle 55 | 600 | 0 | 20 |
| 10240 | 165 | fighting | 1 | idle 4 | 85 | idle 62 | 600 | 0 | 20 |
| 10289 | 171 | fighting | 1 | idle 10 | 85 | idle 68 | 600 | 0 | 20 |
| 10321 | 174 | fighting | 1 | idle 13 | 85 | idle 71 | 600 | 0 | 20 |
| 10369 | 177 | fighting | 1 | idle 16 | 85 | idle 74 | 600 | 0 | 20 |
| 10401 | 180 | fighting | 1 | idle 19 | 85 | idle 77 | 600 | 0 | 20 |
| 10444 | 186 | fighting | 1 | idle 25 | 85 | idle 83 | 600 | 0 | 20 |
| 10481 | 189 | fighting | 1 | idle 28 | 85 | idle 86 | 600 | 0 | 20 |
| 10528 | 2 | fighting | 1 | idle 2 | 100 | idle 2 | 600 | 0 | 20 |
| 10565 | 4 | fighting | 1 | walk/walk 1 | 100 | idle 4 | 600 | 0 | 20 |
| 10604 | 6 | fighting | 1 | walk/walk 3 | 100 | idle 6 | 600 | 0 | 20 |
| 10643 | 10 | fighting | 1 | walk/walk 7 | 100 | idle 10 | 600 | 0 | 20 |
| 10694 | 12 | fighting | 1 | walk/walk 9 | 100 | idle 12 | 600 | 0 | 20 |
| 10729 | 14 | fighting | 1 | walk/walk 11 | 100 | idle 14 | 600 | 0 | 20 |
| 10772 | 16 | fighting | 1 | walk/walk 13 | 100 | idle 16 | 600 | 0 | 20 |
| 10807 | 20 | fighting | 1 | walk/walk 17 | 100 | idle 20 | 600 | 0 | 20 |
| 10850 | 22 | fighting | 1 | walk/walk 19 | 100 | idle 22 | 600 | 0 | 20 |
| 10887 | 24 | fighting | 1 | walk/walk 21 | 100 | idle 24 | 600 | 0 | 20 |
| 10930 | 26 | fighting | 1 | walk/walk 23 | 100 | idle 26 | 600 | 0 | 20 |
| 10967 | 28 | fighting | 1 | walk/walk 25 | 100 | idle 28 | 600 | 0 | 20 |
| 11008 | 32 | fighting | 1 | walk/walk 29 | 100 | idle 32 | 600 | 0 | 20 |
| 11047 | 34 | fighting | 1 | walk/walk 31 | 100 | idle 34 | 600 | 0 | 20 |
| 11082 | 36 | fighting | 1 | idle 1 | 100 | idle 36 | 600 | 0 | 20 |
| 11138 | 40 | fighting | 1 | idle 5 | 100 | idle 40 | 600 | 0 | 20 |
| 11416 | 42 | fighting | 1 | attack/attack1 | 100 | idle 42 | 600 | 0 | 20 |
| 11447 | 46 | fighting | 1 | attack/attack1 4 | 100 | idle 46 | 600 | 0 | 20 |
| 11494 | 48 | fighting | 1 | attack/attack1 6 | 100 | idle 48 | 600 | 0 | 20 |
| 11526 | 50 | fighting | 1 | attack/attack1 8 | 100 | idle 50 | 600 | 0 | 20 |
| 11566 | 54 | fighting | 1 | attack/attack1 12 | 100 | idle 54 | 600 | 0 | 20 |
| 11605 | 56 | fighting | 1 | attack/attack1 14 | 100 | idle 56 | 600 | 0 | 20 |
| 11653 | 58 | fighting | 1 | attack/attack1 16 | 100 | idle 58 | 600 | 0 | 20 |
| 11685 | 60 | fighting | 1 | attack/attack1 18 | 100 | idle 60 | 600 | 0 | 20 |
| 12167 | 65 | fighting | 1 | attack/attack1 23 | 100 | hit 3 | 594 | 1 | 20 |
| 12210 | 71 | fighting | 1 | attack/attack1 29 | 100 | hit 9 | 594 | 1 | 20 |
| 12250 | 74 | fighting | 1 | attack/attack1 32 | 100 | hit 12 | 594 | 1 | 20 |
| 12290 | 77 | fighting | 1 | attack/attack1 35 | 100 | hit 15 | 594 | 1 | 20 |
| 12320 | 80 | fighting | 1 | attack/attack1 38 | 100 | idle 2 | 594 | 1 | 20 |
| 12373 | 86 | fighting | 1 | attack/attack1 44 | 100 | idle 8 | 594 | 1 | 20 |
| 12410 | 89 | fighting | 1 | attack/attack1 47 | 100 | idle 11 | 594 | 1 | 20 |
| 12650 | 95 | fighting | 1 | idle 3 | 100 | idle 17 | 594 | 1 | 20 |
| 12685 | 98 | fighting | 1 | idle 6 | 100 | idle 20 | 594 | 1 | 20 |
| 12722 | 103 | fighting | 1 | idle 11 | 100 | idle 25 | 594 | 1 | 20 |
| 12765 | 106 | fighting | 1 | idle 14 | 100 | idle 28 | 594 | 1 | 20 |
| 12812 | 109 | fighting | 1 | idle 17 | 100 | idle 31 | 594 | 1 | 20 |
| 12843 | 112 | fighting | 1 | idle 20 | 100 | idle 34 | 594 | 1 | 20 |
| 12886 | 118 | fighting | 1 | idle 26 | 100 | idle 40 | 594 | 1 | 20 |
| 12923 | 121 | fighting | 1 | idle 29 | 100 | idle 43 | 594 | 1 | 20 |
| 12971 | 123 | fighting | 1 | idle 31 | 100 | idle 45 | 594 | 1 | 20 |
| 13002 | 125 | fighting | 1 | idle 33 | 100 | idle 47 | 594 | 1 | 20 |
| 13049 | 127 | fighting | 1 | idle 35 | 100 | idle 49 | 594 | 1 | 20 |
| 13081 | 129 | fighting | 1 | idle 37 | 100 | idle 51 | 594 | 1 | 20 |
| 13121 | 0 | fighting | 1 | idle | 100 | idle | 600 | 0 | 20 |
| 13173 | 1 | fighting | 1 | idle 1 | 100 | idle 1 | 600 | 0 | 20 |
| 13420 | 5 | fighting | 1 | idle 5 | 100 | broadSwing 4 [broadSwing] | 600 | 0 | 20 |
| 13449 | 7 | fighting | 1 | walk/walk 1 | 100 | broadSwing 6 [broadSwing] | 600 | 0 | 20 |
| 13486 | 9 | fighting | 1 | walk/walk 3 | 100 | broadSwing 8 [broadSwing] | 600 | 0 | 20 |
| 13527 | 11 | fighting | 1 | walk/walk 5 | 100 | broadSwing 10 [broadSwing] | 600 | 0 | 20 |
| 13564 | 13 | fighting | 1 | walk/walk 7 | 100 | broadSwing 12 [broadSwing] | 600 | 0 | 20 |
| 13607 | 15 | fighting | 1 | walk/walk 9 | 100 | broadSwing 14 [broadSwing] | 600 | 0 | 20 |
| 13646 | 19 | fighting | 1 | walk/walk 13 | 100 | broadSwing 18 [broadSwing] | 600 | 0 | 20 |
| 13687 | 21 | fighting | 1 | walk/walk 15 | 100 | broadSwing 20 [broadSwing] | 600 | 0 | 20 |
| 13723 | 23 | fighting | 1 | walk/walk 17 | 100 | broadSwing 22 [broadSwing] | 600 | 0 | 20 |
| 13777 | 27 | fighting | 1 | walk/walk 21 | 100 | broadSwing 26 [broadSwing] | 600 | 0 | 20 |
| 13855 | 31 | fighting | 1 | walk/walk 25 | 100 | broadSwing 30 [broadSwing] | 600 | 0 | 20 |
| 13882 | 33 | fighting | 1 | walk/walk 27 | 100 | broadSwing 32 [broadSwing] | 600 | 0 | 20 |
| 13934 | 35 | fighting | 1 | walk/walk 29 | 100 | broadSwing 34 [broadSwing] | 600 | 0 | 20 |
| 13976 | 39 | fighting | 1 | walk/walk 33 | 100 | broadSwing 38 [broadSwing] | 600 | 0 | 20 |
| 14009 | 41 | fighting | 1 | walk/walk 35 | 100 | broadSwing 40 [broadSwing] | 600 | 0 | 20 |
| 14042 | 43 | fighting | 1 | walk/walk 37 | 100 | broadSwing 42 [broadSwing] | 600 | 0 | 20 |
| 14084 | 45 | fighting | 1 | walk/walk 39 | 100 | broadSwing 44 | 600 | 0 | 20 |
| 14136 | 47 | fighting | 1 | walk/walk 41 | 100 | broadSwing 46 | 600 | 0 | 20 |
| 14163 | 49 | fighting | 1 | walk/walk 43 | 100 | broadSwing 48 | 600 | 0 | 20 |
| 14388 | 56 | fighting | 1 | walk/walk 50 | 100 | broadSwing 55 | 600 | 0 | 20 |
| 14415 | 59 | fighting | 1 | walk/walk 53 | 100 | broadSwing 58 | 600 | 0 | 20 |
| 14441 | 61 | fighting | 1 | walk/walk 55 | 100 | broadSwing 60 | 600 | 0 | 20 |
| 14495 | 64 | fighting | 1 | walk/walk 58 | 100 | broadSwing 63 | 600 | 0 | 20 |
| 14521 | 67 | fighting | 1 | walk/walk 61 | 100 | broadSwing 66 | 600 | 0 | 20 |
| 14574 | 72 | fighting | 1 | walk/walk 66 | 100 | broadSwing 71 | 600 | 0 | 20 |
| 14602 | 75 | fighting | 1 | walk/walk 69 | 100 | broadSwing 74 | 600 | 0 | 20 |
| 14654 | 78 | fighting | 1 | walk/walk 72 | 100 | broadSwing 77 | 600 | 0 | 20 |
| 14694 | 81 | fighting | 1 | walk/walk 75 | 100 | broadSwing 80 | 600 | 0 | 20 |
| 14733 | 83 | fighting | 1 | walk/walk 77 | 100 | broadSwing 82 | 600 | 0 | 20 |
| 14768 | 87 | fighting | 1 | walk/walk 81 | 100 | broadSwing 86 | 600 | 0 | 20 |
| 14812 | 89 | fighting | 1 | walk/walk 83 | 100 | broadSwing 88 | 600 | 0 | 20 |
| 14854 | 91 | fighting | 1 | walk/walk 85 | 100 | broadSwing 90 | 600 | 0 | 20 |
| 14890 | 93 | fighting | 1 | walk/walk 87 | 100 | broadSwing 92 | 600 | 0 | 20 |
| 14933 | 97 | fighting | 1 | walk/walk 91 | 100 | idle | 600 | 0 | 20 |
| 14966 | 99 | fighting | 1 | idle 1 | 100 | idle 2 | 600 | 0 | 20 |
| 15014 | 100 | fighting | 1 | idle 2 | 100 | idle 3 | 600 | 0 | 20 |
| 15043 | 102 | fighting | 1 | idle 4 | 100 | idle 5 | 600 | 0 | 20 |
| 15092 | 104 | fighting | 1 | idle 6 | 100 | idle 7 | 600 | 0 | 20 |
| 15124 | 106 | fighting | 1 | idle 8 | 100 | idle 9 | 600 | 0 | 20 |
| 15163 | 110 | fighting | 1 | idle 12 | 100 | idle 13 | 600 | 0 | 20 |
| 15204 | 112 | fighting | 1 | idle 14 | 100 | idle 15 | 600 | 0 | 20 |
| 15252 | 114 | fighting | 1 | idle 16 | 100 | idle 17 | 600 | 0 | 20 |
| 15284 | 116 | fighting | 1 | idle 18 | 100 | idle 19 | 600 | 0 | 20 |
| 15328 | 120 | fighting | 1 | idle 22 | 100 | idle 23 | 600 | 0 | 20 |
| 15361 | 122 | fighting | 1 | idle 24 | 100 | idle 25 | 600 | 0 | 20 |
| 15412 | 124 | fighting | 1 | idle 26 | 100 | idle 27 | 600 | 0 | 20 |
