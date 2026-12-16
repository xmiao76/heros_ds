# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T11:58:26.139Z at 1280×720, Chrome (real keyboard events).
Wall 114.25 s · simulated 106 s across 1 scene(s) at 60 Hz · rows 442

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 3 | 4 | Enter: full real-key duel starts |
| 1039 | 36 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 1634 | 42 | M toggles sound back ON (audio.muted=false) |
| 1653 | 42 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1656 | 42 | first rush warning seen (tick 42) |
| 9620 | 406 | first broadSwing warning seen (tick 400) |
| 20975 | 1074 | first guard warning seen (tick 1071) |
| 48452 | 2696 | phase 2 seen (HP 356/600, musicPhase 2) |
| 48773 | 2709 | phase 2 mute check: M → muted=true |
| 49409 | 2733 | phase 2 mute check: M → muted=false |
| 81704 | 4592 | phase 3 seen (HP 180/600, musicPhase 3) |
| 82019 | 4610 | phase 3 mute check: M → muted=true |
| 82372 | 4623 | phase 3 mute check: M → muted=false |
| 84293 | 4721 | first spin warning seen (tick 4717) |
| 113166 | 6352 | playthrough ended in mode=result (sim tick 6352, HP Guan Yu 72, Lü Bu 0) |
| 113990 | 7 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 259 | 12 | fighting | 1 | idle 12 | 100 | walk 11 | 600 | 0 | 1 (muted) |
| 510 | 20 | fighting | 1 | idle 20 | 100 | walk 19 | 600 | 0 | 1 (muted) |
| 757 | 27 | fighting | 1 | idle 27 | 100 | walk 26 | 600 | 0 | 2 (muted) |
| 1004 | 35 | fighting | 1 | idle 35 | 100 | walk 34 | 600 | 0 | 2 (muted) |
| 1310 | 38 | fighting | 1 | idle 38 | 100 | walk 37 | 600 | 0 | 3 |
| 1634 | 42 | fighting | 1 | idle 42 | 100 | rushWindup 1 [rush] | 600 | 0 | 4 |
| 1763 | 46 | fighting | 1 | walk/walk 3 | 100 | rushWindup 5 [rush] | 600 | 0 | 4 |
| 2004 | 53 | fighting | 1 | walk/walk 10 | 100 | rushWindup 12 [rush] | 600 | 0 | 4 |
| 2258 | 61 | fighting | 1 | walk/walk 18 | 100 | rushWindup 20 [rush] | 600 | 0 | 5 |
| 2502 | 68 | fighting | 1 | walk/walk 25 | 100 | rushWindup 27 [rush] | 600 | 0 | 5 |
| 2753 | 76 | fighting | 1 | walk/walk 33 | 100 | rushWindup 35 [rush] | 600 | 0 | 6 |
| 3017 | 84 | fighting | 1 | walk/walk 41 | 100 | rushCharge 7 | 600 | 0 | 6 |
| 3446 | 93 | fighting | 1 | walk/walk 50 | 100 | rushCharge 16 | 600 | 0 | 7 |
| 3502 | 94 | fighting | 1 | walk/walk 51 | 100 | rushCharge 17 | 600 | 0 | 7 |
| 3758 | 102 | fighting | 1 | walk/walk 59 | 100 | rushCharge 25 | 600 | 0 | 7 |
| 4007 | 113 | fighting | 1 | walk/walk 70 | 100 | rushCharge 36 | 600 | 0 | 8 |
| 4264 | 127 | fighting | 1 | idle 1 | 100 | rushRecover 11 | 600 | 0 | 9 |
| 4510 | 131 | fighting | 1 | attack/attack1 2 | 100 | rushRecover 15 | 600 | 0 | 10 |
| 4754 | 145 | fighting | 1 | attack/attack1 16 | 100 | rushRecover 29 | 600 | 0 | 10 |
| 5208 | 163 | fighting | 1 | attack/attack1 34 | 100 | walk 2 | 594 | 1 | 11 |
| 5260 | 169 | fighting | 1 | attack/attack2 5 | 100 | walk 8 | 594 | 1 | 12 |
| 5832 | 195 | fighting | 1 | attack/attack2 31 | 100 | hit 9 | 588 | 2 | 13 |
| 6018 | 217 | fighting | 1 | attack/attack3 16 | 100 | idle 15 | 588 | 2 | 14 |
| 6256 | 236 | fighting | 1 | attack/attack3 35 | 100 | hit 10 | 580 | 3 | 15 |
| 6512 | 251 | fighting | 1 | attack/attack4 9 | 100 | idle 9 | 580 | 3 | 16 |
| 6753 | 261 | fighting | 1 | attack/attack4 19 | 100 | idle 19 | 580 | 3 | 16 |
| 7008 | 281 | fighting | 1 | attack/attack4 39 | 100 | knockdown 3 | 566 | 4 | 17 |
| 7264 | 295 | fighting | 1 | attack/attack4 53 | 100 | knockdown 17 | 566 | 4 | 17 |
| 7638 | 310 | fighting | 1 | attack/attack4 68 | 100 | knockdown 32 | 566 | 4 | 17 |
| 7976 | 322 | fighting | 1 | idle 4 | 100 | getup 4 | 566 | 4 | 17 |
| 8002 | 325 | fighting | 1 | idle 7 | 100 | getup 7 | 566 | 4 | 17 |
| 8261 | 344 | fighting | 1 | idle 26 | 100 | getup 26 | 566 | 4 | 17 |
| 8640 | 354 | fighting | 1 | idle 36 | 100 | idle 2 | 566 | 4 | 17 |
| 8756 | 362 | fighting | 1 | idle 44 | 100 | idle 10 | 566 | 4 | 17 |
| 9014 | 376 | fighting | 1 | idle 58 | 100 | idle 24 | 566 | 4 | 17 |
| 9251 | 392 | fighting | 1 | idle 74 | 100 | idle 40 | 566 | 4 | 17 |
| 9610 | 403 | fighting | 1 | idle 85 | 100 | broadSwing 3 [broadSwing] | 566 | 4 | 18 |
| 9764 | 418 | fighting | 1 | walk/walk 14 | 100 | broadSwing 18 [broadSwing] | 566 | 4 | 18 |
| 10011 | 438 | fighting | 1 | walk/walk 34 | 100 | broadSwing 38 [broadSwing] | 566 | 4 | 20 |
| 10431 | 454 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 566 | 4 | 20 |
| 10506 | 462 | fighting | 1 | idle 4 | 100 | broadSwing 62 | 566 | 0 | 20 |
| 10751 | 472 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 72 | 566 | 0 | 20 |
| 11191 | 500 | fighting | 1 | attack/attack2 1 | 100 | walk 3 | 560 | 1 | 20 |
| 11265 | 508 | fighting | 1 | attack/attack2 9 | 100 | walk 11 | 560 | 1 | 20 |
| 11859 | 526 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 554 | 2 | 20 |
| 12008 | 544 | fighting | 1 | attack/attack3 8 | 100 | idle 7 | 554 | 2 | 20 |
| 12254 | 568 | fighting | 1 | attack/attack3 32 | 100 | hit 7 | 546 | 3 | 20 |
| 12513 | 582 | fighting | 1 | attack/attack4 5 | 100 | idle 5 | 546 | 3 | 20 |
| 12775 | 591 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 546 | 3 | 20 |
| 13002 | 610 | fighting | 1 | attack/attack4 33 | 100 | idle 33 | 546 | 3 | 20 |
| 13256 | 627 | fighting | 1 | attack/attack4 50 | 100 | knockdown 14 | 532 | 4 | 20 |
| 13689 | 644 | fighting | 1 | attack/attack4 67 | 100 | knockdown 31 | 532 | 4 | 20 |
| 13752 | 650 | fighting | 1 | attack/attack4 73 | 100 | knockdown 37 | 532 | 4 | 20 |
| 14000 | 661 | fighting | 1 | idle 8 | 100 | getup 8 | 532 | 4 | 20 |
| 14262 | 686 | fighting | 1 | idle 33 | 100 | getup 33 | 532 | 4 | 20 |
| 14508 | 697 | fighting | 1 | idle 44 | 100 | idle 10 | 532 | 4 | 20 |
| 14754 | 716 | fighting | 1 | idle 63 | 100 | idle 29 | 532 | 4 | 20 |
| 15015 | 732 | fighting | 1 | idle 79 | 100 | idle 45 | 532 | 4 | 20 |
| 15266 | 739 | fighting | 1 | idle 86 | 100 | broadSwing 4 [broadSwing] | 532 | 4 | 20 |
| 15509 | 760 | fighting | 1 | walk/walk 20 | 100 | broadSwing 25 [broadSwing] | 532 | 4 | 20 |
| 15756 | 778 | fighting | 1 | walk/walk 38 | 100 | broadSwing 43 [broadSwing] | 532 | 4 | 20 |
| 16105 | 789 | fighting | 1 | walk/walk 49 | 100 | broadSwing 54 | 532 | 4 | 20 |
| 16438 | 807 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 72 | 532 | 0 | 20 |
| 16508 | 819 | fighting | 1 | attack/attack1 17 | 100 | broadSwing 84 | 532 | 0 | 20 |
| 16866 | 836 | fighting | 1 | attack/attack1 34 | 100 | walk 4 | 526 | 1 | 20 |
| 17003 | 850 | fighting | 1 | attack/attack2 13 | 100 | idle 8 | 526 | 1 | 20 |
| 17497 | 867 | fighting | 1 | attack/attack2 30 | 100 | hit 8 | 520 | 2 | 20 |
| 17760 | 889 | fighting | 1 | attack/attack3 15 | 100 | idle 14 | 520 | 2 | 20 |
| 18026 | 904 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 512 | 3 | 20 |
| 18256 | 918 | fighting | 1 | attack/attack4 3 | 100 | idle 3 | 512 | 3 | 20 |
| 18601 | 929 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 512 | 3 | 20 |
| 18751 | 944 | fighting | 1 | attack/attack4 29 | 100 | idle 29 | 512 | 3 | 20 |
| 19007 | 962 | fighting | 1 | attack/attack4 47 | 100 | knockdown 11 | 498 | 4 | 20 |
| 19263 | 978 | fighting | 1 | attack/attack4 63 | 100 | knockdown 27 | 498 | 4 | 20 |
| 19504 | 983 | fighting | 1 | attack/attack4 68 | 100 | knockdown 32 | 498 | 4 | 20 |
| 19757 | 995 | fighting | 1 | idle 4 | 100 | getup 4 | 498 | 4 | 20 |
| 20003 | 1022 | fighting | 1 | idle 31 | 100 | getup 31 | 498 | 4 | 20 |
| 20257 | 1031 | fighting | 1 | idle 40 | 100 | idle 6 | 498 | 4 | 20 |
| 20507 | 1053 | fighting | 1 | idle 62 | 100 | idle 28 | 498 | 4 | 20 |
| 20753 | 1067 | fighting | 1 | idle 76 | 100 | idle 42 | 498 | 4 | 20 |
| 21004 | 1076 | fighting | 1 | idle 85 | 100 | guard 6 [guard] | 498 | 4 | 20 |
| 21257 | 1098 | fighting | 1 | idle 107 | 100 | guard 28 [guard] | 498 | 4 | 20 |
| 21645 | 1113 | fighting | 1 | idle 122 | 100 | guard 43 [guard] | 498 | 4 | 20 |
| 21752 | 1124 | fighting | 1 | idle 133 | 100 | guard 54 [guard] | 498 | 4 | 20 |
| 22007 | 1142 | fighting | 1 | idle 151 | 100 | idle 14 | 498 | 0 | 20 |
| 22264 | 1152 | fighting | 1 | walk/walk 2 | 100 | broadSwing 7 [broadSwing] | 498 | 0 | 20 |
| 22504 | 1171 | fighting | 1 | walk/walk 21 | 100 | broadSwing 26 [broadSwing] | 498 | 0 | 20 |
| 22756 | 1188 | fighting | 1 | walk/walk 38 | 100 | broadSwing 43 [broadSwing] | 498 | 0 | 20 |
| 23101 | 1200 | fighting | 1 | walk/walk 50 | 100 | broadSwing 55 | 498 | 0 | 20 |
| 23370 | 1212 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 67 | 498 | 0 | 20 |
| 23504 | 1227 | fighting | 1 | attack/attack1 20 | 100 | broadSwing 82 | 492 | 1 | 20 |
| 23909 | 1246 | fighting | 1 | attack/attack2 4 | 100 | walk 4 | 492 | 1 | 20 |
| 24012 | 1254 | fighting | 1 | attack/attack2 12 | 100 | idle 3 | 492 | 1 | 20 |
| 24484 | 1273 | fighting | 1 | attack/attack2 31 | 100 | hit 9 | 486 | 2 | 20 |
| 24526 | 1280 | fighting | 1 | attack/attack3 1 | 100 | idle | 486 | 2 | 20 |
| 24758 | 1304 | fighting | 1 | attack/attack3 25 | 100 | hit | 478 | 3 | 20 |
| 25007 | 1318 | fighting | 1 | attack/attack3 39 | 100 | hit 14 | 478 | 3 | 20 |
| 25352 | 1333 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 478 | 3 | 20 |
| 25508 | 1344 | fighting | 1 | attack/attack4 24 | 100 | idle 24 | 478 | 3 | 20 |
| 25762 | 1364 | fighting | 1 | attack/attack4 44 | 100 | knockdown 8 | 464 | 4 | 20 |
| 26008 | 1380 | fighting | 1 | attack/attack4 60 | 100 | knockdown 24 | 464 | 4 | 20 |
| 26254 | 1386 | fighting | 1 | attack/attack4 66 | 100 | knockdown 30 | 464 | 4 | 20 |
| 26553 | 1401 | fighting | 1 | idle 5 | 100 | getup 5 | 464 | 4 | 20 |
| 26755 | 1421 | fighting | 1 | idle 25 | 100 | getup 25 | 464 | 4 | 20 |
| 27043 | 1434 | fighting | 1 | idle 38 | 100 | idle 1 | 464 | 4 | 20 |
| 27256 | 1451 | fighting | 1 | idle 55 | 100 | idle 18 | 464 | 4 | 20 |
| 27510 | 1469 | fighting | 1 | idle 73 | 100 | idle 36 | 464 | 4 | 20 |
| 27755 | 1475 | fighting | 1 | idle 79 | 100 | guard 2 [guard] | 464 | 4 | 20 |
| 28004 | 1498 | fighting | 1 | idle 102 | 100 | guard 25 [guard] | 464 | 4 | 20 |
| 28443 | 1514 | fighting | 1 | idle 118 | 100 | guard 41 [guard] | 464 | 4 | 20 |
| 28518 | 1525 | fighting | 1 | idle 129 | 100 | guard 52 [guard] | 464 | 4 | 20 |
| 28914 | 1547 | fighting | 1 | idle 151 | 100 | broadSwing 3 [broadSwing] | 464 | 0 | 20 |
| 29005 | 1552 | fighting | 1 | walk/walk 4 | 100 | broadSwing 8 [broadSwing] | 464 | 0 | 20 |
| 29256 | 1574 | fighting | 1 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 464 | 0 | 20 |
| 29504 | 1588 | fighting | 1 | walk/walk 1 | 100 | broadSwing 44 | 464 | 0 | 20 |
| 29783 | 1598 | fighting | 1 | walk/walk 11 | 100 | broadSwing 54 | 464 | 0 | 20 |
| 30042 | 1610 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 464 | 0 | 20 |
| 30266 | 1633 | fighting | 1 | attack/attack1 28 | 100 | broadSwing 89 | 458 | 1 | 20 |
| 30553 | 1644 | fighting | 1 | attack/attack2 4 | 100 | walk 3 | 458 | 1 | 20 |
| 31201 | 1671 | fighting | 1 | attack/attack2 31 | 100 | hit 9 | 452 | 2 | 20 |
| 31289 | 1680 | fighting | 1 | attack/attack3 3 | 100 | walk 1 | 452 | 2 | 20 |
| 31502 | 1696 | fighting | 1 | attack/attack3 19 | 100 | idle 15 | 452 | 2 | 20 |
| 31751 | 1712 | fighting | 1 | attack/attack3 35 | 100 | hit 10 | 444 | 3 | 20 |
| 32009 | 1726 | fighting | 1 | attack/attack4 8 | 100 | idle 5 | 444 | 3 | 20 |
| 32262 | 1736 | fighting | 1 | attack/attack4 18 | 100 | idle 15 | 444 | 3 | 20 |
| 32502 | 1756 | fighting | 1 | attack/attack4 38 | 100 | knockdown 2 | 430 | 4 | 20 |
| 32755 | 1772 | fighting | 1 | attack/attack4 54 | 100 | knockdown 18 | 430 | 4 | 20 |
| 33110 | 1786 | fighting | 1 | attack/attack4 68 | 100 | knockdown 32 | 430 | 4 | 20 |
| 33376 | 1798 | fighting | 1 | idle 4 | 100 | getup 4 | 430 | 4 | 20 |
| 33502 | 1812 | fighting | 1 | idle 18 | 100 | getup 18 | 430 | 4 | 20 |
| 33885 | 1832 | fighting | 1 | idle 38 | 100 | walk 3 | 430 | 4 | 20 |
| 34007 | 1843 | fighting | 1 | idle 49 | 100 | idle 9 | 430 | 4 | 20 |
| 34252 | 1861 | fighting | 1 | idle 67 | 100 | idle 27 | 430 | 4 | 20 |
| 34566 | 1873 | fighting | 1 | idle 79 | 100 | broadSwing 4 [broadSwing] | 430 | 4 | 20 |
| 34751 | 1890 | fighting | 1 | walk/walk 16 | 100 | broadSwing 21 [broadSwing] | 430 | 4 | 20 |
| 35015 | 1908 | fighting | 1 | walk/walk 34 | 100 | broadSwing 39 [broadSwing] | 430 | 4 | 20 |
| 35385 | 1923 | fighting | 1 | walk/walk 49 | 100 | broadSwing 54 | 430 | 4 | 20 |
| 35672 | 1938 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 69 | 430 | 0 | 20 |
| 35756 | 1945 | fighting | 1 | attack/attack1 16 | 100 | broadSwing 76 | 430 | 0 | 20 |
| 36167 | 1971 | fighting | 1 | attack/attack2 7 | 100 | walk 5 | 424 | 1 | 20 |
| 36266 | 1979 | fighting | 1 | attack/attack2 15 | 100 | walk 13 | 424 | 1 | 20 |
| 36729 | 1995 | fighting | 1 | attack/attack2 31 | 100 | hit 9 | 418 | 2 | 20 |
| 36762 | 1997 | fighting | 1 | attack/attack2 33 | 100 | hit 11 | 418 | 2 | 20 |
| 37007 | 2011 | fighting | 1 | attack/attack3 10 | 100 | idle 6 | 418 | 2 | 20 |
| 37260 | 2027 | fighting | 1 | attack/attack3 26 | 100 | hit 1 | 410 | 3 | 20 |
| 37522 | 2043 | fighting | 1 | attack/attack4 1 | 100 | walk | 410 | 3 | 20 |
| 37844 | 2055 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 410 | 3 | 20 |
| 38001 | 2068 | fighting | 1 | attack/attack4 26 | 100 | idle 23 | 410 | 3 | 20 |
| 38255 | 2086 | fighting | 1 | attack/attack4 44 | 100 | knockdown 8 | 396 | 4 | 20 |
| 38507 | 2100 | fighting | 1 | attack/attack4 58 | 100 | knockdown 22 | 396 | 4 | 20 |
| 38767 | 2109 | fighting | 1 | attack/attack4 67 | 100 | knockdown 31 | 396 | 4 | 20 |
| 39103 | 2124 | fighting | 1 | idle 6 | 100 | getup 6 | 396 | 4 | 20 |
| 39259 | 2139 | fighting | 1 | idle 21 | 100 | getup 21 | 396 | 4 | 20 |
| 39574 | 2156 | fighting | 1 | idle 38 | 100 | walk 3 | 396 | 4 | 20 |
| 39753 | 2171 | fighting | 1 | idle 53 | 100 | idle 13 | 396 | 4 | 20 |
| 40005 | 2191 | fighting | 1 | idle 73 | 100 | idle 33 | 396 | 4 | 20 |
| 40317 | 2203 | fighting | 1 | idle 85 | 100 | guard 3 [guard] | 396 | 4 | 20 |
| 40512 | 2219 | fighting | 1 | idle 101 | 100 | guard 19 [guard] | 396 | 4 | 20 |
| 40751 | 2235 | fighting | 1 | idle 117 | 100 | guard 35 [guard] | 396 | 4 | 20 |
| 41048 | 2241 | fighting | 1 | idle 123 | 100 | guard 41 [guard] | 396 | 4 | 20 |
| 41257 | 2262 | fighting | 1 | idle 144 | 100 | idle 4 | 396 | 0 | 20 |
| 41686 | 2283 | fighting | 1 | idle 165 | 100 | broadSwing 3 [broadSwing] | 396 | 0 | 20 |
| 41754 | 2289 | fighting | 1 | walk/walk 5 | 100 | broadSwing 9 [broadSwing] | 396 | 0 | 20 |
| 42003 | 2310 | fighting | 1 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 396 | 0 | 20 |
| 42257 | 2326 | fighting | 1 | walk/walk 42 | 100 | broadSwing 46 | 396 | 0 | 20 |
| 42510 | 2334 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 396 | 0 | 20 |
| 42810 | 2346 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 396 | 0 | 20 |
| 43007 | 2368 | fighting | 1 | attack/attack1 27 | 100 | broadSwing 88 | 390 | 1 | 20 |
| 43322 | 2380 | fighting | 1 | attack/attack2 4 | 100 | walk 3 | 390 | 1 | 20 |
| 43880 | 2406 | fighting | 1 | attack/attack2 30 | 100 | hit 8 | 384 | 2 | 20 |
| 44020 | 2426 | fighting | 1 | attack/attack3 13 | 100 | idle 9 | 384 | 2 | 20 |
| 44251 | 2446 | fighting | 1 | attack/attack3 33 | 100 | hit 8 | 376 | 3 | 20 |
| 44501 | 2460 | fighting | 1 | attack/attack4 6 | 100 | idle 3 | 376 | 3 | 20 |
| 44756 | 2470 | fighting | 1 | attack/attack4 16 | 100 | idle 13 | 376 | 3 | 20 |
| 45014 | 2492 | fighting | 1 | attack/attack4 38 | 100 | knockdown 2 | 362 | 4 | 20 |
| 45256 | 2506 | fighting | 1 | attack/attack4 52 | 100 | knockdown 16 | 362 | 4 | 20 |
| 45627 | 2520 | fighting | 1 | attack/attack4 66 | 100 | knockdown 30 | 362 | 4 | 20 |
| 45906 | 2535 | fighting | 1 | idle 5 | 100 | getup 5 | 362 | 4 | 20 |
| 46007 | 2546 | fighting | 1 | idle 16 | 100 | getup 16 | 362 | 4 | 20 |
| 46417 | 2568 | fighting | 1 | idle 38 | 100 | walk 3 | 362 | 4 | 20 |
| 46503 | 2576 | fighting | 1 | idle 46 | 100 | idle 6 | 362 | 4 | 20 |
| 46755 | 2595 | fighting | 1 | idle 65 | 100 | idle 25 | 362 | 4 | 20 |
| 47155 | 2614 | fighting | 1 | walk/walk 1 | 100 | broadSwing 5 [broadSwing] | 362 | 4 | 20 |
| 47251 | 2620 | fighting | 1 | walk/walk 7 | 100 | broadSwing 11 [broadSwing] | 362 | 4 | 20 |
| 47505 | 2640 | fighting | 1 | walk/walk 27 | 100 | broadSwing 31 [broadSwing] | 362 | 4 | 20 |
| 47760 | 2656 | fighting | 1 | walk/walk 43 | 100 | broadSwing 47 | 362 | 4 | 20 |
| 48012 | 2666 | fighting | 1 | walk/walk 53 | 100 | broadSwing 57 | 362 | 4 | 20 |
| 48252 | 2675 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 362 | 0 | 20 |
| 48508 | 2701 | fighting | 2 | attack/attack1 31 | 100 | broadSwing 92 | 356 | 1 | 20 (muted) |
| 48764 | 2706 | fighting | 2 | attack/attack2 1 | 100 | phaseShift | 356 | 1 | 20 (muted) |
| 49405 | 2730 | fighting | 2 | attack/attack2 25 | 100 | phaseShift 24 | 350 | 2 | 20 |
| 49515 | 2739 | fighting | 2 | attack/attack2 34 | 100 | phaseShift 33 | 350 | 2 | 20 |
| 49761 | 2747 | fighting | 2 | attack/attack3 5 | 100 | walk 6 | 350 | 2 | 20 |
| 50038 | 2760 | fighting | 2 | attack/attack3 18 | 100 | guard 4 [guard] | 350 | 2 | 20 |
| 50251 | 2781 | fighting | 2 | attack/attack3 39 | 100 | guard 25 [guard] | 350 | 0 | 20 |
| 50613 | 2799 | fighting | 2 | attack/attack3 57 | 100 | guard 43 [guard] | 350 | 0 | 20 |
| 50796 | 2805 | fighting | 2 | idle 5 | 100 | guard 49 [guard] | 350 | 0 | 20 |
| 51061 | 2820 | fighting | 2 | idle 20 | 100 | idle 6 | 350 | 0 | 20 |
| 51394 | 2843 | fighting | 2 | idle 43 | 100 | broadSwing 6 [broadSwing] | 350 | 0 | 20 |
| 51511 | 2856 | fighting | 2 | walk/walk 12 | 100 | broadSwing 19 [broadSwing] | 350 | 0 | 20 |
| 51756 | 2874 | fighting | 2 | walk/walk 30 | 100 | broadSwing 37 [broadSwing] | 350 | 0 | 20 |
| 52176 | 2891 | fighting | 2 | walk/walk 12 | 100 | broadSwing 54 | 350 | 0 | 20 |
| 52271 | 2900 | fighting | 2 | idle 2 | 100 | broadSwing 63 | 350 | 0 | 20 |
| 52535 | 2911 | fighting | 2 | attack/attack1 10 | 100 | broadSwing 74 | 350 | 0 | 20 |
| 52752 | 2932 | fighting | 2 | attack/attack1 31 | 100 | broadSwing 95 | 344 | 1 | 20 |
| 53008 | 2937 | fighting | 2 | attack/attack2 1 | 100 | walk 3 | 344 | 1 | 20 |
| 53259 | 2953 | fighting | 2 | attack/attack2 17 | 100 | idle 7 | 344 | 1 | 20 |
| 53764 | 2965 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 338 | 2 | 20 |
| 54017 | 2987 | fighting | 2 | attack/attack3 14 | 100 | idle 10 | 338 | 2 | 20 |
| 54257 | 3001 | fighting | 2 | attack/attack3 28 | 100 | hit 3 | 330 | 3 | 20 |
| 54513 | 3017 | fighting | 2 | attack/attack4 3 | 100 | idle | 330 | 3 | 20 |
| 54835 | 3027 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 330 | 3 | 20 |
| 55000 | 3041 | fighting | 2 | attack/attack4 27 | 100 | idle 24 | 330 | 3 | 20 |
| 55253 | 3060 | fighting | 2 | attack/attack4 46 | 100 | knockdown 10 | 316 | 4 | 20 |
| 55502 | 3076 | fighting | 2 | attack/attack4 62 | 100 | knockdown 26 | 316 | 4 | 20 |
| 55766 | 3081 | fighting | 2 | attack/attack4 67 | 100 | knockdown 31 | 316 | 4 | 20 |
| 56099 | 3094 | fighting | 2 | idle 4 | 100 | getup 4 | 316 | 4 | 20 |
| 56256 | 3109 | fighting | 2 | idle 19 | 100 | getup 19 | 316 | 4 | 20 |
| 56507 | 3123 | fighting | 2 | idle 33 | 100 | getup 33 | 316 | 4 | 20 |
| 56752 | 3131 | fighting | 2 | idle 41 | 100 | idle | 316 | 4 | 20 |
| 57003 | 3152 | fighting | 2 | idle 62 | 100 | idle 21 | 316 | 4 | 20 |
| 57405 | 3168 | fighting | 2 | idle 78 | 100 | guard 3 [guard] | 316 | 4 | 20 |
| 57501 | 3179 | fighting | 2 | idle 89 | 100 | guard 14 [guard] | 316 | 4 | 20 |
| 57754 | 3198 | fighting | 2 | idle 108 | 100 | guard 33 [guard] | 316 | 4 | 20 |
| 58062 | 3209 | fighting | 2 | idle 119 | 100 | guard 44 [guard] | 316 | 4 | 20 |
| 58253 | 3227 | fighting | 2 | idle 137 | 100 | idle 4 | 316 | 4 | 20 |
| 58704 | 3246 | fighting | 2 | idle 156 | 100 | broadSwing 3 [broadSwing] | 316 | 0 | 20 |
| 58763 | 3252 | fighting | 2 | walk/walk 5 | 100 | broadSwing 9 [broadSwing] | 316 | 0 | 20 |
| 59009 | 3275 | fighting | 2 | walk/walk 28 | 100 | broadSwing 32 [broadSwing] | 316 | 0 | 20 |
| 59273 | 3291 | fighting | 2 | walk/walk 44 | 100 | broadSwing 48 | 316 | 0 | 20 |
| 59540 | 3297 | fighting | 2 | walk/walk 50 | 100 | broadSwing 54 | 316 | 0 | 20 |
| 59892 | 3317 | fighting | 2 | attack/attack1 10 | 100 | broadSwing 74 | 316 | 0 | 20 |
| 60023 | 3332 | fighting | 2 | attack/attack1 25 | 100 | broadSwing 89 | 310 | 1 | 20 |
| 60357 | 3344 | fighting | 2 | attack/attack2 2 | 100 | walk 4 | 310 | 1 | 20 |
| 60515 | 3362 | fighting | 2 | attack/attack2 20 | 100 | idle 9 | 310 | 1 | 20 |
| 60969 | 3369 | fighting | 2 | attack/attack2 27 | 100 | hit 5 | 304 | 2 | 20 |
| 61009 | 3382 | fighting | 2 | attack/attack3 3 | 100 | idle | 304 | 2 | 20 |
| 61256 | 3408 | fighting | 2 | attack/attack3 29 | 100 | hit 4 | 296 | 3 | 20 |
| 61515 | 3424 | fighting | 2 | attack/attack4 4 | 100 | idle 1 | 296 | 3 | 20 |
| 61779 | 3433 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 296 | 3 | 20 |
| 62001 | 3452 | fighting | 2 | attack/attack4 32 | 100 | idle 29 | 296 | 3 | 20 |
| 62251 | 3469 | fighting | 2 | attack/attack4 49 | 100 | knockdown 13 | 282 | 4 | 20 |
| 62501 | 3483 | fighting | 2 | attack/attack4 63 | 100 | knockdown 27 | 282 | 4 | 20 |
| 62753 | 3487 | fighting | 2 | attack/attack4 67 | 100 | knockdown 31 | 282 | 4 | 20 |
| 63123 | 3496 | fighting | 2 | idle | 100 | getup | 282 | 4 | 20 |
| 63257 | 3514 | fighting | 2 | idle 18 | 100 | getup 18 | 282 | 4 | 20 |
| 63682 | 3532 | fighting | 2 | idle 36 | 100 | walk 1 | 282 | 4 | 20 |
| 63755 | 3535 | fighting | 2 | idle 39 | 100 | walk 4 | 282 | 4 | 20 |
| 64005 | 3549 | fighting | 2 | idle 53 | 100 | idle 12 | 282 | 4 | 20 |
| 64252 | 3565 | fighting | 2 | idle 69 | 100 | idle 28 | 282 | 4 | 20 |
| 64550 | 3574 | fighting | 2 | idle 78 | 100 | guard 3 [guard] | 282 | 4 | 20 |
| 64754 | 3591 | fighting | 2 | idle 95 | 100 | guard 20 [guard] | 282 | 4 | 20 |
| 65014 | 3610 | fighting | 2 | idle 114 | 100 | guard 39 [guard] | 282 | 4 | 20 |
| 65251 | 3618 | fighting | 2 | idle 122 | 100 | guard 47 [guard] | 282 | 4 | 20 |
| 65507 | 3638 | fighting | 2 | idle 142 | 100 | idle 9 | 282 | 0 | 20 |
| 65859 | 3654 | fighting | 2 | idle 158 | 100 | broadSwing 3 [broadSwing] | 282 | 0 | 20 |
| 66003 | 3668 | fighting | 2 | walk/walk 13 | 100 | broadSwing 17 [broadSwing] | 282 | 0 | 20 |
| 66263 | 3687 | fighting | 2 | walk/walk 32 | 100 | broadSwing 36 [broadSwing] | 282 | 0 | 20 |
| 66506 | 3700 | fighting | 2 | walk/walk 45 | 100 | broadSwing 49 | 282 | 0 | 20 |
| 66754 | 3708 | fighting | 2 | walk/walk 53 | 100 | broadSwing 57 | 282 | 0 | 20 |
| 67013 | 3718 | fighting | 2 | attack/attack1 6 | 100 | broadSwing 67 | 282 | 0 | 20 |
| 67251 | 3745 | fighting | 2 | attack/attack1 33 | 100 | broadSwing 94 | 276 | 1 | 20 |
| 67503 | 3750 | fighting | 2 | attack/attack2 3 | 100 | walk 2 | 276 | 1 | 20 |
| 68064 | 3777 | fighting | 2 | attack/attack2 30 | 100 | hit 8 | 270 | 2 | 20 |
| 68258 | 3787 | fighting | 2 | attack/attack3 3 | 100 | walk 1 | 270 | 2 | 20 |
| 68503 | 3802 | fighting | 2 | attack/attack3 18 | 100 | idle 14 | 270 | 2 | 20 |
| 68752 | 3816 | fighting | 2 | attack/attack3 32 | 100 | hit 7 | 262 | 3 | 20 |
| 69008 | 3832 | fighting | 2 | attack/attack4 7 | 100 | idle 4 | 262 | 3 | 20 |
| 69252 | 3844 | fighting | 2 | attack/attack4 19 | 100 | idle 16 | 262 | 3 | 20 |
| 69502 | 3862 | fighting | 2 | attack/attack4 37 | 100 | knockdown 1 | 248 | 4 | 20 |
| 69752 | 3878 | fighting | 2 | attack/attack4 53 | 100 | knockdown 17 | 248 | 4 | 20 |
| 70120 | 3892 | fighting | 2 | attack/attack4 67 | 100 | knockdown 31 | 248 | 4 | 20 |
| 70393 | 3904 | fighting | 2 | idle 3 | 100 | getup 3 | 248 | 4 | 20 |
| 70507 | 3919 | fighting | 2 | idle 18 | 100 | getup 18 | 248 | 4 | 20 |
| 70894 | 3938 | fighting | 2 | idle 37 | 100 | walk 2 | 248 | 4 | 20 |
| 71001 | 3949 | fighting | 2 | idle 48 | 100 | idle 8 | 248 | 4 | 20 |
| 71263 | 3967 | fighting | 2 | idle 66 | 100 | idle 26 | 248 | 4 | 20 |
| 71609 | 3980 | fighting | 2 | idle 79 | 100 | broadSwing 4 [broadSwing] | 248 | 4 | 20 |
| 71759 | 3992 | fighting | 2 | walk/walk 11 | 100 | broadSwing 16 [broadSwing] | 248 | 4 | 20 |
| 72026 | 4014 | fighting | 2 | walk/walk 33 | 100 | broadSwing 38 [broadSwing] | 248 | 4 | 20 |
| 72414 | 4028 | fighting | 2 | walk/walk 47 | 100 | broadSwing 52 | 248 | 4 | 20 |
| 72510 | 4038 | fighting | 2 | idle 1 | 100 | broadSwing 62 | 248 | 4 | 20 |
| 72751 | 4051 | fighting | 2 | attack/attack1 11 | 100 | broadSwing 75 | 248 | 0 | 20 |
| 73183 | 4075 | fighting | 2 | attack/attack2 | 100 | walk 2 | 242 | 1 | 20 |
| 73259 | 4081 | fighting | 2 | attack/attack2 6 | 100 | idle 3 | 242 | 1 | 20 |
| 73872 | 4102 | fighting | 2 | attack/attack2 27 | 100 | hit 5 | 236 | 2 | 20 |
| 74004 | 4122 | fighting | 2 | attack/attack3 10 | 100 | idle 6 | 236 | 2 | 20 |
| 74255 | 4145 | fighting | 2 | attack/attack3 33 | 100 | hit 8 | 228 | 3 | 20 |
| 74501 | 4161 | fighting | 2 | attack/attack4 8 | 100 | idle 5 | 228 | 3 | 20 |
| 74753 | 4166 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 228 | 3 | 20 |
| 75000 | 4189 | fighting | 2 | attack/attack4 36 | 100 | knockdown | 214 | 4 | 20 |
| 75258 | 4206 | fighting | 2 | attack/attack4 53 | 100 | knockdown 17 | 214 | 4 | 20 |
| 75651 | 4221 | fighting | 2 | attack/attack4 68 | 100 | knockdown 32 | 214 | 4 | 20 |
| 75903 | 4233 | fighting | 2 | idle 4 | 100 | getup 4 | 214 | 4 | 20 |
| 76005 | 4243 | fighting | 2 | idle 14 | 100 | getup 14 | 214 | 4 | 20 |
| 76390 | 4266 | fighting | 2 | idle 37 | 100 | walk 2 | 214 | 4 | 20 |
| 76512 | 4278 | fighting | 2 | idle 49 | 100 | idle 9 | 214 | 4 | 20 |
| 76763 | 4295 | fighting | 2 | idle 66 | 100 | idle 26 | 214 | 4 | 20 |
| 77145 | 4310 | fighting | 2 | idle 81 | 100 | guard 4 [guard] | 214 | 4 | 20 |
| 77255 | 4319 | fighting | 2 | idle 90 | 100 | guard 13 [guard] | 214 | 4 | 20 |
| 77501 | 4341 | fighting | 2 | idle 112 | 100 | guard 35 [guard] | 214 | 4 | 20 |
| 77787 | 4350 | fighting | 2 | idle 121 | 100 | guard 44 [guard] | 214 | 4 | 20 |
| 78003 | 4369 | fighting | 2 | idle 140 | 100 | idle 5 | 214 | 0 | 20 |
| 78301 | 4381 | fighting | 2 | idle 152 | 100 | broadSwing 2 [broadSwing] | 214 | 0 | 20 |
| 78506 | 4398 | fighting | 2 | walk/walk 16 | 100 | broadSwing 19 [broadSwing] | 214 | 0 | 20 |
| 78757 | 4416 | fighting | 2 | walk/walk 34 | 100 | broadSwing 37 [broadSwing] | 214 | 0 | 20 |
| 79140 | 4433 | fighting | 2 | walk/walk 51 | 100 | broadSwing 54 | 214 | 0 | 20 |
| 79413 | 4446 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 67 | 214 | 0 | 20 |
| 79500 | 4456 | fighting | 2 | attack/attack1 14 | 100 | broadSwing 77 | 214 | 0 | 20 |
| 79978 | 4484 | fighting | 2 | attack/attack2 7 | 100 | idle | 208 | 1 | 20 |
| 80009 | 4487 | fighting | 2 | attack/attack2 10 | 100 | idle 3 | 208 | 1 | 20 |
| 80555 | 4504 | fighting | 2 | attack/attack2 27 | 100 | hit 5 | 202 | 2 | 20 |
| 80754 | 4530 | fighting | 2 | attack/attack3 16 | 100 | idle 12 | 202 | 2 | 20 |
| 81006 | 4551 | fighting | 2 | attack/attack3 37 | 100 | hit 12 | 194 | 3 | 20 |
| 81411 | 4567 | fighting | 2 | attack/attack4 12 | 100 | idle 9 | 194 | 3 | 20 |
| 81504 | 4576 | fighting | 2 | attack/attack4 21 | 100 | idle 18 | 194 | 3 | 20 |
| 81756 | 4594 | fighting | 3 | attack/attack4 39 | 100 | knockdown 3 | 180 | 4 | 20 (muted) |
| 82008 | 4610 | fighting | 3 | attack/attack4 55 | 100 | knockdown 19 | 180 | 4 | 20 (muted) |
| 82371 | 4623 | fighting | 3 | attack/attack4 68 | 100 | knockdown 32 | 180 | 4 | 20 |
| 82726 | 4635 | fighting | 3 | idle 4 | 100 | getup 4 | 180 | 4 | 20 |
| 82751 | 4638 | fighting | 3 | idle 7 | 100 | getup 7 | 180 | 4 | 20 |
| 83011 | 4658 | fighting | 3 | idle 27 | 100 | getup 27 | 180 | 4 | 20 |
| 83374 | 4672 | fighting | 3 | attack/attack1 2 | 100 | phaseShift 6 | 180 | 4 | 20 |
| 83501 | 4680 | fighting | 3 | attack/attack1 10 | 100 | phaseShift 14 | 180 | 4 | 20 |
| 83774 | 4692 | fighting | 3 | attack/attack1 22 | 100 | phaseShift 26 | 174 | 5 | 20 |
| 84276 | 4717 | fighting | 3 | attack/attack2 12 | 100 | spinWindup [spin] | 174 | 5 | 20 |
| 84524 | 4733 | fighting | 3 | attack/attack2 28 | 100 | spinWindup 16 [spin] | 168 | 6 | 20 |
| 84862 | 4751 | fighting | 3 | attack/attack3 9 | 100 | spin | 168 | 6 | 20 |
| 85115 | 4761 | fighting | 3 | knockdown/knockdown 8 | 86 | spin 10 | 168 | 0 | 20 |
| 85254 | 4783 | fighting | 3 | knockdown/knockdown 30 | 86 | spin 32 | 168 | 0 | 20 |
| 85506 | 4801 | fighting | 3 | getup/getup 16 | 86 | spin 50 | 168 | 0 | 20 |
| 85890 | 4811 | fighting | 3 | getup/getup 26 | 86 | spin 60 | 168 | 0 | 20 |
| 86005 | 4817 | fighting | 3 | getup/getup 32 | 86 | spin 66 | 168 | 0 | 20 |
| 86665 | 4830 | fighting | 3 | attack/attack1 2 | 86 | spin 79 | 168 | 0 | 20 |
| 86875 | 4840 | fighting | 3 | attack/attack1 12 | 86 | idle | 168 | 0 | 20 |
| 87001 | 4859 | fighting | 3 | attack/attack1 31 | 86 | hit 11 | 162 | 1 | 20 |
| 87263 | 4880 | fighting | 3 | attack/attack2 17 | 86 | idle 13 | 162 | 1 | 20 |
| 87562 | 4894 | fighting | 3 | attack/attack2 31 | 86 | hit 9 | 156 | 2 | 20 |
| 87759 | 4910 | fighting | 3 | attack/attack3 10 | 86 | idle 7 | 156 | 2 | 20 |
| 88007 | 4926 | fighting | 3 | attack/attack3 26 | 86 | hit 1 | 148 | 3 | 20 |
| 88288 | 4944 | fighting | 3 | attack/attack4 3 | 86 | idle | 148 | 3 | 20 |
| 88600 | 4954 | fighting | 3 | attack/attack4 13 | 86 | idle 10 | 148 | 3 | 20 |
| 88756 | 4968 | fighting | 3 | attack/attack4 27 | 86 | idle 24 | 148 | 3 | 20 |
| 89003 | 4985 | fighting | 3 | attack/attack4 44 | 86 | knockdown 8 | 134 | 4 | 20 |
| 89256 | 5001 | fighting | 3 | attack/attack4 60 | 86 | knockdown 24 | 134 | 4 | 20 |
| 89506 | 5008 | fighting | 3 | attack/attack4 67 | 86 | knockdown 31 | 134 | 4 | 20 |
| 89783 | 5023 | fighting | 3 | idle 6 | 86 | getup 6 | 134 | 4 | 20 |
| 90003 | 5045 | fighting | 3 | idle 28 | 86 | getup 28 | 134 | 4 | 20 |
| 90251 | 5053 | fighting | 3 | idle 36 | 86 | walk 1 | 134 | 4 | 20 |
| 90503 | 5076 | fighting | 3 | idle 59 | 86 | idle 19 | 134 | 4 | 20 |
| 90756 | 5090 | fighting | 3 | idle 73 | 86 | idle 33 | 134 | 4 | 20 |
| 91006 | 5100 | fighting | 3 | walk/walk 2 | 86 | spinWindup 7 [spin] | 134 | 4 | 20 |
| 91398 | 5123 | fighting | 3 | walk/walk 25 | 86 | spinWindup 30 [spin] | 134 | 4 | 20 |
| 91522 | 5134 | fighting | 3 | walk/walk 36 | 86 | spin 7 | 134 | 4 | 20 |
| 91884 | 5153 | fighting | 3 | attack/attack1 7 | 86 | spin 26 | 134 | 4 | 20 |
| 92006 | 5162 | fighting | 3 | attack/attack1 16 | 86 | spin 35 | 134 | 0 | 20 |
| 92253 | 5181 | fighting | 3 | attack/attack2 | 86 | spin 54 | 128 | 1 | 20 |
| 92511 | 5197 | fighting | 3 | attack/attack2 16 | 86 | spin 70 | 128 | 1 | 20 |
| 92790 | 5204 | fighting | 3 | attack/attack2 23 | 86 | spin 77 | 122 | 2 | 20 |
| 93189 | 5216 | fighting | 3 | attack/attack2 35 | 86 | walk 4 | 122 | 2 | 20 |
| 93271 | 5230 | fighting | 3 | attack/attack3 12 | 86 | idle 5 | 122 | 2 | 20 |
| 93570 | 5253 | fighting | 3 | attack/attack3 35 | 86 | broadSwing 12 [broadSwing] | 114 | 3 | 20 |
| 93755 | 5268 | fighting | 3 | attack/attack4 9 | 86 | broadSwing 27 [broadSwing] | 114 | 3 | 20 |
| 94179 | 5284 | fighting | 3 | hit/hit 3 | 72 | broadSwing 43 [broadSwing] | 114 | 0 | 20 |
| 94594 | 5296 | fighting | 3 | hit/hit 15 | 72 | broadSwing 55 | 114 | 0 | 20 |
| 94987 | 5315 | fighting | 3 | attack/attack1 6 | 72 | broadSwing 74 | 114 | 0 | 20 |
| 95417 | 5349 | fighting | 3 | attack/attack2 5 | 72 | idle 6 | 108 | 1 | 20 |
| 95516 | 5360 | fighting | 3 | attack/attack2 16 | 72 | idle 17 | 108 | 1 | 20 |
| 95978 | 5371 | fighting | 3 | attack/attack2 27 | 72 | hit 5 | 102 | 2 | 20 |
| 96009 | 5380 | fighting | 3 | attack/attack2 36 | 72 | hit 14 | 102 | 2 | 20 |
| 96274 | 5411 | fighting | 3 | attack/attack3 30 | 72 | hit 5 | 94 | 3 | 20 |
| 96504 | 5425 | fighting | 3 | attack/attack4 3 | 72 | idle 1 | 94 | 3 | 20 |
| 96837 | 5436 | fighting | 3 | attack/attack4 14 | 72 | idle 12 | 94 | 3 | 20 |
| 97004 | 5451 | fighting | 3 | attack/attack4 29 | 72 | idle 27 | 94 | 3 | 20 |
| 97256 | 5468 | fighting | 3 | attack/attack4 46 | 72 | knockdown 10 | 80 | 4 | 20 |
| 97510 | 5484 | fighting | 3 | attack/attack4 62 | 72 | knockdown 26 | 80 | 4 | 20 |
| 97757 | 5495 | fighting | 3 | attack/attack4 73 | 72 | knockdown 37 | 80 | 4 | 20 |
| 98006 | 5504 | fighting | 3 | idle 6 | 72 | getup 6 | 80 | 4 | 20 |
| 98252 | 5526 | fighting | 3 | idle 28 | 72 | getup 28 | 80 | 4 | 20 |
| 98505 | 5535 | fighting | 3 | idle 37 | 72 | walk 2 | 80 | 4 | 20 |
| 98755 | 5559 | fighting | 3 | idle 61 | 72 | idle 21 | 80 | 4 | 20 |
| 99003 | 5573 | fighting | 3 | idle 75 | 72 | idle 35 | 80 | 4 | 20 |
| 99295 | 5584 | fighting | 3 | idle 86 | 72 | broadSwing 3 [broadSwing] | 80 | 4 | 20 |
| 99506 | 5603 | fighting | 3 | walk/walk 18 | 72 | broadSwing 22 [broadSwing] | 80 | 4 | 20 |
| 99771 | 5621 | fighting | 3 | walk/walk 36 | 72 | broadSwing 40 [broadSwing] | 80 | 4 | 20 |
| 100147 | 5636 | fighting | 3 | walk/walk 51 | 72 | broadSwing 55 | 80 | 4 | 20 |
| 100430 | 5651 | fighting | 3 | attack/attack1 9 | 72 | broadSwing 70 | 80 | 0 | 20 |
| 100510 | 5658 | fighting | 3 | attack/attack1 16 | 72 | broadSwing 77 | 80 | 0 | 20 |
| 100925 | 5684 | fighting | 3 | attack/attack2 7 | 72 | walk 6 | 74 | 1 | 20 |
| 101001 | 5689 | fighting | 3 | attack/attack2 12 | 72 | idle | 74 | 1 | 20 |
| 101476 | 5708 | fighting | 3 | attack/attack2 31 | 72 | hit 9 | 68 | 2 | 20 |
| 101502 | 5712 | fighting | 3 | attack/attack2 35 | 72 | hit 13 | 68 | 2 | 20 |
| 101753 | 5740 | fighting | 3 | attack/attack3 26 | 72 | hit 1 | 60 | 3 | 20 |
| 102006 | 5753 | fighting | 3 | attack/attack3 39 | 72 | hit 14 | 60 | 3 | 20 |
| 102350 | 5768 | fighting | 3 | attack/attack4 13 | 72 | idle 10 | 60 | 3 | 20 |
| 102506 | 5782 | fighting | 3 | attack/attack4 27 | 72 | idle 24 | 60 | 3 | 20 |
| 102759 | 5799 | fighting | 3 | attack/attack4 44 | 72 | knockdown 8 | 46 | 4 | 20 |
| 103002 | 5815 | fighting | 3 | attack/attack4 60 | 72 | knockdown 24 | 46 | 4 | 20 |
| 103253 | 5822 | fighting | 3 | attack/attack4 67 | 72 | knockdown 31 | 46 | 4 | 20 |
| 103602 | 5835 | fighting | 3 | idle 4 | 72 | getup 4 | 46 | 4 | 20 |
| 103756 | 5846 | fighting | 3 | idle 15 | 72 | getup 15 | 46 | 4 | 20 |
| 104015 | 5862 | fighting | 3 | idle 31 | 72 | getup 31 | 46 | 4 | 20 |
| 104253 | 5872 | fighting | 3 | idle 41 | 72 | idle 2 | 46 | 4 | 20 |
| 104509 | 5891 | fighting | 3 | idle 60 | 72 | idle 21 | 46 | 4 | 20 |
| 104756 | 5908 | fighting | 3 | idle 77 | 72 | idle 38 | 46 | 4 | 20 |
| 105045 | 5919 | fighting | 3 | walk/walk 2 | 72 | spinWindup 5 [spin] | 46 | 4 | 20 |
| 105472 | 5939 | fighting | 3 | walk/walk 22 | 72 | spinWindup 25 [spin] | 46 | 4 | 20 |
| 105506 | 5945 | fighting | 3 | walk/walk 28 | 72 | spinWindup 31 [spin] | 46 | 4 | 20 |
| 105752 | 5966 | fighting | 3 | walk/walk 49 | 72 | spin 18 | 46 | 4 | 20 |
| 106034 | 5977 | fighting | 3 | attack/attack1 7 | 72 | spin 29 | 46 | 0 | 20 |
| 106265 | 5998 | fighting | 3 | attack/attack1 28 | 72 | spin 50 | 40 | 1 | 20 |
| 106528 | 6014 | fighting | 3 | attack/attack2 9 | 72 | spin 66 | 40 | 1 | 20 |
| 106851 | 6025 | fighting | 3 | attack/attack2 20 | 72 | spin 77 | 40 | 1 | 20 |
| 107297 | 6034 | fighting | 3 | attack/attack2 29 | 72 | walk 1 | 34 | 2 | 20 |
| 107518 | 6061 | fighting | 3 | attack/attack3 19 | 72 | idle 17 | 34 | 2 | 20 |
| 107761 | 6069 | fighting | 3 | attack/attack3 27 | 72 | guard 4 [guard] | 26 | 3 | 20 |
| 108004 | 6088 | fighting | 3 | attack/attack4 5 | 72 | guard 23 [guard] | 26 | 3 | 20 |
| 108256 | 6099 | fighting | 3 | attack/attack4 16 | 72 | guard 34 [guard] | 26 | 3 | 20 |
| 108515 | 6109 | fighting | 3 | attack/attack4 26 | 72 | guard 44 [guard] | 26 | 3 | 20 |
| 108802 | 6124 | fighting | 3 | attack/attack4 41 | 72 | knockdown 5 | 12 | 4 | 20 |
| 109183 | 6150 | fighting | 3 | attack/attack4 67 | 72 | knockdown 31 | 12 | 4 | 20 |
| 109253 | 6158 | fighting | 3 | attack/attack4 75 | 72 | knockdown 39 | 12 | 4 | 20 |
| 109504 | 6172 | fighting | 3 | idle 13 | 72 | getup 13 | 12 | 4 | 20 |
| 109916 | 6197 | fighting | 3 | idle 38 | 72 | walk 3 | 12 | 4 | 20 |
| 110000 | 6206 | fighting | 3 | idle 47 | 72 | idle 7 | 12 | 4 | 20 |
| 110254 | 6224 | fighting | 3 | idle 65 | 72 | idle 25 | 12 | 4 | 20 |
| 110657 | 6243 | fighting | 3 | idle 84 | 72 | spinWindup 3 [spin] | 12 | 4 | 20 |
| 110751 | 6251 | fighting | 3 | walk/walk 7 | 72 | spinWindup 11 [spin] | 12 | 4 | 20 |
| 111089 | 6269 | fighting | 3 | walk/walk 25 | 72 | spinWindup 29 [spin] | 12 | 4 | 20 |
| 111254 | 6283 | fighting | 3 | walk/walk 39 | 72 | spin 9 | 12 | 4 | 20 |
| 111587 | 6298 | fighting | 3 | attack/attack1 3 | 72 | spin 24 | 12 | 4 | 20 |
| 111764 | 6312 | fighting | 3 | attack/attack1 17 | 72 | spin 38 | 12 | 0 | 20 |
| 112000 | 6329 | fighting | 3 | attack/attack1 34 | 72 | spin 55 | 6 | 1 | 20 |
| 112269 | 6347 | fighting | 3 | attack/attack2 17 | 72 | spin 73 | 6 | 1 | 20 |
| 112652 | 6352 | fighting | 3 | idle | 72 | defeat 3 | 0 | 2 | 20 |
| 112754 | 6352 | fighting | 3 | idle | 72 | defeat 14 | 0 | 2 | 20 |
| 113107 | 6352 | result | 3 | victory/victory 2 | 72 | defeat 36 | 0 | 2 | 20 |
| 113257 | 6352 | result | 3 | victory/victory 13 | 72 | defeat 47 | 0 | 2 | 20 |
| 113506 | 6352 | result | 3 | victory/victory 32 | 72 | defeat 66 | 0 | 2 | 20 |
| 113926 | 3 | fighting | 1 | idle 3 | 100 | walk 2 | 600 | 0 | 20 |
| 114002 | 7 | fighting | 1 | idle 7 | 100 | walk 6 | 600 | 0 | 20 |
| 114250 | 23 | fighting | 1 | idle 23 | 100 | walk 22 | 600 | 0 | 20 |

> Video playback note: raw wall 114.25 s vs simulated 106 s; the MP4 is time-compressed by factor 1.078 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
>
> Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video 2.08 s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.
