# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T12:25:03.166Z at 1280×720, Chrome (real keyboard events).
Wall 120 s · simulated 102.87 s across 1 scene(s) at 60 Hz · rows 452

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 9 | 4 | Enter: full real-key duel starts |
| 1054 | 36 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 1618 | 42 | M toggles sound back ON (audio.muted=false) |
| 1640 | 43 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1643 | 43 | first rush warning seen (tick 42) |
| 9378 | 402 | first broadSwing warning seen (tick 399) |
| 21913 | 1068 | first guard warning seen (tick 1066) |
| 52387 | 2695 | phase 2 seen (HP 356/600, musicPhase 2) |
| 52729 | 2707 | phase 2 mute check: M → muted=true |
| 53149 | 2731 | phase 2 mute check: M → muted=false |
| 85280 | 4450 | phase 3 seen (HP 172/600, musicPhase 3) |
| 85604 | 4470 | phase 3 mute check: M → muted=true |
| 85915 | 4487 | phase 3 mute check: M → muted=false |
| 88138 | 4576 | first spin warning seen (tick 4574) |
| 119092 | 6169 | playthrough ended in mode=result (sim tick 6169, HP Guan Yu 58, Lü Bu 0) |
| 119841 | 4 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 252 | 12 | fighting | 1 | idle 12 | 100 | walk 11 | 600 | 0 | 1 (muted) |
| 507 | 20 | fighting | 1 | idle 20 | 100 | walk 19 | 600 | 0 | 1 (muted) |
| 753 | 27 | fighting | 1 | idle 27 | 100 | walk 26 | 600 | 0 | 2 (muted) |
| 1001 | 35 | fighting | 1 | idle 35 | 100 | walk 34 | 600 | 0 | 2 (muted) |
| 1307 | 38 | fighting | 1 | idle 38 | 100 | walk 37 | 600 | 0 | 3 |
| 1618 | 42 | fighting | 1 | idle 42 | 100 | rushWindup 1 [rush] | 600 | 0 | 4 |
| 1759 | 46 | fighting | 1 | walk/walk 2 | 100 | rushWindup 5 [rush] | 600 | 0 | 4 |
| 2008 | 54 | fighting | 1 | walk/walk 10 | 100 | rushWindup 13 [rush] | 600 | 0 | 4 |
| 2256 | 62 | fighting | 1 | walk/walk 18 | 100 | rushWindup 21 [rush] | 600 | 0 | 5 |
| 2521 | 70 | fighting | 1 | walk/walk | 100 | rushWindup 29 [rush] | 600 | 0 | 5 |
| 2752 | 77 | fighting | 1 | walk/walk 7 | 100 | rushCharge | 600 | 0 | 5 |
| 3007 | 84 | fighting | 1 | walk/walk 4 | 100 | rushCharge 7 | 600 | 0 | 5 |
| 3417 | 92 | fighting | 1 | walk/walk 12 | 100 | rushCharge 15 | 600 | 0 | 5 |
| 3510 | 95 | fighting | 1 | walk/walk 15 | 100 | rushCharge 18 | 600 | 0 | 5 |
| 3756 | 102 | fighting | 1 | walk/walk 22 | 100 | rushCharge 25 | 600 | 0 | 6 |
| 4005 | 111 | fighting | 1 | walk/walk 31 | 100 | rushCharge 34 | 600 | 0 | 6 |
| 4260 | 122 | fighting | 1 | walk/walk 42 | 100 | rushRecover 6 | 600 | 0 | 7 |
| 4556 | 131 | fighting | 1 | attack/attack1 3 | 100 | rushRecover 15 | 600 | 0 | 8 |
| 4751 | 149 | fighting | 1 | attack/attack1 21 | 100 | rushRecover 33 | 594 | 1 | 9 |
| 5076 | 163 | fighting | 1 | attack/attack2 | 100 | walk 2 | 594 | 1 | 10 |
| 5259 | 180 | fighting | 1 | attack/attack2 17 | 100 | idle 5 | 594 | 1 | 10 |
| 5696 | 190 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 588 | 2 | 11 |
| 5751 | 198 | fighting | 1 | attack/attack2 35 | 100 | hit 13 | 588 | 2 | 11 |
| 6018 | 229 | fighting | 1 | attack/attack3 29 | 100 | hit 4 | 580 | 3 | 13 |
| 6252 | 243 | fighting | 1 | attack/attack4 2 | 100 | idle 2 | 580 | 3 | 14 |
| 6593 | 254 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 580 | 3 | 14 |
| 6758 | 268 | fighting | 1 | attack/attack4 27 | 100 | idle 27 | 580 | 3 | 14 |
| 7004 | 286 | fighting | 1 | attack/attack4 45 | 100 | knockdown 9 | 566 | 4 | 15 |
| 7263 | 302 | fighting | 1 | attack/attack4 61 | 100 | knockdown 25 | 566 | 4 | 15 |
| 7871 | 318 | fighting | 1 | idle 1 | 100 | getup 1 | 566 | 4 | 15 |
| 8008 | 328 | fighting | 1 | idle 11 | 100 | getup 11 | 566 | 4 | 15 |
| 8261 | 344 | fighting | 1 | idle 27 | 100 | getup 27 | 566 | 4 | 15 |
| 8601 | 355 | fighting | 1 | idle 38 | 100 | idle 4 | 566 | 4 | 15 |
| 8752 | 366 | fighting | 1 | idle 49 | 100 | idle 15 | 566 | 4 | 15 |
| 9010 | 387 | fighting | 1 | idle 70 | 100 | idle 36 | 566 | 4 | 15 |
| 9374 | 402 | fighting | 1 | idle 85 | 100 | broadSwing 4 [broadSwing] | 566 | 4 | 16 |
| 9502 | 413 | fighting | 1 | walk/walk 10 | 100 | broadSwing 15 [broadSwing] | 566 | 4 | 16 |
| 9780 | 435 | fighting | 1 | walk/walk 32 | 100 | broadSwing 37 [broadSwing] | 566 | 4 | 18 |
| 10004 | 447 | fighting | 1 | walk/walk 44 | 100 | broadSwing 49 | 566 | 4 | 19 |
| 10478 | 460 | fighting | 1 | attack/attack1 2 | 100 | broadSwing 62 | 566 | 0 | 20 |
| 10505 | 467 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 69 | 566 | 0 | 20 |
| 10754 | 491 | fighting | 1 | attack/attack1 33 | 100 | broadSwing 93 | 560 | 1 | 20 |
| 11067 | 500 | fighting | 1 | attack/attack2 7 | 100 | walk 5 | 560 | 1 | 20 |
| 11636 | 520 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 554 | 2 | 20 |
| 11759 | 536 | fighting | 1 | attack/attack3 6 | 100 | idle 5 | 554 | 2 | 20 |
| 12006 | 553 | fighting | 1 | attack/attack3 23 | 100 | idle 22 | 554 | 2 | 20 |
| 12255 | 561 | fighting | 1 | attack/attack3 31 | 100 | hit 6 | 546 | 3 | 20 |
| 12737 | 585 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 546 | 3 | 20 |
| 12752 | 587 | fighting | 1 | attack/attack4 16 | 100 | idle 16 | 546 | 3 | 20 |
| 13005 | 601 | fighting | 1 | attack/attack4 30 | 100 | idle 30 | 546 | 3 | 20 |
| 13262 | 617 | fighting | 1 | attack/attack4 46 | 100 | knockdown 10 | 532 | 4 | 20 |
| 13502 | 631 | fighting | 1 | attack/attack4 60 | 100 | knockdown 24 | 532 | 4 | 20 |
| 14138 | 649 | fighting | 1 | idle 2 | 100 | getup 2 | 532 | 4 | 20 |
| 14254 | 654 | fighting | 1 | idle 7 | 100 | getup 7 | 532 | 4 | 20 |
| 14505 | 670 | fighting | 1 | idle 23 | 100 | getup 23 | 532 | 4 | 20 |
| 14918 | 685 | fighting | 1 | idle 38 | 100 | idle 4 | 532 | 4 | 20 |
| 15003 | 694 | fighting | 1 | idle 47 | 100 | idle 13 | 532 | 4 | 20 |
| 15256 | 716 | fighting | 1 | idle 69 | 100 | idle 35 | 532 | 4 | 20 |
| 15682 | 732 | fighting | 1 | idle 85 | 100 | broadSwing 2 [broadSwing] | 532 | 4 | 20 |
| 15751 | 741 | fighting | 1 | walk/walk 8 | 100 | broadSwing 11 [broadSwing] | 532 | 4 | 20 |
| 16013 | 761 | fighting | 1 | walk/walk 1 | 100 | broadSwing 31 [broadSwing] | 532 | 4 | 20 |
| 16263 | 775 | fighting | 1 | walk/walk 15 | 100 | broadSwing 45 | 532 | 4 | 20 |
| 16551 | 784 | fighting | 1 | walk/walk 6 | 100 | broadSwing 54 | 532 | 4 | 20 |
| 16891 | 802 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 72 | 532 | 0 | 20 |
| 17015 | 816 | fighting | 1 | attack/attack1 19 | 100 | broadSwing 86 | 532 | 0 | 20 |
| 17340 | 831 | fighting | 1 | attack/attack1 34 | 100 | walk 4 | 526 | 1 | 20 |
| 17502 | 846 | fighting | 1 | attack/attack2 14 | 100 | idle 12 | 526 | 1 | 20 |
| 18202 | 858 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 520 | 2 | 20 |
| 18256 | 866 | fighting | 1 | attack/attack2 34 | 100 | hit 12 | 520 | 2 | 20 |
| 18503 | 880 | fighting | 1 | attack/attack3 11 | 100 | idle 10 | 520 | 2 | 20 |
| 18788 | 899 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 512 | 3 | 20 |
| 19156 | 924 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 512 | 3 | 20 |
| 19261 | 934 | fighting | 1 | attack/attack4 24 | 100 | idle 24 | 512 | 3 | 20 |
| 19501 | 954 | fighting | 1 | attack/attack4 44 | 100 | knockdown 8 | 498 | 4 | 20 |
| 19752 | 970 | fighting | 1 | attack/attack4 60 | 100 | knockdown 24 | 498 | 4 | 20 |
| 20002 | 985 | fighting | 1 | attack/attack4 75 | 100 | knockdown 39 | 498 | 4 | 20 |
| 20406 | 989 | fighting | 1 | idle 3 | 100 | getup 3 | 498 | 4 | 20 |
| 20504 | 995 | fighting | 1 | idle 9 | 100 | getup 9 | 498 | 4 | 20 |
| 20750 | 1009 | fighting | 1 | idle 23 | 100 | getup 23 | 498 | 4 | 20 |
| 21111 | 1023 | fighting | 1 | idle 37 | 100 | idle 3 | 498 | 4 | 20 |
| 21255 | 1037 | fighting | 1 | idle 51 | 100 | idle 17 | 498 | 4 | 20 |
| 21509 | 1056 | fighting | 1 | idle 70 | 100 | idle 36 | 498 | 4 | 20 |
| 21912 | 1068 | fighting | 1 | idle 82 | 100 | guard 3 [guard] | 498 | 4 | 20 |
| 22005 | 1074 | fighting | 1 | idle 88 | 100 | guard 9 [guard] | 498 | 4 | 20 |
| 22262 | 1089 | fighting | 1 | idle 103 | 100 | guard 24 [guard] | 498 | 4 | 20 |
| 22514 | 1103 | fighting | 1 | idle 117 | 100 | guard 38 [guard] | 498 | 4 | 20 |
| 22754 | 1111 | fighting | 1 | idle 125 | 100 | guard 46 [guard] | 498 | 4 | 20 |
| 23006 | 1133 | fighting | 1 | idle 147 | 100 | idle 10 | 498 | 0 | 20 |
| 23297 | 1144 | fighting | 1 | idle 158 | 100 | broadSwing 3 [broadSwing] | 498 | 0 | 20 |
| 23505 | 1160 | fighting | 1 | walk/walk 15 | 100 | broadSwing 19 [broadSwing] | 498 | 0 | 20 |
| 23754 | 1178 | fighting | 1 | walk/walk 33 | 100 | broadSwing 37 [broadSwing] | 498 | 0 | 20 |
| 24184 | 1195 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 498 | 0 | 20 |
| 24275 | 1204 | fighting | 1 | idle 2 | 100 | broadSwing 63 | 498 | 0 | 20 |
| 24510 | 1211 | fighting | 1 | attack/attack1 6 | 100 | broadSwing 70 | 498 | 0 | 20 |
| 25004 | 1246 | fighting | 1 | attack/attack2 6 | 100 | walk 8 | 492 | 1 | 20 |
| 25600 | 1267 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 486 | 2 | 20 |
| 25760 | 1277 | fighting | 1 | attack/attack3 | 100 | hit 15 | 486 | 2 | 20 |
| 26013 | 1291 | fighting | 1 | attack/attack3 14 | 100 | idle 13 | 486 | 2 | 20 |
| 26256 | 1307 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 478 | 3 | 20 |
| 26504 | 1321 | fighting | 1 | attack/attack4 3 | 100 | idle 3 | 478 | 3 | 20 |
| 26805 | 1332 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 478 | 3 | 20 |
| 27010 | 1348 | fighting | 1 | attack/attack4 30 | 100 | idle 30 | 478 | 3 | 20 |
| 27253 | 1367 | fighting | 1 | attack/attack4 49 | 100 | knockdown 13 | 464 | 4 | 20 |
| 27508 | 1382 | fighting | 1 | attack/attack4 64 | 100 | knockdown 28 | 464 | 4 | 20 |
| 28104 | 1396 | fighting | 1 | idle 2 | 100 | getup 2 | 464 | 4 | 20 |
| 28255 | 1404 | fighting | 1 | idle 10 | 100 | getup 10 | 464 | 4 | 20 |
| 28509 | 1420 | fighting | 1 | idle 26 | 100 | getup 26 | 464 | 4 | 20 |
| 28830 | 1431 | fighting | 1 | idle 37 | 100 | walk 2 | 464 | 4 | 20 |
| 29001 | 1446 | fighting | 1 | idle 52 | 100 | idle 14 | 464 | 4 | 20 |
| 29253 | 1464 | fighting | 1 | idle 70 | 100 | idle 32 | 464 | 4 | 20 |
| 29644 | 1480 | fighting | 1 | idle 86 | 100 | broadSwing 3 [broadSwing] | 464 | 4 | 20 |
| 29751 | 1491 | fighting | 1 | walk/walk 10 | 100 | broadSwing 14 [broadSwing] | 464 | 4 | 20 |
| 30016 | 1511 | fighting | 1 | walk/walk 30 | 100 | broadSwing 34 [broadSwing] | 464 | 4 | 20 |
| 30254 | 1525 | fighting | 1 | walk/walk 44 | 100 | broadSwing 48 | 464 | 4 | 20 |
| 30509 | 1532 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 464 | 4 | 20 |
| 30755 | 1544 | fighting | 1 | attack/attack1 6 | 100 | broadSwing 67 | 464 | 0 | 20 |
| 31006 | 1570 | fighting | 1 | attack/attack1 32 | 100 | broadSwing 93 | 458 | 1 | 20 |
| 31270 | 1580 | fighting | 1 | attack/attack2 7 | 100 | walk 6 | 458 | 1 | 20 |
| 31860 | 1602 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 452 | 2 | 20 |
| 32001 | 1610 | fighting | 1 | attack/attack3 | 100 | hit 15 | 452 | 2 | 20 |
| 32253 | 1626 | fighting | 1 | attack/attack3 16 | 100 | idle 12 | 452 | 2 | 20 |
| 32500 | 1640 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 444 | 3 | 20 |
| 32751 | 1655 | fighting | 1 | attack/attack4 4 | 100 | idle 1 | 444 | 3 | 20 |
| 33035 | 1664 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 444 | 3 | 20 |
| 33251 | 1683 | fighting | 1 | attack/attack4 32 | 100 | idle 29 | 444 | 3 | 20 |
| 33502 | 1700 | fighting | 1 | attack/attack4 49 | 100 | knockdown 13 | 430 | 4 | 20 |
| 33754 | 1714 | fighting | 1 | attack/attack4 63 | 100 | knockdown 27 | 430 | 4 | 20 |
| 34334 | 1730 | fighting | 1 | idle 3 | 100 | getup 3 | 430 | 4 | 20 |
| 34509 | 1740 | fighting | 1 | idle 13 | 100 | getup 13 | 430 | 4 | 20 |
| 34758 | 1755 | fighting | 1 | idle 28 | 100 | getup 28 | 430 | 4 | 20 |
| 35002 | 1764 | fighting | 1 | idle 37 | 100 | walk 2 | 430 | 4 | 20 |
| 35261 | 1783 | fighting | 1 | idle 56 | 100 | idle 16 | 430 | 4 | 20 |
| 35510 | 1801 | fighting | 1 | idle 74 | 100 | idle 34 | 430 | 4 | 20 |
| 35830 | 1808 | fighting | 1 | idle 81 | 100 | guard 2 [guard] | 430 | 4 | 20 |
| 36011 | 1818 | fighting | 1 | idle 91 | 100 | guard 12 [guard] | 430 | 4 | 20 |
| 36261 | 1834 | fighting | 1 | idle 107 | 100 | guard 28 [guard] | 430 | 4 | 20 |
| 36677 | 1848 | fighting | 1 | idle 121 | 100 | guard 42 [guard] | 430 | 4 | 20 |
| 36753 | 1852 | fighting | 1 | idle 125 | 100 | guard 46 [guard] | 430 | 4 | 20 |
| 37004 | 1867 | fighting | 1 | idle 140 | 100 | idle 3 | 430 | 0 | 20 |
| 37396 | 1882 | fighting | 1 | idle 155 | 100 | broadSwing 3 [broadSwing] | 430 | 0 | 20 |
| 37509 | 1891 | fighting | 1 | walk/walk 8 | 100 | broadSwing 12 [broadSwing] | 430 | 0 | 20 |
| 37755 | 1913 | fighting | 1 | walk/walk 1 | 100 | broadSwing 34 [broadSwing] | 430 | 0 | 20 |
| 38010 | 1926 | fighting | 1 | walk/walk 14 | 100 | broadSwing 47 | 430 | 0 | 20 |
| 38263 | 1936 | fighting | 1 | walk/walk 24 | 100 | broadSwing 57 | 430 | 0 | 20 |
| 38538 | 1949 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 70 | 430 | 0 | 20 |
| 38762 | 1969 | fighting | 1 | attack/attack1 29 | 100 | broadSwing 90 | 424 | 1 | 20 |
| 39032 | 1981 | fighting | 1 | attack/attack2 6 | 100 | walk 5 | 424 | 1 | 20 |
| 39625 | 2002 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 418 | 2 | 20 |
| 39752 | 2011 | fighting | 1 | attack/attack2 36 | 100 | hit 14 | 418 | 2 | 20 |
| 40003 | 2025 | fighting | 1 | attack/attack3 13 | 100 | idle 9 | 418 | 2 | 20 |
| 40252 | 2040 | fighting | 1 | attack/attack3 28 | 100 | hit 3 | 410 | 3 | 20 |
| 40504 | 2054 | fighting | 1 | attack/attack4 1 | 100 | walk | 410 | 3 | 20 |
| 40837 | 2067 | fighting | 1 | attack/attack4 14 | 100 | idle 11 | 410 | 3 | 20 |
| 41008 | 2084 | fighting | 1 | attack/attack4 31 | 100 | idle 28 | 410 | 3 | 20 |
| 41252 | 2100 | fighting | 1 | attack/attack4 47 | 100 | knockdown 11 | 396 | 4 | 20 |
| 41500 | 2116 | fighting | 1 | attack/attack4 63 | 100 | knockdown 27 | 396 | 4 | 20 |
| 42208 | 2132 | fighting | 1 | idle 3 | 100 | getup 3 | 396 | 4 | 20 |
| 42254 | 2134 | fighting | 1 | idle 5 | 100 | getup 5 | 396 | 4 | 20 |
| 42510 | 2149 | fighting | 1 | idle 20 | 100 | getup 20 | 396 | 4 | 20 |
| 42900 | 2166 | fighting | 1 | idle 37 | 100 | walk 2 | 396 | 4 | 20 |
| 43004 | 2174 | fighting | 1 | idle 45 | 100 | idle 5 | 396 | 4 | 20 |
| 43259 | 2195 | fighting | 1 | idle 66 | 100 | idle 26 | 396 | 4 | 20 |
| 43595 | 2208 | fighting | 1 | idle 79 | 100 | broadSwing 4 [broadSwing] | 396 | 4 | 20 |
| 43754 | 2221 | fighting | 1 | walk/walk 12 | 100 | broadSwing 17 [broadSwing] | 396 | 4 | 20 |
| 44008 | 2240 | fighting | 1 | walk/walk 31 | 100 | broadSwing 36 [broadSwing] | 396 | 4 | 20 |
| 44264 | 2254 | fighting | 1 | walk/walk 45 | 100 | broadSwing 50 | 396 | 4 | 20 |
| 44505 | 2262 | fighting | 1 | walk/walk 53 | 100 | broadSwing 58 | 396 | 4 | 20 |
| 44776 | 2272 | fighting | 1 | attack/attack1 6 | 100 | broadSwing 68 | 396 | 0 | 20 |
| 45000 | 2298 | fighting | 1 | attack/attack1 32 | 100 | broadSwing 94 | 390 | 1 | 20 |
| 45259 | 2305 | fighting | 1 | attack/attack2 4 | 100 | walk 4 | 390 | 1 | 20 |
| 45983 | 2326 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 384 | 2 | 20 |
| 46000 | 2334 | fighting | 1 | attack/attack2 33 | 100 | hit 11 | 384 | 2 | 20 |
| 46253 | 2347 | fighting | 1 | attack/attack3 9 | 100 | idle 5 | 384 | 2 | 20 |
| 46502 | 2368 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 376 | 3 | 20 |
| 46757 | 2385 | fighting | 1 | attack/attack4 6 | 100 | idle 3 | 376 | 3 | 20 |
| 47015 | 2392 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 376 | 3 | 20 |
| 47251 | 2413 | fighting | 1 | attack/attack4 34 | 100 | idle 31 | 376 | 3 | 20 |
| 47506 | 2429 | fighting | 1 | attack/attack4 50 | 100 | knockdown 14 | 362 | 4 | 20 |
| 47762 | 2444 | fighting | 1 | attack/attack4 65 | 100 | knockdown 29 | 362 | 4 | 20 |
| 48378 | 2458 | fighting | 1 | idle 3 | 100 | getup 3 | 362 | 4 | 20 |
| 48513 | 2466 | fighting | 1 | idle 11 | 100 | getup 11 | 362 | 4 | 20 |
| 48759 | 2482 | fighting | 1 | idle 27 | 100 | getup 27 | 362 | 4 | 20 |
| 49081 | 2493 | fighting | 1 | idle 38 | 100 | walk 3 | 362 | 4 | 20 |
| 49254 | 2509 | fighting | 1 | idle 54 | 100 | idle 14 | 362 | 4 | 20 |
| 49511 | 2525 | fighting | 1 | idle 70 | 100 | idle 30 | 362 | 4 | 20 |
| 49835 | 2538 | fighting | 1 | idle 83 | 100 | guard 4 [guard] | 362 | 4 | 20 |
| 50005 | 2552 | fighting | 1 | idle 97 | 100 | guard 18 [guard] | 362 | 4 | 20 |
| 50261 | 2571 | fighting | 1 | idle 116 | 100 | guard 37 [guard] | 362 | 4 | 20 |
| 50505 | 2578 | fighting | 1 | idle 123 | 100 | guard 44 [guard] | 362 | 4 | 20 |
| 50753 | 2600 | fighting | 1 | idle 145 | 100 | idle 8 | 362 | 0 | 20 |
| 51019 | 2609 | fighting | 1 | idle 154 | 100 | broadSwing 3 [broadSwing] | 362 | 0 | 20 |
| 51263 | 2629 | fighting | 1 | walk/walk 19 | 100 | broadSwing 23 [broadSwing] | 362 | 0 | 20 |
| 51503 | 2646 | fighting | 1 | walk/walk 36 | 100 | broadSwing 40 [broadSwing] | 362 | 0 | 20 |
| 51875 | 2661 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 362 | 0 | 20 |
| 52184 | 2673 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 67 | 362 | 0 | 20 |
| 52258 | 2684 | fighting | 1 | attack/attack1 16 | 100 | broadSwing 78 | 362 | 0 | 20 |
| 52692 | 2704 | fighting | 2 | attack/attack2 1 | 100 | phaseShift 1 | 356 | 1 | 20 (muted) |
| 52751 | 2710 | fighting | 2 | attack/attack2 7 | 100 | phaseShift 7 | 356 | 1 | 20 |
| 53146 | 2727 | fighting | 2 | attack/attack2 24 | 100 | phaseShift 24 | 350 | 2 | 20 |
| 53404 | 2742 | fighting | 2 | attack/attack3 2 | 100 | walk 4 | 350 | 2 | 20 |
| 53710 | 2766 | fighting | 2 | attack/attack3 26 | 100 | broadSwing 10 [broadSwing] | 342 | 3 | 20 |
| 53776 | 2773 | fighting | 2 | attack/attack3 33 | 100 | broadSwing 17 [broadSwing] | 342 | 3 | 20 |
| 54152 | 2794 | fighting | 2 | attack/attack4 13 | 100 | broadSwing 38 [broadSwing] | 342 | 3 | 20 |
| 54345 | 2800 | fighting | 2 | hit/hit 4 | 86 | broadSwing 44 | 342 | 0 | 20 |
| 54742 | 2811 | fighting | 2 | hit/hit 15 | 86 | broadSwing 55 | 342 | 0 | 20 |
| 55192 | 2823 | fighting | 2 | attack/attack1 | 86 | broadSwing 67 | 342 | 0 | 20 |
| 55259 | 2838 | fighting | 2 | attack/attack1 15 | 86 | broadSwing 82 | 342 | 0 | 20 |
| 55589 | 2862 | fighting | 2 | attack/attack2 4 | 86 | idle 3 | 336 | 1 | 20 |
| 55753 | 2877 | fighting | 2 | attack/attack2 19 | 86 | idle 18 | 336 | 1 | 20 |
| 56401 | 2885 | fighting | 2 | attack/attack2 27 | 86 | hit 5 | 330 | 2 | 20 |
| 56504 | 2891 | fighting | 2 | attack/attack2 33 | 86 | hit 11 | 330 | 2 | 20 |
| 56842 | 2901 | fighting | 2 | attack/attack3 6 | 86 | idle 2 | 330 | 2 | 20 |
| 57007 | 2911 | fighting | 2 | attack/attack3 16 | 86 | idle 12 | 330 | 2 | 20 |
| 57253 | 2925 | fighting | 2 | attack/attack3 30 | 86 | hit 5 | 322 | 3 | 20 |
| 57502 | 2940 | fighting | 2 | attack/attack4 4 | 86 | idle 1 | 322 | 3 | 20 |
| 57801 | 2949 | fighting | 2 | attack/attack4 13 | 86 | idle 10 | 322 | 3 | 20 |
| 58003 | 2967 | fighting | 2 | attack/attack4 31 | 86 | idle 28 | 322 | 3 | 20 |
| 58255 | 2984 | fighting | 2 | attack/attack4 48 | 86 | knockdown 12 | 308 | 4 | 20 |
| 58501 | 3000 | fighting | 2 | attack/attack4 64 | 86 | knockdown 28 | 308 | 4 | 20 |
| 59125 | 3014 | fighting | 2 | idle 2 | 86 | getup 2 | 308 | 4 | 20 |
| 59250 | 3022 | fighting | 2 | idle 10 | 86 | getup 10 | 308 | 4 | 20 |
| 59501 | 3036 | fighting | 2 | idle 24 | 86 | getup 24 | 308 | 4 | 20 |
| 59886 | 3047 | fighting | 2 | idle 35 | 86 | walk | 308 | 4 | 20 |
| 60009 | 3062 | fighting | 2 | idle 50 | 86 | idle 9 | 308 | 4 | 20 |
| 60252 | 3081 | fighting | 2 | idle 69 | 86 | idle 28 | 308 | 4 | 20 |
| 60673 | 3098 | fighting | 2 | idle 86 | 86 | guard 3 [guard] | 308 | 4 | 20 |
| 60762 | 3104 | fighting | 2 | idle 92 | 86 | guard 9 [guard] | 308 | 4 | 20 |
| 61014 | 3127 | fighting | 2 | idle 115 | 86 | guard 32 [guard] | 308 | 4 | 20 |
| 61358 | 3139 | fighting | 2 | idle 127 | 86 | guard 44 [guard] | 308 | 4 | 20 |
| 61515 | 3153 | fighting | 2 | idle 141 | 86 | idle | 308 | 0 | 20 |
| 61757 | 3172 | fighting | 2 | idle 160 | 86 | idle 19 | 308 | 0 | 20 |
| 62023 | 3180 | fighting | 2 | walk/walk 2 | 86 | broadSwing 6 [broadSwing] | 308 | 0 | 20 |
| 62252 | 3201 | fighting | 2 | walk/walk 23 | 86 | broadSwing 27 [broadSwing] | 308 | 0 | 20 |
| 62502 | 3216 | fighting | 2 | walk/walk 38 | 86 | broadSwing 42 [broadSwing] | 308 | 0 | 20 |
| 62839 | 3228 | fighting | 2 | walk/walk 50 | 86 | broadSwing 54 | 308 | 0 | 20 |
| 63143 | 3244 | fighting | 2 | attack/attack1 9 | 86 | broadSwing 70 | 308 | 0 | 20 |
| 63277 | 3259 | fighting | 2 | attack/attack1 24 | 86 | broadSwing 85 | 302 | 1 | 20 |
| 63606 | 3277 | fighting | 2 | attack/attack2 7 | 86 | walk 6 | 302 | 1 | 20 |
| 63754 | 3288 | fighting | 2 | attack/attack2 18 | 86 | idle 8 | 302 | 1 | 20 |
| 64139 | 3301 | fighting | 2 | attack/attack2 31 | 86 | hit 9 | 296 | 2 | 20 |
| 64252 | 3312 | fighting | 2 | attack/attack3 5 | 86 | idle 2 | 296 | 2 | 20 |
| 64694 | 3338 | fighting | 2 | attack/attack3 31 | 86 | hit 6 | 288 | 3 | 20 |
| 64755 | 3341 | fighting | 2 | attack/attack3 34 | 86 | hit 9 | 288 | 3 | 20 |
| 65119 | 3363 | fighting | 2 | attack/attack4 15 | 86 | idle 12 | 288 | 3 | 20 |
| 65254 | 3376 | fighting | 2 | attack/attack4 28 | 86 | idle 25 | 288 | 3 | 20 |
| 65503 | 3392 | fighting | 2 | attack/attack4 44 | 86 | knockdown 8 | 274 | 4 | 20 |
| 65759 | 3408 | fighting | 2 | attack/attack4 60 | 86 | knockdown 24 | 274 | 4 | 20 |
| 66011 | 3422 | fighting | 2 | attack/attack4 74 | 86 | knockdown 38 | 274 | 4 | 20 |
| 66350 | 3426 | fighting | 2 | idle 2 | 86 | getup 2 | 274 | 4 | 20 |
| 66504 | 3433 | fighting | 2 | idle 9 | 86 | getup 9 | 274 | 4 | 20 |
| 66754 | 3449 | fighting | 2 | idle 25 | 86 | getup 25 | 274 | 4 | 20 |
| 67110 | 3462 | fighting | 2 | idle 38 | 86 | walk 3 | 274 | 4 | 20 |
| 67254 | 3474 | fighting | 2 | idle 50 | 86 | idle 9 | 274 | 4 | 20 |
| 67511 | 3495 | fighting | 2 | idle 71 | 86 | idle 30 | 274 | 4 | 20 |
| 67753 | 3502 | fighting | 2 | idle 78 | 86 | broadSwing 3 [broadSwing] | 274 | 4 | 20 |
| 68001 | 3524 | fighting | 2 | walk/walk 21 | 86 | broadSwing 25 [broadSwing] | 274 | 4 | 20 |
| 68258 | 3540 | fighting | 2 | walk/walk 37 | 86 | broadSwing 41 [broadSwing] | 274 | 4 | 20 |
| 68635 | 3553 | fighting | 2 | walk/walk 50 | 86 | broadSwing 54 | 274 | 4 | 20 |
| 68935 | 3569 | fighting | 2 | attack/attack1 6 | 86 | broadSwing 70 | 274 | 0 | 20 |
| 69015 | 3580 | fighting | 2 | attack/attack1 17 | 86 | broadSwing 81 | 274 | 0 | 20 |
| 69411 | 3602 | fighting | 2 | attack/attack2 4 | 86 | walk 6 | 268 | 1 | 20 |
| 69509 | 3611 | fighting | 2 | attack/attack2 13 | 86 | idle 6 | 268 | 1 | 20 |
| 70071 | 3625 | fighting | 2 | attack/attack2 27 | 86 | hit 5 | 262 | 2 | 20 |
| 70254 | 3637 | fighting | 2 | attack/attack3 2 | 86 | walk | 262 | 2 | 20 |
| 70534 | 3655 | fighting | 2 | attack/attack3 20 | 86 | idle 17 | 262 | 2 | 20 |
| 70750 | 3667 | fighting | 2 | attack/attack3 32 | 86 | hit 7 | 254 | 3 | 20 |
| 71014 | 3683 | fighting | 2 | attack/attack4 7 | 86 | idle 4 | 254 | 3 | 20 |
| 71253 | 3690 | fighting | 2 | attack/attack4 14 | 86 | idle 11 | 254 | 3 | 20 |
| 71505 | 3712 | fighting | 2 | attack/attack4 36 | 86 | knockdown | 240 | 4 | 20 |
| 71754 | 3728 | fighting | 2 | attack/attack4 52 | 86 | knockdown 16 | 240 | 4 | 20 |
| 72004 | 3742 | fighting | 2 | attack/attack4 66 | 86 | knockdown 30 | 240 | 4 | 20 |
| 72521 | 3754 | fighting | 2 | idle 2 | 86 | getup 2 | 240 | 4 | 20 |
| 72755 | 3768 | fighting | 2 | idle 16 | 86 | getup 16 | 240 | 4 | 20 |
| 73005 | 3782 | fighting | 2 | idle 30 | 86 | getup 30 | 240 | 4 | 20 |
| 73251 | 3791 | fighting | 2 | idle 39 | 86 | walk 4 | 240 | 4 | 20 |
| 73501 | 3814 | fighting | 2 | idle 62 | 86 | idle 21 | 240 | 4 | 20 |
| 73755 | 3827 | fighting | 2 | idle 75 | 86 | idle 34 | 240 | 4 | 20 |
| 74011 | 3837 | fighting | 2 | idle 85 | 86 | guard 6 [guard] | 240 | 4 | 20 |
| 74251 | 3856 | fighting | 2 | idle 104 | 86 | guard 25 [guard] | 240 | 4 | 20 |
| 74656 | 3874 | fighting | 2 | idle 122 | 86 | guard 43 [guard] | 240 | 4 | 20 |
| 74751 | 3882 | fighting | 2 | idle 130 | 86 | guard 51 [guard] | 240 | 4 | 20 |
| 75002 | 3903 | fighting | 2 | idle 151 | 86 | idle 14 | 240 | 0 | 20 |
| 75251 | 3913 | fighting | 2 | walk/walk 5 | 86 | broadSwing 8 [broadSwing] | 240 | 0 | 20 |
| 75514 | 3934 | fighting | 2 | walk/walk 26 | 86 | broadSwing 29 [broadSwing] | 240 | 0 | 20 |
| 75751 | 3948 | fighting | 2 | walk/walk 40 | 86 | broadSwing 43 [broadSwing] | 240 | 0 | 20 |
| 76038 | 3959 | fighting | 2 | walk/walk 51 | 86 | broadSwing 54 | 240 | 0 | 20 |
| 76312 | 3972 | fighting | 2 | attack/attack1 4 | 86 | broadSwing 67 | 240 | 0 | 20 |
| 76506 | 3991 | fighting | 2 | attack/attack1 23 | 86 | broadSwing 86 | 234 | 1 | 20 |
| 76834 | 4007 | fighting | 2 | attack/attack2 4 | 86 | walk 5 | 234 | 1 | 20 |
| 77003 | 4021 | fighting | 2 | attack/attack2 18 | 86 | idle 8 | 234 | 1 | 20 |
| 77384 | 4029 | fighting | 2 | attack/attack2 26 | 86 | hit 4 | 228 | 2 | 20 |
| 77505 | 4037 | fighting | 2 | attack/attack2 34 | 86 | hit 12 | 228 | 2 | 20 |
| 77758 | 4053 | fighting | 2 | attack/attack3 13 | 86 | idle 9 | 228 | 2 | 20 |
| 78127 | 4068 | fighting | 2 | attack/attack3 28 | 86 | hit 3 | 220 | 3 | 20 |
| 78253 | 4079 | fighting | 2 | attack/attack3 39 | 86 | hit 14 | 220 | 3 | 20 |
| 78639 | 4096 | fighting | 2 | attack/attack4 15 | 86 | idle 12 | 220 | 3 | 20 |
| 78765 | 4108 | fighting | 2 | attack/attack4 27 | 86 | idle 24 | 220 | 3 | 20 |
| 79005 | 4126 | fighting | 2 | attack/attack4 45 | 86 | knockdown 9 | 206 | 4 | 20 |
| 79261 | 4142 | fighting | 2 | attack/attack4 61 | 86 | knockdown 25 | 206 | 4 | 20 |
| 79501 | 4156 | fighting | 2 | attack/attack4 75 | 86 | knockdown 39 | 206 | 4 | 20 |
| 79906 | 4160 | fighting | 2 | idle 3 | 86 | getup 3 | 206 | 4 | 20 |
| 80002 | 4166 | fighting | 2 | idle 9 | 86 | getup 9 | 206 | 4 | 20 |
| 80260 | 4180 | fighting | 2 | idle 23 | 86 | getup 23 | 206 | 4 | 20 |
| 80593 | 4194 | fighting | 2 | idle 37 | 86 | walk 2 | 206 | 4 | 20 |
| 80753 | 4207 | fighting | 2 | idle 50 | 86 | idle 10 | 206 | 4 | 20 |
| 81006 | 4225 | fighting | 2 | idle 68 | 86 | idle 28 | 206 | 4 | 20 |
| 81444 | 4242 | fighting | 2 | idle 85 | 86 | broadSwing 3 [broadSwing] | 206 | 4 | 20 |
| 81513 | 4248 | fighting | 2 | walk/walk 5 | 86 | broadSwing 9 [broadSwing] | 206 | 4 | 20 |
| 81751 | 4271 | fighting | 2 | walk/walk 28 | 86 | broadSwing 32 [broadSwing] | 206 | 4 | 20 |
| 82002 | 4285 | fighting | 2 | walk/walk 7 | 86 | broadSwing 46 | 206 | 4 | 20 |
| 82333 | 4293 | fighting | 2 | walk/walk 15 | 86 | broadSwing 54 | 206 | 4 | 20 |
| 82640 | 4302 | fighting | 2 | attack/attack1 3 | 86 | broadSwing 63 | 206 | 0 | 20 |
| 82772 | 4316 | fighting | 2 | attack/attack1 17 | 86 | broadSwing 77 | 206 | 0 | 20 |
| 83003 | 4334 | fighting | 2 | attack/attack2 | 86 | broadSwing 95 | 200 | 1 | 20 |
| 83250 | 4342 | fighting | 2 | attack/attack2 8 | 86 | walk 6 | 200 | 1 | 20 |
| 83822 | 4361 | fighting | 2 | attack/attack2 27 | 86 | hit 5 | 194 | 2 | 20 |
| 84020 | 4375 | fighting | 2 | attack/attack3 4 | 86 | idle | 194 | 2 | 20 |
| 84257 | 4389 | fighting | 2 | attack/attack3 18 | 86 | idle 14 | 194 | 2 | 20 |
| 84510 | 4405 | fighting | 2 | attack/attack3 34 | 86 | hit 9 | 186 | 3 | 20 |
| 84762 | 4419 | fighting | 2 | attack/attack4 7 | 86 | idle 4 | 186 | 3 | 20 |
| 85001 | 4428 | fighting | 2 | attack/attack4 16 | 86 | idle 13 | 186 | 3 | 20 |
| 85255 | 4447 | fighting | 2 | attack/attack4 35 | 86 | idle 32 | 186 | 3 | 20 |
| 85504 | 4464 | fighting | 3 | attack/attack4 52 | 86 | knockdown 16 | 172 | 4 | 20 (muted) |
| 85753 | 4480 | fighting | 3 | attack/attack4 68 | 86 | knockdown 32 | 172 | 4 | 20 |
| 86335 | 4491 | fighting | 3 | idle 3 | 86 | getup 3 | 172 | 4 | 20 |
| 86503 | 4501 | fighting | 3 | idle 13 | 86 | getup 13 | 172 | 4 | 20 |
| 86753 | 4517 | fighting | 3 | idle 29 | 86 | getup 29 | 172 | 4 | 20 |
| 87130 | 4533 | fighting | 3 | attack/attack1 6 | 86 | phaseShift 10 | 172 | 4 | 20 |
| 87261 | 4545 | fighting | 3 | attack/attack1 18 | 86 | phaseShift 22 | 172 | 4 | 20 |
| 87672 | 4560 | fighting | 3 | attack/attack1 33 | 86 | walk 2 | 166 | 5 | 20 |
| 87755 | 4566 | fighting | 3 | attack/attack2 4 | 86 | idle 3 | 166 | 5 | 20 |
| 88137 | 4576 | fighting | 3 | attack/attack2 14 | 86 | spinWindup 2 [spin] | 166 | 5 | 20 |
| 88254 | 4584 | fighting | 3 | attack/attack2 22 | 86 | spinWindup 10 [spin] | 160 | 6 | 20 |
| 88507 | 4594 | fighting | 3 | attack/attack2 32 | 86 | spinWindup 20 [spin] | 160 | 6 | 20 |
| 88804 | 4607 | fighting | 3 | attack/attack3 8 | 86 | spinWindup 33 [spin] | 160 | 6 | 20 |
| 89023 | 4615 | fighting | 3 | knockdown/knockdown 5 | 72 | spin 7 | 160 | 0 | 20 |
| 89254 | 4641 | fighting | 3 | knockdown/knockdown 31 | 72 | spin 33 | 160 | 0 | 20 |
| 89503 | 4659 | fighting | 3 | getup/getup 17 | 72 | spin 51 | 160 | 0 | 20 |
| 89902 | 4673 | fighting | 3 | getup/getup 31 | 72 | spin 65 | 160 | 0 | 20 |
| 90171 | 4683 | fighting | 3 | idle 5 | 72 | spin 75 | 160 | 0 | 20 |
| 90416 | 4691 | fighting | 3 | attack/attack1 4 | 72 | spin 83 | 160 | 0 | 20 |
| 90645 | 4700 | fighting | 3 | attack/attack1 13 | 72 | idle 3 | 160 | 0 | 20 |
| 90920 | 4714 | fighting | 3 | attack/attack1 27 | 72 | hit 7 | 154 | 1 | 20 |
| 91003 | 4724 | fighting | 3 | attack/attack2 2 | 72 | walk | 154 | 1 | 20 |
| 91386 | 4751 | fighting | 3 | attack/attack2 29 | 72 | hit 7 | 148 | 2 | 20 |
| 91513 | 4762 | fighting | 3 | attack/attack3 3 | 72 | walk 1 | 148 | 2 | 20 |
| 91763 | 4782 | fighting | 3 | attack/attack3 23 | 72 | idle 19 | 148 | 2 | 20 |
| 92007 | 4790 | fighting | 3 | attack/attack3 31 | 72 | hit 6 | 140 | 3 | 20 |
| 92436 | 4812 | fighting | 3 | attack/attack4 12 | 72 | idle 9 | 140 | 3 | 20 |
| 92501 | 4820 | fighting | 3 | attack/attack4 20 | 72 | idle 17 | 140 | 3 | 20 |
| 92754 | 4842 | fighting | 3 | attack/attack4 42 | 72 | knockdown 6 | 126 | 4 | 20 |
| 93003 | 4855 | fighting | 3 | attack/attack4 55 | 72 | knockdown 19 | 126 | 4 | 20 |
| 93261 | 4871 | fighting | 3 | attack/attack4 71 | 72 | knockdown 35 | 126 | 4 | 20 |
| 93771 | 4879 | fighting | 3 | idle 3 | 72 | getup 3 | 126 | 4 | 20 |
| 94005 | 4893 | fighting | 3 | idle 17 | 72 | getup 17 | 126 | 4 | 20 |
| 94263 | 4909 | fighting | 3 | idle 33 | 72 | getup 33 | 126 | 4 | 20 |
| 94501 | 4914 | fighting | 3 | idle 38 | 72 | walk 3 | 126 | 4 | 20 |
| 94754 | 4938 | fighting | 3 | idle 62 | 72 | idle 22 | 126 | 4 | 20 |
| 95196 | 4960 | fighting | 3 | walk/walk 2 | 72 | spinWindup 6 [spin] | 126 | 4 | 20 |
| 95261 | 4965 | fighting | 3 | walk/walk 7 | 72 | spinWindup 11 [spin] | 126 | 4 | 20 |
| 95633 | 4983 | fighting | 3 | walk/walk 25 | 72 | spinWindup 29 [spin] | 126 | 4 | 20 |
| 95754 | 4992 | fighting | 3 | walk/walk 34 | 72 | spin 4 | 126 | 4 | 20 |
| 96122 | 5013 | fighting | 3 | attack/attack1 5 | 72 | spin 25 | 126 | 4 | 20 |
| 96250 | 5025 | fighting | 3 | attack/attack1 17 | 72 | spin 37 | 126 | 0 | 20 |
| 96506 | 5043 | fighting | 3 | attack/attack2 | 72 | spin 55 | 120 | 1 | 20 |
| 96759 | 5059 | fighting | 3 | attack/attack2 16 | 72 | spin 71 | 120 | 1 | 20 |
| 97294 | 5077 | fighting | 3 | attack/attack2 34 | 72 | walk 4 | 114 | 2 | 20 |
| 97505 | 5103 | fighting | 3 | attack/attack3 23 | 72 | idle 21 | 114 | 2 | 20 |
| 97762 | 5112 | fighting | 3 | attack/attack3 32 | 72 | broadSwing 8 [broadSwing] | 106 | 3 | 20 |
| 98173 | 5136 | fighting | 3 | attack/attack4 15 | 72 | broadSwing 32 [broadSwing] | 106 | 3 | 20 |
| 98256 | 5141 | fighting | 3 | attack/attack4 20 | 72 | broadSwing 37 [broadSwing] | 106 | 3 | 20 |
| 98871 | 5159 | fighting | 3 | hit/hit 15 | 58 | broadSwing 55 | 106 | 0 | 20 |
| 99090 | 5171 | fighting | 3 | idle 11 | 58 | broadSwing 67 | 106 | 0 | 20 |
| 99299 | 5179 | fighting | 3 | attack/attack1 7 | 58 | broadSwing 75 | 106 | 0 | 20 |
| 99679 | 5205 | fighting | 3 | attack/attack1 33 | 58 | walk 4 | 100 | 1 | 20 |
| 99760 | 5215 | fighting | 3 | attack/attack2 8 | 58 | idle 9 | 100 | 1 | 20 |
| 100441 | 5236 | fighting | 3 | attack/attack2 29 | 58 | hit 7 | 94 | 2 | 20 |
| 100531 | 5244 | fighting | 3 | attack/attack3 | 58 | hit 15 | 94 | 2 | 20 |
| 100785 | 5251 | fighting | 3 | attack/attack3 7 | 58 | idle 3 | 94 | 2 | 20 |
| 101136 | 5272 | fighting | 3 | attack/attack3 28 | 58 | hit 3 | 86 | 3 | 20 |
| 101255 | 5284 | fighting | 3 | attack/attack3 40 | 58 | hit 15 | 86 | 3 | 20 |
| 101580 | 5299 | fighting | 3 | attack/attack4 14 | 58 | idle 12 | 86 | 3 | 20 |
| 101754 | 5316 | fighting | 3 | attack/attack4 31 | 58 | idle 29 | 86 | 3 | 20 |
| 102004 | 5332 | fighting | 3 | attack/attack4 47 | 58 | knockdown 11 | 72 | 4 | 20 |
| 102263 | 5348 | fighting | 3 | attack/attack4 63 | 58 | knockdown 27 | 72 | 4 | 20 |
| 102886 | 5363 | fighting | 3 | idle 2 | 58 | getup 2 | 72 | 4 | 20 |
| 103001 | 5371 | fighting | 3 | idle 10 | 58 | getup 10 | 72 | 4 | 20 |
| 103251 | 5385 | fighting | 3 | idle 24 | 58 | getup 24 | 72 | 4 | 20 |
| 103633 | 5397 | fighting | 3 | idle 36 | 58 | walk 1 | 72 | 4 | 20 |
| 103755 | 5405 | fighting | 3 | idle 44 | 58 | idle 4 | 72 | 4 | 20 |
| 104007 | 5418 | fighting | 3 | idle 57 | 58 | idle 17 | 72 | 4 | 20 |
| 104254 | 5434 | fighting | 3 | idle 73 | 58 | idle 33 | 72 | 4 | 20 |
| 104633 | 5450 | fighting | 3 | walk/walk 2 | 58 | spinWindup 6 [spin] | 72 | 4 | 20 |
| 104754 | 5459 | fighting | 3 | walk/walk 11 | 58 | spinWindup 15 [spin] | 72 | 4 | 20 |
| 105058 | 5475 | fighting | 3 | walk/walk 27 | 58 | spinWindup 31 [spin] | 72 | 4 | 20 |
| 105252 | 5493 | fighting | 3 | walk/walk 45 | 58 | spin 15 | 72 | 4 | 20 |
| 105575 | 5504 | fighting | 3 | attack/attack1 4 | 58 | spin 26 | 72 | 0 | 20 |
| 105776 | 5524 | fighting | 3 | attack/attack1 24 | 58 | spin 46 | 66 | 1 | 20 |
| 106004 | 5540 | fighting | 3 | attack/attack2 5 | 58 | spin 62 | 66 | 1 | 20 |
| 106254 | 5554 | fighting | 3 | attack/attack2 19 | 58 | spin 76 | 66 | 1 | 20 |
| 106786 | 5563 | fighting | 3 | attack/attack2 28 | 58 | walk | 60 | 2 | 20 |
| 107003 | 5586 | fighting | 3 | attack/attack3 14 | 58 | idle 12 | 60 | 2 | 20 |
| 107383 | 5602 | fighting | 3 | attack/attack3 30 | 58 | hit 5 | 52 | 3 | 20 |
| 107514 | 5616 | fighting | 3 | attack/attack4 3 | 58 | idle | 52 | 3 | 20 |
| 107800 | 5628 | fighting | 3 | attack/attack4 15 | 58 | idle 12 | 52 | 3 | 20 |
| 108005 | 5647 | fighting | 3 | attack/attack4 34 | 58 | idle 31 | 52 | 3 | 20 |
| 108262 | 5662 | fighting | 3 | attack/attack4 49 | 58 | knockdown 13 | 38 | 4 | 20 |
| 108500 | 5678 | fighting | 3 | attack/attack4 65 | 58 | knockdown 29 | 38 | 4 | 20 |
| 109076 | 5692 | fighting | 3 | idle 3 | 58 | getup 3 | 38 | 4 | 20 |
| 109259 | 5704 | fighting | 3 | idle 15 | 58 | getup 15 | 38 | 4 | 20 |
| 109501 | 5718 | fighting | 3 | idle 29 | 58 | getup 29 | 38 | 4 | 20 |
| 109774 | 5726 | fighting | 3 | idle 37 | 58 | walk 2 | 38 | 4 | 20 |
| 110003 | 5746 | fighting | 3 | idle 57 | 58 | idle 17 | 38 | 4 | 20 |
| 110259 | 5763 | fighting | 3 | idle 74 | 58 | idle 34 | 38 | 4 | 20 |
| 110565 | 5774 | fighting | 3 | idle 85 | 58 | spinWindup 3 [spin] | 38 | 4 | 20 |
| 110754 | 5791 | fighting | 3 | walk/walk 16 | 58 | spinWindup 20 [spin] | 38 | 4 | 20 |
| 111074 | 5801 | fighting | 3 | walk/walk 26 | 58 | spinWindup 30 [spin] | 38 | 4 | 20 |
| 111271 | 5813 | fighting | 3 | walk/walk 5 | 58 | spin 8 | 38 | 4 | 20 |
| 111647 | 5827 | fighting | 3 | attack/attack1 2 | 58 | spin 22 | 38 | 4 | 20 |
| 111752 | 5836 | fighting | 3 | attack/attack1 11 | 58 | spin 31 | 38 | 0 | 20 |
| 112003 | 5856 | fighting | 3 | attack/attack1 31 | 58 | spin 51 | 32 | 1 | 20 |
| 112260 | 5872 | fighting | 3 | attack/attack2 12 | 58 | spin 67 | 32 | 1 | 20 |
| 112806 | 5892 | fighting | 3 | attack/attack2 32 | 58 | walk 2 | 26 | 2 | 20 |
| 113003 | 5913 | fighting | 3 | attack/attack3 16 | 58 | idle 11 | 26 | 2 | 20 |
| 113261 | 5924 | fighting | 3 | attack/attack3 27 | 58 | guard 4 [guard] | 18 | 3 | 20 |
| 113505 | 5944 | fighting | 3 | attack/attack4 6 | 58 | guard 24 [guard] | 18 | 3 | 20 |
| 113751 | 5955 | fighting | 3 | attack/attack4 17 | 58 | guard 35 [guard] | 18 | 3 | 20 |
| 114051 | 5963 | fighting | 3 | attack/attack4 25 | 58 | guard 43 [guard] | 18 | 3 | 20 |
| 114395 | 5978 | fighting | 3 | attack/attack4 40 | 58 | knockdown 4 | 4 | 4 | 20 |
| 114503 | 5990 | fighting | 3 | attack/attack4 52 | 58 | knockdown 16 | 4 | 4 | 20 |
| 114751 | 6009 | fighting | 3 | attack/attack4 71 | 58 | knockdown 35 | 4 | 4 | 20 |
| 115226 | 6016 | fighting | 3 | idle 2 | 58 | getup 2 | 4 | 4 | 20 |
| 115251 | 6018 | fighting | 3 | idle 4 | 58 | getup 4 | 4 | 4 | 20 |
| 115503 | 6034 | fighting | 3 | idle 20 | 58 | getup 20 | 4 | 4 | 20 |
| 115948 | 6051 | fighting | 3 | idle 37 | 58 | walk 2 | 4 | 4 | 20 |
| 116013 | 6057 | fighting | 3 | idle 43 | 58 | idle 4 | 4 | 4 | 20 |
| 116251 | 6080 | fighting | 3 | idle 66 | 58 | idle 27 | 4 | 4 | 20 |
| 116505 | 6094 | fighting | 3 | idle 80 | 58 | idle 41 | 4 | 4 | 20 |
| 116754 | 6102 | fighting | 3 | walk/walk 2 | 58 | spinWindup 7 [spin] | 4 | 4 | 20 |
| 117186 | 6122 | fighting | 3 | walk/walk 22 | 58 | spinWindup 27 [spin] | 4 | 4 | 20 |
| 117251 | 6127 | fighting | 3 | walk/walk 27 | 58 | spinWindup 32 [spin] | 4 | 4 | 20 |
| 117503 | 6141 | fighting | 3 | walk/walk 41 | 58 | spin 12 | 4 | 4 | 20 |
| 117902 | 6153 | fighting | 3 | attack/attack1 4 | 58 | spin 24 | 4 | 4 | 20 |
| 118008 | 6159 | fighting | 3 | attack/attack1 10 | 58 | spin 30 | 4 | 0 | 20 |
| 118396 | 6169 | fighting | 3 | idle | 58 | defeat 3 | 0 | 1 | 20 |
| 118686 | 6169 | fighting | 3 | idle | 58 | defeat 14 | 0 | 1 | 20 |
| 118753 | 6169 | fighting | 3 | idle | 58 | defeat 22 | 0 | 1 | 20 |
| 119047 | 6169 | result | 3 | victory/victory 2 | 58 | defeat 36 | 0 | 1 | 20 |
| 119261 | 6169 | result | 3 | victory/victory 26 | 58 | defeat 60 | 0 | 1 | 20 |
| 119506 | 6169 | result | 3 | victory/victory 41 | 58 | defeat 75 | 0 | 1 | 20 |
| 119839 | 4 | fighting | 1 | idle 4 | 100 | walk 3 | 600 | 0 | 20 |
| 120004 | 19 | fighting | 1 | idle 19 | 100 | walk 18 | 600 | 0 | 20 |

> Video playback note: raw wall 120 s vs simulated 102.87 s; the MP4 is time-compressed by factor 1.167 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
>
> Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video 2.017 s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.
