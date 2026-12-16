# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T20:31:44.473Z at 1280×720, Chrome (real keyboard events).
Wall 119.5 s · simulated 105.72 s across 1 scene(s) at 60 Hz · rows 452

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 3 | 5 | Enter: full real-key duel starts |
| 1197 | 38 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 1575 | 44 | M toggles sound back ON (audio.muted=false) |
| 1610 | 45 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1616 | 45 | first rush warning seen (tick 44) |
| 9342 | 396 | first guard warning seen (tick 393) |
| 10619 | 474 | first broadSwing warning seen (tick 472) |
| 52460 | 2761 | phase 2 seen (HP 356/600, musicPhase 2) |
| 52816 | 2773 | phase 2 mute check: M → muted=true |
| 53127 | 2792 | phase 2 mute check: M → muted=false |
| 86116 | 4596 | phase 3 seen (HP 180/600, musicPhase 3) |
| 86587 | 4618 | phase 3 mute check: M → muted=true |
| 86906 | 4656 | phase 3 mute check: M → muted=false |
| 94475 | 5072 | first spin warning seen (tick 5067) |
| 118509 | 6337 | playthrough ended in mode=result (sim tick 6337, HP Guan Yu 86, Lü Bu 0) |
| 119261 | 7 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 255 | 14 | fighting | 1 | idle 14 | 100 | walk 13 | 600 | 0 | 1 (muted) |
| 506 | 22 | fighting | 1 | idle 22 | 100 | walk 21 | 600 | 0 | 1 (muted) |
| 757 | 30 | fighting | 1 | idle 30 | 100 | walk 29 | 600 | 0 | 2 (muted) |
| 1195 | 38 | fighting | 1 | idle 38 | 100 | walk 37 | 600 | 0 | 2 (muted) |
| 1255 | 40 | fighting | 1 | idle 40 | 100 | walk 39 | 600 | 0 | 3 |
| 1516 | 42 | fighting | 1 | idle 42 | 100 | rushWindup 1 [rush] | 600 | 0 | 4 |
| 1755 | 50 | fighting | 1 | walk/walk 4 | 100 | rushWindup 9 [rush] | 600 | 0 | 4 |
| 2004 | 58 | fighting | 1 | walk/walk 12 | 100 | rushWindup 17 [rush] | 600 | 0 | 4 |
| 2256 | 66 | fighting | 1 | walk/walk 20 | 100 | rushWindup 25 [rush] | 600 | 0 | 5 |
| 2505 | 74 | fighting | 1 | walk/walk 28 | 100 | rushWindup 33 [rush] | 600 | 0 | 5 |
| 2756 | 82 | fighting | 1 | walk/walk 5 | 100 | rushCharge 5 | 600 | 0 | 5 |
| 3002 | 89 | fighting | 1 | walk/walk 3 | 100 | rushCharge 12 | 600 | 0 | 5 |
| 3256 | 94 | fighting | 1 | walk/walk 8 | 100 | rushCharge 17 | 600 | 0 | 5 |
| 3507 | 102 | fighting | 1 | walk/walk 16 | 100 | rushCharge 25 | 600 | 0 | 6 |
| 3755 | 111 | fighting | 1 | walk/walk 6 | 100 | rushCharge 34 | 600 | 0 | 6 |
| 4006 | 125 | fighting | 1 | idle 1 | 100 | rushRecover 9 | 600 | 0 | 7 |
| 4253 | 132 | fighting | 1 | attack/attack1 5 | 100 | rushRecover 16 | 600 | 0 | 8 |
| 4506 | 155 | fighting | 1 | attack/attack1 28 | 100 | rushRecover 39 | 594 | 1 | 9 |
| 4756 | 163 | fighting | 1 | attack/attack2 1 | 100 | walk 2 | 594 | 1 | 10 |
| 5498 | 187 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 588 | 2 | 11 |
| 5798 | 203 | fighting | 1 | attack/attack3 4 | 100 | idle 3 | 588 | 2 | 12 |
| 6004 | 221 | fighting | 1 | attack/attack3 22 | 100 | idle 21 | 588 | 2 | 12 |
| 6255 | 236 | fighting | 1 | attack/attack3 37 | 100 | hit 12 | 580 | 3 | 13 |
| 6719 | 251 | fighting | 1 | attack/attack4 11 | 100 | idle 11 | 580 | 3 | 14 |
| 6752 | 256 | fighting | 1 | attack/attack4 16 | 100 | idle 16 | 580 | 3 | 14 |
| 7003 | 279 | fighting | 1 | attack/attack4 39 | 100 | knockdown 3 | 566 | 4 | 15 |
| 7254 | 296 | fighting | 1 | attack/attack4 56 | 100 | knockdown 20 | 566 | 4 | 15 |
| 7505 | 311 | fighting | 1 | attack/attack4 71 | 100 | knockdown 35 | 566 | 4 | 15 |
| 7943 | 318 | fighting | 1 | idle 2 | 100 | getup 2 | 566 | 4 | 15 |
| 8001 | 322 | fighting | 1 | idle 6 | 100 | getup 6 | 566 | 4 | 15 |
| 8254 | 339 | fighting | 1 | idle 23 | 100 | getup 23 | 566 | 4 | 15 |
| 8598 | 353 | fighting | 1 | idle 37 | 100 | idle 3 | 566 | 4 | 15 |
| 8755 | 367 | fighting | 1 | idle 51 | 100 | idle 17 | 566 | 4 | 15 |
| 9006 | 384 | fighting | 1 | idle 68 | 100 | idle 34 | 566 | 4 | 15 |
| 9340 | 396 | fighting | 1 | idle 80 | 100 | guard 4 [guard] | 566 | 4 | 16 |
| 9505 | 412 | fighting | 1 | idle 96 | 100 | guard 20 [guard] | 566 | 4 | 16 |
| 9754 | 429 | fighting | 1 | idle 113 | 100 | guard 37 [guard] | 566 | 4 | 16 |
| 10006 | 438 | fighting | 1 | idle 122 | 100 | guard 46 [guard] | 566 | 4 | 17 |
| 10255 | 459 | fighting | 1 | idle 143 | 100 | idle 9 | 566 | 0 | 17 |
| 10617 | 474 | fighting | 1 | idle 158 | 100 | broadSwing 3 [broadSwing] | 566 | 0 | 18 |
| 10751 | 484 | fighting | 1 | walk/walk 9 | 100 | broadSwing 13 [broadSwing] | 566 | 0 | 18 |
| 11006 | 504 | fighting | 1 | walk/walk 29 | 100 | broadSwing 33 [broadSwing] | 566 | 0 | 19 |
| 11254 | 518 | fighting | 1 | walk/walk 43 | 100 | broadSwing 47 | 566 | 0 | 20 |
| 11505 | 530 | fighting | 1 | idle 2 | 100 | broadSwing 59 | 566 | 0 | 20 |
| 11755 | 544 | fighting | 1 | attack/attack1 13 | 100 | broadSwing 73 | 566 | 0 | 20 |
| 12003 | 562 | fighting | 1 | attack/attack1 31 | 100 | broadSwing 91 | 560 | 1 | 20 |
| 12251 | 572 | fighting | 1 | attack/attack2 6 | 100 | walk 4 | 560 | 1 | 20 |
| 12726 | 592 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 554 | 2 | 20 |
| 13005 | 611 | fighting | 1 | attack/attack3 8 | 100 | idle 7 | 554 | 2 | 20 |
| 13251 | 624 | fighting | 1 | attack/attack3 21 | 100 | idle 20 | 554 | 2 | 20 |
| 13506 | 637 | fighting | 1 | attack/attack3 34 | 100 | hit 9 | 546 | 3 | 20 |
| 13893 | 656 | fighting | 1 | attack/attack4 12 | 100 | idle 12 | 546 | 3 | 20 |
| 14005 | 667 | fighting | 1 | attack/attack4 23 | 100 | idle 23 | 546 | 3 | 20 |
| 14256 | 686 | fighting | 1 | attack/attack4 42 | 100 | knockdown 6 | 532 | 4 | 20 |
| 14504 | 699 | fighting | 1 | attack/attack4 55 | 100 | knockdown 19 | 532 | 4 | 20 |
| 14755 | 716 | fighting | 1 | attack/attack4 72 | 100 | knockdown 36 | 532 | 4 | 20 |
| 15203 | 723 | fighting | 1 | idle 3 | 100 | getup 3 | 532 | 4 | 20 |
| 15253 | 725 | fighting | 1 | idle 5 | 100 | getup 5 | 532 | 4 | 20 |
| 15504 | 742 | fighting | 1 | idle 22 | 100 | getup 22 | 532 | 4 | 20 |
| 15869 | 758 | fighting | 1 | idle 38 | 100 | idle 4 | 532 | 4 | 20 |
| 16001 | 767 | fighting | 1 | idle 47 | 100 | idle 13 | 532 | 4 | 20 |
| 16254 | 787 | fighting | 1 | idle 67 | 100 | idle 33 | 532 | 4 | 20 |
| 16505 | 802 | fighting | 1 | idle 82 | 100 | idle 48 | 532 | 4 | 20 |
| 16756 | 812 | fighting | 1 | walk/walk 5 | 100 | broadSwing 9 [broadSwing] | 532 | 4 | 20 |
| 17006 | 832 | fighting | 1 | walk/walk 25 | 100 | broadSwing 29 [broadSwing] | 532 | 4 | 20 |
| 17251 | 845 | fighting | 1 | walk/walk 38 | 100 | broadSwing 42 [broadSwing] | 532 | 4 | 20 |
| 17591 | 857 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 532 | 4 | 20 |
| 17913 | 876 | fighting | 1 | attack/attack1 9 | 100 | broadSwing 73 | 532 | 0 | 20 |
| 18010 | 887 | fighting | 1 | attack/attack1 20 | 100 | broadSwing 84 | 526 | 1 | 20 |
| 18322 | 902 | fighting | 1 | attack/attack2 | 100 | walk 2 | 526 | 1 | 20 |
| 18503 | 916 | fighting | 1 | attack/attack2 14 | 100 | idle 9 | 526 | 1 | 20 |
| 18882 | 931 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 520 | 2 | 20 |
| 19005 | 945 | fighting | 1 | attack/attack3 6 | 100 | idle 5 | 520 | 2 | 20 |
| 19255 | 967 | fighting | 1 | attack/attack3 28 | 100 | hit 3 | 512 | 3 | 20 |
| 19504 | 982 | fighting | 1 | attack/attack4 2 | 100 | idle 2 | 512 | 3 | 20 |
| 19822 | 994 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 512 | 3 | 20 |
| 20005 | 1010 | fighting | 1 | attack/attack4 30 | 100 | idle 30 | 512 | 3 | 20 |
| 20255 | 1027 | fighting | 1 | attack/attack4 47 | 100 | knockdown 11 | 498 | 4 | 20 |
| 20504 | 1042 | fighting | 1 | attack/attack4 62 | 100 | knockdown 26 | 498 | 4 | 20 |
| 21127 | 1057 | fighting | 1 | idle 1 | 100 | getup 1 | 498 | 4 | 20 |
| 21256 | 1068 | fighting | 1 | idle 12 | 100 | getup 12 | 498 | 4 | 20 |
| 21505 | 1083 | fighting | 1 | idle 27 | 100 | getup 27 | 498 | 4 | 20 |
| 21899 | 1093 | fighting | 1 | idle 37 | 100 | idle 3 | 498 | 4 | 20 |
| 22002 | 1098 | fighting | 1 | idle 42 | 100 | idle 8 | 498 | 4 | 20 |
| 22254 | 1115 | fighting | 1 | idle 59 | 100 | idle 25 | 498 | 4 | 20 |
| 22505 | 1130 | fighting | 1 | idle 74 | 100 | idle 40 | 498 | 4 | 20 |
| 22755 | 1139 | fighting | 1 | idle 83 | 100 | guard 5 [guard] | 498 | 4 | 20 |
| 23005 | 1160 | fighting | 1 | idle 104 | 100 | guard 26 [guard] | 498 | 4 | 20 |
| 23401 | 1175 | fighting | 1 | idle 119 | 100 | guard 41 [guard] | 498 | 4 | 20 |
| 23505 | 1187 | fighting | 1 | idle 131 | 100 | guard 53 [guard] | 498 | 4 | 20 |
| 23754 | 1205 | fighting | 1 | idle 149 | 100 | idle 13 | 498 | 0 | 20 |
| 24050 | 1217 | fighting | 1 | idle 161 | 100 | broadSwing 3 [broadSwing] | 498 | 0 | 20 |
| 24253 | 1232 | fighting | 1 | walk/walk 14 | 100 | broadSwing 18 [broadSwing] | 498 | 0 | 20 |
| 24506 | 1250 | fighting | 1 | walk/walk 32 | 100 | broadSwing 36 [broadSwing] | 498 | 0 | 20 |
| 24754 | 1263 | fighting | 1 | walk/walk 45 | 100 | broadSwing 49 | 498 | 0 | 20 |
| 25171 | 1279 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 65 | 498 | 0 | 20 |
| 25255 | 1289 | fighting | 1 | attack/attack1 15 | 100 | broadSwing 75 | 498 | 0 | 20 |
| 25713 | 1313 | fighting | 1 | attack/attack2 4 | 100 | walk 2 | 492 | 1 | 20 |
| 25755 | 1319 | fighting | 1 | attack/attack2 10 | 100 | walk 8 | 492 | 1 | 20 |
| 26282 | 1336 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 486 | 2 | 20 |
| 26505 | 1351 | fighting | 1 | attack/attack3 5 | 100 | idle 4 | 486 | 2 | 20 |
| 26754 | 1366 | fighting | 1 | attack/attack3 20 | 100 | idle 19 | 486 | 2 | 20 |
| 27005 | 1381 | fighting | 1 | attack/attack3 35 | 100 | hit 10 | 478 | 3 | 20 |
| 27254 | 1396 | fighting | 1 | attack/attack4 9 | 100 | idle 9 | 478 | 3 | 20 |
| 27505 | 1408 | fighting | 1 | attack/attack4 21 | 100 | idle 21 | 478 | 3 | 20 |
| 27755 | 1426 | fighting | 1 | attack/attack4 39 | 100 | knockdown 3 | 464 | 4 | 20 |
| 28004 | 1441 | fighting | 1 | attack/attack4 54 | 100 | knockdown 18 | 464 | 4 | 20 |
| 28254 | 1455 | fighting | 1 | attack/attack4 68 | 100 | knockdown 32 | 464 | 4 | 20 |
| 28759 | 1466 | fighting | 1 | idle 3 | 100 | getup 3 | 464 | 4 | 20 |
| 29005 | 1481 | fighting | 1 | idle 18 | 100 | getup 18 | 464 | 4 | 20 |
| 29255 | 1496 | fighting | 1 | idle 33 | 100 | getup 33 | 464 | 4 | 20 |
| 29506 | 1506 | fighting | 1 | idle 43 | 100 | idle 4 | 464 | 4 | 20 |
| 29755 | 1526 | fighting | 1 | idle 63 | 100 | idle 24 | 464 | 4 | 20 |
| 30002 | 1539 | fighting | 1 | idle 76 | 100 | idle 37 | 464 | 4 | 20 |
| 30255 | 1551 | fighting | 1 | walk/walk 6 | 100 | broadSwing 10 [broadSwing] | 464 | 4 | 20 |
| 30506 | 1571 | fighting | 1 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 464 | 4 | 20 |
| 30756 | 1586 | fighting | 1 | walk/walk 41 | 100 | broadSwing 45 | 464 | 4 | 20 |
| 31005 | 1596 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 464 | 4 | 20 |
| 31272 | 1607 | fighting | 1 | attack/attack1 4 | 100 | broadSwing 66 | 464 | 0 | 20 |
| 31506 | 1630 | fighting | 1 | attack/attack1 27 | 100 | broadSwing 89 | 458 | 1 | 20 |
| 31777 | 1639 | fighting | 1 | attack/attack2 1 | 100 | walk 1 | 458 | 1 | 20 |
| 32592 | 1664 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 452 | 2 | 20 |
| 32839 | 1682 | fighting | 1 | attack/attack3 7 | 100 | idle 3 | 452 | 2 | 20 |
| 33130 | 1707 | fighting | 1 | attack/attack3 32 | 100 | hit 7 | 444 | 3 | 20 |
| 33255 | 1720 | fighting | 1 | attack/attack4 4 | 100 | idle 1 | 444 | 3 | 20 |
| 33522 | 1731 | fighting | 1 | attack/attack4 15 | 100 | idle 12 | 444 | 3 | 20 |
| 33757 | 1752 | fighting | 1 | attack/attack4 36 | 100 | knockdown | 430 | 4 | 20 |
| 34005 | 1768 | fighting | 1 | attack/attack4 52 | 100 | knockdown 16 | 430 | 4 | 20 |
| 34255 | 1783 | fighting | 1 | attack/attack4 67 | 100 | knockdown 31 | 430 | 4 | 20 |
| 34756 | 1794 | fighting | 1 | idle 2 | 100 | getup 2 | 430 | 4 | 20 |
| 35004 | 1811 | fighting | 1 | idle 19 | 100 | getup 19 | 430 | 4 | 20 |
| 35441 | 1826 | fighting | 1 | idle 34 | 100 | idle | 430 | 4 | 20 |
| 35505 | 1836 | fighting | 1 | idle 44 | 100 | idle 4 | 430 | 4 | 20 |
| 35754 | 1856 | fighting | 1 | idle 64 | 100 | idle 24 | 430 | 4 | 20 |
| 36004 | 1871 | fighting | 1 | idle 79 | 100 | idle 39 | 430 | 4 | 20 |
| 36300 | 1877 | fighting | 1 | idle 85 | 100 | guard 3 [guard] | 430 | 4 | 20 |
| 36505 | 1890 | fighting | 1 | idle 98 | 100 | guard 16 [guard] | 430 | 4 | 20 |
| 36755 | 1905 | fighting | 1 | idle 113 | 100 | guard 31 [guard] | 430 | 4 | 20 |
| 37134 | 1916 | fighting | 1 | idle 124 | 100 | guard 42 [guard] | 430 | 4 | 20 |
| 37255 | 1922 | fighting | 1 | idle 130 | 100 | guard 48 [guard] | 430 | 4 | 20 |
| 37505 | 1938 | fighting | 1 | idle 146 | 100 | idle 6 | 430 | 0 | 20 |
| 37824 | 1950 | fighting | 1 | idle 158 | 100 | broadSwing 2 [broadSwing] | 430 | 0 | 20 |
| 38005 | 1966 | fighting | 1 | walk/walk 15 | 100 | broadSwing 18 [broadSwing] | 430 | 0 | 20 |
| 38255 | 1983 | fighting | 1 | walk/walk 32 | 100 | broadSwing 35 [broadSwing] | 430 | 0 | 20 |
| 38505 | 1998 | fighting | 1 | walk/walk 47 | 100 | broadSwing 50 | 430 | 0 | 20 |
| 38755 | 2008 | fighting | 1 | walk/walk 57 | 100 | broadSwing 60 | 430 | 0 | 20 |
| 39007 | 2020 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 72 | 430 | 0 | 20 |
| 39256 | 2043 | fighting | 1 | attack/attack1 31 | 100 | broadSwing 95 | 424 | 1 | 20 |
| 39511 | 2047 | fighting | 1 | attack/attack2 | 100 | walk 2 | 424 | 1 | 20 |
| 39755 | 2062 | fighting | 1 | attack/attack2 15 | 100 | idle 12 | 424 | 1 | 20 |
| 40315 | 2074 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 418 | 2 | 20 |
| 40505 | 2094 | fighting | 1 | attack/attack3 10 | 100 | idle 6 | 418 | 2 | 20 |
| 40913 | 2114 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 410 | 3 | 20 |
| 41005 | 2122 | fighting | 1 | attack/attack3 38 | 100 | hit 13 | 410 | 3 | 20 |
| 41334 | 2138 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 410 | 3 | 20 |
| 41506 | 2154 | fighting | 1 | attack/attack4 29 | 100 | idle 26 | 410 | 3 | 20 |
| 41756 | 2171 | fighting | 1 | attack/attack4 46 | 100 | knockdown 10 | 396 | 4 | 20 |
| 42003 | 2184 | fighting | 1 | attack/attack4 59 | 100 | knockdown 23 | 396 | 4 | 20 |
| 42563 | 2201 | fighting | 1 | idle | 100 | getup | 396 | 4 | 20 |
| 42753 | 2214 | fighting | 1 | idle 13 | 100 | getup 13 | 396 | 4 | 20 |
| 43004 | 2231 | fighting | 1 | idle 30 | 100 | getup 30 | 396 | 4 | 20 |
| 43255 | 2240 | fighting | 1 | idle 39 | 100 | walk 4 | 396 | 4 | 20 |
| 43501 | 2258 | fighting | 1 | idle 57 | 100 | idle 17 | 396 | 4 | 20 |
| 43918 | 2276 | fighting | 1 | idle 75 | 100 | broadSwing [broadSwing] | 396 | 4 | 20 |
| 44006 | 2286 | fighting | 1 | walk/walk 6 | 100 | broadSwing 10 [broadSwing] | 396 | 4 | 20 |
| 44255 | 2306 | fighting | 1 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 396 | 4 | 20 |
| 44504 | 2321 | fighting | 1 | walk/walk 41 | 100 | broadSwing 45 | 396 | 4 | 20 |
| 44754 | 2331 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 396 | 4 | 20 |
| 45004 | 2345 | fighting | 1 | attack/attack1 10 | 100 | broadSwing 69 | 396 | 0 | 20 |
| 45255 | 2366 | fighting | 1 | attack/attack1 31 | 100 | broadSwing 90 | 390 | 1 | 20 |
| 45535 | 2379 | fighting | 1 | attack/attack2 9 | 100 | walk 6 | 390 | 1 | 20 |
| 45999 | 2399 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 384 | 2 | 20 |
| 46255 | 2426 | fighting | 1 | attack/attack3 19 | 100 | idle 15 | 384 | 2 | 20 |
| 46506 | 2436 | fighting | 1 | attack/attack3 29 | 100 | hit 4 | 376 | 3 | 20 |
| 46755 | 2456 | fighting | 1 | attack/attack4 8 | 100 | idle 5 | 376 | 3 | 20 |
| 47005 | 2468 | fighting | 1 | attack/attack4 20 | 100 | idle 17 | 376 | 3 | 20 |
| 47255 | 2486 | fighting | 1 | attack/attack4 38 | 100 | knockdown 2 | 362 | 4 | 20 |
| 47503 | 2499 | fighting | 1 | attack/attack4 51 | 100 | knockdown 15 | 362 | 4 | 20 |
| 47754 | 2516 | fighting | 1 | attack/attack4 68 | 100 | knockdown 32 | 362 | 4 | 20 |
| 48297 | 2527 | fighting | 1 | idle 3 | 100 | getup 3 | 362 | 4 | 20 |
| 48503 | 2538 | fighting | 1 | idle 14 | 100 | getup 14 | 362 | 4 | 20 |
| 48755 | 2555 | fighting | 1 | idle 31 | 100 | getup 31 | 362 | 4 | 20 |
| 49092 | 2561 | fighting | 1 | idle 37 | 100 | walk 2 | 362 | 4 | 20 |
| 49251 | 2570 | fighting | 1 | idle 46 | 100 | idle 6 | 362 | 4 | 20 |
| 49502 | 2585 | fighting | 1 | idle 61 | 100 | idle 21 | 362 | 4 | 20 |
| 49753 | 2600 | fighting | 1 | idle 76 | 100 | idle 36 | 362 | 4 | 20 |
| 50004 | 2614 | fighting | 1 | idle 90 | 100 | guard 13 [guard] | 362 | 4 | 20 |
| 50254 | 2632 | fighting | 1 | idle 108 | 100 | guard 31 [guard] | 362 | 4 | 20 |
| 50611 | 2644 | fighting | 1 | idle 120 | 100 | guard 43 [guard] | 362 | 4 | 20 |
| 50755 | 2658 | fighting | 1 | idle 134 | 100 | guard 57 [guard] | 362 | 4 | 20 |
| 51177 | 2677 | fighting | 1 | idle 153 | 100 | broadSwing 1 [broadSwing] | 362 | 0 | 20 |
| 51256 | 2688 | fighting | 1 | walk/walk 7 | 100 | broadSwing 12 [broadSwing] | 362 | 0 | 20 |
| 51505 | 2707 | fighting | 1 | walk/walk 26 | 100 | broadSwing 31 [broadSwing] | 362 | 0 | 20 |
| 51753 | 2720 | fighting | 1 | walk/walk 39 | 100 | broadSwing 44 | 362 | 0 | 20 |
| 52027 | 2730 | fighting | 1 | walk/walk 49 | 100 | broadSwing 54 | 362 | 0 | 20 |
| 52271 | 2742 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 362 | 0 | 20 |
| 52501 | 2764 | fighting | 2 | attack/attack1 27 | 100 | broadSwing 88 | 356 | 1 | 20 (muted) |
| 52814 | 2773 | fighting | 2 | attack/attack2 1 | 100 | phaseShift | 356 | 1 | 20 (muted) |
| 53005 | 2786 | fighting | 2 | attack/attack2 14 | 100 | phaseShift 13 | 356 | 1 | 20 |
| 53368 | 2800 | fighting | 2 | attack/attack2 28 | 100 | phaseShift 27 | 350 | 2 | 20 |
| 53615 | 2811 | fighting | 2 | attack/attack3 2 | 100 | walk 3 | 350 | 2 | 20 |
| 53756 | 2828 | fighting | 2 | attack/attack3 19 | 100 | idle 12 | 350 | 2 | 20 |
| 54001 | 2837 | fighting | 2 | attack/attack3 28 | 100 | guard 8 [guard] | 342 | 3 | 20 |
| 54254 | 2859 | fighting | 2 | attack/attack4 9 | 100 | guard 30 [guard] | 342 | 3 | 20 |
| 54654 | 2874 | fighting | 2 | attack/attack4 24 | 100 | guard 45 [guard] | 342 | 3 | 20 |
| 54919 | 2887 | fighting | 2 | attack/attack4 37 | 100 | knockdown 1 | 328 | 4 | 20 |
| 55005 | 2901 | fighting | 2 | attack/attack4 51 | 100 | knockdown 15 | 328 | 4 | 20 |
| 55254 | 2921 | fighting | 2 | attack/attack4 71 | 100 | knockdown 35 | 328 | 4 | 20 |
| 55658 | 2928 | fighting | 2 | idle 2 | 100 | getup 2 | 328 | 4 | 20 |
| 55754 | 2934 | fighting | 2 | idle 8 | 100 | getup 8 | 328 | 4 | 20 |
| 56005 | 2951 | fighting | 2 | idle 25 | 100 | getup 25 | 328 | 4 | 20 |
| 56313 | 2963 | fighting | 2 | idle 37 | 100 | walk 2 | 328 | 4 | 20 |
| 56504 | 2980 | fighting | 2 | idle 54 | 100 | idle 13 | 328 | 4 | 20 |
| 56754 | 2996 | fighting | 2 | idle 70 | 100 | idle 29 | 328 | 4 | 20 |
| 57005 | 3006 | fighting | 2 | walk/walk 1 | 100 | broadSwing 5 [broadSwing] | 328 | 4 | 20 |
| 57255 | 3026 | fighting | 2 | walk/walk 21 | 100 | broadSwing 25 [broadSwing] | 328 | 4 | 20 |
| 57505 | 3041 | fighting | 2 | walk/walk 36 | 100 | broadSwing 40 [broadSwing] | 328 | 4 | 20 |
| 57861 | 3055 | fighting | 2 | walk/walk 50 | 100 | broadSwing 54 | 328 | 4 | 20 |
| 58130 | 3069 | fighting | 2 | attack/attack1 8 | 100 | broadSwing 68 | 328 | 0 | 20 |
| 58257 | 3083 | fighting | 2 | attack/attack1 22 | 100 | broadSwing 82 | 322 | 1 | 20 |
| 58603 | 3100 | fighting | 2 | attack/attack2 4 | 100 | walk 2 | 322 | 1 | 20 |
| 58754 | 3113 | fighting | 2 | attack/attack2 17 | 100 | idle 5 | 322 | 1 | 20 |
| 59354 | 3125 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 316 | 2 | 20 |
| 59640 | 3137 | fighting | 2 | attack/attack3 4 | 100 | idle | 316 | 2 | 20 |
| 59756 | 3152 | fighting | 2 | attack/attack3 19 | 100 | idle 15 | 316 | 2 | 20 |
| 60005 | 3165 | fighting | 2 | attack/attack3 32 | 100 | hit 7 | 308 | 3 | 20 |
| 60372 | 3188 | fighting | 2 | attack/attack4 14 | 100 | idle 11 | 308 | 3 | 20 |
| 60505 | 3200 | fighting | 2 | attack/attack4 26 | 100 | idle 23 | 308 | 3 | 20 |
| 60755 | 3217 | fighting | 2 | attack/attack4 43 | 100 | knockdown 7 | 294 | 4 | 20 |
| 61003 | 3230 | fighting | 2 | attack/attack4 56 | 100 | knockdown 20 | 294 | 4 | 20 |
| 61255 | 3247 | fighting | 2 | attack/attack4 73 | 100 | knockdown 37 | 294 | 4 | 20 |
| 61667 | 3253 | fighting | 2 | idle 3 | 100 | getup 3 | 294 | 4 | 20 |
| 61755 | 3260 | fighting | 2 | idle 10 | 100 | getup 10 | 294 | 4 | 20 |
| 62001 | 3273 | fighting | 2 | idle 23 | 100 | getup 23 | 294 | 4 | 20 |
| 62410 | 3286 | fighting | 2 | idle 36 | 100 | walk 1 | 294 | 4 | 20 |
| 62505 | 3294 | fighting | 2 | idle 44 | 100 | idle 4 | 294 | 4 | 20 |
| 62755 | 3309 | fighting | 2 | idle 59 | 100 | idle 19 | 294 | 4 | 20 |
| 63002 | 3322 | fighting | 2 | idle 72 | 100 | idle 32 | 294 | 4 | 20 |
| 63254 | 3334 | fighting | 2 | walk/walk 5 | 100 | broadSwing 8 [broadSwing] | 294 | 4 | 20 |
| 63505 | 3354 | fighting | 2 | walk/walk 25 | 100 | broadSwing 28 [broadSwing] | 294 | 4 | 20 |
| 63754 | 3369 | fighting | 2 | walk/walk 40 | 100 | broadSwing 43 [broadSwing] | 294 | 4 | 20 |
| 64090 | 3381 | fighting | 2 | walk/walk 52 | 100 | broadSwing 55 | 294 | 4 | 20 |
| 64356 | 3392 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 66 | 294 | 0 | 20 |
| 64500 | 3407 | fighting | 2 | attack/attack1 19 | 100 | broadSwing 81 | 294 | 0 | 20 |
| 64859 | 3426 | fighting | 2 | attack/attack2 3 | 100 | walk 3 | 288 | 1 | 20 |
| 65005 | 3440 | fighting | 2 | attack/attack2 17 | 100 | idle 10 | 288 | 1 | 20 |
| 65381 | 3453 | fighting | 2 | attack/attack2 30 | 100 | hit 8 | 282 | 2 | 20 |
| 65505 | 3469 | fighting | 2 | attack/attack3 9 | 100 | idle 5 | 282 | 2 | 20 |
| 65859 | 3488 | fighting | 2 | attack/attack3 28 | 100 | hit 3 | 274 | 3 | 20 |
| 66005 | 3501 | fighting | 2 | attack/attack4 | 100 | idle | 274 | 3 | 20 |
| 66271 | 3514 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 274 | 3 | 20 |
| 66505 | 3533 | fighting | 2 | attack/attack4 32 | 100 | idle 29 | 274 | 3 | 20 |
| 66755 | 3549 | fighting | 2 | attack/attack4 48 | 100 | knockdown 12 | 260 | 4 | 20 |
| 67001 | 3562 | fighting | 2 | attack/attack4 61 | 100 | knockdown 25 | 260 | 4 | 20 |
| 67525 | 3579 | fighting | 2 | idle 2 | 100 | getup 2 | 260 | 4 | 20 |
| 67755 | 3594 | fighting | 2 | idle 17 | 100 | getup 17 | 260 | 4 | 20 |
| 68005 | 3609 | fighting | 2 | idle 32 | 100 | getup 32 | 260 | 4 | 20 |
| 68254 | 3621 | fighting | 2 | idle 44 | 100 | idle 4 | 260 | 4 | 20 |
| 68504 | 3639 | fighting | 2 | idle 62 | 100 | idle 22 | 260 | 4 | 20 |
| 68751 | 3652 | fighting | 2 | idle 75 | 100 | idle 35 | 260 | 4 | 20 |
| 69004 | 3664 | fighting | 2 | idle 87 | 100 | guard 4 [guard] | 260 | 4 | 20 |
| 69254 | 3684 | fighting | 2 | idle 107 | 100 | guard 24 [guard] | 260 | 4 | 20 |
| 69504 | 3699 | fighting | 2 | idle 122 | 100 | guard 39 [guard] | 260 | 4 | 20 |
| 69755 | 3711 | fighting | 2 | idle 134 | 100 | guard 51 [guard] | 260 | 4 | 20 |
| 70001 | 3727 | fighting | 2 | idle 150 | 100 | idle 9 | 260 | 0 | 20 |
| 70270 | 3737 | fighting | 2 | idle 160 | 100 | broadSwing 2 [broadSwing] | 260 | 0 | 20 |
| 70505 | 3758 | fighting | 2 | walk/walk 20 | 100 | broadSwing 23 [broadSwing] | 260 | 0 | 20 |
| 70755 | 3774 | fighting | 2 | walk/walk 36 | 100 | broadSwing 39 [broadSwing] | 260 | 0 | 20 |
| 71145 | 3790 | fighting | 2 | walk/walk 52 | 100 | broadSwing 55 | 260 | 0 | 20 |
| 71382 | 3801 | fighting | 2 | attack/attack1 5 | 100 | broadSwing 66 | 260 | 0 | 20 |
| 71504 | 3814 | fighting | 2 | attack/attack1 18 | 100 | broadSwing 79 | 260 | 0 | 20 |
| 71878 | 3835 | fighting | 2 | attack/attack2 4 | 100 | walk 3 | 254 | 1 | 20 |
| 72005 | 3845 | fighting | 2 | attack/attack2 14 | 100 | walk 13 | 254 | 1 | 20 |
| 72604 | 3859 | fighting | 2 | attack/attack2 28 | 100 | hit 6 | 248 | 2 | 20 |
| 72927 | 3874 | fighting | 2 | attack/attack3 6 | 100 | idle 2 | 248 | 2 | 20 |
| 73005 | 3885 | fighting | 2 | attack/attack3 17 | 100 | idle 13 | 248 | 2 | 20 |
| 73275 | 3897 | fighting | 2 | attack/attack3 29 | 100 | hit 4 | 240 | 3 | 20 |
| 73693 | 3919 | fighting | 2 | attack/attack4 10 | 100 | idle 7 | 240 | 3 | 20 |
| 73755 | 3929 | fighting | 2 | attack/attack4 20 | 100 | idle 17 | 240 | 3 | 20 |
| 74001 | 3948 | fighting | 2 | attack/attack4 39 | 100 | knockdown 3 | 226 | 4 | 20 |
| 74252 | 3963 | fighting | 2 | attack/attack4 54 | 100 | knockdown 18 | 226 | 4 | 20 |
| 74504 | 3980 | fighting | 2 | attack/attack4 71 | 100 | knockdown 35 | 226 | 4 | 20 |
| 74942 | 3988 | fighting | 2 | idle 3 | 100 | getup 3 | 226 | 4 | 20 |
| 75004 | 3993 | fighting | 2 | idle 8 | 100 | getup 8 | 226 | 4 | 20 |
| 75256 | 4008 | fighting | 2 | idle 23 | 100 | getup 23 | 226 | 4 | 20 |
| 75600 | 4022 | fighting | 2 | idle 37 | 100 | walk 2 | 226 | 4 | 20 |
| 75754 | 4035 | fighting | 2 | idle 50 | 100 | idle 10 | 226 | 4 | 20 |
| 76005 | 4053 | fighting | 2 | idle 68 | 100 | idle 28 | 226 | 4 | 20 |
| 76319 | 4065 | fighting | 2 | idle 80 | 100 | broadSwing 2 [broadSwing] | 226 | 4 | 20 |
| 76505 | 4081 | fighting | 2 | walk/walk 15 | 100 | broadSwing 18 [broadSwing] | 226 | 4 | 20 |
| 76755 | 4098 | fighting | 2 | walk/walk 32 | 100 | broadSwing 35 [broadSwing] | 226 | 4 | 20 |
| 77005 | 4113 | fighting | 2 | walk/walk 47 | 100 | broadSwing 50 | 226 | 4 | 20 |
| 77404 | 4128 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 65 | 226 | 0 | 20 |
| 77505 | 4140 | fighting | 2 | attack/attack1 16 | 100 | broadSwing 77 | 226 | 0 | 20 |
| 77756 | 4158 | fighting | 2 | attack/attack1 34 | 100 | broadSwing 95 | 220 | 1 | 20 |
| 78005 | 4170 | fighting | 2 | attack/attack2 11 | 100 | walk 10 | 220 | 1 | 20 |
| 78449 | 4188 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 214 | 2 | 20 |
| 78506 | 4195 | fighting | 2 | attack/attack2 36 | 100 | hit 14 | 214 | 2 | 20 |
| 78786 | 4220 | fighting | 2 | attack/attack3 24 | 100 | idle 20 | 214 | 2 | 20 |
| 79004 | 4233 | fighting | 2 | attack/attack3 37 | 100 | hit 12 | 206 | 3 | 20 |
| 79394 | 4248 | fighting | 2 | attack/attack4 11 | 100 | idle 8 | 206 | 3 | 20 |
| 79505 | 4261 | fighting | 2 | attack/attack4 24 | 100 | idle 21 | 206 | 3 | 20 |
| 79755 | 4278 | fighting | 2 | attack/attack4 41 | 100 | knockdown 5 | 192 | 4 | 20 |
| 80004 | 4291 | fighting | 2 | attack/attack4 54 | 100 | knockdown 18 | 192 | 4 | 20 |
| 80254 | 4308 | fighting | 2 | attack/attack4 71 | 100 | knockdown 35 | 192 | 4 | 20 |
| 80640 | 4316 | fighting | 2 | idle 3 | 100 | getup 3 | 192 | 4 | 20 |
| 80754 | 4323 | fighting | 2 | idle 10 | 100 | getup 10 | 192 | 4 | 20 |
| 81003 | 4336 | fighting | 2 | idle 23 | 100 | getup 23 | 192 | 4 | 20 |
| 81362 | 4351 | fighting | 2 | idle 38 | 100 | walk 3 | 192 | 4 | 20 |
| 81505 | 4363 | fighting | 2 | idle 50 | 100 | idle 10 | 192 | 4 | 20 |
| 81754 | 4383 | fighting | 2 | idle 70 | 100 | idle 30 | 192 | 4 | 20 |
| 82063 | 4395 | fighting | 2 | idle 82 | 100 | guard 3 [guard] | 192 | 4 | 20 |
| 82254 | 4412 | fighting | 2 | idle 99 | 100 | guard 20 [guard] | 192 | 4 | 20 |
| 82505 | 4428 | fighting | 2 | idle 115 | 100 | guard 36 [guard] | 192 | 4 | 20 |
| 82754 | 4439 | fighting | 2 | idle 126 | 100 | guard 47 [guard] | 192 | 4 | 20 |
| 83008 | 4456 | fighting | 2 | idle 143 | 100 | idle 6 | 192 | 0 | 20 |
| 83436 | 4473 | fighting | 2 | idle 160 | 100 | broadSwing 1 [broadSwing] | 192 | 0 | 20 |
| 83503 | 4481 | fighting | 2 | walk/walk 1 | 100 | broadSwing 9 [broadSwing] | 192 | 0 | 20 |
| 83755 | 4503 | fighting | 2 | walk/walk 23 | 100 | broadSwing 31 [broadSwing] | 192 | 0 | 20 |
| 84005 | 4518 | fighting | 2 | walk/walk 38 | 100 | broadSwing 46 | 192 | 0 | 20 |
| 84287 | 4527 | fighting | 2 | walk/walk 47 | 100 | broadSwing 55 | 192 | 0 | 20 |
| 84601 | 4540 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 68 | 192 | 0 | 20 |
| 84754 | 4552 | fighting | 2 | attack/attack1 16 | 100 | broadSwing 80 | 192 | 0 | 20 |
| 85005 | 4567 | fighting | 2 | attack/attack1 31 | 100 | broadSwing 95 | 186 | 1 | 20 |
| 85251 | 4574 | fighting | 2 | attack/attack2 3 | 100 | walk 5 | 186 | 1 | 20 |
| 86113 | 4596 | fighting | 3 | attack/attack2 25 | 100 | hit 3 | 180 | 2 | 20 |
| 86584 | 4614 | fighting | 3 | attack/attack3 6 | 100 | phaseShift 4 | 180 | 2 | 20 (muted) |
| 86756 | 4644 | fighting | 3 | attack/attack3 36 | 100 | idle | 172 | 3 | 20 |
| 87005 | 4664 | fighting | 3 | attack/attack4 2 | 100 | idle 17 | 172 | 3 | 20 |
| 87457 | 4672 | fighting | 3 | attack/attack4 10 | 100 | guard 4 [guard] | 172 | 3 | 20 |
| 87505 | 4682 | fighting | 3 | attack/attack4 20 | 100 | guard 14 [guard] | 172 | 3 | 20 |
| 87915 | 4709 | fighting | 3 | attack/attack4 47 | 100 | guard 41 [guard] | 172 | 0 | 20 |
| 88003 | 4716 | fighting | 3 | attack/attack4 54 | 100 | guard 48 [guard] | 172 | 0 | 20 |
| 88306 | 4731 | fighting | 3 | attack/attack4 69 | 100 | idle 5 | 172 | 0 | 20 |
| 88692 | 4742 | fighting | 3 | idle 4 | 100 | broadSwing 2 [broadSwing] | 172 | 0 | 20 |
| 88755 | 4755 | fighting | 3 | walk/walk 7 | 100 | broadSwing 15 [broadSwing] | 172 | 0 | 20 |
| 89006 | 4784 | fighting | 3 | walk/walk 36 | 100 | broadSwing 44 | 172 | 0 | 20 |
| 89294 | 4794 | fighting | 3 | walk/walk 46 | 100 | broadSwing 54 | 172 | 0 | 20 |
| 89532 | 4805 | fighting | 3 | attack/attack1 5 | 100 | broadSwing 65 | 172 | 0 | 20 |
| 89755 | 4828 | fighting | 3 | attack/attack1 28 | 100 | broadSwing 88 | 166 | 1 | 20 |
| 90043 | 4839 | fighting | 3 | attack/attack2 4 | 100 | walk 2 | 166 | 1 | 20 |
| 90711 | 4860 | fighting | 3 | attack/attack2 25 | 100 | hit 3 | 160 | 2 | 20 |
| 90755 | 4869 | fighting | 3 | attack/attack2 34 | 100 | hit 12 | 160 | 2 | 20 |
| 91036 | 4881 | fighting | 3 | attack/attack3 9 | 100 | idle 5 | 160 | 2 | 20 |
| 91255 | 4902 | fighting | 3 | attack/attack3 30 | 100 | hit 5 | 152 | 3 | 20 |
| 91504 | 4919 | fighting | 3 | attack/attack4 6 | 100 | idle 4 | 152 | 3 | 20 |
| 91786 | 4927 | fighting | 3 | attack/attack4 14 | 100 | idle 12 | 152 | 3 | 20 |
| 92005 | 4948 | fighting | 3 | attack/attack4 35 | 100 | idle 33 | 152 | 3 | 20 |
| 92256 | 4964 | fighting | 3 | attack/attack4 51 | 100 | knockdown 15 | 138 | 4 | 20 |
| 92505 | 4979 | fighting | 3 | attack/attack4 66 | 100 | knockdown 30 | 138 | 4 | 20 |
| 93052 | 4992 | fighting | 3 | idle 3 | 100 | getup 3 | 138 | 4 | 20 |
| 93255 | 5004 | fighting | 3 | idle 15 | 100 | getup 15 | 138 | 4 | 20 |
| 93504 | 5020 | fighting | 3 | idle 31 | 100 | getup 31 | 138 | 4 | 20 |
| 93751 | 5026 | fighting | 3 | idle 37 | 100 | walk 2 | 138 | 4 | 20 |
| 94002 | 5047 | fighting | 3 | idle 58 | 100 | idle 18 | 138 | 4 | 20 |
| 94254 | 5063 | fighting | 3 | idle 74 | 100 | idle 34 | 138 | 4 | 20 |
| 94506 | 5075 | fighting | 3 | walk/walk 5 | 100 | spinWindup 8 [spin] | 138 | 4 | 20 |
| 94943 | 5099 | fighting | 3 | walk/walk 29 | 100 | spinWindup 32 [spin] | 138 | 4 | 20 |
| 95006 | 5104 | fighting | 3 | walk/walk 34 | 100 | spin 3 | 138 | 4 | 20 |
| 95371 | 5124 | fighting | 3 | attack/attack1 5 | 100 | spin 23 | 138 | 4 | 20 |
| 95505 | 5137 | fighting | 3 | attack/attack1 18 | 100 | spin 36 | 138 | 0 | 20 |
| 95757 | 5155 | fighting | 3 | attack/attack2 1 | 100 | spin 54 | 132 | 1 | 20 |
| 96005 | 5170 | fighting | 3 | attack/attack2 16 | 100 | spin 69 | 132 | 1 | 20 |
| 96352 | 5184 | fighting | 3 | attack/attack2 30 | 100 | spin 83 | 126 | 2 | 20 |
| 96598 | 5194 | fighting | 3 | attack/attack3 3 | 100 | walk 8 | 126 | 2 | 20 |
| 96755 | 5212 | fighting | 3 | attack/attack3 21 | 100 | idle 13 | 126 | 2 | 20 |
| 97009 | 5224 | fighting | 3 | attack/attack3 33 | 100 | hit 8 | 118 | 3 | 20 |
| 97375 | 5245 | fighting | 3 | attack/attack4 13 | 100 | idle 10 | 118 | 3 | 20 |
| 97503 | 5255 | fighting | 3 | attack/attack4 23 | 100 | idle 20 | 118 | 3 | 20 |
| 97755 | 5275 | fighting | 3 | attack/attack4 43 | 100 | knockdown 7 | 104 | 4 | 20 |
| 98005 | 5290 | fighting | 3 | attack/attack4 58 | 100 | knockdown 22 | 104 | 4 | 20 |
| 98255 | 5305 | fighting | 3 | attack/attack4 73 | 100 | knockdown 37 | 104 | 4 | 20 |
| 98660 | 5310 | fighting | 3 | idle 2 | 100 | getup 2 | 104 | 4 | 20 |
| 98752 | 5316 | fighting | 3 | idle 8 | 100 | getup 8 | 104 | 4 | 20 |
| 99003 | 5331 | fighting | 3 | idle 23 | 100 | getup 23 | 104 | 4 | 20 |
| 99320 | 5345 | fighting | 3 | idle 37 | 100 | walk 2 | 104 | 4 | 20 |
| 99504 | 5361 | fighting | 3 | idle 53 | 100 | idle 13 | 104 | 4 | 20 |
| 99754 | 5378 | fighting | 3 | idle 70 | 100 | idle 30 | 104 | 4 | 20 |
| 100087 | 5392 | fighting | 3 | idle 84 | 100 | broadSwing 4 [broadSwing] | 104 | 4 | 20 |
| 100254 | 5404 | fighting | 3 | walk/walk 11 | 100 | broadSwing 16 [broadSwing] | 104 | 4 | 20 |
| 100505 | 5423 | fighting | 3 | walk/walk 30 | 100 | broadSwing 35 [broadSwing] | 104 | 4 | 20 |
| 100754 | 5438 | fighting | 3 | walk/walk 45 | 100 | broadSwing 50 | 104 | 4 | 20 |
| 101167 | 5453 | fighting | 3 | attack/attack1 4 | 100 | broadSwing 65 | 104 | 0 | 20 |
| 101255 | 5462 | fighting | 3 | attack/attack1 13 | 100 | broadSwing 74 | 104 | 0 | 20 |
| 101505 | 5483 | fighting | 3 | attack/attack1 34 | 100 | broadSwing 95 | 98 | 1 | 20 |
| 101755 | 5493 | fighting | 3 | attack/attack2 9 | 100 | idle 1 | 98 | 1 | 20 |
| 102376 | 5513 | fighting | 3 | attack/attack2 29 | 100 | hit 7 | 92 | 2 | 20 |
| 102660 | 5530 | fighting | 3 | attack/attack3 9 | 100 | idle 6 | 92 | 2 | 20 |
| 102755 | 5539 | fighting | 3 | attack/attack3 18 | 100 | idle 15 | 92 | 2 | 20 |
| 103001 | 5556 | fighting | 3 | attack/attack3 35 | 100 | hit 10 | 84 | 3 | 20 |
| 103253 | 5571 | fighting | 3 | attack/attack4 9 | 100 | idle 6 | 84 | 3 | 20 |
| 103502 | 5579 | fighting | 3 | attack/attack4 17 | 100 | idle 14 | 84 | 3 | 20 |
| 103755 | 5603 | fighting | 3 | attack/attack4 41 | 100 | knockdown 5 | 70 | 4 | 20 |
| 104004 | 5618 | fighting | 3 | attack/attack4 56 | 100 | knockdown 20 | 70 | 4 | 20 |
| 104254 | 5633 | fighting | 3 | attack/attack4 71 | 100 | knockdown 35 | 70 | 4 | 20 |
| 104703 | 5640 | fighting | 3 | idle 2 | 100 | getup 2 | 70 | 4 | 20 |
| 104755 | 5644 | fighting | 3 | idle 6 | 100 | getup 6 | 70 | 4 | 20 |
| 105005 | 5659 | fighting | 3 | idle 21 | 100 | getup 21 | 70 | 4 | 20 |
| 105376 | 5675 | fighting | 3 | idle 37 | 100 | walk 2 | 70 | 4 | 20 |
| 105502 | 5684 | fighting | 3 | idle 46 | 100 | idle 6 | 70 | 4 | 20 |
| 105751 | 5702 | fighting | 3 | idle 64 | 100 | idle 24 | 70 | 4 | 20 |
| 106191 | 5720 | fighting | 3 | idle 82 | 100 | spinWindup 4 [spin] | 70 | 4 | 20 |
| 106252 | 5726 | fighting | 3 | walk/walk 2 | 100 | spinWindup 10 [spin] | 70 | 4 | 20 |
| 106559 | 5743 | fighting | 3 | walk/walk 19 | 100 | spinWindup 27 [spin] | 70 | 4 | 20 |
| 106753 | 5760 | fighting | 3 | walk/walk 36 | 100 | spin 10 | 70 | 4 | 20 |
| 107129 | 5774 | fighting | 3 | attack/attack1 2 | 100 | spin 24 | 70 | 4 | 20 |
| 107256 | 5783 | fighting | 3 | attack/attack1 11 | 100 | spin 33 | 70 | 0 | 20 |
| 107505 | 5798 | fighting | 3 | attack/attack1 26 | 100 | spin 48 | 64 | 1 | 20 |
| 107754 | 5813 | fighting | 3 | attack/attack2 6 | 100 | spin 63 | 64 | 1 | 20 |
| 108000 | 5826 | fighting | 3 | attack/attack2 19 | 100 | spin 76 | 64 | 1 | 20 |
| 108409 | 5838 | fighting | 3 | attack/attack2 31 | 100 | walk 3 | 58 | 2 | 20 |
| 108500 | 5848 | fighting | 3 | attack/attack3 4 | 100 | idle 2 | 58 | 2 | 20 |
| 108819 | 5871 | fighting | 3 | attack/attack3 27 | 100 | broadSwing 12 [broadSwing] | 50 | 3 | 20 |
| 109005 | 5887 | fighting | 3 | attack/attack4 2 | 100 | broadSwing 28 [broadSwing] | 50 | 3 | 20 |
| 109275 | 5898 | fighting | 3 | attack/attack4 13 | 100 | broadSwing 39 [broadSwing] | 50 | 3 | 20 |
| 109796 | 5912 | fighting | 3 | hit/hit 13 | 86 | broadSwing 53 | 50 | 0 | 20 |
| 110155 | 5927 | fighting | 3 | attack/attack1 4 | 86 | broadSwing 68 | 50 | 0 | 20 |
| 110256 | 5942 | fighting | 3 | attack/attack1 19 | 86 | broadSwing 83 | 50 | 0 | 20 |
| 110537 | 5958 | fighting | 3 | attack/attack2 | 86 | walk 2 | 44 | 1 | 20 |
| 110961 | 5980 | fighting | 3 | attack/attack2 22 | 86 | hit | 38 | 2 | 20 |
| 111272 | 5985 | fighting | 3 | attack/attack2 27 | 86 | hit 5 | 38 | 2 | 20 |
| 111589 | 6000 | fighting | 3 | attack/attack3 5 | 86 | idle 1 | 38 | 2 | 20 |
| 111752 | 6016 | fighting | 3 | attack/attack3 21 | 86 | idle 17 | 38 | 2 | 20 |
| 112037 | 6038 | fighting | 3 | attack/attack4 2 | 86 | walk 1 | 30 | 3 | 20 |
| 112339 | 6050 | fighting | 3 | attack/attack4 14 | 86 | idle 11 | 30 | 3 | 20 |
| 112504 | 6064 | fighting | 3 | attack/attack4 28 | 86 | idle 25 | 30 | 3 | 20 |
| 112752 | 6079 | fighting | 3 | attack/attack4 43 | 86 | knockdown 7 | 16 | 4 | 20 |
| 113005 | 6096 | fighting | 3 | attack/attack4 60 | 86 | knockdown 24 | 16 | 4 | 20 |
| 113254 | 6111 | fighting | 3 | attack/attack4 75 | 86 | knockdown 39 | 16 | 4 | 20 |
| 113580 | 6115 | fighting | 3 | idle 3 | 86 | getup 3 | 16 | 4 | 20 |
| 113755 | 6126 | fighting | 3 | idle 14 | 86 | getup 14 | 16 | 4 | 20 |
| 114004 | 6141 | fighting | 3 | idle 29 | 86 | getup 29 | 16 | 4 | 20 |
| 114254 | 6152 | fighting | 3 | idle 40 | 86 | idle 1 | 16 | 4 | 20 |
| 114504 | 6171 | fighting | 3 | idle 59 | 86 | idle 20 | 16 | 4 | 20 |
| 114754 | 6186 | fighting | 3 | idle 74 | 86 | idle 35 | 16 | 4 | 20 |
| 115005 | 6196 | fighting | 3 | walk/walk 4 | 86 | spinWindup 9 [spin] | 16 | 4 | 20 |
| 115379 | 6215 | fighting | 3 | walk/walk 23 | 86 | spinWindup 28 [spin] | 16 | 4 | 20 |
| 115506 | 6228 | fighting | 3 | walk/walk 36 | 86 | spin 7 | 16 | 4 | 20 |
| 115849 | 6246 | fighting | 3 | attack/attack1 6 | 86 | spin 25 | 16 | 4 | 20 |
| 116005 | 6259 | fighting | 3 | attack/attack1 19 | 86 | spin 38 | 16 | 0 | 20 |
| 116251 | 6274 | fighting | 3 | attack/attack1 34 | 86 | spin 53 | 10 | 1 | 20 |
| 116506 | 6291 | fighting | 3 | attack/attack2 16 | 86 | spin 70 | 10 | 1 | 20 |
| 116849 | 6304 | fighting | 3 | attack/attack2 29 | 86 | spin 83 | 4 | 2 | 20 |
| 117038 | 6314 | fighting | 3 | attack/attack3 2 | 86 | walk 8 | 4 | 2 | 20 |
| 117370 | 6334 | fighting | 3 | attack/attack3 22 | 86 | broadSwing 6 [broadSwing] | 4 | 2 | 20 |
| 117804 | 6337 | fighting | 3 | idle | 86 | defeat 3 | 0 | 3 | 20 |
| 118031 | 6337 | fighting | 3 | idle | 86 | defeat 12 | 0 | 3 | 20 |
| 118504 | 6337 | result | 3 | victory/victory 2 | 86 | defeat 36 | 0 | 3 | 20 |
| 118755 | 6337 | result | 3 | victory/victory 21 | 86 | defeat 55 | 0 | 3 | 20 |
| 119005 | 6337 | result | 3 | victory/victory 36 | 86 | defeat 70 | 0 | 3 | 20 |
| 119260 | 7 | fighting | 1 | idle 7 | 100 | walk 6 | 600 | 0 | 20 |
| 119502 | 27 | fighting | 1 | idle 27 | 100 | walk 26 | 600 | 0 | 20 |

> Video playback note: raw wall 119.5 s vs simulated 105.72 s; the MP4 is time-compressed by factor 1.13 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
>
> Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video 2.113 s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.
