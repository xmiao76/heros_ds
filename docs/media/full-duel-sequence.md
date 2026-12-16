# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T20:47:46.337Z at 1280×720, Chrome (real keyboard events).
Wall 113.76 s · simulated 102.43 s across 1 scene(s) at 60 Hz · rows 431

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 3 | 5 | Enter: full real-key duel starts |
| 1267 | 39 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 1647 | 44 | M toggles sound back ON (audio.muted=false) |
| 1680 | 45 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1683 | 45 | first rush warning seen (tick 45) |
| 9383 | 401 | first guard warning seen (tick 399) |
| 10637 | 475 | first broadSwing warning seen (tick 472) |
| 51644 | 2764 | phase 2 seen (HP 356/600, musicPhase 2) |
| 51982 | 2781 | phase 2 mute check: M → muted=true |
| 52410 | 2808 | phase 2 mute check: M → muted=false |
| 83188 | 4525 | phase 3 seen (HP 172/600, musicPhase 3) |
| 83507 | 4545 | phase 3 mute check: M → muted=true |
| 83819 | 4562 | phase 3 mute check: M → muted=false |
| 85740 | 4659 | first spin warning seen (tick 4656) |
| 112753 | 6138 | playthrough ended in mode=result (sim tick 6138, HP Guan Yu 44, Lü Bu 0) |
| 113497 | 9 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 256 | 13 | fighting | 1 | idle 13 | 100 | walk 12 | 600 | 0 | 1 (muted) |
| 511 | 20 | fighting | 1 | idle 20 | 100 | walk 19 | 600 | 0 | 1 (muted) |
| 752 | 28 | fighting | 1 | idle 28 | 100 | walk 27 | 600 | 0 | 2 (muted) |
| 1001 | 35 | fighting | 1 | idle 35 | 100 | walk 34 | 600 | 0 | 2 (muted) |
| 1263 | 38 | fighting | 1 | idle 38 | 100 | walk 37 | 600 | 0 | 2 (muted) |
| 1570 | 42 | fighting | 1 | idle 42 | 100 | rushWindup 1 [rush] | 600 | 0 | 4 |
| 1754 | 47 | fighting | 1 | walk/walk 1 | 100 | rushWindup 6 [rush] | 600 | 0 | 4 |
| 2005 | 55 | fighting | 1 | walk/walk 9 | 100 | rushWindup 14 [rush] | 600 | 0 | 4 |
| 2252 | 63 | fighting | 1 | walk/walk 17 | 100 | rushWindup 22 [rush] | 600 | 0 | 5 |
| 2515 | 71 | fighting | 1 | walk/walk 25 | 100 | rushWindup 30 [rush] | 600 | 0 | 5 |
| 2777 | 79 | fighting | 1 | walk/walk 33 | 100 | rushCharge 2 | 600 | 0 | 6 |
| 3004 | 86 | fighting | 1 | walk/walk 40 | 100 | rushCharge 9 | 600 | 0 | 6 |
| 3363 | 92 | fighting | 1 | walk/walk 46 | 100 | rushCharge 15 | 600 | 0 | 6 |
| 3511 | 97 | fighting | 1 | walk/walk 3 | 100 | rushCharge 20 | 600 | 0 | 6 |
| 3755 | 107 | fighting | 1 | walk/walk 13 | 100 | rushCharge 30 | 600 | 0 | 6 |
| 4003 | 120 | fighting | 1 | walk/walk 26 | 100 | rushRecover 4 | 600 | 0 | 7 |
| 4293 | 130 | fighting | 1 | attack/attack1 2 | 100 | rushRecover 14 | 600 | 0 | 8 |
| 4503 | 147 | fighting | 1 | attack/attack1 19 | 100 | rushRecover 31 | 600 | 0 | 8 |
| 4902 | 167 | fighting | 1 | attack/attack2 4 | 100 | walk 6 | 594 | 1 | 10 |
| 5015 | 176 | fighting | 1 | attack/attack2 13 | 100 | idle 3 | 594 | 1 | 10 |
| 5510 | 190 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 588 | 2 | 11 |
| 5751 | 206 | fighting | 1 | attack/attack3 6 | 100 | idle 5 | 588 | 2 | 12 |
| 6016 | 222 | fighting | 1 | attack/attack3 22 | 100 | idle 21 | 588 | 2 | 12 |
| 6275 | 237 | fighting | 1 | attack/attack3 37 | 100 | hit 12 | 580 | 3 | 13 |
| 6691 | 251 | fighting | 1 | attack/attack4 10 | 100 | idle 10 | 580 | 3 | 14 |
| 6751 | 259 | fighting | 1 | attack/attack4 18 | 100 | idle 18 | 580 | 3 | 14 |
| 7002 | 281 | fighting | 1 | attack/attack4 40 | 100 | knockdown 4 | 566 | 4 | 15 |
| 7256 | 296 | fighting | 1 | attack/attack4 55 | 100 | knockdown 19 | 566 | 4 | 15 |
| 7509 | 310 | fighting | 1 | attack/attack4 69 | 100 | knockdown 33 | 566 | 4 | 15 |
| 7918 | 320 | fighting | 1 | idle 3 | 100 | getup 3 | 566 | 4 | 15 |
| 8002 | 324 | fighting | 1 | idle 7 | 100 | getup 7 | 566 | 4 | 15 |
| 8258 | 339 | fighting | 1 | idle 22 | 100 | getup 22 | 566 | 4 | 15 |
| 8592 | 354 | fighting | 1 | idle 37 | 100 | idle 3 | 566 | 4 | 15 |
| 8752 | 367 | fighting | 1 | idle 50 | 100 | idle 16 | 566 | 4 | 15 |
| 9006 | 385 | fighting | 1 | idle 68 | 100 | idle 34 | 566 | 4 | 15 |
| 9382 | 401 | fighting | 1 | idle 84 | 100 | guard 2 [guard] | 566 | 4 | 16 |
| 9512 | 412 | fighting | 1 | idle 95 | 100 | guard 13 [guard] | 566 | 4 | 16 |
| 9756 | 430 | fighting | 1 | idle 113 | 100 | guard 31 [guard] | 566 | 4 | 16 |
| 10062 | 443 | fighting | 1 | idle 126 | 100 | guard 44 [guard] | 566 | 4 | 16 |
| 10252 | 458 | fighting | 1 | idle 141 | 100 | idle 1 | 566 | 0 | 17 |
| 10636 | 475 | fighting | 1 | idle 158 | 100 | broadSwing 4 [broadSwing] | 566 | 0 | 18 |
| 10751 | 486 | fighting | 1 | walk/walk 10 | 100 | broadSwing 15 [broadSwing] | 566 | 0 | 18 |
| 11001 | 504 | fighting | 1 | walk/walk 1 | 100 | broadSwing 33 [broadSwing] | 566 | 0 | 19 |
| 11252 | 519 | fighting | 1 | walk/walk 16 | 100 | broadSwing 48 | 566 | 0 | 20 |
| 11502 | 526 | fighting | 1 | walk/walk 23 | 100 | broadSwing 55 | 566 | 0 | 20 |
| 11771 | 542 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 71 | 566 | 0 | 20 |
| 12002 | 564 | fighting | 1 | attack/attack1 31 | 100 | broadSwing 93 | 560 | 1 | 20 |
| 12264 | 577 | fighting | 1 | attack/attack2 9 | 100 | walk 9 | 560 | 1 | 20 |
| 12860 | 596 | fighting | 1 | attack/attack2 28 | 100 | hit 6 | 554 | 2 | 20 |
| 13107 | 610 | fighting | 1 | attack/attack3 5 | 100 | idle 4 | 554 | 2 | 20 |
| 13252 | 628 | fighting | 1 | attack/attack3 23 | 100 | idle 22 | 554 | 2 | 20 |
| 13504 | 644 | fighting | 1 | attack/attack3 39 | 100 | hit 14 | 546 | 3 | 20 |
| 13854 | 659 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 546 | 3 | 20 |
| 14002 | 670 | fighting | 1 | attack/attack4 24 | 100 | idle 24 | 546 | 3 | 20 |
| 14252 | 690 | fighting | 1 | attack/attack4 44 | 100 | knockdown 8 | 532 | 4 | 20 |
| 14501 | 704 | fighting | 1 | attack/attack4 58 | 100 | knockdown 22 | 532 | 4 | 20 |
| 14751 | 719 | fighting | 1 | attack/attack4 73 | 100 | knockdown 37 | 532 | 4 | 20 |
| 15157 | 725 | fighting | 1 | idle 3 | 100 | getup 3 | 532 | 4 | 20 |
| 15264 | 731 | fighting | 1 | idle 9 | 100 | getup 9 | 532 | 4 | 20 |
| 15516 | 747 | fighting | 1 | idle 25 | 100 | getup 25 | 532 | 4 | 20 |
| 15839 | 760 | fighting | 1 | idle 38 | 100 | idle 4 | 532 | 4 | 20 |
| 16002 | 774 | fighting | 1 | idle 52 | 100 | idle 18 | 532 | 4 | 20 |
| 16251 | 791 | fighting | 1 | idle 69 | 100 | idle 35 | 532 | 4 | 20 |
| 16621 | 807 | fighting | 1 | idle 85 | 100 | broadSwing 3 [broadSwing] | 532 | 4 | 20 |
| 16751 | 818 | fighting | 1 | walk/walk 10 | 100 | broadSwing 14 [broadSwing] | 532 | 4 | 20 |
| 17015 | 838 | fighting | 1 | walk/walk 30 | 100 | broadSwing 34 [broadSwing] | 532 | 4 | 20 |
| 17262 | 852 | fighting | 1 | walk/walk 44 | 100 | broadSwing 48 | 532 | 4 | 20 |
| 17502 | 861 | fighting | 1 | walk/walk 53 | 100 | broadSwing 57 | 532 | 4 | 20 |
| 17756 | 872 | fighting | 1 | attack/attack1 4 | 100 | broadSwing 68 | 532 | 0 | 20 |
| 18006 | 897 | fighting | 1 | attack/attack1 29 | 100 | broadSwing 93 | 526 | 1 | 20 |
| 18269 | 908 | fighting | 1 | attack/attack2 5 | 100 | idle | 526 | 1 | 20 |
| 18976 | 930 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 520 | 2 | 20 |
| 19002 | 932 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 520 | 2 | 20 |
| 19258 | 953 | fighting | 1 | attack/attack3 13 | 100 | idle 12 | 520 | 2 | 20 |
| 19621 | 970 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 512 | 3 | 20 |
| 19752 | 980 | fighting | 1 | attack/attack3 40 | 100 | hit 15 | 512 | 3 | 20 |
| 20024 | 993 | fighting | 1 | attack/attack4 12 | 100 | idle 12 | 512 | 3 | 20 |
| 20262 | 1011 | fighting | 1 | attack/attack4 30 | 100 | idle 30 | 512 | 3 | 20 |
| 20502 | 1026 | fighting | 1 | attack/attack4 45 | 100 | knockdown 9 | 498 | 4 | 20 |
| 20751 | 1042 | fighting | 1 | attack/attack4 61 | 100 | knockdown 25 | 498 | 4 | 20 |
| 21296 | 1058 | fighting | 1 | idle 1 | 100 | getup 1 | 498 | 4 | 20 |
| 21501 | 1074 | fighting | 1 | idle 17 | 100 | getup 17 | 498 | 4 | 20 |
| 21761 | 1088 | fighting | 1 | idle 31 | 100 | getup 31 | 498 | 4 | 20 |
| 22005 | 1095 | fighting | 1 | idle 38 | 100 | idle 4 | 498 | 4 | 20 |
| 22255 | 1115 | fighting | 1 | idle 58 | 100 | idle 24 | 498 | 4 | 20 |
| 22507 | 1133 | fighting | 1 | idle 76 | 100 | idle 42 | 498 | 4 | 20 |
| 22751 | 1140 | fighting | 1 | idle 83 | 100 | guard 3 [guard] | 498 | 4 | 20 |
| 23015 | 1162 | fighting | 1 | idle 105 | 100 | guard 25 [guard] | 498 | 4 | 20 |
| 23357 | 1179 | fighting | 1 | idle 122 | 100 | guard 42 [guard] | 498 | 4 | 20 |
| 23501 | 1189 | fighting | 1 | idle 132 | 100 | guard 52 [guard] | 498 | 4 | 20 |
| 23755 | 1208 | fighting | 1 | idle 151 | 100 | idle 13 | 498 | 0 | 20 |
| 24025 | 1219 | fighting | 1 | idle 162 | 100 | broadSwing 4 [broadSwing] | 498 | 0 | 20 |
| 24265 | 1237 | fighting | 1 | walk/walk 17 | 100 | broadSwing 22 [broadSwing] | 498 | 0 | 20 |
| 24503 | 1254 | fighting | 1 | walk/walk 34 | 100 | broadSwing 39 [broadSwing] | 498 | 0 | 20 |
| 24889 | 1268 | fighting | 1 | walk/walk 48 | 100 | broadSwing 53 | 498 | 0 | 20 |
| 25207 | 1283 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 68 | 498 | 0 | 20 |
| 25262 | 1291 | fighting | 1 | attack/attack1 13 | 100 | broadSwing 76 | 498 | 0 | 20 |
| 25757 | 1322 | fighting | 1 | attack/attack2 9 | 100 | idle 2 | 492 | 1 | 20 |
| 26317 | 1343 | fighting | 1 | attack/attack2 30 | 100 | hit 8 | 486 | 2 | 20 |
| 26503 | 1354 | fighting | 1 | attack/attack3 4 | 100 | idle 3 | 486 | 2 | 20 |
| 26778 | 1373 | fighting | 1 | attack/attack3 23 | 100 | idle 22 | 486 | 2 | 20 |
| 27006 | 1377 | fighting | 1 | attack/attack3 27 | 100 | hit 2 | 478 | 3 | 20 |
| 27262 | 1399 | fighting | 1 | attack/attack4 8 | 100 | idle 8 | 478 | 3 | 20 |
| 27504 | 1413 | fighting | 1 | attack/attack4 22 | 100 | idle 22 | 478 | 3 | 20 |
| 27754 | 1430 | fighting | 1 | attack/attack4 39 | 100 | knockdown 3 | 464 | 4 | 20 |
| 28001 | 1446 | fighting | 1 | attack/attack4 55 | 100 | knockdown 19 | 464 | 4 | 20 |
| 28261 | 1460 | fighting | 1 | attack/attack4 69 | 100 | knockdown 33 | 464 | 4 | 20 |
| 28669 | 1470 | fighting | 1 | idle 3 | 100 | getup 3 | 464 | 4 | 20 |
| 28751 | 1474 | fighting | 1 | idle 7 | 100 | getup 7 | 464 | 4 | 20 |
| 29009 | 1489 | fighting | 1 | idle 22 | 100 | getup 22 | 464 | 4 | 20 |
| 29359 | 1504 | fighting | 1 | idle 37 | 100 | walk 2 | 464 | 4 | 20 |
| 29501 | 1515 | fighting | 1 | idle 48 | 100 | idle 9 | 464 | 4 | 20 |
| 29755 | 1535 | fighting | 1 | idle 68 | 100 | idle 29 | 464 | 4 | 20 |
| 30011 | 1549 | fighting | 1 | idle 82 | 100 | idle 43 | 464 | 4 | 20 |
| 30252 | 1561 | fighting | 1 | walk/walk 7 | 100 | broadSwing 11 [broadSwing] | 464 | 4 | 20 |
| 30508 | 1580 | fighting | 1 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 464 | 4 | 20 |
| 30759 | 1594 | fighting | 1 | walk/walk 40 | 100 | broadSwing 44 | 464 | 4 | 20 |
| 31031 | 1605 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 464 | 4 | 20 |
| 31265 | 1619 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 69 | 464 | 0 | 20 |
| 31516 | 1639 | fighting | 1 | attack/attack1 28 | 100 | broadSwing 89 | 458 | 1 | 20 |
| 31762 | 1651 | fighting | 1 | attack/attack2 5 | 100 | walk 4 | 458 | 1 | 20 |
| 32272 | 1672 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 452 | 2 | 20 |
| 32501 | 1697 | fighting | 1 | attack/attack3 14 | 100 | idle 10 | 452 | 2 | 20 |
| 32757 | 1715 | fighting | 1 | attack/attack3 32 | 100 | hit 7 | 444 | 3 | 20 |
| 33005 | 1729 | fighting | 1 | attack/attack4 5 | 100 | idle 2 | 444 | 3 | 20 |
| 33260 | 1740 | fighting | 1 | attack/attack4 16 | 100 | idle 13 | 444 | 3 | 20 |
| 33504 | 1758 | fighting | 1 | attack/attack4 34 | 100 | idle 31 | 444 | 3 | 20 |
| 33751 | 1774 | fighting | 1 | attack/attack4 50 | 100 | knockdown 14 | 430 | 4 | 20 |
| 34002 | 1788 | fighting | 1 | attack/attack4 64 | 100 | knockdown 28 | 430 | 4 | 20 |
| 34504 | 1802 | fighting | 1 | idle 2 | 100 | getup 2 | 430 | 4 | 20 |
| 34751 | 1816 | fighting | 1 | idle 16 | 100 | getup 16 | 430 | 4 | 20 |
| 35012 | 1832 | fighting | 1 | idle 32 | 100 | getup 32 | 430 | 4 | 20 |
| 35252 | 1842 | fighting | 1 | idle 42 | 100 | idle 2 | 430 | 4 | 20 |
| 35502 | 1862 | fighting | 1 | idle 62 | 100 | idle 22 | 430 | 4 | 20 |
| 35896 | 1880 | fighting | 1 | idle 80 | 100 | guard 4 [guard] | 430 | 4 | 20 |
| 36010 | 1888 | fighting | 1 | idle 88 | 100 | guard 12 [guard] | 430 | 4 | 20 |
| 36252 | 1907 | fighting | 1 | idle 107 | 100 | guard 31 [guard] | 430 | 4 | 20 |
| 36608 | 1920 | fighting | 1 | idle 120 | 100 | guard 44 [guard] | 430 | 4 | 20 |
| 36751 | 1934 | fighting | 1 | idle 134 | 100 | idle | 430 | 4 | 20 |
| 37090 | 1949 | fighting | 1 | idle 149 | 100 | broadSwing 2 [broadSwing] | 430 | 0 | 20 |
| 37256 | 1963 | fighting | 1 | walk/walk 13 | 100 | broadSwing 16 [broadSwing] | 430 | 0 | 20 |
| 37501 | 1982 | fighting | 1 | walk/walk 32 | 100 | broadSwing 35 [broadSwing] | 430 | 0 | 20 |
| 37752 | 1996 | fighting | 1 | walk/walk 46 | 100 | broadSwing 49 | 430 | 0 | 20 |
| 38207 | 2013 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 430 | 0 | 20 |
| 38254 | 2016 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 69 | 430 | 0 | 20 |
| 38679 | 2046 | fighting | 1 | attack/attack2 3 | 100 | walk 2 | 424 | 1 | 20 |
| 38755 | 2054 | fighting | 1 | attack/attack2 11 | 100 | idle | 424 | 1 | 20 |
| 39222 | 2069 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 418 | 2 | 20 |
| 39252 | 2071 | fighting | 1 | attack/attack2 28 | 100 | hit 6 | 418 | 2 | 20 |
| 39510 | 2085 | fighting | 1 | attack/attack3 5 | 100 | idle 1 | 418 | 2 | 20 |
| 39777 | 2103 | fighting | 1 | attack/attack3 23 | 100 | idle 19 | 418 | 2 | 20 |
| 40003 | 2108 | fighting | 1 | attack/attack3 28 | 100 | hit 3 | 410 | 3 | 20 |
| 40262 | 2130 | fighting | 1 | attack/attack4 9 | 100 | idle 6 | 410 | 3 | 20 |
| 40504 | 2143 | fighting | 1 | attack/attack4 22 | 100 | idle 19 | 410 | 3 | 20 |
| 40751 | 2160 | fighting | 1 | attack/attack4 39 | 100 | knockdown 3 | 396 | 4 | 20 |
| 41002 | 2176 | fighting | 1 | attack/attack4 55 | 100 | knockdown 19 | 396 | 4 | 20 |
| 41252 | 2190 | fighting | 1 | attack/attack4 69 | 100 | knockdown 33 | 396 | 4 | 20 |
| 41660 | 2200 | fighting | 1 | idle 3 | 100 | getup 3 | 396 | 4 | 20 |
| 41757 | 2206 | fighting | 1 | idle 9 | 100 | getup 9 | 396 | 4 | 20 |
| 42001 | 2220 | fighting | 1 | idle 23 | 100 | getup 23 | 396 | 4 | 20 |
| 42335 | 2234 | fighting | 1 | idle 37 | 100 | walk 2 | 396 | 4 | 20 |
| 42510 | 2247 | fighting | 1 | idle 50 | 100 | idle 10 | 396 | 4 | 20 |
| 42752 | 2265 | fighting | 1 | idle 68 | 100 | idle 28 | 396 | 4 | 20 |
| 43130 | 2282 | fighting | 1 | idle 85 | 100 | broadSwing 4 [broadSwing] | 396 | 4 | 20 |
| 43252 | 2292 | fighting | 1 | walk/walk 9 | 100 | broadSwing 14 [broadSwing] | 396 | 4 | 20 |
| 43504 | 2311 | fighting | 1 | walk/walk 28 | 100 | broadSwing 33 [broadSwing] | 396 | 4 | 20 |
| 43767 | 2327 | fighting | 1 | walk/walk 44 | 100 | broadSwing 49 | 396 | 4 | 20 |
| 44001 | 2336 | fighting | 1 | walk/walk 53 | 100 | broadSwing 58 | 396 | 4 | 20 |
| 44251 | 2348 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 70 | 396 | 0 | 20 |
| 44501 | 2370 | fighting | 1 | attack/attack1 30 | 100 | broadSwing 92 | 390 | 1 | 20 |
| 44756 | 2382 | fighting | 1 | attack/attack2 7 | 100 | walk 7 | 390 | 1 | 20 |
| 45518 | 2404 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 384 | 2 | 20 |
| 45812 | 2424 | fighting | 1 | attack/attack3 12 | 100 | idle 8 | 384 | 2 | 20 |
| 46044 | 2448 | fighting | 1 | attack/attack3 36 | 100 | hit 11 | 376 | 3 | 20 |
| 46264 | 2461 | fighting | 1 | attack/attack4 8 | 100 | idle 5 | 376 | 3 | 20 |
| 46504 | 2471 | fighting | 1 | attack/attack4 18 | 100 | idle 15 | 376 | 3 | 20 |
| 46751 | 2491 | fighting | 1 | attack/attack4 38 | 100 | knockdown 2 | 362 | 4 | 20 |
| 47010 | 2507 | fighting | 1 | attack/attack4 54 | 100 | knockdown 18 | 362 | 4 | 20 |
| 47252 | 2520 | fighting | 1 | attack/attack4 67 | 100 | knockdown 31 | 362 | 4 | 20 |
| 47690 | 2530 | fighting | 1 | idle 1 | 100 | getup 1 | 362 | 4 | 20 |
| 47756 | 2534 | fighting | 1 | idle 5 | 100 | getup 5 | 362 | 4 | 20 |
| 48012 | 2550 | fighting | 1 | idle 21 | 100 | getup 21 | 362 | 4 | 20 |
| 48409 | 2567 | fighting | 1 | idle 38 | 100 | walk 3 | 362 | 4 | 20 |
| 48506 | 2575 | fighting | 1 | idle 46 | 100 | idle 6 | 362 | 4 | 20 |
| 48751 | 2596 | fighting | 1 | idle 67 | 100 | idle 27 | 362 | 4 | 20 |
| 49002 | 2609 | fighting | 1 | idle 80 | 100 | idle 40 | 362 | 4 | 20 |
| 49253 | 2620 | fighting | 1 | idle 91 | 100 | guard 10 [guard] | 362 | 4 | 20 |
| 49505 | 2641 | fighting | 1 | idle 112 | 100 | guard 31 [guard] | 362 | 4 | 20 |
| 49833 | 2654 | fighting | 1 | idle 125 | 100 | guard 44 [guard] | 362 | 4 | 20 |
| 50003 | 2669 | fighting | 1 | idle 140 | 100 | idle 1 | 362 | 0 | 20 |
| 50336 | 2683 | fighting | 1 | idle 154 | 100 | broadSwing 2 [broadSwing] | 362 | 0 | 20 |
| 50502 | 2697 | fighting | 1 | walk/walk 13 | 100 | broadSwing 16 [broadSwing] | 362 | 0 | 20 |
| 50753 | 2714 | fighting | 1 | walk/walk 30 | 100 | broadSwing 33 [broadSwing] | 362 | 0 | 20 |
| 51005 | 2730 | fighting | 1 | walk/walk 11 | 100 | broadSwing 49 | 362 | 0 | 20 |
| 51286 | 2743 | fighting | 1 | idle 2 | 100 | broadSwing 62 | 362 | 0 | 20 |
| 51513 | 2750 | fighting | 1 | attack/attack1 6 | 100 | broadSwing 69 | 362 | 0 | 20 |
| 51751 | 2775 | fighting | 2 | attack/attack1 31 | 100 | broadSwing 94 | 356 | 1 | 20 (muted) |
| 52012 | 2784 | fighting | 2 | attack/attack2 5 | 100 | phaseShift 6 | 356 | 1 | 20 |
| 52409 | 2808 | fighting | 2 | attack/attack2 29 | 100 | phaseShift 30 | 350 | 2 | 20 |
| 52658 | 2817 | fighting | 2 | attack/attack3 1 | 100 | walk 4 | 350 | 2 | 20 |
| 52757 | 2828 | fighting | 2 | attack/attack3 12 | 100 | idle 5 | 350 | 2 | 20 |
| 53029 | 2849 | fighting | 2 | attack/attack3 33 | 100 | broadSwing 15 [broadSwing] | 342 | 3 | 20 |
| 53256 | 2866 | fighting | 2 | attack/attack4 9 | 100 | broadSwing 32 [broadSwing] | 342 | 3 | 20 |
| 53639 | 2879 | fighting | 2 | hit/hit 5 | 86 | broadSwing 45 | 342 | 0 | 20 |
| 53989 | 2888 | fighting | 2 | hit/hit 14 | 86 | broadSwing 54 | 342 | 0 | 20 |
| 54342 | 2903 | fighting | 2 | attack/attack1 4 | 86 | broadSwing 69 | 342 | 0 | 20 |
| 54530 | 2924 | fighting | 2 | attack/attack1 25 | 86 | broadSwing 90 | 336 | 1 | 20 |
| 54759 | 2930 | fighting | 2 | attack/attack1 31 | 86 | idle | 336 | 1 | 20 |
| 55001 | 2953 | fighting | 2 | attack/attack2 19 | 86 | idle 16 | 336 | 1 | 20 |
| 55512 | 2966 | fighting | 2 | attack/attack2 32 | 86 | hit 10 | 330 | 2 | 20 |
| 55805 | 2981 | fighting | 2 | attack/attack3 10 | 86 | idle 6 | 330 | 2 | 20 |
| 56003 | 3004 | fighting | 2 | attack/attack3 33 | 86 | hit 8 | 322 | 3 | 20 |
| 56257 | 3019 | fighting | 2 | attack/attack4 7 | 86 | idle 4 | 322 | 3 | 20 |
| 56522 | 3026 | fighting | 2 | attack/attack4 14 | 86 | idle 11 | 322 | 3 | 20 |
| 56759 | 3050 | fighting | 2 | attack/attack4 38 | 86 | knockdown 2 | 308 | 4 | 20 |
| 57001 | 3064 | fighting | 2 | attack/attack4 52 | 86 | knockdown 16 | 308 | 4 | 20 |
| 57258 | 3080 | fighting | 2 | attack/attack4 68 | 86 | knockdown 32 | 308 | 4 | 20 |
| 57753 | 3090 | fighting | 2 | idle 2 | 86 | getup 2 | 308 | 4 | 20 |
| 58001 | 3106 | fighting | 2 | idle 18 | 86 | getup 18 | 308 | 4 | 20 |
| 58251 | 3119 | fighting | 2 | idle 31 | 86 | getup 31 | 308 | 4 | 20 |
| 58503 | 3131 | fighting | 2 | idle 43 | 86 | idle 2 | 308 | 4 | 20 |
| 58751 | 3151 | fighting | 2 | idle 63 | 86 | idle 22 | 308 | 4 | 20 |
| 59167 | 3167 | fighting | 2 | idle 79 | 86 | guard 4 [guard] | 308 | 4 | 20 |
| 59256 | 3175 | fighting | 2 | idle 87 | 86 | guard 12 [guard] | 308 | 4 | 20 |
| 59502 | 3194 | fighting | 2 | idle 106 | 86 | guard 31 [guard] | 308 | 4 | 20 |
| 59830 | 3207 | fighting | 2 | idle 119 | 86 | guard 44 [guard] | 308 | 4 | 20 |
| 60005 | 3223 | fighting | 2 | idle 135 | 86 | idle 2 | 308 | 4 | 20 |
| 60257 | 3240 | fighting | 2 | idle 152 | 86 | idle 19 | 308 | 0 | 20 |
| 60502 | 3251 | fighting | 2 | walk/walk 4 | 86 | broadSwing 8 [broadSwing] | 308 | 0 | 20 |
| 60759 | 3271 | fighting | 2 | walk/walk 24 | 86 | broadSwing 28 [broadSwing] | 308 | 0 | 20 |
| 61001 | 3285 | fighting | 2 | walk/walk 38 | 86 | broadSwing 42 [broadSwing] | 308 | 0 | 20 |
| 61316 | 3298 | fighting | 2 | walk/walk 51 | 86 | broadSwing 55 | 308 | 0 | 20 |
| 61590 | 3311 | fighting | 2 | attack/attack1 4 | 86 | broadSwing 68 | 308 | 0 | 20 |
| 61751 | 3327 | fighting | 2 | attack/attack1 20 | 86 | broadSwing 84 | 302 | 1 | 20 |
| 62072 | 3341 | fighting | 2 | attack/attack1 34 | 86 | walk 1 | 302 | 1 | 20 |
| 62255 | 3358 | fighting | 2 | attack/attack2 16 | 86 | idle 10 | 302 | 1 | 20 |
| 62673 | 3372 | fighting | 2 | attack/attack2 30 | 86 | hit 8 | 296 | 2 | 20 |
| 62771 | 3380 | fighting | 2 | attack/attack3 1 | 86 | idle | 296 | 2 | 20 |
| 63001 | 3398 | fighting | 2 | attack/attack3 19 | 86 | idle 16 | 296 | 2 | 20 |
| 63272 | 3407 | fighting | 2 | attack/attack3 28 | 86 | hit 3 | 288 | 3 | 20 |
| 63509 | 3426 | fighting | 2 | attack/attack4 6 | 86 | idle 3 | 288 | 3 | 20 |
| 63751 | 3437 | fighting | 2 | attack/attack4 17 | 86 | idle 14 | 288 | 3 | 20 |
| 64001 | 3457 | fighting | 2 | attack/attack4 37 | 86 | knockdown 1 | 274 | 4 | 20 |
| 64254 | 3473 | fighting | 2 | attack/attack4 53 | 86 | knockdown 17 | 274 | 4 | 20 |
| 64507 | 3487 | fighting | 2 | attack/attack4 67 | 86 | knockdown 31 | 274 | 4 | 20 |
| 64942 | 3499 | fighting | 2 | idle 3 | 86 | getup 3 | 274 | 4 | 20 |
| 65002 | 3503 | fighting | 2 | idle 7 | 86 | getup 7 | 274 | 4 | 20 |
| 65252 | 3519 | fighting | 2 | idle 23 | 86 | getup 23 | 274 | 4 | 20 |
| 65594 | 3533 | fighting | 2 | idle 37 | 86 | walk 2 | 274 | 4 | 20 |
| 65760 | 3546 | fighting | 2 | idle 50 | 86 | idle 9 | 274 | 4 | 20 |
| 66002 | 3564 | fighting | 2 | idle 68 | 86 | idle 27 | 274 | 4 | 20 |
| 66371 | 3580 | fighting | 2 | idle 84 | 86 | broadSwing 2 [broadSwing] | 274 | 4 | 20 |
| 66505 | 3591 | fighting | 2 | walk/walk 10 | 86 | broadSwing 13 [broadSwing] | 274 | 4 | 20 |
| 66759 | 3610 | fighting | 2 | walk/walk 29 | 86 | broadSwing 32 [broadSwing] | 274 | 4 | 20 |
| 67002 | 3623 | fighting | 2 | walk/walk 42 | 86 | broadSwing 45 | 274 | 4 | 20 |
| 67251 | 3632 | fighting | 2 | walk/walk 51 | 86 | broadSwing 54 | 274 | 4 | 20 |
| 67616 | 3652 | fighting | 2 | attack/attack1 8 | 86 | broadSwing 74 | 274 | 0 | 20 |
| 67752 | 3665 | fighting | 2 | attack/attack1 21 | 86 | broadSwing 87 | 268 | 1 | 20 |
| 68058 | 3678 | fighting | 2 | attack/attack1 34 | 86 | walk 3 | 268 | 1 | 20 |
| 68273 | 3698 | fighting | 2 | attack/attack2 19 | 86 | idle 13 | 268 | 1 | 20 |
| 68845 | 3709 | fighting | 2 | attack/attack2 30 | 86 | hit 8 | 262 | 2 | 20 |
| 69082 | 3724 | fighting | 2 | attack/attack3 8 | 86 | idle 5 | 262 | 2 | 20 |
| 69256 | 3748 | fighting | 2 | attack/attack3 32 | 86 | hit 7 | 254 | 3 | 20 |
| 69512 | 3763 | fighting | 2 | attack/attack4 6 | 86 | idle 3 | 254 | 3 | 20 |
| 69761 | 3775 | fighting | 2 | attack/attack4 18 | 86 | idle 15 | 254 | 3 | 20 |
| 70001 | 3793 | fighting | 2 | attack/attack4 36 | 86 | knockdown | 240 | 4 | 20 |
| 70250 | 3808 | fighting | 2 | attack/attack4 51 | 86 | knockdown 15 | 240 | 4 | 20 |
| 70503 | 3824 | fighting | 2 | attack/attack4 67 | 86 | knockdown 31 | 240 | 4 | 20 |
| 71025 | 3836 | fighting | 2 | idle 3 | 86 | getup 3 | 240 | 4 | 20 |
| 71254 | 3852 | fighting | 2 | idle 19 | 86 | getup 19 | 240 | 4 | 20 |
| 71503 | 3866 | fighting | 2 | idle 33 | 86 | getup 33 | 240 | 4 | 20 |
| 71758 | 3873 | fighting | 2 | idle 40 | 86 | walk 5 | 240 | 4 | 20 |
| 72006 | 3897 | fighting | 2 | idle 64 | 86 | idle 23 | 240 | 4 | 20 |
| 72258 | 3911 | fighting | 2 | idle 78 | 86 | idle 37 | 240 | 4 | 20 |
| 72512 | 3921 | fighting | 2 | idle 88 | 86 | guard 9 [guard] | 240 | 4 | 20 |
| 72758 | 3942 | fighting | 2 | idle 109 | 86 | guard 30 [guard] | 240 | 4 | 20 |
| 73082 | 3954 | fighting | 2 | idle 121 | 86 | guard 42 [guard] | 240 | 4 | 20 |
| 73253 | 3970 | fighting | 2 | idle 137 | 86 | idle | 240 | 4 | 20 |
| 73502 | 3985 | fighting | 2 | idle 152 | 86 | idle 15 | 240 | 0 | 20 |
| 73752 | 3995 | fighting | 2 | walk/walk 2 | 86 | broadSwing 6 [broadSwing] | 240 | 0 | 20 |
| 74001 | 4017 | fighting | 2 | walk/walk 24 | 86 | broadSwing 28 [broadSwing] | 240 | 0 | 20 |
| 74265 | 4032 | fighting | 2 | walk/walk 39 | 86 | broadSwing 43 [broadSwing] | 240 | 0 | 20 |
| 74539 | 4043 | fighting | 2 | walk/walk 50 | 86 | broadSwing 54 | 240 | 0 | 20 |
| 74770 | 4054 | fighting | 2 | attack/attack1 5 | 86 | broadSwing 65 | 240 | 0 | 20 |
| 75021 | 4077 | fighting | 2 | attack/attack1 28 | 86 | broadSwing 88 | 234 | 1 | 20 |
| 75314 | 4088 | fighting | 2 | attack/attack2 4 | 86 | walk 2 | 234 | 1 | 20 |
| 75940 | 4109 | fighting | 2 | attack/attack2 25 | 86 | hit 3 | 228 | 2 | 20 |
| 76010 | 4118 | fighting | 2 | attack/attack2 34 | 86 | hit 12 | 228 | 2 | 20 |
| 76254 | 4130 | fighting | 2 | attack/attack3 9 | 86 | idle 5 | 228 | 2 | 20 |
| 76504 | 4153 | fighting | 2 | attack/attack3 32 | 86 | hit 7 | 220 | 3 | 20 |
| 76751 | 4167 | fighting | 2 | attack/attack4 5 | 86 | idle 2 | 220 | 3 | 20 |
| 77003 | 4178 | fighting | 2 | attack/attack4 16 | 86 | idle 13 | 220 | 3 | 20 |
| 77257 | 4196 | fighting | 2 | attack/attack4 34 | 86 | idle 31 | 220 | 3 | 20 |
| 77502 | 4212 | fighting | 2 | attack/attack4 50 | 86 | knockdown 14 | 206 | 4 | 20 |
| 77755 | 4228 | fighting | 2 | attack/attack4 66 | 86 | knockdown 30 | 206 | 4 | 20 |
| 78215 | 4240 | fighting | 2 | idle 2 | 86 | getup 2 | 206 | 4 | 20 |
| 78251 | 4244 | fighting | 2 | idle 6 | 86 | getup 6 | 206 | 4 | 20 |
| 78509 | 4258 | fighting | 2 | idle 20 | 86 | getup 20 | 206 | 4 | 20 |
| 78856 | 4274 | fighting | 2 | idle 36 | 86 | walk 1 | 206 | 4 | 20 |
| 79001 | 4284 | fighting | 2 | idle 46 | 86 | idle 6 | 206 | 4 | 20 |
| 79261 | 4303 | fighting | 2 | idle 65 | 86 | idle 25 | 206 | 4 | 20 |
| 79547 | 4316 | fighting | 2 | idle 78 | 86 | broadSwing 3 [broadSwing] | 206 | 4 | 20 |
| 79753 | 4331 | fighting | 2 | walk/walk 14 | 86 | broadSwing 18 [broadSwing] | 206 | 4 | 20 |
| 80006 | 4349 | fighting | 2 | walk/walk 32 | 86 | broadSwing 36 [broadSwing] | 206 | 4 | 20 |
| 80260 | 4362 | fighting | 2 | walk/walk 45 | 86 | broadSwing 49 | 206 | 4 | 20 |
| 80644 | 4378 | fighting | 2 | attack/attack1 4 | 86 | broadSwing 65 | 206 | 0 | 20 |
| 80755 | 4387 | fighting | 2 | attack/attack1 13 | 86 | broadSwing 74 | 206 | 0 | 20 |
| 81181 | 4413 | fighting | 2 | attack/attack2 4 | 86 | walk 3 | 200 | 1 | 20 |
| 81251 | 4420 | fighting | 2 | attack/attack2 11 | 86 | walk 10 | 200 | 1 | 20 |
| 81798 | 4434 | fighting | 2 | attack/attack2 25 | 86 | hit 3 | 194 | 2 | 20 |
| 82064 | 4450 | fighting | 2 | attack/attack3 4 | 86 | idle | 194 | 2 | 20 |
| 82273 | 4470 | fighting | 2 | attack/attack3 24 | 86 | idle 20 | 194 | 2 | 20 |
| 82505 | 4485 | fighting | 2 | attack/attack3 39 | 86 | hit 14 | 186 | 3 | 20 |
| 82892 | 4500 | fighting | 2 | attack/attack4 13 | 86 | idle 10 | 186 | 3 | 20 |
| 83009 | 4511 | fighting | 2 | attack/attack4 24 | 86 | idle 21 | 186 | 3 | 20 |
| 83264 | 4531 | fighting | 3 | attack/attack4 44 | 86 | knockdown 8 | 172 | 4 | 20 (muted) |
| 83501 | 4545 | fighting | 3 | attack/attack4 58 | 86 | knockdown 22 | 172 | 4 | 20 (muted) |
| 83752 | 4558 | fighting | 3 | attack/attack4 71 | 86 | knockdown 35 | 172 | 4 | 20 |
| 84123 | 4566 | fighting | 3 | idle 3 | 86 | getup 3 | 172 | 4 | 20 |
| 84251 | 4574 | fighting | 3 | idle 11 | 86 | getup 11 | 172 | 4 | 20 |
| 84512 | 4588 | fighting | 3 | idle 25 | 86 | getup 25 | 172 | 4 | 20 |
| 84863 | 4604 | fighting | 3 | attack/attack1 2 | 86 | phaseShift 6 | 172 | 4 | 20 |
| 85010 | 4617 | fighting | 3 | attack/attack1 15 | 86 | phaseShift 19 | 172 | 4 | 20 |
| 85374 | 4637 | fighting | 3 | attack/attack2 | 86 | walk 4 | 166 | 5 | 20 |
| 85504 | 4647 | fighting | 3 | attack/attack2 10 | 86 | idle 9 | 166 | 5 | 20 |
| 85751 | 4659 | fighting | 3 | attack/attack2 22 | 86 | spinWindup 9 [spin] | 160 | 6 | 20 |
| 86138 | 4678 | fighting | 3 | attack/attack3 4 | 86 | spinWindup 28 [spin] | 160 | 6 | 20 |
| 86377 | 4692 | fighting | 3 | knockdown/knockdown 6 | 72 | spin 8 | 160 | 0 | 20 |
| 86502 | 4705 | fighting | 3 | knockdown/knockdown 19 | 72 | spin 21 | 160 | 0 | 20 |
| 86751 | 4723 | fighting | 3 | getup/getup 5 | 72 | spin 39 | 160 | 0 | 20 |
| 87001 | 4738 | fighting | 3 | getup/getup 20 | 72 | spin 54 | 160 | 0 | 20 |
| 87282 | 4749 | fighting | 3 | getup/getup 31 | 72 | spin 65 | 160 | 0 | 20 |
| 87837 | 4771 | fighting | 3 | attack/attack1 10 | 72 | walk 2 | 160 | 0 | 20 |
| 88029 | 4788 | fighting | 3 | attack/attack1 27 | 72 | hit 7 | 154 | 1 | 20 |
| 88274 | 4815 | fighting | 3 | attack/attack2 19 | 72 | idle 16 | 154 | 1 | 20 |
| 88539 | 4827 | fighting | 3 | attack/attack2 31 | 72 | hit 9 | 148 | 2 | 20 |
| 88769 | 4845 | fighting | 3 | attack/attack3 12 | 72 | idle 8 | 148 | 2 | 20 |
| 89002 | 4859 | fighting | 3 | attack/attack3 26 | 72 | hit 1 | 140 | 3 | 20 |
| 89251 | 4873 | fighting | 3 | attack/attack3 40 | 72 | hit 15 | 140 | 3 | 20 |
| 89558 | 4885 | fighting | 3 | attack/attack4 11 | 72 | idle 8 | 140 | 3 | 20 |
| 89757 | 4903 | fighting | 3 | attack/attack4 29 | 72 | idle 26 | 140 | 3 | 20 |
| 90011 | 4918 | fighting | 3 | attack/attack4 44 | 72 | knockdown 8 | 126 | 4 | 20 |
| 90252 | 4934 | fighting | 3 | attack/attack4 60 | 72 | knockdown 24 | 126 | 4 | 20 |
| 90501 | 4948 | fighting | 3 | attack/attack4 74 | 72 | knockdown 38 | 126 | 4 | 20 |
| 90803 | 4952 | fighting | 3 | idle 2 | 72 | getup 2 | 126 | 4 | 20 |
| 91002 | 4964 | fighting | 3 | idle 14 | 72 | getup 14 | 126 | 4 | 20 |
| 91257 | 4980 | fighting | 3 | idle 30 | 72 | getup 30 | 126 | 4 | 20 |
| 91501 | 4989 | fighting | 3 | idle 39 | 72 | walk 4 | 126 | 4 | 20 |
| 91751 | 5009 | fighting | 3 | idle 59 | 72 | idle 19 | 126 | 4 | 20 |
| 92002 | 5025 | fighting | 3 | idle 75 | 72 | idle 35 | 126 | 4 | 20 |
| 92296 | 5038 | fighting | 3 | walk/walk 1 | 72 | spinWindup 6 [spin] | 126 | 4 | 20 |
| 92503 | 5054 | fighting | 3 | walk/walk 17 | 72 | spinWindup 22 [spin] | 126 | 4 | 20 |
| 92759 | 5067 | fighting | 3 | walk/walk 30 | 72 | spin 1 | 126 | 4 | 20 |
| 93005 | 5084 | fighting | 3 | idle | 72 | spin 18 | 126 | 4 | 20 |
| 93252 | 5096 | fighting | 3 | attack/attack1 9 | 72 | spin 30 | 126 | 0 | 20 |
| 93516 | 5116 | fighting | 3 | attack/attack1 29 | 72 | spin 50 | 120 | 1 | 20 |
| 93753 | 5130 | fighting | 3 | attack/attack2 8 | 72 | spin 64 | 120 | 1 | 20 |
| 94317 | 5151 | fighting | 3 | attack/attack2 29 | 72 | walk | 114 | 2 | 20 |
| 94647 | 5177 | fighting | 3 | attack/attack3 18 | 72 | broadSwing 4 [broadSwing] | 114 | 2 | 20 |
| 94753 | 5186 | fighting | 3 | attack/attack3 27 | 72 | broadSwing 13 [broadSwing] | 106 | 3 | 20 |
| 95005 | 5205 | fighting | 3 | attack/attack4 5 | 72 | broadSwing 32 [broadSwing] | 106 | 3 | 20 |
| 95385 | 5217 | fighting | 3 | hit/hit 4 | 58 | broadSwing 44 | 106 | 0 | 20 |
| 95883 | 5229 | fighting | 3 | idle | 58 | broadSwing 56 | 106 | 0 | 20 |
| 96057 | 5242 | fighting | 3 | attack/attack1 5 | 58 | broadSwing 69 | 106 | 0 | 20 |
| 96253 | 5263 | fighting | 3 | attack/attack1 26 | 58 | broadSwing 90 | 100 | 1 | 20 |
| 96503 | 5273 | fighting | 3 | attack/attack2 1 | 58 | walk 3 | 100 | 1 | 20 |
| 97078 | 5302 | fighting | 3 | attack/attack2 30 | 58 | hit 8 | 94 | 2 | 20 |
| 97275 | 5324 | fighting | 3 | attack/attack3 15 | 58 | idle 11 | 94 | 2 | 20 |
| 97529 | 5336 | fighting | 3 | attack/attack3 27 | 58 | hit 2 | 86 | 3 | 20 |
| 97751 | 5354 | fighting | 3 | attack/attack4 4 | 58 | idle 2 | 86 | 3 | 20 |
| 98002 | 5367 | fighting | 3 | attack/attack4 17 | 58 | idle 15 | 86 | 3 | 20 |
| 98251 | 5385 | fighting | 3 | attack/attack4 35 | 58 | idle 33 | 86 | 3 | 20 |
| 98501 | 5401 | fighting | 3 | attack/attack4 51 | 58 | knockdown 15 | 72 | 4 | 20 |
| 98757 | 5417 | fighting | 3 | attack/attack4 67 | 58 | knockdown 31 | 72 | 4 | 20 |
| 99212 | 5429 | fighting | 3 | idle 3 | 58 | getup 3 | 72 | 4 | 20 |
| 99252 | 5433 | fighting | 3 | idle 7 | 58 | getup 7 | 72 | 4 | 20 |
| 99509 | 5446 | fighting | 3 | idle 20 | 58 | getup 20 | 72 | 4 | 20 |
| 99877 | 5460 | fighting | 3 | idle 34 | 58 | idle | 72 | 4 | 20 |
| 100002 | 5471 | fighting | 3 | idle 45 | 58 | idle 5 | 72 | 4 | 20 |
| 100251 | 5492 | fighting | 3 | idle 66 | 58 | idle 26 | 72 | 4 | 20 |
| 100566 | 5504 | fighting | 3 | idle 78 | 58 | broadSwing 3 [broadSwing] | 72 | 4 | 20 |
| 100751 | 5520 | fighting | 3 | walk/walk 15 | 58 | broadSwing 19 [broadSwing] | 72 | 4 | 20 |
| 101001 | 5537 | fighting | 3 | walk/walk 32 | 58 | broadSwing 36 [broadSwing] | 72 | 4 | 20 |
| 101251 | 5551 | fighting | 3 | walk/walk 46 | 58 | broadSwing 50 | 72 | 4 | 20 |
| 101660 | 5570 | fighting | 3 | attack/attack1 8 | 58 | broadSwing 69 | 72 | 0 | 20 |
| 101759 | 5579 | fighting | 3 | attack/attack1 17 | 58 | broadSwing 78 | 72 | 0 | 20 |
| 102155 | 5602 | fighting | 3 | attack/attack2 5 | 58 | walk 4 | 66 | 1 | 20 |
| 102253 | 5610 | fighting | 3 | attack/attack2 13 | 58 | idle 4 | 66 | 1 | 20 |
| 102672 | 5626 | fighting | 3 | attack/attack2 29 | 58 | hit 7 | 60 | 2 | 20 |
| 102751 | 5636 | fighting | 3 | attack/attack3 2 | 58 | walk | 60 | 2 | 20 |
| 103013 | 5658 | fighting | 3 | attack/attack3 24 | 58 | idle 20 | 60 | 2 | 20 |
| 103251 | 5672 | fighting | 3 | attack/attack3 38 | 58 | hit 13 | 52 | 3 | 20 |
| 103635 | 5689 | fighting | 3 | attack/attack4 14 | 58 | idle 12 | 52 | 3 | 20 |
| 103765 | 5696 | fighting | 3 | attack/attack4 21 | 58 | idle 19 | 52 | 3 | 20 |
| 104003 | 5717 | fighting | 3 | attack/attack4 42 | 58 | knockdown 6 | 38 | 4 | 20 |
| 104251 | 5732 | fighting | 3 | attack/attack4 57 | 58 | knockdown 21 | 38 | 4 | 20 |
| 104502 | 5747 | fighting | 3 | attack/attack4 72 | 58 | knockdown 36 | 38 | 4 | 20 |
| 104940 | 5753 | fighting | 3 | idle 2 | 58 | getup 2 | 38 | 4 | 20 |
| 105008 | 5756 | fighting | 3 | idle 5 | 58 | getup 5 | 38 | 4 | 20 |
| 105264 | 5772 | fighting | 3 | idle 21 | 58 | getup 21 | 38 | 4 | 20 |
| 105657 | 5787 | fighting | 3 | idle 36 | 58 | walk 1 | 38 | 4 | 20 |
| 105760 | 5796 | fighting | 3 | idle 45 | 58 | idle 5 | 38 | 4 | 20 |
| 106003 | 5817 | fighting | 3 | idle 66 | 58 | idle 26 | 38 | 4 | 20 |
| 106380 | 5832 | fighting | 3 | idle 81 | 58 | spinWindup 2 [spin] | 38 | 4 | 20 |
| 106502 | 5843 | fighting | 3 | walk/walk 10 | 58 | spinWindup 13 [spin] | 38 | 4 | 20 |
| 106802 | 5861 | fighting | 3 | walk/walk 2 | 58 | spinWindup 31 [spin] | 38 | 4 | 20 |
| 107001 | 5875 | fighting | 3 | walk/walk 16 | 58 | spin 11 | 38 | 4 | 20 |
| 107262 | 5886 | fighting | 3 | attack/attack1 2 | 58 | spin 22 | 38 | 4 | 20 |
| 107503 | 5906 | fighting | 3 | attack/attack1 22 | 58 | spin 42 | 32 | 1 | 20 |
| 107751 | 5922 | fighting | 3 | attack/attack2 3 | 58 | spin 58 | 32 | 1 | 20 |
| 108001 | 5937 | fighting | 3 | attack/attack2 18 | 58 | spin 73 | 32 | 1 | 20 |
| 108548 | 5950 | fighting | 3 | attack/attack2 31 | 58 | walk 1 | 26 | 2 | 20 |
| 108956 | 5989 | fighting | 3 | attack/attack3 33 | 58 | broadSwing 12 [broadSwing] | 18 | 3 | 20 |
| 109001 | 5992 | fighting | 3 | attack/attack3 36 | 58 | broadSwing 15 [broadSwing] | 18 | 3 | 20 |
| 109330 | 6010 | fighting | 3 | attack/attack4 13 | 58 | broadSwing 33 [broadSwing] | 18 | 3 | 20 |
| 109571 | 6021 | fighting | 3 | hit/hit 4 | 44 | broadSwing 44 | 18 | 0 | 20 |
| 110130 | 6033 | fighting | 3 | idle | 44 | broadSwing 56 | 18 | 0 | 20 |
| 110309 | 6045 | fighting | 3 | attack/attack1 4 | 44 | broadSwing 68 | 18 | 0 | 20 |
| 110501 | 6067 | fighting | 3 | attack/attack1 26 | 44 | broadSwing 90 | 12 | 1 | 20 |
| 110801 | 6082 | fighting | 3 | attack/attack2 6 | 44 | idle 2 | 12 | 1 | 20 |
| 111311 | 6106 | fighting | 3 | attack/attack2 30 | 44 | hit 8 | 6 | 2 | 20 |
| 111518 | 6129 | fighting | 3 | attack/attack3 16 | 44 | idle 13 | 6 | 2 | 20 |
| 111975 | 6138 | fighting | 3 | idle | 44 | defeat 3 | 0 | 3 | 20 |
| 112001 | 6138 | fighting | 3 | idle | 44 | defeat 5 | 0 | 3 | 20 |
| 112251 | 6138 | fighting | 3 | idle | 44 | defeat 14 | 0 | 3 | 20 |
| 112713 | 6138 | result | 3 | victory/victory 2 | 44 | defeat 36 | 0 | 3 | 20 |
| 112751 | 6138 | result | 3 | victory/victory 4 | 44 | defeat 38 | 0 | 3 | 20 |
| 113001 | 6138 | result | 3 | victory/victory 29 | 44 | defeat 63 | 0 | 3 | 20 |
| 113251 | 6138 | result | 3 | victory/victory 44 | 44 | defeat 78 | 0 | 3 | 20 |
| 113502 | 9 | fighting | 1 | idle 9 | 100 | walk 8 | 600 | 0 | 20 |
| 113757 | 30 | fighting | 1 | idle 30 | 100 | walk 29 | 600 | 0 | 20 |

> Video playback note: raw wall 113.76 s vs simulated 102.43 s; the MP4 is time-compressed by factor 1.111 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
>
> Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video 2.049 s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.
