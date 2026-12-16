# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T18:32:33.024Z at 1280×720, Chrome (real keyboard events).
Wall 129 s · simulated 106.57 s across 1 scene(s) at 60 Hz · rows 487

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 2 | 5 | Enter: full real-key duel starts |
| 1163 | 38 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 1526 | 46 | M toggles sound back ON (audio.muted=false) |
| 1546 | 46 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1547 | 46 | first rush warning seen (tick 46) |
| 9122 | 398 | first broadSwing warning seen (tick 393) |
| 22319 | 1055 | first guard warning seen (tick 1052) |
| 59177 | 2703 | phase 2 seen (HP 356/600, musicPhase 2) |
| 59653 | 2721 | phase 2 mute check: M → muted=true |
| 60137 | 2744 | phase 2 mute check: M → muted=false |
| 92797 | 4528 | phase 3 seen (HP 180/600, musicPhase 3) |
| 93280 | 4548 | phase 3 mute check: M → muted=true |
| 93588 | 4582 | phase 3 mute check: M → muted=false |
| 94175 | 4601 | first spin warning seen (tick 4599) |
| 127968 | 6390 | playthrough ended in mode=result (sim tick 6390, HP Guan Yu 100, Lü Bu 0) |
| 128790 | 7 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 262 | 13 | fighting | 1 | idle 13 | 100 | walk 12 | 600 | 0 | 1 (muted) |
| 502 | 21 | fighting | 1 | idle 21 | 100 | walk 20 | 600 | 0 | 1 (muted) |
| 755 | 29 | fighting | 1 | idle 29 | 100 | walk 28 | 600 | 0 | 2 (muted) |
| 1162 | 38 | fighting | 1 | idle 38 | 100 | walk 37 | 600 | 0 | 2 (muted) |
| 1406 | 42 | fighting | 1 | idle 42 | 100 | rushWindup 1 [rush] | 600 | 0 | 4 |
| 1514 | 45 | fighting | 1 | idle 45 | 100 | rushWindup 4 [rush] | 600 | 0 | 4 |
| 1754 | 53 | fighting | 1 | walk/walk 6 | 100 | rushWindup 12 [rush] | 600 | 0 | 4 |
| 2004 | 61 | fighting | 1 | walk/walk 14 | 100 | rushWindup 20 [rush] | 600 | 0 | 4 |
| 2275 | 70 | fighting | 1 | walk/walk 23 | 100 | rushWindup 29 [rush] | 600 | 0 | 5 |
| 2526 | 78 | fighting | 1 | walk/walk 31 | 100 | rushCharge 1 | 600 | 0 | 5 |
| 2753 | 85 | fighting | 1 | walk/walk 38 | 100 | rushCharge 8 | 600 | 0 | 6 |
| 3081 | 92 | fighting | 1 | walk/walk 45 | 100 | rushCharge 15 | 600 | 0 | 6 |
| 3275 | 100 | fighting | 1 | walk/walk 53 | 100 | rushCharge 23 | 600 | 0 | 7 |
| 3525 | 112 | fighting | 1 | walk/walk 65 | 100 | rushCharge 35 | 600 | 0 | 8 |
| 3756 | 125 | fighting | 1 | idle | 100 | rushRecover 9 | 600 | 0 | 8 |
| 4041 | 131 | fighting | 1 | attack/attack1 3 | 100 | rushRecover 15 | 600 | 0 | 9 |
| 4253 | 144 | fighting | 1 | attack/attack1 16 | 100 | rushRecover 28 | 600 | 0 | 9 |
| 4678 | 161 | fighting | 1 | attack/attack1 33 | 100 | walk | 594 | 1 | 10 |
| 4753 | 171 | fighting | 1 | attack/attack2 8 | 100 | walk 10 | 594 | 1 | 11 |
| 5399 | 188 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 588 | 2 | 12 |
| 5505 | 199 | fighting | 1 | attack/attack2 36 | 100 | hit 14 | 588 | 2 | 12 |
| 5755 | 211 | fighting | 1 | attack/attack3 11 | 100 | idle 10 | 588 | 2 | 13 |
| 6015 | 232 | fighting | 1 | attack/attack3 32 | 100 | hit 7 | 580 | 3 | 14 |
| 6253 | 247 | fighting | 1 | attack/attack4 6 | 100 | idle 6 | 580 | 3 | 15 |
| 6508 | 256 | fighting | 1 | attack/attack4 15 | 100 | idle 15 | 580 | 3 | 15 |
| 6754 | 277 | fighting | 1 | attack/attack4 36 | 100 | knockdown | 566 | 4 | 16 |
| 7004 | 292 | fighting | 1 | attack/attack4 51 | 100 | knockdown 15 | 566 | 4 | 16 |
| 7262 | 307 | fighting | 1 | attack/attack4 66 | 100 | knockdown 30 | 566 | 4 | 16 |
| 7728 | 318 | fighting | 1 | idle 1 | 100 | getup 1 | 566 | 4 | 16 |
| 7752 | 320 | fighting | 1 | idle 3 | 100 | getup 3 | 566 | 4 | 16 |
| 8004 | 335 | fighting | 1 | idle 18 | 100 | getup 18 | 566 | 4 | 16 |
| 8256 | 350 | fighting | 1 | idle 33 | 100 | getup 33 | 566 | 4 | 16 |
| 8507 | 360 | fighting | 1 | idle 43 | 100 | idle 9 | 566 | 4 | 16 |
| 8757 | 380 | fighting | 1 | idle 63 | 100 | idle 29 | 566 | 4 | 16 |
| 9118 | 395 | fighting | 1 | idle 78 | 100 | broadSwing 2 [broadSwing] | 566 | 4 | 17 |
| 9262 | 408 | fighting | 1 | walk/walk 9 | 100 | broadSwing 15 [broadSwing] | 566 | 4 | 17 |
| 9526 | 427 | fighting | 1 | walk/walk 28 | 100 | broadSwing 34 [broadSwing] | 566 | 4 | 18 |
| 9756 | 438 | fighting | 1 | walk/walk 39 | 100 | broadSwing 45 | 566 | 4 | 20 |
| 10041 | 448 | fighting | 1 | walk/walk 49 | 100 | broadSwing 55 | 566 | 4 | 20 |
| 10291 | 460 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 67 | 566 | 0 | 20 |
| 10527 | 486 | fighting | 1 | attack/attack1 31 | 100 | broadSwing 93 | 560 | 1 | 20 |
| 10762 | 494 | fighting | 1 | attack/attack2 4 | 100 | walk 4 | 560 | 1 | 20 |
| 11440 | 515 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 554 | 2 | 20 |
| 11505 | 523 | fighting | 1 | attack/attack2 33 | 100 | hit 11 | 554 | 2 | 20 |
| 11758 | 543 | fighting | 1 | attack/attack3 16 | 100 | idle 15 | 554 | 2 | 20 |
| 12010 | 558 | fighting | 1 | attack/attack3 31 | 100 | hit 6 | 546 | 3 | 20 |
| 12259 | 573 | fighting | 1 | attack/attack4 5 | 100 | idle 5 | 546 | 3 | 20 |
| 12577 | 581 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 546 | 3 | 20 |
| 12752 | 591 | fighting | 1 | attack/attack4 23 | 100 | idle 23 | 546 | 3 | 20 |
| 13006 | 607 | fighting | 1 | attack/attack4 39 | 100 | knockdown 3 | 532 | 4 | 20 |
| 13260 | 622 | fighting | 1 | attack/attack4 54 | 100 | knockdown 18 | 532 | 4 | 20 |
| 13505 | 637 | fighting | 1 | attack/attack4 69 | 100 | knockdown 33 | 532 | 4 | 20 |
| 14103 | 647 | fighting | 1 | idle 3 | 100 | getup 3 | 532 | 4 | 20 |
| 14256 | 656 | fighting | 1 | idle 12 | 100 | getup 12 | 532 | 4 | 20 |
| 14509 | 671 | fighting | 1 | idle 27 | 100 | getup 27 | 532 | 4 | 20 |
| 14897 | 680 | fighting | 1 | idle 36 | 100 | idle 2 | 532 | 4 | 20 |
| 15007 | 688 | fighting | 1 | idle 44 | 100 | idle 10 | 532 | 4 | 20 |
| 15254 | 703 | fighting | 1 | idle 59 | 100 | idle 25 | 532 | 4 | 20 |
| 15505 | 718 | fighting | 1 | idle 74 | 100 | idle 40 | 532 | 4 | 20 |
| 15811 | 728 | fighting | 1 | idle 84 | 100 | broadSwing 4 [broadSwing] | 532 | 4 | 20 |
| 16002 | 745 | fighting | 1 | walk/walk 16 | 100 | broadSwing 21 [broadSwing] | 532 | 4 | 20 |
| 16252 | 763 | fighting | 1 | walk/walk 7 | 100 | broadSwing 39 [broadSwing] | 532 | 4 | 20 |
| 16679 | 779 | fighting | 1 | walk/walk 8 | 100 | broadSwing 55 | 532 | 4 | 20 |
| 17022 | 793 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 69 | 532 | 0 | 20 |
| 17251 | 811 | fighting | 1 | attack/attack1 23 | 100 | broadSwing 87 | 526 | 1 | 20 |
| 17632 | 823 | fighting | 1 | attack/attack2 | 100 | walk 2 | 526 | 1 | 20 |
| 17753 | 830 | fighting | 1 | attack/attack2 7 | 100 | walk 9 | 526 | 1 | 20 |
| 18431 | 850 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 520 | 2 | 20 |
| 18515 | 859 | fighting | 1 | attack/attack2 36 | 100 | hit 14 | 520 | 2 | 20 |
| 18755 | 879 | fighting | 1 | attack/attack3 19 | 100 | idle 18 | 520 | 2 | 20 |
| 19122 | 890 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 512 | 3 | 20 |
| 19255 | 898 | fighting | 1 | attack/attack3 38 | 100 | hit 13 | 512 | 3 | 20 |
| 19639 | 914 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 512 | 3 | 20 |
| 19763 | 924 | fighting | 1 | attack/attack4 23 | 100 | idle 23 | 512 | 3 | 20 |
| 20013 | 943 | fighting | 1 | attack/attack4 42 | 100 | knockdown 6 | 498 | 4 | 20 |
| 20256 | 958 | fighting | 1 | attack/attack4 57 | 100 | knockdown 21 | 498 | 4 | 20 |
| 20503 | 973 | fighting | 1 | attack/attack4 72 | 100 | knockdown 36 | 498 | 4 | 20 |
| 20915 | 979 | fighting | 1 | idle 2 | 100 | getup 2 | 498 | 4 | 20 |
| 21012 | 984 | fighting | 1 | idle 7 | 100 | getup 7 | 498 | 4 | 20 |
| 21254 | 999 | fighting | 1 | idle 22 | 100 | getup 22 | 498 | 4 | 20 |
| 21636 | 1015 | fighting | 1 | idle 38 | 100 | idle 4 | 498 | 4 | 20 |
| 21757 | 1025 | fighting | 1 | idle 48 | 100 | idle 14 | 498 | 4 | 20 |
| 22015 | 1044 | fighting | 1 | idle 67 | 100 | idle 33 | 498 | 4 | 20 |
| 22317 | 1055 | fighting | 1 | idle 78 | 100 | guard 3 [guard] | 498 | 4 | 20 |
| 22502 | 1071 | fighting | 1 | idle 94 | 100 | guard 19 [guard] | 498 | 4 | 20 |
| 22755 | 1089 | fighting | 1 | idle 112 | 100 | guard 37 [guard] | 498 | 4 | 20 |
| 23007 | 1100 | fighting | 1 | idle 123 | 100 | guard 48 [guard] | 498 | 4 | 20 |
| 23255 | 1119 | fighting | 1 | idle 142 | 100 | idle 9 | 498 | 0 | 20 |
| 23688 | 1137 | fighting | 1 | idle 160 | 100 | broadSwing 4 [broadSwing] | 498 | 0 | 20 |
| 23756 | 1143 | fighting | 1 | walk/walk 5 | 100 | broadSwing 10 [broadSwing] | 498 | 0 | 20 |
| 24034 | 1166 | fighting | 1 | idle 1 | 100 | broadSwing 33 [broadSwing] | 498 | 0 | 20 |
| 24265 | 1179 | fighting | 1 | walk/walk 8 | 100 | broadSwing 46 | 498 | 0 | 20 |
| 24544 | 1188 | fighting | 1 | walk/walk 17 | 100 | broadSwing 55 | 498 | 0 | 20 |
| 24869 | 1206 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 73 | 498 | 0 | 20 |
| 25001 | 1220 | fighting | 1 | attack/attack1 23 | 100 | broadSwing 87 | 492 | 1 | 20 |
| 25323 | 1232 | fighting | 1 | attack/attack2 | 100 | walk 2 | 492 | 1 | 20 |
| 25503 | 1243 | fighting | 1 | attack/attack2 11 | 100 | idle 6 | 492 | 1 | 20 |
| 26388 | 1257 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 486 | 2 | 20 |
| 26733 | 1274 | fighting | 1 | attack/attack3 5 | 100 | idle 4 | 486 | 2 | 20 |
| 26751 | 1277 | fighting | 1 | attack/attack3 8 | 100 | idle 7 | 486 | 2 | 20 |
| 27006 | 1293 | fighting | 1 | attack/attack3 24 | 100 | idle 23 | 486 | 2 | 20 |
| 27259 | 1308 | fighting | 1 | attack/attack3 39 | 100 | hit 14 | 478 | 3 | 20 |
| 27698 | 1322 | fighting | 1 | attack/attack4 12 | 100 | idle 12 | 478 | 3 | 20 |
| 27756 | 1325 | fighting | 1 | attack/attack4 15 | 100 | idle 15 | 478 | 3 | 20 |
| 28010 | 1337 | fighting | 1 | attack/attack4 27 | 100 | idle 27 | 478 | 3 | 20 |
| 28257 | 1355 | fighting | 1 | attack/attack4 45 | 100 | knockdown 9 | 464 | 4 | 20 |
| 28506 | 1370 | fighting | 1 | attack/attack4 60 | 100 | knockdown 24 | 464 | 4 | 20 |
| 28752 | 1385 | fighting | 1 | attack/attack4 75 | 100 | knockdown 39 | 464 | 4 | 20 |
| 29373 | 1389 | fighting | 1 | idle 3 | 100 | getup 3 | 464 | 4 | 20 |
| 29511 | 1398 | fighting | 1 | idle 12 | 100 | getup 12 | 464 | 4 | 20 |
| 29759 | 1413 | fighting | 1 | idle 27 | 100 | getup 27 | 464 | 4 | 20 |
| 30134 | 1423 | fighting | 1 | idle 37 | 100 | walk 2 | 464 | 4 | 20 |
| 30251 | 1430 | fighting | 1 | idle 44 | 100 | idle 5 | 464 | 4 | 20 |
| 30505 | 1445 | fighting | 1 | idle 59 | 100 | idle 20 | 464 | 4 | 20 |
| 30752 | 1460 | fighting | 1 | idle 74 | 100 | idle 35 | 464 | 4 | 20 |
| 31154 | 1472 | fighting | 1 | walk/walk 1 | 100 | broadSwing 4 [broadSwing] | 464 | 4 | 20 |
| 31263 | 1477 | fighting | 1 | walk/walk 6 | 100 | broadSwing 9 [broadSwing] | 464 | 4 | 20 |
| 31510 | 1491 | fighting | 1 | walk/walk 20 | 100 | broadSwing 23 [broadSwing] | 464 | 4 | 20 |
| 31751 | 1507 | fighting | 1 | walk/walk 9 | 100 | broadSwing 39 [broadSwing] | 464 | 4 | 20 |
| 32192 | 1522 | fighting | 1 | walk/walk 8 | 100 | broadSwing 54 | 464 | 4 | 20 |
| 32251 | 1526 | fighting | 1 | walk/walk 12 | 100 | broadSwing 58 | 464 | 0 | 20 |
| 32646 | 1533 | fighting | 1 | attack/attack1 1 | 100 | broadSwing 65 | 464 | 0 | 20 |
| 32751 | 1541 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 73 | 464 | 0 | 20 |
| 33011 | 1556 | fighting | 1 | attack/attack1 24 | 100 | broadSwing 88 | 458 | 1 | 20 |
| 33391 | 1567 | fighting | 1 | attack/attack2 | 100 | walk 2 | 458 | 1 | 20 |
| 33515 | 1575 | fighting | 1 | attack/attack2 8 | 100 | walk 10 | 458 | 1 | 20 |
| 34227 | 1593 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 452 | 2 | 20 |
| 34251 | 1595 | fighting | 1 | attack/attack2 28 | 100 | hit 6 | 452 | 2 | 20 |
| 34504 | 1610 | fighting | 1 | attack/attack3 6 | 100 | idle 2 | 452 | 2 | 20 |
| 34755 | 1625 | fighting | 1 | attack/attack3 21 | 100 | idle 17 | 452 | 2 | 20 |
| 35042 | 1631 | fighting | 1 | attack/attack3 27 | 100 | hit 2 | 444 | 3 | 20 |
| 35277 | 1646 | fighting | 1 | attack/attack4 1 | 100 | walk | 444 | 3 | 20 |
| 35706 | 1657 | fighting | 1 | attack/attack4 12 | 100 | idle 9 | 444 | 3 | 20 |
| 35756 | 1661 | fighting | 1 | attack/attack4 16 | 100 | idle 13 | 444 | 3 | 20 |
| 36006 | 1676 | fighting | 1 | attack/attack4 31 | 100 | idle 28 | 444 | 3 | 20 |
| 36251 | 1691 | fighting | 1 | attack/attack4 46 | 100 | knockdown 10 | 430 | 4 | 20 |
| 36508 | 1706 | fighting | 1 | attack/attack4 61 | 100 | knockdown 25 | 430 | 4 | 20 |
| 37276 | 1723 | fighting | 1 | idle 2 | 100 | getup 2 | 430 | 4 | 20 |
| 37510 | 1737 | fighting | 1 | idle 16 | 100 | getup 16 | 430 | 4 | 20 |
| 37761 | 1753 | fighting | 1 | idle 32 | 100 | getup 32 | 430 | 4 | 20 |
| 38033 | 1757 | fighting | 1 | idle 36 | 100 | walk 1 | 430 | 4 | 20 |
| 38259 | 1770 | fighting | 1 | idle 49 | 100 | idle 9 | 430 | 4 | 20 |
| 38508 | 1785 | fighting | 1 | idle 64 | 100 | idle 24 | 430 | 4 | 20 |
| 38752 | 1800 | fighting | 1 | idle 79 | 100 | idle 39 | 430 | 4 | 20 |
| 39145 | 1805 | fighting | 1 | idle 84 | 100 | guard 1 [guard] | 430 | 4 | 20 |
| 39251 | 1813 | fighting | 1 | idle 92 | 100 | guard 9 [guard] | 430 | 4 | 20 |
| 39502 | 1828 | fighting | 1 | idle 107 | 100 | guard 24 [guard] | 430 | 4 | 20 |
| 39766 | 1843 | fighting | 1 | idle 122 | 100 | guard 39 [guard] | 430 | 4 | 20 |
| 40008 | 1847 | fighting | 1 | idle 126 | 100 | guard 43 [guard] | 430 | 4 | 20 |
| 40251 | 1862 | fighting | 1 | idle 141 | 100 | idle | 430 | 0 | 20 |
| 40511 | 1877 | fighting | 1 | idle 156 | 100 | idle 15 | 430 | 0 | 20 |
| 40842 | 1884 | fighting | 1 | idle 163 | 100 | broadSwing 2 [broadSwing] | 430 | 0 | 20 |
| 41016 | 1894 | fighting | 1 | walk/walk 5 | 100 | broadSwing 12 [broadSwing] | 430 | 0 | 20 |
| 41252 | 1909 | fighting | 1 | walk/walk 20 | 100 | broadSwing 27 [broadSwing] | 430 | 0 | 20 |
| 41506 | 1924 | fighting | 1 | walk/walk 35 | 100 | broadSwing 42 [broadSwing] | 430 | 0 | 20 |
| 41920 | 1935 | fighting | 1 | walk/walk 46 | 100 | broadSwing 53 | 430 | 0 | 20 |
| 42004 | 1941 | fighting | 1 | walk/walk 52 | 100 | broadSwing 59 | 430 | 0 | 20 |
| 42351 | 1950 | fighting | 1 | attack/attack1 3 | 100 | broadSwing 68 | 430 | 0 | 20 |
| 42503 | 1959 | fighting | 1 | attack/attack1 12 | 100 | broadSwing 77 | 430 | 0 | 20 |
| 42754 | 1974 | fighting | 1 | attack/attack1 27 | 100 | broadSwing 92 | 424 | 1 | 20 |
| 43075 | 1980 | fighting | 1 | attack/attack1 33 | 100 | walk 1 | 424 | 1 | 20 |
| 43256 | 1991 | fighting | 1 | attack/attack2 9 | 100 | walk 12 | 424 | 1 | 20 |
| 44178 | 2006 | fighting | 1 | attack/attack2 24 | 100 | hit 2 | 418 | 2 | 20 |
| 44259 | 2014 | fighting | 1 | attack/attack2 32 | 100 | hit 10 | 418 | 2 | 20 |
| 44635 | 2023 | fighting | 1 | attack/attack3 4 | 100 | idle | 418 | 2 | 20 |
| 44759 | 2031 | fighting | 1 | attack/attack3 12 | 100 | idle 8 | 418 | 2 | 20 |
| 45026 | 2047 | fighting | 1 | attack/attack3 28 | 100 | hit 3 | 410 | 3 | 20 |
| 45251 | 2061 | fighting | 1 | attack/attack4 1 | 100 | walk | 410 | 3 | 20 |
| 45640 | 2072 | fighting | 1 | attack/attack4 12 | 100 | idle 9 | 410 | 3 | 20 |
| 45762 | 2079 | fighting | 1 | attack/attack4 19 | 100 | idle 16 | 410 | 3 | 20 |
| 46013 | 2094 | fighting | 1 | attack/attack4 34 | 100 | idle 31 | 410 | 3 | 20 |
| 46262 | 2109 | fighting | 1 | attack/attack4 49 | 100 | knockdown 13 | 396 | 4 | 20 |
| 46516 | 2124 | fighting | 1 | attack/attack4 64 | 100 | knockdown 28 | 396 | 4 | 20 |
| 47173 | 2137 | fighting | 1 | idle 1 | 100 | getup 1 | 396 | 4 | 20 |
| 47251 | 2141 | fighting | 1 | idle 5 | 100 | getup 5 | 396 | 4 | 20 |
| 47501 | 2158 | fighting | 1 | idle 22 | 100 | getup 22 | 396 | 4 | 20 |
| 47955 | 2173 | fighting | 1 | idle 37 | 100 | walk 2 | 396 | 4 | 20 |
| 48001 | 2177 | fighting | 1 | idle 41 | 100 | idle 1 | 396 | 4 | 20 |
| 48263 | 2192 | fighting | 1 | idle 56 | 100 | idle 16 | 396 | 4 | 20 |
| 48501 | 2207 | fighting | 1 | idle 71 | 100 | idle 31 | 396 | 4 | 20 |
| 48949 | 2222 | fighting | 1 | idle 86 | 100 | guard 3 [guard] | 396 | 4 | 20 |
| 49009 | 2226 | fighting | 1 | idle 90 | 100 | guard 7 [guard] | 396 | 4 | 20 |
| 49253 | 2241 | fighting | 1 | idle 105 | 100 | guard 22 [guard] | 396 | 4 | 20 |
| 49502 | 2256 | fighting | 1 | idle 120 | 100 | guard 37 [guard] | 396 | 4 | 20 |
| 49801 | 2261 | fighting | 1 | idle 125 | 100 | guard 42 [guard] | 396 | 4 | 20 |
| 50001 | 2274 | fighting | 1 | idle 138 | 100 | guard 55 [guard] | 396 | 4 | 20 |
| 50253 | 2289 | fighting | 1 | idle 153 | 100 | idle 12 | 396 | 0 | 20 |
| 50567 | 2297 | fighting | 1 | idle 161 | 100 | broadSwing 3 [broadSwing] | 396 | 0 | 20 |
| 50763 | 2308 | fighting | 1 | walk/walk 10 | 100 | broadSwing 14 [broadSwing] | 396 | 0 | 20 |
| 51012 | 2323 | fighting | 1 | walk/walk 25 | 100 | broadSwing 29 [broadSwing] | 396 | 0 | 20 |
| 51262 | 2338 | fighting | 1 | walk/walk 40 | 100 | broadSwing 44 | 396 | 0 | 20 |
| 51598 | 2348 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 396 | 0 | 20 |
| 51945 | 2357 | fighting | 1 | attack/attack1 2 | 100 | broadSwing 63 | 396 | 0 | 20 |
| 52025 | 2363 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 69 | 396 | 0 | 20 |
| 52276 | 2378 | fighting | 1 | attack/attack1 23 | 100 | broadSwing 84 | 390 | 1 | 20 |
| 52743 | 2393 | fighting | 1 | attack/attack2 3 | 100 | walk 2 | 390 | 1 | 20 |
| 53027 | 2411 | fighting | 1 | attack/attack2 21 | 100 | idle 7 | 390 | 1 | 20 |
| 53539 | 2417 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 384 | 2 | 20 |
| 53756 | 2430 | fighting | 1 | attack/attack3 3 | 100 | walk 1 | 384 | 2 | 20 |
| 54025 | 2447 | fighting | 1 | attack/attack3 20 | 100 | idle 16 | 384 | 2 | 20 |
| 54276 | 2462 | fighting | 1 | attack/attack3 35 | 100 | hit 10 | 376 | 3 | 20 |
| 54501 | 2475 | fighting | 1 | attack/attack4 7 | 100 | idle 4 | 376 | 3 | 20 |
| 54778 | 2482 | fighting | 1 | attack/attack4 14 | 100 | idle 11 | 376 | 3 | 20 |
| 55012 | 2503 | fighting | 1 | attack/attack4 35 | 100 | idle 32 | 376 | 3 | 20 |
| 55260 | 2520 | fighting | 1 | attack/attack4 52 | 100 | knockdown 16 | 362 | 4 | 20 |
| 55511 | 2535 | fighting | 1 | attack/attack4 67 | 100 | knockdown 31 | 362 | 4 | 20 |
| 56124 | 2546 | fighting | 1 | idle 2 | 100 | getup 2 | 362 | 4 | 20 |
| 56251 | 2554 | fighting | 1 | idle 10 | 100 | getup 10 | 362 | 4 | 20 |
| 56515 | 2569 | fighting | 1 | idle 25 | 100 | getup 25 | 362 | 4 | 20 |
| 56873 | 2580 | fighting | 1 | idle 36 | 100 | walk 1 | 362 | 4 | 20 |
| 57016 | 2588 | fighting | 1 | idle 44 | 100 | idle 4 | 362 | 4 | 20 |
| 57261 | 2603 | fighting | 1 | idle 59 | 100 | idle 19 | 362 | 4 | 20 |
| 57502 | 2618 | fighting | 1 | idle 74 | 100 | idle 34 | 362 | 4 | 20 |
| 57818 | 2629 | fighting | 1 | walk/walk 2 | 100 | broadSwing 7 [broadSwing] | 362 | 4 | 20 |
| 58010 | 2646 | fighting | 1 | walk/walk 19 | 100 | broadSwing 24 [broadSwing] | 362 | 4 | 20 |
| 58275 | 2664 | fighting | 1 | walk/walk 37 | 100 | broadSwing 42 [broadSwing] | 362 | 4 | 20 |
| 58659 | 2676 | fighting | 1 | walk/walk 49 | 100 | broadSwing 54 | 362 | 4 | 20 |
| 58760 | 2681 | fighting | 1 | idle 2 | 100 | broadSwing 59 | 362 | 4 | 20 |
| 59024 | 2692 | fighting | 1 | attack/attack1 10 | 100 | broadSwing 70 | 362 | 0 | 20 |
| 59260 | 2711 | fighting | 2 | attack/attack1 29 | 100 | broadSwing 89 | 356 | 1 | 20 (muted) |
| 59649 | 2719 | fighting | 2 | attack/attack2 2 | 100 | phaseShift | 356 | 1 | 20 (muted) |
| 59759 | 2727 | fighting | 2 | attack/attack2 10 | 100 | phaseShift 8 | 356 | 1 | 20 |
| 60136 | 2744 | fighting | 2 | attack/attack2 27 | 100 | phaseShift 25 | 350 | 2 | 20 |
| 60428 | 2758 | fighting | 2 | attack/attack3 4 | 100 | walk 4 | 350 | 2 | 20 |
| 60524 | 2771 | fighting | 2 | attack/attack3 17 | 100 | idle 5 | 350 | 2 | 20 |
| 60781 | 2780 | fighting | 2 | attack/attack3 26 | 100 | guard 4 [guard] | 342 | 3 | 20 |
| 61002 | 2801 | fighting | 2 | attack/attack4 6 | 100 | guard 25 [guard] | 342 | 3 | 20 |
| 61254 | 2810 | fighting | 2 | attack/attack4 15 | 100 | guard 34 [guard] | 342 | 3 | 20 |
| 61553 | 2822 | fighting | 2 | attack/attack4 27 | 100 | guard 46 [guard] | 342 | 3 | 20 |
| 61824 | 2838 | fighting | 2 | attack/attack4 43 | 100 | knockdown 7 | 328 | 4 | 20 |
| 62002 | 2860 | fighting | 2 | attack/attack4 65 | 100 | knockdown 29 | 328 | 4 | 20 |
| 62569 | 2873 | fighting | 2 | idle 2 | 100 | getup 2 | 328 | 4 | 20 |
| 62762 | 2884 | fighting | 2 | idle 13 | 100 | getup 13 | 328 | 4 | 20 |
| 63009 | 2899 | fighting | 2 | idle 28 | 100 | getup 28 | 328 | 4 | 20 |
| 63324 | 2909 | fighting | 2 | idle 38 | 100 | walk 3 | 328 | 4 | 20 |
| 63502 | 2926 | fighting | 2 | idle 55 | 100 | idle 14 | 328 | 4 | 20 |
| 63761 | 2944 | fighting | 2 | idle 73 | 100 | idle 32 | 328 | 4 | 20 |
| 64012 | 2954 | fighting | 2 | walk/walk 5 | 100 | broadSwing 8 [broadSwing] | 328 | 4 | 20 |
| 64260 | 2974 | fighting | 2 | walk/walk 25 | 100 | broadSwing 28 [broadSwing] | 328 | 4 | 20 |
| 64503 | 2989 | fighting | 2 | walk/walk 40 | 100 | broadSwing 43 [broadSwing] | 328 | 4 | 20 |
| 64799 | 3001 | fighting | 2 | walk/walk 52 | 100 | broadSwing 55 | 328 | 4 | 20 |
| 65081 | 3014 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 68 | 328 | 0 | 20 |
| 65256 | 3032 | fighting | 2 | attack/attack1 22 | 100 | broadSwing 86 | 322 | 1 | 20 |
| 65609 | 3046 | fighting | 2 | attack/attack2 1 | 100 | walk 3 | 322 | 1 | 20 |
| 65760 | 3060 | fighting | 2 | attack/attack2 15 | 100 | idle 11 | 322 | 1 | 20 |
| 66176 | 3071 | fighting | 2 | attack/attack2 26 | 100 | hit 4 | 316 | 2 | 20 |
| 66260 | 3077 | fighting | 2 | attack/attack2 32 | 100 | hit 10 | 316 | 2 | 20 |
| 66525 | 3094 | fighting | 2 | attack/attack3 12 | 100 | idle 8 | 316 | 2 | 20 |
| 66924 | 3110 | fighting | 2 | attack/attack3 28 | 100 | hit 3 | 308 | 3 | 20 |
| 67001 | 3117 | fighting | 2 | attack/attack3 35 | 100 | hit 10 | 308 | 3 | 20 |
| 67331 | 3136 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 308 | 3 | 20 |
| 67503 | 3150 | fighting | 2 | attack/attack4 27 | 100 | idle 24 | 308 | 3 | 20 |
| 67755 | 3167 | fighting | 2 | attack/attack4 44 | 100 | knockdown 8 | 294 | 4 | 20 |
| 68001 | 3182 | fighting | 2 | attack/attack4 59 | 100 | knockdown 23 | 294 | 4 | 20 |
| 68256 | 3197 | fighting | 2 | attack/attack4 74 | 100 | knockdown 38 | 294 | 4 | 20 |
| 68617 | 3201 | fighting | 2 | idle 2 | 100 | getup 2 | 294 | 4 | 20 |
| 68761 | 3210 | fighting | 2 | idle 11 | 100 | getup 11 | 294 | 4 | 20 |
| 69009 | 3225 | fighting | 2 | idle 26 | 100 | getup 26 | 294 | 4 | 20 |
| 69282 | 3235 | fighting | 2 | idle 36 | 100 | walk 1 | 294 | 4 | 20 |
| 69501 | 3254 | fighting | 2 | idle 55 | 100 | idle 15 | 294 | 4 | 20 |
| 69752 | 3270 | fighting | 2 | idle 71 | 100 | idle 31 | 294 | 4 | 20 |
| 70041 | 3278 | fighting | 2 | idle 79 | 100 | broadSwing 3 [broadSwing] | 294 | 4 | 20 |
| 70257 | 3298 | fighting | 2 | walk/walk 19 | 100 | broadSwing 23 [broadSwing] | 294 | 4 | 20 |
| 70525 | 3317 | fighting | 2 | walk/walk 38 | 100 | broadSwing 42 [broadSwing] | 294 | 4 | 20 |
| 70841 | 3329 | fighting | 2 | walk/walk 50 | 100 | broadSwing 54 | 294 | 4 | 20 |
| 71121 | 3344 | fighting | 2 | attack/attack1 8 | 100 | broadSwing 69 | 294 | 0 | 20 |
| 71251 | 3357 | fighting | 2 | attack/attack1 21 | 100 | broadSwing 82 | 288 | 1 | 20 |
| 71610 | 3374 | fighting | 2 | attack/attack2 3 | 100 | walk 2 | 288 | 1 | 20 |
| 71758 | 3387 | fighting | 2 | attack/attack2 16 | 100 | idle 7 | 288 | 1 | 20 |
| 72185 | 3398 | fighting | 2 | attack/attack2 27 | 100 | hit 5 | 282 | 2 | 20 |
| 72258 | 3403 | fighting | 2 | attack/attack2 32 | 100 | hit 10 | 282 | 2 | 20 |
| 72525 | 3420 | fighting | 2 | attack/attack3 12 | 100 | idle 8 | 282 | 2 | 20 |
| 72897 | 3436 | fighting | 2 | attack/attack3 28 | 100 | hit 3 | 274 | 3 | 20 |
| 73009 | 3445 | fighting | 2 | attack/attack3 37 | 100 | hit 12 | 274 | 3 | 20 |
| 73406 | 3461 | fighting | 2 | attack/attack4 12 | 100 | idle 9 | 274 | 3 | 20 |
| 73507 | 3467 | fighting | 2 | attack/attack4 18 | 100 | idle 15 | 274 | 3 | 20 |
| 73760 | 3482 | fighting | 2 | attack/attack4 33 | 100 | idle 30 | 274 | 3 | 20 |
| 74000 | 3497 | fighting | 2 | attack/attack4 48 | 100 | knockdown 12 | 260 | 4 | 20 |
| 74260 | 3512 | fighting | 2 | attack/attack4 63 | 100 | knockdown 27 | 260 | 4 | 20 |
| 74764 | 3527 | fighting | 2 | idle 2 | 100 | getup 2 | 260 | 4 | 20 |
| 75013 | 3542 | fighting | 2 | idle 17 | 100 | getup 17 | 260 | 4 | 20 |
| 75260 | 3557 | fighting | 2 | idle 32 | 100 | getup 32 | 260 | 4 | 20 |
| 75502 | 3568 | fighting | 2 | idle 43 | 100 | idle 3 | 260 | 4 | 20 |
| 75753 | 3587 | fighting | 2 | idle 62 | 100 | idle 22 | 260 | 4 | 20 |
| 76001 | 3602 | fighting | 2 | idle 77 | 100 | idle 37 | 260 | 4 | 20 |
| 76251 | 3609 | fighting | 2 | idle 84 | 100 | guard 5 [guard] | 260 | 4 | 20 |
| 76513 | 3632 | fighting | 2 | idle 107 | 100 | guard 28 [guard] | 260 | 4 | 20 |
| 76872 | 3648 | fighting | 2 | idle 123 | 100 | guard 44 [guard] | 260 | 4 | 20 |
| 77001 | 3658 | fighting | 2 | idle 133 | 100 | guard 54 [guard] | 260 | 4 | 20 |
| 77362 | 3677 | fighting | 2 | idle 152 | 100 | broadSwing 2 [broadSwing] | 260 | 0 | 20 |
| 77514 | 3690 | fighting | 2 | walk/walk 12 | 100 | broadSwing 15 [broadSwing] | 260 | 0 | 20 |
| 77762 | 3707 | fighting | 2 | walk/walk 29 | 100 | broadSwing 32 [broadSwing] | 260 | 0 | 20 |
| 78011 | 3722 | fighting | 2 | walk/walk 44 | 100 | broadSwing 47 | 260 | 0 | 20 |
| 78462 | 3742 | fighting | 2 | attack/attack1 8 | 100 | broadSwing 67 | 260 | 0 | 20 |
| 78500 | 3745 | fighting | 2 | attack/attack1 11 | 100 | broadSwing 70 | 260 | 0 | 20 |
| 78753 | 3767 | fighting | 2 | attack/attack1 33 | 100 | broadSwing 92 | 254 | 1 | 20 |
| 79025 | 3778 | fighting | 2 | attack/attack2 9 | 100 | walk 6 | 254 | 1 | 20 |
| 79639 | 3798 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 248 | 2 | 20 |
| 79910 | 3811 | fighting | 2 | attack/attack3 5 | 100 | idle 1 | 248 | 2 | 20 |
| 80001 | 3820 | fighting | 2 | attack/attack3 14 | 100 | idle 10 | 248 | 2 | 20 |
| 80260 | 3840 | fighting | 2 | attack/attack3 34 | 100 | hit 9 | 240 | 3 | 20 |
| 80514 | 3855 | fighting | 2 | attack/attack4 8 | 100 | idle 5 | 240 | 3 | 20 |
| 80766 | 3867 | fighting | 2 | attack/attack4 20 | 100 | idle 17 | 240 | 3 | 20 |
| 81015 | 3885 | fighting | 2 | attack/attack4 38 | 100 | knockdown 2 | 226 | 4 | 20 |
| 81254 | 3900 | fighting | 2 | attack/attack4 53 | 100 | knockdown 17 | 226 | 4 | 20 |
| 81501 | 3915 | fighting | 2 | attack/attack4 68 | 100 | knockdown 32 | 226 | 4 | 20 |
| 81954 | 3926 | fighting | 2 | idle 3 | 100 | getup 3 | 226 | 4 | 20 |
| 82006 | 3930 | fighting | 2 | idle 7 | 100 | getup 7 | 226 | 4 | 20 |
| 82258 | 3945 | fighting | 2 | idle 22 | 100 | getup 22 | 226 | 4 | 20 |
| 82680 | 3961 | fighting | 2 | idle 38 | 100 | walk 3 | 226 | 4 | 20 |
| 82758 | 3969 | fighting | 2 | idle 46 | 100 | idle 6 | 226 | 4 | 20 |
| 83000 | 3990 | fighting | 2 | idle 67 | 100 | idle 27 | 226 | 4 | 20 |
| 83396 | 4007 | fighting | 2 | idle 84 | 100 | broadSwing 2 [broadSwing] | 226 | 4 | 20 |
| 83513 | 4017 | fighting | 2 | walk/walk 9 | 100 | broadSwing 12 [broadSwing] | 226 | 4 | 20 |
| 83763 | 4035 | fighting | 2 | walk/walk 27 | 100 | broadSwing 30 [broadSwing] | 226 | 4 | 20 |
| 84016 | 4050 | fighting | 2 | walk/walk 42 | 100 | broadSwing 45 | 226 | 4 | 20 |
| 84260 | 4060 | fighting | 2 | walk/walk 52 | 100 | broadSwing 55 | 226 | 4 | 20 |
| 84525 | 4077 | fighting | 2 | attack/attack1 10 | 100 | broadSwing 72 | 226 | 0 | 20 |
| 84775 | 4097 | fighting | 2 | attack/attack1 30 | 100 | broadSwing 92 | 220 | 1 | 20 |
| 85025 | 4106 | fighting | 2 | attack/attack2 4 | 100 | walk 4 | 220 | 1 | 20 |
| 85691 | 4127 | fighting | 2 | attack/attack2 25 | 100 | hit 3 | 214 | 2 | 20 |
| 85953 | 4144 | fighting | 2 | attack/attack3 5 | 100 | idle 1 | 214 | 2 | 20 |
| 86025 | 4156 | fighting | 2 | attack/attack3 17 | 100 | idle 13 | 214 | 2 | 20 |
| 86253 | 4176 | fighting | 2 | attack/attack3 37 | 100 | hit 12 | 206 | 3 | 20 |
| 86709 | 4193 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 206 | 3 | 20 |
| 86759 | 4199 | fighting | 2 | attack/attack4 19 | 100 | idle 16 | 206 | 3 | 20 |
| 87010 | 4221 | fighting | 2 | attack/attack4 41 | 100 | knockdown 5 | 192 | 4 | 20 |
| 87261 | 4236 | fighting | 2 | attack/attack4 56 | 100 | knockdown 20 | 192 | 4 | 20 |
| 87509 | 4251 | fighting | 2 | attack/attack4 71 | 100 | knockdown 35 | 192 | 4 | 20 |
| 87895 | 4258 | fighting | 2 | idle 2 | 100 | getup 2 | 192 | 4 | 20 |
| 88010 | 4266 | fighting | 2 | idle 10 | 100 | getup 10 | 192 | 4 | 20 |
| 88253 | 4281 | fighting | 2 | idle 25 | 100 | getup 25 | 192 | 4 | 20 |
| 88566 | 4293 | fighting | 2 | idle 37 | 100 | walk 2 | 192 | 4 | 20 |
| 88759 | 4308 | fighting | 2 | idle 52 | 100 | idle 12 | 192 | 4 | 20 |
| 89001 | 4326 | fighting | 2 | idle 70 | 100 | idle 30 | 192 | 4 | 20 |
| 89313 | 4338 | fighting | 2 | idle 82 | 100 | guard 4 [guard] | 192 | 4 | 20 |
| 89510 | 4353 | fighting | 2 | idle 97 | 100 | guard 19 [guard] | 192 | 4 | 20 |
| 89765 | 4371 | fighting | 2 | idle 115 | 100 | guard 37 [guard] | 192 | 4 | 20 |
| 90000 | 4382 | fighting | 2 | idle 126 | 100 | guard 48 [guard] | 192 | 4 | 20 |
| 90261 | 4401 | fighting | 2 | idle 145 | 100 | idle 9 | 192 | 0 | 20 |
| 90529 | 4411 | fighting | 2 | idle 155 | 100 | broadSwing 4 [broadSwing] | 192 | 0 | 20 |
| 90751 | 4429 | fighting | 2 | walk/walk 17 | 100 | broadSwing 22 [broadSwing] | 192 | 0 | 20 |
| 91001 | 4446 | fighting | 2 | walk/walk 34 | 100 | broadSwing 39 [broadSwing] | 192 | 0 | 20 |
| 91384 | 4461 | fighting | 2 | walk/walk 11 | 100 | broadSwing 54 | 192 | 0 | 20 |
| 91620 | 4472 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 65 | 192 | 0 | 20 |
| 91759 | 4488 | fighting | 2 | attack/attack1 20 | 100 | broadSwing 81 | 186 | 1 | 20 |
| 92150 | 4509 | fighting | 2 | attack/attack2 6 | 100 | walk 5 | 186 | 1 | 20 |
| 92259 | 4517 | fighting | 2 | attack/attack2 14 | 100 | idle 3 | 186 | 1 | 20 |
| 92838 | 4534 | fighting | 3 | attack/attack2 31 | 100 | hit 9 | 180 | 2 | 20 (muted) |
| 93276 | 4544 | fighting | 3 | attack/attack3 4 | 100 | phaseShift 2 | 180 | 2 | 20 (muted) |
| 93502 | 4574 | fighting | 3 | attack/attack3 34 | 100 | phaseShift 32 | 172 | 3 | 20 |
| 93751 | 4592 | fighting | 3 | attack/attack4 4 | 100 | idle 13 | 172 | 3 | 20 |
| 94174 | 4601 | fighting | 3 | attack/attack4 13 | 100 | spinWindup 2 [spin] | 172 | 3 | 20 |
| 94255 | 4607 | fighting | 3 | attack/attack4 19 | 100 | spinWindup 8 [spin] | 172 | 3 | 20 |
| 94504 | 4622 | fighting | 3 | attack/attack4 34 | 100 | spinWindup 23 [spin] | 172 | 3 | 20 |
| 94758 | 4632 | fighting | 3 | attack/attack4 44 | 100 | knockdown 8 | 158 | 4 | 20 |
| 95013 | 4650 | fighting | 3 | attack/attack4 62 | 100 | knockdown 26 | 158 | 4 | 20 |
| 95534 | 4666 | fighting | 3 | idle 2 | 100 | getup 2 | 158 | 4 | 20 |
| 95754 | 4680 | fighting | 3 | idle 16 | 100 | getup 16 | 158 | 4 | 20 |
| 96003 | 4695 | fighting | 3 | idle 31 | 100 | getup 31 | 158 | 4 | 20 |
| 96256 | 4704 | fighting | 3 | idle 40 | 100 | idle | 158 | 4 | 20 |
| 96501 | 4725 | fighting | 3 | idle 61 | 100 | idle 21 | 158 | 4 | 20 |
| 96754 | 4740 | fighting | 3 | idle 76 | 100 | idle 36 | 158 | 4 | 20 |
| 97059 | 4751 | fighting | 3 | walk/walk 2 | 100 | spinWindup 6 [spin] | 158 | 4 | 20 |
| 97259 | 4768 | fighting | 3 | walk/walk 19 | 100 | spinWindup 23 [spin] | 158 | 4 | 20 |
| 97508 | 4777 | fighting | 3 | walk/walk 28 | 100 | spinWindup 32 [spin] | 158 | 4 | 20 |
| 97932 | 4805 | fighting | 3 | attack/attack1 7 | 100 | spin 26 | 158 | 0 | 20 |
| 98002 | 4810 | fighting | 3 | attack/attack1 12 | 100 | spin 31 | 158 | 0 | 20 |
| 98255 | 4830 | fighting | 3 | attack/attack1 32 | 100 | spin 51 | 152 | 1 | 20 |
| 98525 | 4846 | fighting | 3 | attack/attack2 13 | 100 | spin 67 | 152 | 1 | 20 |
| 98876 | 4861 | fighting | 3 | attack/attack2 28 | 100 | spin 82 | 146 | 2 | 20 |
| 99119 | 4873 | fighting | 3 | attack/attack3 3 | 100 | walk 9 | 146 | 2 | 20 |
| 99259 | 4887 | fighting | 3 | attack/attack3 17 | 100 | idle 10 | 146 | 2 | 20 |
| 99501 | 4899 | fighting | 3 | attack/attack3 29 | 100 | guard 8 [guard] | 138 | 3 | 20 |
| 99759 | 4920 | fighting | 3 | attack/attack4 9 | 100 | guard 29 [guard] | 138 | 3 | 20 |
| 100003 | 4930 | fighting | 3 | attack/attack4 19 | 100 | guard 39 [guard] | 138 | 3 | 20 |
| 100255 | 4945 | fighting | 3 | attack/attack4 34 | 100 | guard 54 [guard] | 138 | 3 | 20 |
| 100505 | 4958 | fighting | 3 | attack/attack4 47 | 100 | knockdown 11 | 124 | 4 | 20 |
| 100753 | 4980 | fighting | 3 | attack/attack4 69 | 100 | knockdown 33 | 124 | 4 | 20 |
| 101252 | 4989 | fighting | 3 | idle 2 | 100 | getup 2 | 124 | 4 | 20 |
| 101503 | 5004 | fighting | 3 | idle 17 | 100 | getup 17 | 124 | 4 | 20 |
| 101751 | 5019 | fighting | 3 | idle 32 | 100 | getup 32 | 124 | 4 | 20 |
| 102007 | 5029 | fighting | 3 | idle 42 | 100 | idle 2 | 124 | 4 | 20 |
| 102259 | 5049 | fighting | 3 | idle 62 | 100 | idle 22 | 124 | 4 | 20 |
| 102501 | 5064 | fighting | 3 | idle 77 | 100 | idle 37 | 124 | 4 | 20 |
| 102775 | 5075 | fighting | 3 | walk/walk 1 | 100 | spinWindup 5 [spin] | 124 | 4 | 20 |
| 103152 | 5097 | fighting | 3 | walk/walk 23 | 100 | spinWindup 27 [spin] | 124 | 4 | 20 |
| 103257 | 5105 | fighting | 3 | walk/walk 31 | 100 | spin 1 | 124 | 4 | 20 |
| 103651 | 5128 | fighting | 3 | attack/attack1 6 | 100 | spin 24 | 124 | 0 | 20 |
| 103759 | 5136 | fighting | 3 | attack/attack1 14 | 100 | spin 32 | 124 | 0 | 20 |
| 104001 | 5154 | fighting | 3 | attack/attack1 32 | 100 | spin 50 | 118 | 1 | 20 |
| 104253 | 5169 | fighting | 3 | attack/attack2 12 | 100 | spin 65 | 118 | 1 | 20 |
| 104621 | 5186 | fighting | 3 | attack/attack2 29 | 100 | spin 82 | 112 | 2 | 20 |
| 104898 | 5191 | fighting | 3 | attack/attack2 34 | 100 | walk 2 | 112 | 2 | 20 |
| 105025 | 5204 | fighting | 3 | attack/attack3 10 | 100 | idle 3 | 112 | 2 | 20 |
| 105281 | 5213 | fighting | 3 | attack/attack3 19 | 100 | guard 2 [guard] | 112 | 2 | 20 |
| 105501 | 5232 | fighting | 3 | attack/attack3 38 | 100 | guard 21 [guard] | 112 | 0 | 20 |
| 105755 | 5248 | fighting | 3 | attack/attack3 54 | 100 | guard 37 [guard] | 112 | 0 | 20 |
| 106113 | 5254 | fighting | 3 | idle 2 | 100 | guard 43 [guard] | 112 | 0 | 20 |
| 106261 | 5263 | fighting | 3 | idle 11 | 100 | guard 52 [guard] | 112 | 0 | 20 |
| 106503 | 5271 | fighting | 3 | idle 19 | 100 | idle 2 | 112 | 0 | 20 |
| 106800 | 5285 | fighting | 3 | idle 33 | 100 | broadSwing 3 [broadSwing] | 112 | 0 | 20 |
| 107025 | 5309 | fighting | 3 | walk/walk 23 | 100 | broadSwing 27 [broadSwing] | 112 | 0 | 20 |
| 107250 | 5323 | fighting | 3 | walk/walk 37 | 100 | broadSwing 41 [broadSwing] | 112 | 0 | 20 |
| 107606 | 5335 | fighting | 3 | walk/walk 49 | 100 | broadSwing 53 | 112 | 0 | 20 |
| 107932 | 5355 | fighting | 3 | attack/attack1 13 | 100 | broadSwing 73 | 112 | 0 | 20 |
| 108026 | 5366 | fighting | 3 | attack/attack1 24 | 100 | broadSwing 84 | 106 | 1 | 20 |
| 108411 | 5381 | fighting | 3 | attack/attack2 4 | 100 | walk 2 | 106 | 1 | 20 |
| 108502 | 5390 | fighting | 3 | attack/attack2 13 | 100 | walk 11 | 106 | 1 | 20 |
| 109133 | 5403 | fighting | 3 | attack/attack2 26 | 100 | hit 4 | 100 | 2 | 20 |
| 109394 | 5419 | fighting | 3 | attack/attack3 5 | 100 | idle 2 | 100 | 2 | 20 |
| 109510 | 5434 | fighting | 3 | attack/attack3 20 | 100 | idle 17 | 100 | 2 | 20 |
| 109759 | 5452 | fighting | 3 | attack/attack3 38 | 100 | hit 13 | 92 | 3 | 20 |
| 110152 | 5468 | fighting | 3 | attack/attack4 13 | 100 | idle 10 | 92 | 3 | 20 |
| 110256 | 5477 | fighting | 3 | attack/attack4 22 | 100 | idle 19 | 92 | 3 | 20 |
| 110509 | 5497 | fighting | 3 | attack/attack4 42 | 100 | knockdown 6 | 78 | 4 | 20 |
| 110760 | 5512 | fighting | 3 | attack/attack4 57 | 100 | knockdown 21 | 78 | 4 | 20 |
| 111002 | 5527 | fighting | 3 | attack/attack4 72 | 100 | knockdown 36 | 78 | 4 | 20 |
| 111444 | 5533 | fighting | 3 | idle 2 | 100 | getup 2 | 78 | 4 | 20 |
| 111501 | 5537 | fighting | 3 | idle 6 | 100 | getup 6 | 78 | 4 | 20 |
| 111752 | 5552 | fighting | 3 | idle 21 | 100 | getup 21 | 78 | 4 | 20 |
| 112174 | 5568 | fighting | 3 | idle 37 | 100 | walk 2 | 78 | 4 | 20 |
| 112251 | 5576 | fighting | 3 | idle 45 | 100 | idle 5 | 78 | 4 | 20 |
| 112508 | 5597 | fighting | 3 | idle 66 | 100 | idle 26 | 78 | 4 | 20 |
| 112944 | 5615 | fighting | 3 | idle 84 | 100 | broadSwing 3 [broadSwing] | 78 | 4 | 20 |
| 113001 | 5620 | fighting | 3 | walk/walk 4 | 100 | broadSwing 8 [broadSwing] | 78 | 4 | 20 |
| 113250 | 5642 | fighting | 3 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 78 | 4 | 20 |
| 113525 | 5659 | fighting | 3 | walk/walk 43 | 100 | broadSwing 47 | 78 | 4 | 20 |
| 113783 | 5665 | fighting | 3 | walk/walk 49 | 100 | broadSwing 53 | 78 | 4 | 20 |
| 114136 | 5683 | fighting | 3 | attack/attack1 5 | 100 | broadSwing 71 | 78 | 0 | 20 |
| 114251 | 5697 | fighting | 3 | attack/attack1 19 | 100 | broadSwing 85 | 78 | 0 | 20 |
| 114560 | 5715 | fighting | 3 | attack/attack2 2 | 100 | walk 6 | 72 | 1 | 20 |
| 114752 | 5730 | fighting | 3 | attack/attack2 17 | 100 | idle 10 | 72 | 1 | 20 |
| 115185 | 5745 | fighting | 3 | attack/attack2 32 | 100 | hit 10 | 66 | 2 | 20 |
| 115276 | 5756 | fighting | 3 | attack/attack3 6 | 100 | idle 3 | 66 | 2 | 20 |
| 115706 | 5777 | fighting | 3 | attack/attack3 27 | 100 | hit 2 | 58 | 3 | 20 |
| 115766 | 5781 | fighting | 3 | attack/attack3 31 | 100 | hit 6 | 58 | 3 | 20 |
| 116002 | 5796 | fighting | 3 | attack/attack4 5 | 100 | idle 2 | 58 | 3 | 20 |
| 116276 | 5804 | fighting | 3 | attack/attack4 13 | 100 | idle 10 | 58 | 3 | 20 |
| 116505 | 5825 | fighting | 3 | attack/attack4 34 | 100 | idle 31 | 58 | 3 | 20 |
| 116750 | 5841 | fighting | 3 | attack/attack4 50 | 100 | knockdown 14 | 44 | 4 | 20 |
| 117000 | 5856 | fighting | 3 | attack/attack4 65 | 100 | knockdown 29 | 44 | 4 | 20 |
| 117532 | 5869 | fighting | 3 | idle 2 | 100 | getup 2 | 44 | 4 | 20 |
| 117764 | 5882 | fighting | 3 | idle 15 | 100 | getup 15 | 44 | 4 | 20 |
| 118015 | 5897 | fighting | 3 | idle 30 | 100 | getup 30 | 44 | 4 | 20 |
| 118294 | 5903 | fighting | 3 | idle 36 | 100 | walk 1 | 44 | 4 | 20 |
| 118507 | 5916 | fighting | 3 | idle 49 | 100 | idle 9 | 44 | 4 | 20 |
| 118753 | 5931 | fighting | 3 | idle 64 | 100 | idle 24 | 44 | 4 | 20 |
| 119180 | 5948 | fighting | 3 | idle 81 | 100 | spinWindup 2 [spin] | 44 | 4 | 20 |
| 119253 | 5956 | fighting | 3 | walk/walk 7 | 100 | spinWindup 10 [spin] | 44 | 4 | 20 |
| 119621 | 5977 | fighting | 3 | walk/walk 28 | 100 | spinWindup 31 [spin] | 44 | 4 | 20 |
| 119759 | 5988 | fighting | 3 | walk/walk 39 | 100 | spin 8 | 44 | 4 | 20 |
| 120148 | 6006 | fighting | 3 | attack/attack1 2 | 100 | spin 26 | 44 | 4 | 20 |
| 120255 | 6017 | fighting | 3 | attack/attack1 13 | 100 | spin 37 | 44 | 0 | 20 |
| 120526 | 6038 | fighting | 3 | attack/attack1 34 | 100 | spin 58 | 38 | 1 | 20 |
| 120760 | 6051 | fighting | 3 | attack/attack2 12 | 100 | spin 71 | 38 | 1 | 20 |
| 121338 | 6068 | fighting | 3 | attack/attack2 29 | 100 | walk 3 | 32 | 2 | 20 |
| 121501 | 6077 | fighting | 3 | attack/attack3 1 | 100 | walk 12 | 32 | 2 | 20 |
| 121753 | 6092 | fighting | 3 | attack/attack3 16 | 100 | idle 14 | 32 | 2 | 20 |
| 122109 | 6104 | fighting | 3 | attack/attack3 28 | 100 | guard 4 [guard] | 24 | 3 | 20 |
| 122256 | 6118 | fighting | 3 | attack/attack4 1 | 100 | guard 18 [guard] | 24 | 3 | 20 |
| 122511 | 6130 | fighting | 3 | attack/attack4 13 | 100 | guard 30 [guard] | 24 | 3 | 20 |
| 122832 | 6144 | fighting | 3 | attack/attack4 27 | 100 | guard 44 [guard] | 24 | 3 | 20 |
| 123100 | 6159 | fighting | 3 | attack/attack4 42 | 100 | knockdown 6 | 10 | 4 | 20 |
| 123251 | 6178 | fighting | 3 | attack/attack4 61 | 100 | knockdown 25 | 10 | 4 | 20 |
| 123840 | 6195 | fighting | 3 | idle 2 | 100 | getup 2 | 10 | 4 | 20 |
| 124013 | 6205 | fighting | 3 | idle 12 | 100 | getup 12 | 10 | 4 | 20 |
| 124263 | 6221 | fighting | 3 | idle 28 | 100 | getup 28 | 10 | 4 | 20 |
| 124530 | 6230 | fighting | 3 | idle 37 | 100 | walk 2 | 10 | 4 | 20 |
| 124759 | 6249 | fighting | 3 | idle 56 | 100 | idle 16 | 10 | 4 | 20 |
| 125001 | 6266 | fighting | 3 | idle 73 | 100 | idle 33 | 10 | 4 | 20 |
| 125263 | 6275 | fighting | 3 | walk/walk 1 | 100 | broadSwing 6 [broadSwing] | 10 | 4 | 20 |
| 125506 | 6296 | fighting | 3 | walk/walk 22 | 100 | broadSwing 27 [broadSwing] | 10 | 4 | 20 |
| 125750 | 6311 | fighting | 3 | walk/walk 37 | 100 | broadSwing 42 [broadSwing] | 10 | 4 | 20 |
| 126112 | 6323 | fighting | 3 | walk/walk 49 | 100 | broadSwing 54 | 10 | 4 | 20 |
| 126434 | 6342 | fighting | 3 | attack/attack1 9 | 100 | broadSwing 73 | 10 | 0 | 20 |
| 126528 | 6353 | fighting | 3 | attack/attack1 20 | 100 | broadSwing 84 | 4 | 1 | 20 |
| 126868 | 6371 | fighting | 3 | attack/attack2 3 | 100 | walk 5 | 4 | 1 | 20 |
| 127026 | 6385 | fighting | 3 | attack/attack2 17 | 100 | idle 8 | 4 | 1 | 20 |
| 127301 | 6390 | fighting | 3 | idle | 100 | defeat 5 | 0 | 2 | 20 |
| 127508 | 6390 | fighting | 3 | idle | 100 | defeat 11 | 0 | 2 | 20 |
| 127906 | 6390 | result | 3 | victory/victory 2 | 100 | defeat 36 | 0 | 2 | 20 |
| 128005 | 6390 | result | 3 | victory/victory 15 | 100 | defeat 49 | 0 | 2 | 20 |
| 128260 | 6390 | result | 3 | victory/victory 33 | 100 | defeat 67 | 0 | 2 | 20 |
| 128726 | 3 | fighting | 1 | idle 3 | 100 | walk 2 | 600 | 0 | 20 |
| 128751 | 5 | fighting | 1 | idle 5 | 100 | walk 4 | 600 | 0 | 20 |
| 129004 | 20 | fighting | 1 | idle 20 | 100 | walk 19 | 600 | 0 | 20 |

> Video playback note: raw wall 129 s vs simulated 106.57 s; the MP4 is time-compressed by factor 1.21 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
>
> Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video 1.577 s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.
