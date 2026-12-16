# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T20:12:13.457Z at 1280×720, Chrome (real keyboard events).
Wall 120.5 s · simulated 108.48 s across 1 scene(s) at 60 Hz · rows 466

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 3 | 4 | Enter: full real-key duel starts |
| 1020 | 35 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 1470 | 42 | M toggles sound back ON (audio.muted=false) |
| 1482 | 43 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1484 | 43 | first rush warning seen (tick 42) |
| 9127 | 404 | first guard warning seen (tick 401) |
| 10567 | 480 | first broadSwing warning seen (tick 478) |
| 51395 | 2763 | phase 2 seen (HP 356/600, musicPhase 2) |
| 51726 | 2780 | phase 2 mute check: M → muted=true |
| 52104 | 2803 | phase 2 mute check: M → muted=false |
| 83967 | 4577 | phase 3 seen (HP 180/600, musicPhase 3) |
| 84280 | 4594 | phase 3 mute check: M → muted=true |
| 84595 | 4614 | phase 3 mute check: M → muted=false |
| 92761 | 5040 | first spin warning seen (tick 5038) |
| 119466 | 6493 | playthrough ended in mode=result (sim tick 6493, HP Guan Yu 58, Lü Bu 0) |
| 120164 | 4 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 251 | 11 | fighting | 1 | idle 11 | 100 | walk 10 | 600 | 0 | 1 (muted) |
| 507 | 19 | fighting | 1 | idle 19 | 100 | walk 18 | 600 | 0 | 1 (muted) |
| 754 | 27 | fighting | 1 | idle 27 | 100 | walk 26 | 600 | 0 | 2 (muted) |
| 1014 | 34 | fighting | 1 | idle 34 | 100 | walk 33 | 600 | 0 | 2 (muted) |
| 1252 | 39 | fighting | 1 | idle 39 | 100 | walk 38 | 600 | 0 | 3 |
| 1513 | 44 | fighting | 1 | walk/walk | 100 | rushWindup 3 [rush] | 600 | 0 | 4 |
| 1754 | 51 | fighting | 1 | walk/walk 7 | 100 | rushWindup 10 [rush] | 600 | 0 | 4 |
| 2006 | 59 | fighting | 1 | walk/walk 15 | 100 | rushWindup 18 [rush] | 600 | 0 | 4 |
| 2269 | 67 | fighting | 1 | walk/walk 23 | 100 | rushWindup 26 [rush] | 600 | 0 | 5 |
| 2501 | 74 | fighting | 1 | walk/walk 30 | 100 | rushWindup 33 [rush] | 600 | 0 | 5 |
| 2752 | 81 | fighting | 1 | walk/walk 37 | 100 | rushCharge 4 | 600 | 0 | 6 |
| 3002 | 89 | fighting | 1 | walk/walk 45 | 100 | rushCharge 12 | 600 | 0 | 6 |
| 3252 | 93 | fighting | 1 | walk/walk 49 | 100 | rushCharge 16 | 600 | 0 | 7 |
| 3523 | 103 | fighting | 1 | walk/walk 59 | 100 | rushCharge 26 | 600 | 0 | 7 |
| 3756 | 116 | fighting | 1 | walk/walk 72 | 100 | rushRecover | 600 | 0 | 8 |
| 4151 | 133 | fighting | 1 | attack/attack1 5 | 100 | rushRecover 17 | 600 | 0 | 10 |
| 4255 | 142 | fighting | 1 | attack/attack1 14 | 100 | rushRecover 26 | 600 | 0 | 10 |
| 4670 | 164 | fighting | 1 | attack/attack2 1 | 100 | walk 3 | 594 | 1 | 12 |
| 4765 | 172 | fighting | 1 | attack/attack2 9 | 100 | walk 11 | 594 | 1 | 12 |
| 5366 | 188 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 588 | 2 | 13 |
| 5699 | 208 | fighting | 1 | attack/attack3 8 | 100 | idle 7 | 588 | 2 | 14 |
| 5755 | 216 | fighting | 1 | attack/attack3 16 | 100 | idle 15 | 588 | 2 | 14 |
| 6003 | 241 | fighting | 1 | attack/attack4 | 100 | idle | 580 | 3 | 16 |
| 6345 | 255 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 580 | 3 | 16 |
| 6500 | 268 | fighting | 1 | attack/attack4 27 | 100 | idle 27 | 580 | 3 | 16 |
| 6754 | 284 | fighting | 1 | attack/attack4 43 | 100 | knockdown 7 | 566 | 4 | 17 |
| 7009 | 300 | fighting | 1 | attack/attack4 59 | 100 | knockdown 23 | 566 | 4 | 17 |
| 7250 | 316 | fighting | 1 | attack/attack4 75 | 100 | knockdown 39 | 566 | 4 | 17 |
| 7592 | 320 | fighting | 1 | idle 3 | 100 | getup 3 | 566 | 4 | 17 |
| 7752 | 330 | fighting | 1 | idle 13 | 100 | getup 13 | 566 | 4 | 17 |
| 8005 | 343 | fighting | 1 | idle 26 | 100 | getup 26 | 566 | 4 | 17 |
| 8282 | 354 | fighting | 1 | idle 37 | 100 | idle 3 | 566 | 4 | 17 |
| 8503 | 373 | fighting | 1 | idle 56 | 100 | idle 22 | 566 | 4 | 17 |
| 8751 | 389 | fighting | 1 | idle 72 | 100 | idle 38 | 566 | 4 | 17 |
| 9127 | 404 | fighting | 1 | idle 87 | 100 | guard 4 [guard] | 566 | 4 | 18 |
| 9252 | 415 | fighting | 1 | idle 98 | 100 | guard 15 [guard] | 566 | 4 | 18 |
| 9512 | 434 | fighting | 1 | idle 117 | 100 | guard 34 [guard] | 566 | 4 | 18 |
| 9830 | 442 | fighting | 1 | idle 125 | 100 | guard 42 [guard] | 566 | 4 | 18 |
| 10002 | 452 | fighting | 1 | idle 135 | 100 | guard 52 [guard] | 566 | 4 | 19 |
| 10252 | 468 | fighting | 1 | idle 151 | 100 | idle 10 | 566 | 0 | 19 |
| 10579 | 483 | fighting | 1 | walk/walk 2 | 100 | broadSwing 5 [broadSwing] | 566 | 0 | 20 |
| 10760 | 496 | fighting | 1 | walk/walk 15 | 100 | broadSwing 18 [broadSwing] | 566 | 0 | 20 |
| 11003 | 513 | fighting | 1 | walk/walk 32 | 100 | broadSwing 35 [broadSwing] | 566 | 0 | 20 |
| 11262 | 527 | fighting | 1 | walk/walk 46 | 100 | broadSwing 49 | 566 | 0 | 20 |
| 11724 | 546 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 68 | 566 | 0 | 20 |
| 11757 | 550 | fighting | 1 | attack/attack1 12 | 100 | broadSwing 72 | 566 | 0 | 20 |
| 12001 | 572 | fighting | 1 | attack/attack1 34 | 100 | broadSwing 94 | 560 | 1 | 20 |
| 12250 | 580 | fighting | 1 | attack/attack2 7 | 100 | walk 5 | 560 | 1 | 20 |
| 12954 | 602 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 554 | 2 | 20 |
| 13004 | 609 | fighting | 1 | attack/attack2 36 | 100 | hit 14 | 554 | 2 | 20 |
| 13287 | 614 | fighting | 1 | attack/attack3 4 | 100 | idle 3 | 554 | 2 | 20 |
| 13528 | 633 | fighting | 1 | attack/attack3 23 | 100 | idle 22 | 554 | 2 | 20 |
| 13753 | 645 | fighting | 1 | attack/attack3 35 | 100 | hit 10 | 546 | 3 | 20 |
| 14139 | 663 | fighting | 1 | attack/attack4 12 | 100 | idle 12 | 546 | 3 | 20 |
| 14253 | 674 | fighting | 1 | attack/attack4 23 | 100 | idle 23 | 546 | 3 | 20 |
| 14503 | 690 | fighting | 1 | attack/attack4 39 | 100 | knockdown 3 | 532 | 4 | 20 |
| 14752 | 706 | fighting | 1 | attack/attack4 55 | 100 | knockdown 19 | 532 | 4 | 20 |
| 15003 | 720 | fighting | 1 | attack/attack4 69 | 100 | knockdown 33 | 532 | 4 | 20 |
| 15429 | 730 | fighting | 1 | idle 3 | 100 | getup 3 | 532 | 4 | 20 |
| 15501 | 734 | fighting | 1 | idle 7 | 100 | getup 7 | 532 | 4 | 20 |
| 15754 | 747 | fighting | 1 | idle 20 | 100 | getup 20 | 532 | 4 | 20 |
| 16103 | 764 | fighting | 1 | idle 37 | 100 | idle 3 | 532 | 4 | 20 |
| 16260 | 776 | fighting | 1 | idle 49 | 100 | idle 15 | 532 | 4 | 20 |
| 16503 | 793 | fighting | 1 | idle 66 | 100 | idle 32 | 532 | 4 | 20 |
| 16765 | 808 | fighting | 1 | idle 81 | 100 | idle 47 | 532 | 4 | 20 |
| 17002 | 819 | fighting | 1 | walk/walk 5 | 100 | broadSwing 9 [broadSwing] | 532 | 4 | 20 |
| 17265 | 840 | fighting | 1 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 532 | 4 | 20 |
| 17501 | 854 | fighting | 1 | walk/walk 40 | 100 | broadSwing 44 | 532 | 4 | 20 |
| 17780 | 864 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 532 | 4 | 20 |
| 18010 | 875 | fighting | 1 | attack/attack1 4 | 100 | broadSwing 65 | 532 | 0 | 20 |
| 18253 | 898 | fighting | 1 | attack/attack1 27 | 100 | broadSwing 88 | 526 | 1 | 20 |
| 18529 | 909 | fighting | 1 | attack/attack2 3 | 100 | walk 2 | 526 | 1 | 20 |
| 19195 | 934 | fighting | 1 | attack/attack2 28 | 100 | hit 6 | 520 | 2 | 20 |
| 19250 | 939 | fighting | 1 | attack/attack2 33 | 100 | hit 11 | 520 | 2 | 20 |
| 19505 | 954 | fighting | 1 | attack/attack3 11 | 100 | idle 10 | 520 | 2 | 20 |
| 19771 | 974 | fighting | 1 | attack/attack3 31 | 100 | hit 6 | 512 | 3 | 20 |
| 20000 | 988 | fighting | 1 | attack/attack4 4 | 100 | idle 4 | 512 | 3 | 20 |
| 20257 | 997 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 512 | 3 | 20 |
| 20510 | 1017 | fighting | 1 | attack/attack4 33 | 100 | idle 33 | 512 | 3 | 20 |
| 20758 | 1033 | fighting | 1 | attack/attack4 49 | 100 | knockdown 13 | 498 | 4 | 20 |
| 21003 | 1047 | fighting | 1 | attack/attack4 63 | 100 | knockdown 27 | 498 | 4 | 20 |
| 21515 | 1063 | fighting | 1 | idle 3 | 100 | getup 3 | 498 | 4 | 20 |
| 21763 | 1079 | fighting | 1 | idle 19 | 100 | getup 19 | 498 | 4 | 20 |
| 22002 | 1093 | fighting | 1 | idle 33 | 100 | getup 33 | 498 | 4 | 20 |
| 22256 | 1101 | fighting | 1 | idle 41 | 100 | idle 7 | 498 | 4 | 20 |
| 22504 | 1122 | fighting | 1 | idle 62 | 100 | idle 28 | 498 | 4 | 20 |
| 22758 | 1138 | fighting | 1 | idle 78 | 100 | idle 44 | 498 | 4 | 20 |
| 23001 | 1151 | fighting | 1 | idle 91 | 100 | guard 11 [guard] | 498 | 4 | 20 |
| 23252 | 1168 | fighting | 1 | idle 108 | 100 | guard 28 [guard] | 498 | 4 | 20 |
| 23574 | 1182 | fighting | 1 | idle 122 | 100 | guard 42 [guard] | 498 | 4 | 20 |
| 23759 | 1198 | fighting | 1 | idle 138 | 100 | idle | 498 | 4 | 20 |
| 24004 | 1214 | fighting | 1 | idle 154 | 100 | idle 16 | 498 | 0 | 20 |
| 24255 | 1223 | fighting | 1 | walk/walk 2 | 100 | broadSwing 6 [broadSwing] | 498 | 0 | 20 |
| 24518 | 1245 | fighting | 1 | walk/walk 24 | 100 | broadSwing 28 [broadSwing] | 498 | 0 | 20 |
| 24753 | 1259 | fighting | 1 | walk/walk 38 | 100 | broadSwing 42 [broadSwing] | 498 | 0 | 20 |
| 25109 | 1269 | fighting | 1 | walk/walk 48 | 100 | broadSwing 52 | 498 | 0 | 20 |
| 25406 | 1288 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 71 | 498 | 0 | 20 |
| 25508 | 1300 | fighting | 1 | attack/attack1 21 | 100 | broadSwing 83 | 492 | 1 | 20 |
| 25829 | 1317 | fighting | 1 | attack/attack2 3 | 100 | walk 3 | 492 | 1 | 20 |
| 26015 | 1332 | fighting | 1 | attack/attack2 18 | 100 | idle 10 | 492 | 1 | 20 |
| 26362 | 1347 | fighting | 1 | attack/attack2 33 | 100 | hit 11 | 486 | 2 | 20 |
| 26509 | 1360 | fighting | 1 | attack/attack3 9 | 100 | idle 8 | 486 | 2 | 20 |
| 26859 | 1381 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 478 | 3 | 20 |
| 27001 | 1391 | fighting | 1 | attack/attack3 40 | 100 | hit 15 | 478 | 3 | 20 |
| 27316 | 1406 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 478 | 3 | 20 |
| 27509 | 1421 | fighting | 1 | attack/attack4 29 | 100 | idle 29 | 478 | 3 | 20 |
| 27752 | 1439 | fighting | 1 | attack/attack4 47 | 100 | knockdown 11 | 464 | 4 | 20 |
| 28011 | 1455 | fighting | 1 | attack/attack4 63 | 100 | knockdown 27 | 464 | 4 | 20 |
| 28538 | 1469 | fighting | 1 | idle 1 | 100 | getup 1 | 464 | 4 | 20 |
| 28758 | 1483 | fighting | 1 | idle 15 | 100 | getup 15 | 464 | 4 | 20 |
| 29003 | 1498 | fighting | 1 | idle 30 | 100 | getup 30 | 464 | 4 | 20 |
| 29253 | 1507 | fighting | 1 | idle 39 | 100 | idle | 464 | 4 | 20 |
| 29511 | 1528 | fighting | 1 | idle 60 | 100 | idle 21 | 464 | 4 | 20 |
| 29757 | 1544 | fighting | 1 | idle 76 | 100 | idle 37 | 464 | 4 | 20 |
| 30003 | 1554 | fighting | 1 | walk/walk 5 | 100 | broadSwing 9 [broadSwing] | 464 | 4 | 20 |
| 30253 | 1573 | fighting | 1 | walk/walk 24 | 100 | broadSwing 28 [broadSwing] | 464 | 4 | 20 |
| 30517 | 1589 | fighting | 1 | walk/walk 40 | 100 | broadSwing 44 | 464 | 4 | 20 |
| 30790 | 1600 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 464 | 4 | 20 |
| 31040 | 1611 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 464 | 0 | 20 |
| 31253 | 1632 | fighting | 1 | attack/attack1 26 | 100 | broadSwing 87 | 458 | 1 | 20 |
| 31524 | 1643 | fighting | 1 | attack/attack2 2 | 100 | walk 1 | 458 | 1 | 20 |
| 31761 | 1661 | fighting | 1 | attack/attack2 20 | 100 | idle 10 | 458 | 1 | 20 |
| 32068 | 1673 | fighting | 1 | attack/attack2 32 | 100 | hit 10 | 452 | 2 | 20 |
| 32266 | 1692 | fighting | 1 | attack/attack3 14 | 100 | idle 10 | 452 | 2 | 20 |
| 32502 | 1708 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 444 | 3 | 20 |
| 32760 | 1724 | fighting | 1 | attack/attack4 5 | 100 | idle 2 | 444 | 3 | 20 |
| 33003 | 1732 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 444 | 3 | 20 |
| 33253 | 1750 | fighting | 1 | attack/attack4 31 | 100 | idle 28 | 444 | 3 | 20 |
| 33510 | 1767 | fighting | 1 | attack/attack4 48 | 100 | knockdown 12 | 430 | 4 | 20 |
| 33750 | 1783 | fighting | 1 | attack/attack4 64 | 100 | knockdown 28 | 430 | 4 | 20 |
| 34249 | 1797 | fighting | 1 | idle 2 | 100 | getup 2 | 430 | 4 | 20 |
| 34508 | 1813 | fighting | 1 | idle 18 | 100 | getup 18 | 430 | 4 | 20 |
| 34751 | 1827 | fighting | 1 | idle 32 | 100 | getup 32 | 430 | 4 | 20 |
| 35004 | 1835 | fighting | 1 | idle 40 | 100 | idle | 430 | 4 | 20 |
| 35252 | 1856 | fighting | 1 | idle 61 | 100 | idle 21 | 430 | 4 | 20 |
| 35659 | 1875 | fighting | 1 | idle 80 | 100 | guard 4 [guard] | 430 | 4 | 20 |
| 35751 | 1883 | fighting | 1 | idle 88 | 100 | guard 12 [guard] | 430 | 4 | 20 |
| 36004 | 1902 | fighting | 1 | idle 107 | 100 | guard 31 [guard] | 430 | 4 | 20 |
| 36305 | 1915 | fighting | 1 | idle 120 | 100 | guard 44 [guard] | 430 | 4 | 20 |
| 36510 | 1930 | fighting | 1 | idle 135 | 100 | idle 1 | 430 | 4 | 20 |
| 36751 | 1948 | fighting | 1 | idle 153 | 100 | idle 19 | 430 | 0 | 20 |
| 37004 | 1957 | fighting | 1 | walk/walk 2 | 100 | broadSwing 5 [broadSwing] | 430 | 0 | 20 |
| 37252 | 1977 | fighting | 1 | walk/walk 22 | 100 | broadSwing 25 [broadSwing] | 430 | 0 | 20 |
| 37511 | 1993 | fighting | 1 | walk/walk 38 | 100 | broadSwing 41 [broadSwing] | 430 | 0 | 20 |
| 37817 | 2006 | fighting | 1 | walk/walk 51 | 100 | broadSwing 54 | 430 | 0 | 20 |
| 38101 | 2017 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 65 | 430 | 0 | 20 |
| 38270 | 2036 | fighting | 1 | attack/attack1 24 | 100 | broadSwing 84 | 424 | 1 | 20 |
| 38600 | 2051 | fighting | 1 | attack/attack2 4 | 100 | walk 2 | 424 | 1 | 20 |
| 38750 | 2062 | fighting | 1 | attack/attack2 15 | 100 | idle 2 | 424 | 1 | 20 |
| 39127 | 2076 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 418 | 2 | 20 |
| 39260 | 2084 | fighting | 1 | attack/attack3 | 100 | hit 15 | 418 | 2 | 20 |
| 39523 | 2100 | fighting | 1 | attack/attack3 16 | 100 | idle 12 | 418 | 2 | 20 |
| 39754 | 2114 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 410 | 3 | 20 |
| 40002 | 2128 | fighting | 1 | attack/attack4 3 | 100 | idle | 410 | 3 | 20 |
| 40250 | 2138 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 410 | 3 | 20 |
| 40503 | 2156 | fighting | 1 | attack/attack4 31 | 100 | idle 28 | 410 | 3 | 20 |
| 40762 | 2173 | fighting | 1 | attack/attack4 48 | 100 | knockdown 12 | 396 | 4 | 20 |
| 41007 | 2189 | fighting | 1 | attack/attack4 64 | 100 | knockdown 28 | 396 | 4 | 20 |
| 41498 | 2203 | fighting | 1 | idle 2 | 100 | getup 2 | 396 | 4 | 20 |
| 41752 | 2219 | fighting | 1 | idle 18 | 100 | getup 18 | 396 | 4 | 20 |
| 42151 | 2237 | fighting | 1 | idle 36 | 100 | walk 1 | 396 | 4 | 20 |
| 42250 | 2245 | fighting | 1 | idle 44 | 100 | idle 4 | 396 | 4 | 20 |
| 42504 | 2264 | fighting | 1 | idle 63 | 100 | idle 23 | 396 | 4 | 20 |
| 42871 | 2281 | fighting | 1 | idle 80 | 100 | broadSwing 3 [broadSwing] | 396 | 4 | 20 |
| 43010 | 2291 | fighting | 1 | walk/walk 9 | 100 | broadSwing 13 [broadSwing] | 396 | 4 | 20 |
| 43253 | 2310 | fighting | 1 | walk/walk 28 | 100 | broadSwing 32 [broadSwing] | 396 | 4 | 20 |
| 43502 | 2324 | fighting | 1 | walk/walk 42 | 100 | broadSwing 46 | 396 | 4 | 20 |
| 43756 | 2332 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 396 | 4 | 20 |
| 44043 | 2351 | fighting | 1 | attack/attack1 12 | 100 | broadSwing 73 | 396 | 0 | 20 |
| 44251 | 2369 | fighting | 1 | attack/attack1 30 | 100 | broadSwing 91 | 390 | 1 | 20 |
| 44502 | 2378 | fighting | 1 | attack/attack2 4 | 100 | walk 3 | 390 | 1 | 20 |
| 45124 | 2402 | fighting | 1 | attack/attack2 28 | 100 | hit 6 | 384 | 2 | 20 |
| 45380 | 2416 | fighting | 1 | attack/attack3 5 | 100 | idle 1 | 384 | 2 | 20 |
| 45513 | 2428 | fighting | 1 | attack/attack3 17 | 100 | idle 13 | 384 | 2 | 20 |
| 45758 | 2446 | fighting | 1 | attack/attack3 35 | 100 | hit 10 | 376 | 3 | 20 |
| 46011 | 2460 | fighting | 1 | attack/attack4 8 | 100 | idle 5 | 376 | 3 | 20 |
| 46251 | 2468 | fighting | 1 | attack/attack4 16 | 100 | idle 13 | 376 | 3 | 20 |
| 46505 | 2490 | fighting | 1 | attack/attack4 38 | 100 | knockdown 2 | 362 | 4 | 20 |
| 46751 | 2506 | fighting | 1 | attack/attack4 54 | 100 | knockdown 18 | 362 | 4 | 20 |
| 47011 | 2522 | fighting | 1 | attack/attack4 70 | 100 | knockdown 34 | 362 | 4 | 20 |
| 47455 | 2530 | fighting | 1 | idle 2 | 100 | getup 2 | 362 | 4 | 20 |
| 47505 | 2532 | fighting | 1 | idle 4 | 100 | getup 4 | 362 | 4 | 20 |
| 47761 | 2547 | fighting | 1 | idle 19 | 100 | getup 19 | 362 | 4 | 20 |
| 48160 | 2563 | fighting | 1 | idle 35 | 100 | walk | 362 | 4 | 20 |
| 48256 | 2573 | fighting | 1 | idle 45 | 100 | idle 5 | 362 | 4 | 20 |
| 48511 | 2593 | fighting | 1 | idle 65 | 100 | idle 25 | 362 | 4 | 20 |
| 48884 | 2609 | fighting | 1 | idle 81 | 100 | guard 2 [guard] | 362 | 4 | 20 |
| 49005 | 2620 | fighting | 1 | idle 92 | 100 | guard 13 [guard] | 362 | 4 | 20 |
| 49253 | 2636 | fighting | 1 | idle 108 | 100 | guard 29 [guard] | 362 | 4 | 20 |
| 49569 | 2651 | fighting | 1 | idle 123 | 100 | guard 44 [guard] | 362 | 4 | 20 |
| 49751 | 2666 | fighting | 1 | idle 138 | 100 | idle 1 | 362 | 4 | 20 |
| 50091 | 2683 | fighting | 1 | idle 155 | 100 | broadSwing 3 [broadSwing] | 362 | 0 | 20 |
| 50251 | 2695 | fighting | 1 | walk/walk 11 | 100 | broadSwing 15 [broadSwing] | 362 | 0 | 20 |
| 50501 | 2712 | fighting | 1 | walk/walk 28 | 100 | broadSwing 32 [broadSwing] | 362 | 0 | 20 |
| 50757 | 2727 | fighting | 1 | walk/walk 43 | 100 | broadSwing 47 | 362 | 0 | 20 |
| 51004 | 2739 | fighting | 1 | idle 1 | 100 | broadSwing 59 | 362 | 0 | 20 |
| 51268 | 2754 | fighting | 1 | attack/attack1 13 | 100 | broadSwing 74 | 362 | 0 | 20 |
| 51503 | 2773 | fighting | 2 | attack/attack1 32 | 100 | broadSwing 93 | 356 | 1 | 20 (muted) |
| 51764 | 2785 | fighting | 2 | attack/attack2 9 | 100 | phaseShift 8 | 356 | 1 | 20 |
| 52103 | 2803 | fighting | 2 | attack/attack2 27 | 100 | phaseShift 26 | 350 | 2 | 20 |
| 52357 | 2817 | fighting | 2 | attack/attack3 4 | 100 | walk 5 | 350 | 2 | 20 |
| 52634 | 2833 | fighting | 2 | attack/attack3 20 | 100 | guard 3 [guard] | 350 | 2 | 20 |
| 52754 | 2845 | fighting | 2 | attack/attack3 32 | 100 | guard 15 [guard] | 350 | 0 | 20 |
| 53013 | 2862 | fighting | 2 | attack/attack3 49 | 100 | guard 32 [guard] | 350 | 0 | 20 |
| 53394 | 2873 | fighting | 2 | idle 2 | 100 | guard 43 [guard] | 350 | 0 | 20 |
| 53509 | 2885 | fighting | 2 | idle 14 | 100 | guard 55 [guard] | 350 | 0 | 20 |
| 53886 | 2907 | fighting | 2 | idle 36 | 100 | broadSwing 5 [broadSwing] | 350 | 0 | 20 |
| 54001 | 2917 | fighting | 2 | walk/walk 9 | 100 | broadSwing 15 [broadSwing] | 350 | 0 | 20 |
| 54272 | 2939 | fighting | 2 | walk/walk 31 | 100 | broadSwing 37 [broadSwing] | 350 | 0 | 20 |
| 54672 | 2953 | fighting | 2 | walk/walk 45 | 100 | broadSwing 51 | 350 | 0 | 20 |
| 54751 | 2961 | fighting | 2 | idle 1 | 100 | broadSwing 59 | 350 | 0 | 20 |
| 55002 | 2978 | fighting | 2 | attack/attack1 15 | 100 | broadSwing 76 | 350 | 0 | 20 |
| 55416 | 3001 | fighting | 2 | attack/attack2 3 | 100 | walk 2 | 344 | 1 | 20 |
| 55501 | 3009 | fighting | 2 | attack/attack2 11 | 100 | idle 1 | 344 | 1 | 20 |
| 55954 | 3026 | fighting | 2 | attack/attack2 28 | 100 | hit 6 | 338 | 2 | 20 |
| 56003 | 3028 | fighting | 2 | attack/attack2 30 | 100 | hit 8 | 338 | 2 | 20 |
| 56250 | 3044 | fighting | 2 | attack/attack3 9 | 100 | idle 5 | 338 | 2 | 20 |
| 56500 | 3058 | fighting | 2 | attack/attack3 23 | 100 | idle 19 | 338 | 2 | 20 |
| 56778 | 3071 | fighting | 2 | attack/attack3 36 | 100 | hit 11 | 330 | 3 | 20 |
| 57177 | 3091 | fighting | 2 | attack/attack4 15 | 100 | idle 12 | 330 | 3 | 20 |
| 57250 | 3097 | fighting | 2 | attack/attack4 21 | 100 | idle 18 | 330 | 3 | 20 |
| 57500 | 3117 | fighting | 2 | attack/attack4 41 | 100 | knockdown 5 | 316 | 4 | 20 |
| 57754 | 3133 | fighting | 2 | attack/attack4 57 | 100 | knockdown 21 | 316 | 4 | 20 |
| 58004 | 3149 | fighting | 2 | attack/attack4 73 | 100 | knockdown 37 | 316 | 4 | 20 |
| 58425 | 3155 | fighting | 2 | idle 3 | 100 | getup 3 | 316 | 4 | 20 |
| 58509 | 3159 | fighting | 2 | idle 7 | 100 | getup 7 | 316 | 4 | 20 |
| 58750 | 3174 | fighting | 2 | idle 22 | 100 | getup 22 | 316 | 4 | 20 |
| 59135 | 3189 | fighting | 2 | idle 37 | 100 | walk 2 | 316 | 4 | 20 |
| 59252 | 3200 | fighting | 2 | idle 48 | 100 | idle 7 | 316 | 4 | 20 |
| 59501 | 3218 | fighting | 2 | idle 66 | 100 | idle 25 | 316 | 4 | 20 |
| 59824 | 3230 | fighting | 2 | idle 78 | 100 | broadSwing 2 [broadSwing] | 316 | 4 | 20 |
| 60001 | 3247 | fighting | 2 | walk/walk 16 | 100 | broadSwing 19 [broadSwing] | 316 | 4 | 20 |
| 60260 | 3265 | fighting | 2 | walk/walk 34 | 100 | broadSwing 37 [broadSwing] | 316 | 4 | 20 |
| 60627 | 3281 | fighting | 2 | walk/walk 50 | 100 | broadSwing 53 | 316 | 4 | 20 |
| 60867 | 3292 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 64 | 316 | 0 | 20 |
| 61003 | 3305 | fighting | 2 | attack/attack1 17 | 100 | broadSwing 77 | 316 | 0 | 20 |
| 61389 | 3327 | fighting | 2 | attack/attack2 4 | 100 | walk 2 | 310 | 1 | 20 |
| 61502 | 3337 | fighting | 2 | attack/attack2 14 | 100 | idle 1 | 310 | 1 | 20 |
| 61909 | 3349 | fighting | 2 | attack/attack2 26 | 100 | hit 4 | 304 | 2 | 20 |
| 62023 | 3357 | fighting | 2 | attack/attack2 34 | 100 | hit 12 | 304 | 2 | 20 |
| 62251 | 3371 | fighting | 2 | attack/attack3 11 | 100 | idle 8 | 304 | 2 | 20 |
| 62621 | 3387 | fighting | 2 | attack/attack3 27 | 100 | hit 2 | 296 | 3 | 20 |
| 62775 | 3400 | fighting | 2 | attack/attack3 40 | 100 | hit 15 | 296 | 3 | 20 |
| 63086 | 3415 | fighting | 2 | attack/attack4 14 | 100 | idle 11 | 296 | 3 | 20 |
| 63250 | 3427 | fighting | 2 | attack/attack4 26 | 100 | idle 23 | 296 | 3 | 20 |
| 63502 | 3446 | fighting | 2 | attack/attack4 45 | 100 | knockdown 9 | 282 | 4 | 20 |
| 63751 | 3459 | fighting | 2 | attack/attack4 58 | 100 | knockdown 22 | 282 | 4 | 20 |
| 64002 | 3475 | fighting | 2 | attack/attack4 74 | 100 | knockdown 38 | 282 | 4 | 20 |
| 64346 | 3479 | fighting | 2 | idle 2 | 100 | getup 2 | 282 | 4 | 20 |
| 64503 | 3488 | fighting | 2 | idle 11 | 100 | getup 11 | 282 | 4 | 20 |
| 64752 | 3505 | fighting | 2 | idle 28 | 100 | getup 28 | 282 | 4 | 20 |
| 65083 | 3513 | fighting | 2 | idle 36 | 100 | walk 1 | 282 | 4 | 20 |
| 65256 | 3522 | fighting | 2 | idle 45 | 100 | idle 4 | 282 | 4 | 20 |
| 65503 | 3538 | fighting | 2 | idle 61 | 100 | idle 20 | 282 | 4 | 20 |
| 65757 | 3552 | fighting | 2 | idle 75 | 100 | idle 34 | 282 | 4 | 20 |
| 66009 | 3564 | fighting | 2 | idle 87 | 100 | guard 10 [guard] | 282 | 4 | 20 |
| 66254 | 3582 | fighting | 2 | idle 105 | 100 | guard 28 [guard] | 282 | 4 | 20 |
| 66559 | 3596 | fighting | 2 | idle 119 | 100 | guard 42 [guard] | 282 | 4 | 20 |
| 66751 | 3612 | fighting | 2 | idle 135 | 100 | idle | 282 | 4 | 20 |
| 67009 | 3627 | fighting | 2 | idle 150 | 100 | idle 15 | 282 | 0 | 20 |
| 67286 | 3638 | fighting | 2 | idle 161 | 100 | broadSwing 4 [broadSwing] | 282 | 0 | 20 |
| 67502 | 3655 | fighting | 2 | walk/walk 16 | 100 | broadSwing 21 [broadSwing] | 282 | 0 | 20 |
| 67754 | 3673 | fighting | 2 | walk/walk 9 | 100 | broadSwing 39 [broadSwing] | 282 | 0 | 20 |
| 68119 | 3687 | fighting | 2 | walk/walk 23 | 100 | broadSwing 53 | 282 | 0 | 20 |
| 68427 | 3700 | fighting | 2 | attack/attack1 6 | 100 | broadSwing 66 | 282 | 0 | 20 |
| 68501 | 3711 | fighting | 2 | attack/attack1 17 | 100 | broadSwing 77 | 282 | 0 | 20 |
| 68967 | 3736 | fighting | 2 | attack/attack2 7 | 100 | walk 5 | 276 | 1 | 20 |
| 69002 | 3739 | fighting | 2 | attack/attack2 10 | 100 | walk 8 | 276 | 1 | 20 |
| 69648 | 3759 | fighting | 2 | attack/attack2 30 | 100 | hit 8 | 270 | 2 | 20 |
| 69901 | 3771 | fighting | 2 | attack/attack3 5 | 100 | idle 1 | 270 | 2 | 20 |
| 70000 | 3782 | fighting | 2 | attack/attack3 16 | 100 | idle 12 | 270 | 2 | 20 |
| 70250 | 3803 | fighting | 2 | attack/attack3 37 | 100 | hit 12 | 262 | 3 | 20 |
| 70640 | 3820 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 262 | 3 | 20 |
| 70757 | 3830 | fighting | 2 | attack/attack4 23 | 100 | idle 20 | 262 | 3 | 20 |
| 71007 | 3849 | fighting | 2 | attack/attack4 42 | 100 | knockdown 6 | 248 | 4 | 20 |
| 71252 | 3863 | fighting | 2 | attack/attack4 56 | 100 | knockdown 20 | 248 | 4 | 20 |
| 71501 | 3879 | fighting | 2 | attack/attack4 72 | 100 | knockdown 36 | 248 | 4 | 20 |
| 71861 | 3885 | fighting | 2 | idle 2 | 100 | getup 2 | 248 | 4 | 20 |
| 72004 | 3894 | fighting | 2 | idle 11 | 100 | getup 11 | 248 | 4 | 20 |
| 72260 | 3910 | fighting | 2 | idle 27 | 100 | getup 27 | 248 | 4 | 20 |
| 72542 | 3921 | fighting | 2 | idle 38 | 100 | walk 3 | 248 | 4 | 20 |
| 72754 | 3939 | fighting | 2 | idle 56 | 100 | idle 16 | 248 | 4 | 20 |
| 73009 | 3954 | fighting | 2 | idle 71 | 100 | idle 31 | 248 | 4 | 20 |
| 73301 | 3966 | fighting | 2 | idle 83 | 100 | broadSwing 2 [broadSwing] | 248 | 4 | 20 |
| 73501 | 3982 | fighting | 2 | walk/walk 15 | 100 | broadSwing 18 [broadSwing] | 248 | 4 | 20 |
| 73754 | 3999 | fighting | 2 | walk/walk 32 | 100 | broadSwing 35 [broadSwing] | 248 | 4 | 20 |
| 74002 | 4013 | fighting | 2 | walk/walk 46 | 100 | broadSwing 49 | 248 | 4 | 20 |
| 74404 | 4032 | fighting | 2 | attack/attack1 8 | 100 | broadSwing 68 | 248 | 0 | 20 |
| 74503 | 4041 | fighting | 2 | attack/attack1 17 | 100 | broadSwing 77 | 248 | 0 | 20 |
| 74916 | 4063 | fighting | 2 | attack/attack2 4 | 100 | walk 2 | 242 | 1 | 20 |
| 75003 | 4071 | fighting | 2 | attack/attack2 12 | 100 | walk 10 | 242 | 1 | 20 |
| 75581 | 4088 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 236 | 2 | 20 |
| 75897 | 4101 | fighting | 2 | attack/attack3 5 | 100 | idle 1 | 236 | 2 | 20 |
| 76002 | 4112 | fighting | 2 | attack/attack3 16 | 100 | idle 12 | 236 | 2 | 20 |
| 76284 | 4132 | fighting | 2 | attack/attack3 36 | 100 | hit 11 | 228 | 3 | 20 |
| 76633 | 4150 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 228 | 3 | 20 |
| 76754 | 4161 | fighting | 2 | attack/attack4 24 | 100 | idle 21 | 228 | 3 | 20 |
| 77002 | 4177 | fighting | 2 | attack/attack4 40 | 100 | knockdown 4 | 214 | 4 | 20 |
| 77253 | 4193 | fighting | 2 | attack/attack4 56 | 100 | knockdown 20 | 214 | 4 | 20 |
| 77504 | 4209 | fighting | 2 | attack/attack4 72 | 100 | knockdown 36 | 214 | 4 | 20 |
| 77943 | 4215 | fighting | 2 | idle 2 | 100 | getup 2 | 214 | 4 | 20 |
| 78003 | 4219 | fighting | 2 | idle 6 | 100 | getup 6 | 214 | 4 | 20 |
| 78253 | 4233 | fighting | 2 | idle 20 | 100 | getup 20 | 214 | 4 | 20 |
| 78650 | 4249 | fighting | 2 | idle 36 | 100 | walk 1 | 214 | 4 | 20 |
| 78754 | 4258 | fighting | 2 | idle 45 | 100 | idle 5 | 214 | 4 | 20 |
| 79006 | 4278 | fighting | 2 | idle 65 | 100 | idle 25 | 214 | 4 | 20 |
| 79376 | 4295 | fighting | 2 | idle 82 | 100 | guard 4 [guard] | 214 | 4 | 20 |
| 79502 | 4306 | fighting | 2 | idle 93 | 100 | guard 15 [guard] | 214 | 4 | 20 |
| 79751 | 4323 | fighting | 2 | idle 110 | 100 | guard 32 [guard] | 214 | 4 | 20 |
| 80007 | 4334 | fighting | 2 | idle 121 | 100 | guard 43 [guard] | 214 | 4 | 20 |
| 80252 | 4352 | fighting | 2 | idle 139 | 100 | idle 3 | 214 | 4 | 20 |
| 80586 | 4367 | fighting | 2 | idle 154 | 100 | broadSwing 2 [broadSwing] | 214 | 0 | 20 |
| 80762 | 4381 | fighting | 2 | walk/walk 13 | 100 | broadSwing 16 [broadSwing] | 214 | 0 | 20 |
| 81009 | 4400 | fighting | 2 | walk/walk 32 | 100 | broadSwing 35 [broadSwing] | 214 | 0 | 20 |
| 81254 | 4414 | fighting | 2 | walk/walk 46 | 100 | broadSwing 49 | 214 | 0 | 20 |
| 81501 | 4424 | fighting | 2 | walk/walk 56 | 100 | broadSwing 59 | 214 | 0 | 20 |
| 81763 | 4436 | fighting | 2 | attack/attack1 8 | 100 | broadSwing 71 | 214 | 0 | 20 |
| 82002 | 4458 | fighting | 2 | attack/attack1 30 | 100 | broadSwing 93 | 208 | 1 | 20 |
| 82255 | 4471 | fighting | 2 | attack/attack2 8 | 100 | walk 9 | 208 | 1 | 20 |
| 82734 | 4492 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 202 | 2 | 20 |
| 82750 | 4495 | fighting | 2 | attack/attack2 32 | 100 | hit 10 | 202 | 2 | 20 |
| 83003 | 4517 | fighting | 2 | attack/attack3 17 | 100 | idle 13 | 202 | 2 | 20 |
| 83267 | 4535 | fighting | 2 | attack/attack3 35 | 100 | hit 10 | 194 | 3 | 20 |
| 83508 | 4549 | fighting | 2 | attack/attack4 8 | 100 | idle 5 | 194 | 3 | 20 |
| 83759 | 4561 | fighting | 2 | attack/attack4 20 | 100 | idle 17 | 194 | 3 | 20 |
| 84004 | 4579 | fighting | 3 | attack/attack4 38 | 100 | knockdown 2 | 180 | 4 | 20 (muted) |
| 84253 | 4594 | fighting | 3 | attack/attack4 53 | 100 | knockdown 17 | 180 | 4 | 20 (muted) |
| 84513 | 4608 | fighting | 3 | attack/attack4 67 | 100 | knockdown 31 | 180 | 4 | 20 |
| 84952 | 4620 | fighting | 3 | idle 3 | 100 | getup 3 | 180 | 4 | 20 |
| 85004 | 4622 | fighting | 3 | idle 5 | 100 | getup 5 | 180 | 4 | 20 |
| 85259 | 4638 | fighting | 3 | idle 21 | 100 | getup 21 | 180 | 4 | 20 |
| 85507 | 4654 | fighting | 3 | idle 37 | 100 | phaseShift 2 | 180 | 4 | 20 |
| 85753 | 4664 | fighting | 3 | attack/attack1 8 | 100 | phaseShift 12 | 180 | 4 | 20 |
| 86001 | 4684 | fighting | 3 | attack/attack1 28 | 100 | phaseShift 32 | 174 | 5 | 20 |
| 86301 | 4693 | fighting | 3 | attack/attack2 2 | 100 | idle 1 | 174 | 5 | 20 |
| 86608 | 4709 | fighting | 3 | attack/attack2 18 | 100 | broadSwing 5 [broadSwing] | 174 | 5 | 20 |
| 86819 | 4721 | fighting | 3 | attack/attack2 30 | 100 | broadSwing 17 [broadSwing] | 168 | 6 | 20 |
| 87168 | 4747 | fighting | 3 | hit/hit 3 | 86 | broadSwing 43 [broadSwing] | 168 | 0 | 20 |
| 87251 | 4752 | fighting | 3 | hit/hit 8 | 86 | broadSwing 48 | 168 | 0 | 20 |
| 87539 | 4758 | fighting | 3 | hit/hit 14 | 86 | broadSwing 54 | 168 | 0 | 20 |
| 87896 | 4773 | fighting | 3 | attack/attack1 6 | 86 | broadSwing 69 | 168 | 0 | 20 |
| 88010 | 4786 | fighting | 3 | attack/attack1 19 | 86 | broadSwing 82 | 168 | 0 | 20 |
| 88328 | 4803 | fighting | 3 | attack/attack2 1 | 86 | walk 2 | 162 | 1 | 20 |
| 88506 | 4818 | fighting | 3 | attack/attack2 16 | 86 | idle 12 | 162 | 1 | 20 |
| 88969 | 4831 | fighting | 3 | attack/attack2 29 | 86 | hit 7 | 156 | 2 | 20 |
| 89001 | 4834 | fighting | 3 | attack/attack2 32 | 86 | hit 10 | 156 | 2 | 20 |
| 89265 | 4854 | fighting | 3 | attack/attack3 15 | 86 | idle 11 | 156 | 2 | 20 |
| 89507 | 4867 | fighting | 3 | attack/attack3 28 | 86 | hit 3 | 148 | 3 | 20 |
| 89761 | 4883 | fighting | 3 | attack/attack4 3 | 86 | idle 1 | 148 | 3 | 20 |
| 90046 | 4894 | fighting | 3 | attack/attack4 14 | 86 | idle 12 | 148 | 3 | 20 |
| 90254 | 4909 | fighting | 3 | attack/attack4 29 | 86 | idle 27 | 148 | 3 | 20 |
| 90501 | 4927 | fighting | 3 | attack/attack4 47 | 86 | knockdown 11 | 134 | 4 | 20 |
| 90753 | 4943 | fighting | 3 | attack/attack4 63 | 86 | knockdown 27 | 134 | 4 | 20 |
| 91282 | 4958 | fighting | 3 | idle 2 | 86 | getup 2 | 134 | 4 | 20 |
| 91503 | 4970 | fighting | 3 | idle 14 | 86 | getup 14 | 134 | 4 | 20 |
| 91752 | 4986 | fighting | 3 | idle 30 | 86 | getup 30 | 134 | 4 | 20 |
| 92004 | 4998 | fighting | 3 | idle 42 | 86 | idle 2 | 134 | 4 | 20 |
| 92252 | 5016 | fighting | 3 | idle 60 | 86 | idle 20 | 134 | 4 | 20 |
| 92504 | 5032 | fighting | 3 | idle 76 | 86 | idle 36 | 134 | 4 | 20 |
| 92759 | 5040 | fighting | 3 | idle 84 | 86 | spinWindup 2 [spin] | 134 | 4 | 20 |
| 93003 | 5061 | fighting | 3 | walk/walk 20 | 86 | spinWindup 23 [spin] | 134 | 4 | 20 |
| 93259 | 5072 | fighting | 3 | walk/walk 31 | 86 | spin | 134 | 4 | 20 |
| 93504 | 5091 | fighting | 3 | walk/walk 50 | 86 | spin 19 | 134 | 4 | 20 |
| 93752 | 5103 | fighting | 3 | attack/attack1 8 | 86 | spin 31 | 134 | 0 | 20 |
| 94006 | 5121 | fighting | 3 | attack/attack1 26 | 86 | spin 49 | 128 | 1 | 20 |
| 94252 | 5137 | fighting | 3 | attack/attack2 7 | 86 | spin 65 | 128 | 1 | 20 |
| 94503 | 5150 | fighting | 3 | attack/attack2 20 | 86 | spin 78 | 128 | 1 | 20 |
| 94838 | 5163 | fighting | 3 | attack/attack2 33 | 86 | walk 6 | 122 | 2 | 20 |
| 95004 | 5179 | fighting | 3 | attack/attack3 12 | 86 | idle 10 | 122 | 2 | 20 |
| 95263 | 5191 | fighting | 3 | attack/attack3 24 | 86 | guard 3 [guard] | 122 | 2 | 20 |
| 95503 | 5211 | fighting | 3 | attack/attack4 3 | 86 | guard 23 [guard] | 114 | 3 | 20 |
| 95759 | 5220 | fighting | 3 | attack/attack4 12 | 86 | guard 32 [guard] | 114 | 3 | 20 |
| 96002 | 5234 | fighting | 3 | attack/attack4 26 | 86 | guard 46 [guard] | 114 | 3 | 20 |
| 96258 | 5251 | fighting | 3 | attack/attack4 43 | 86 | knockdown 7 | 100 | 4 | 20 |
| 96504 | 5270 | fighting | 3 | attack/attack4 62 | 86 | knockdown 26 | 100 | 4 | 20 |
| 97015 | 5287 | fighting | 3 | idle 3 | 86 | getup 3 | 100 | 4 | 20 |
| 97261 | 5302 | fighting | 3 | idle 18 | 86 | getup 18 | 100 | 4 | 20 |
| 97501 | 5317 | fighting | 3 | idle 33 | 86 | getup 33 | 100 | 4 | 20 |
| 97755 | 5329 | fighting | 3 | idle 45 | 86 | idle 5 | 100 | 4 | 20 |
| 98002 | 5346 | fighting | 3 | idle 62 | 86 | idle 22 | 100 | 4 | 20 |
| 98402 | 5367 | fighting | 3 | walk/walk 1 | 86 | broadSwing 5 [broadSwing] | 100 | 4 | 20 |
| 98500 | 5375 | fighting | 3 | walk/walk 9 | 86 | broadSwing 13 [broadSwing] | 100 | 4 | 20 |
| 98758 | 5392 | fighting | 3 | walk/walk 26 | 86 | broadSwing 30 [broadSwing] | 100 | 4 | 20 |
| 99004 | 5408 | fighting | 3 | walk/walk 42 | 86 | broadSwing 46 | 100 | 4 | 20 |
| 99255 | 5416 | fighting | 3 | walk/walk 50 | 86 | broadSwing 54 | 100 | 4 | 20 |
| 99500 | 5427 | fighting | 3 | attack/attack1 4 | 86 | broadSwing 65 | 100 | 0 | 20 |
| 99753 | 5452 | fighting | 3 | attack/attack1 29 | 86 | broadSwing 90 | 94 | 1 | 20 |
| 100007 | 5462 | fighting | 3 | attack/attack2 4 | 86 | walk 3 | 94 | 1 | 20 |
| 100768 | 5486 | fighting | 3 | attack/attack2 28 | 86 | hit 6 | 88 | 2 | 20 |
| 101091 | 5501 | fighting | 3 | attack/attack3 6 | 86 | idle 2 | 88 | 2 | 20 |
| 101273 | 5521 | fighting | 3 | attack/attack3 26 | 86 | hit 1 | 80 | 3 | 20 |
| 101500 | 5538 | fighting | 3 | attack/attack4 2 | 86 | idle | 80 | 3 | 20 |
| 101800 | 5549 | fighting | 3 | attack/attack4 13 | 86 | idle 11 | 80 | 3 | 20 |
| 102002 | 5565 | fighting | 3 | attack/attack4 29 | 86 | idle 27 | 80 | 3 | 20 |
| 102252 | 5582 | fighting | 3 | attack/attack4 46 | 86 | knockdown 10 | 66 | 4 | 20 |
| 102509 | 5597 | fighting | 3 | attack/attack4 61 | 86 | knockdown 25 | 66 | 4 | 20 |
| 103040 | 5613 | fighting | 3 | idle 1 | 86 | getup 1 | 66 | 4 | 20 |
| 103253 | 5629 | fighting | 3 | idle 17 | 86 | getup 17 | 66 | 4 | 20 |
| 103502 | 5643 | fighting | 3 | idle 31 | 86 | getup 31 | 66 | 4 | 20 |
| 103761 | 5655 | fighting | 3 | idle 43 | 86 | idle 3 | 66 | 4 | 20 |
| 104007 | 5675 | fighting | 3 | idle 63 | 86 | idle 23 | 66 | 4 | 20 |
| 104356 | 5689 | fighting | 3 | idle 77 | 86 | spinWindup 2 [spin] | 66 | 4 | 20 |
| 104503 | 5702 | fighting | 3 | walk/walk 12 | 86 | spinWindup 15 [spin] | 66 | 4 | 20 |
| 104776 | 5715 | fighting | 3 | walk/walk 25 | 86 | spinWindup 28 [spin] | 66 | 4 | 20 |
| 105003 | 5733 | fighting | 3 | walk/walk 43 | 86 | spin 12 | 66 | 4 | 20 |
| 105294 | 5747 | fighting | 3 | attack/attack1 5 | 86 | spin 26 | 66 | 4 | 20 |
| 105526 | 5765 | fighting | 3 | attack/attack1 23 | 86 | spin 44 | 60 | 1 | 20 |
| 105752 | 5778 | fighting | 3 | attack/attack2 1 | 86 | spin 57 | 60 | 1 | 20 |
| 106020 | 5795 | fighting | 3 | attack/attack2 18 | 86 | spin 74 | 60 | 1 | 20 |
| 106435 | 5807 | fighting | 3 | attack/attack2 30 | 86 | walk 1 | 54 | 2 | 20 |
| 106515 | 5819 | fighting | 3 | attack/attack3 5 | 86 | idle | 54 | 2 | 20 |
| 106945 | 5847 | fighting | 3 | attack/attack3 33 | 86 | broadSwing 11 [broadSwing] | 46 | 3 | 20 |
| 107003 | 5850 | fighting | 3 | attack/attack3 36 | 86 | broadSwing 14 [broadSwing] | 46 | 3 | 20 |
| 107317 | 5867 | fighting | 3 | attack/attack4 12 | 86 | broadSwing 31 [broadSwing] | 46 | 3 | 20 |
| 107582 | 5881 | fighting | 3 | hit/hit 5 | 72 | broadSwing 45 | 46 | 0 | 20 |
| 107921 | 5890 | fighting | 3 | hit/hit 14 | 72 | broadSwing 54 | 46 | 0 | 20 |
| 108087 | 5897 | fighting | 3 | idle 5 | 72 | broadSwing 61 | 46 | 0 | 20 |
| 108289 | 5907 | fighting | 3 | attack/attack1 6 | 72 | broadSwing 71 | 46 | 0 | 20 |
| 108512 | 5929 | fighting | 3 | attack/attack1 28 | 72 | broadSwing 93 | 40 | 1 | 20 |
| 108785 | 5937 | fighting | 3 | attack/attack2 1 | 72 | walk 4 | 40 | 1 | 20 |
| 109002 | 5958 | fighting | 3 | attack/attack2 22 | 72 | guard 3 [guard] | 34 | 2 | 20 |
| 109253 | 5970 | fighting | 3 | attack/attack2 34 | 72 | guard 15 [guard] | 34 | 2 | 20 |
| 109502 | 5989 | fighting | 3 | attack/attack3 16 | 72 | guard 34 [guard] | 34 | 2 | 20 |
| 109750 | 6001 | fighting | 3 | attack/attack3 28 | 72 | guard 46 [guard] | 34 | 0 | 20 |
| 110058 | 6017 | fighting | 3 | attack/attack3 44 | 72 | idle 4 | 34 | 0 | 20 |
| 110350 | 6034 | fighting | 3 | idle 3 | 72 | idle 21 | 34 | 0 | 20 |
| 110542 | 6044 | fighting | 3 | walk/walk 2 | 72 | spinWindup 9 [spin] | 34 | 0 | 20 |
| 110874 | 6064 | fighting | 3 | walk/walk 22 | 72 | spinWindup 29 [spin] | 34 | 0 | 20 |
| 111004 | 6077 | fighting | 3 | walk/walk 35 | 72 | spin 8 | 34 | 0 | 20 |
| 111387 | 6095 | fighting | 3 | attack/attack1 3 | 72 | spin 26 | 34 | 0 | 20 |
| 111502 | 6106 | fighting | 3 | attack/attack1 14 | 72 | spin 37 | 34 | 0 | 20 |
| 111754 | 6124 | fighting | 3 | attack/attack1 32 | 72 | spin 55 | 28 | 1 | 20 |
| 112026 | 6142 | fighting | 3 | attack/attack2 15 | 72 | spin 73 | 28 | 1 | 20 |
| 112558 | 6154 | fighting | 3 | attack/attack2 27 | 72 | walk | 22 | 2 | 20 |
| 112751 | 6172 | fighting | 3 | attack/attack3 8 | 72 | idle 6 | 22 | 2 | 20 |
| 113008 | 6182 | fighting | 3 | attack/attack3 18 | 72 | guard 2 [guard] | 22 | 2 | 20 |
| 113262 | 6203 | fighting | 3 | attack/attack3 39 | 72 | guard 23 [guard] | 22 | 0 | 20 |
| 113501 | 6217 | fighting | 3 | attack/attack3 53 | 72 | guard 37 [guard] | 22 | 0 | 20 |
| 113853 | 6227 | fighting | 3 | idle 5 | 72 | guard 47 [guard] | 22 | 0 | 20 |
| 114146 | 6245 | fighting | 3 | idle 23 | 72 | idle 7 | 22 | 0 | 20 |
| 114250 | 6257 | fighting | 3 | idle 35 | 72 | idle 19 | 22 | 0 | 20 |
| 114500 | 6274 | fighting | 3 | walk/walk 9 | 72 | spinWindup 16 [spin] | 22 | 0 | 20 |
| 114764 | 6289 | fighting | 3 | walk/walk 24 | 72 | spinWindup 31 [spin] | 22 | 0 | 20 |
| 115010 | 6308 | fighting | 3 | walk/walk 43 | 72 | spin 16 | 22 | 0 | 20 |
| 115292 | 6321 | fighting | 3 | attack/attack1 5 | 72 | spin 29 | 22 | 0 | 20 |
| 115503 | 6337 | fighting | 3 | attack/attack1 21 | 72 | spin 45 | 16 | 1 | 20 |
| 115755 | 6354 | fighting | 3 | attack/attack2 3 | 72 | spin 62 | 16 | 1 | 20 |
| 116009 | 6368 | fighting | 3 | attack/attack2 17 | 72 | spin 76 | 16 | 1 | 20 |
| 116406 | 6378 | fighting | 3 | attack/attack2 27 | 72 | walk 1 | 10 | 2 | 20 |
| 116502 | 6383 | fighting | 3 | attack/attack2 32 | 72 | walk 6 | 10 | 2 | 20 |
| 116777 | 6401 | fighting | 3 | attack/attack3 13 | 72 | idle 13 | 10 | 2 | 20 |
| 117059 | 6412 | fighting | 3 | attack/attack3 24 | 72 | broadSwing 4 [broadSwing] | 10 | 2 | 20 |
| 117273 | 6430 | fighting | 3 | attack/attack4 1 | 72 | broadSwing 22 [broadSwing] | 2 | 3 | 20 |
| 117567 | 6441 | fighting | 3 | attack/attack4 12 | 72 | broadSwing 33 [broadSwing] | 2 | 3 | 20 |
| 117775 | 6452 | fighting | 3 | hit/hit 4 | 58 | broadSwing 44 | 2 | 0 | 20 |
| 118124 | 6462 | fighting | 3 | hit/hit 14 | 58 | broadSwing 54 | 2 | 0 | 20 |
| 118294 | 6472 | fighting | 3 | idle 8 | 58 | broadSwing 64 | 2 | 0 | 20 |
| 118513 | 6483 | fighting | 3 | attack/attack1 10 | 58 | broadSwing 75 | 2 | 0 | 20 |
| 118788 | 6493 | fighting | 3 | idle | 58 | defeat 2 | 0 | 1 | 20 |
| 119001 | 6493 | fighting | 3 | idle | 58 | defeat 18 | 0 | 1 | 20 |
| 119414 | 6493 | result | 3 | victory/victory 2 | 58 | defeat 36 | 0 | 1 | 20 |
| 119507 | 6493 | result | 3 | victory/victory 9 | 58 | defeat 43 | 0 | 1 | 20 |
| 119752 | 6493 | result | 3 | victory/victory 24 | 58 | defeat 58 | 0 | 1 | 20 |
| 120161 | 4 | fighting | 1 | idle 4 | 100 | walk 3 | 600 | 0 | 20 |
| 120252 | 12 | fighting | 1 | idle 12 | 100 | walk 11 | 600 | 0 | 20 |
| 120502 | 31 | fighting | 1 | idle 31 | 100 | walk 30 | 600 | 0 | 20 |

> Video playback note: raw wall 120.5 s vs simulated 108.48 s; the MP4 is time-compressed by factor 1.111 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
>
> Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video 2.138 s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.
