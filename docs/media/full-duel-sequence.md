# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T19:50:17.615Z at 1280×720, Chrome (real keyboard events).
Wall 118.5 s · simulated 105.95 s across 1 scene(s) at 60 Hz · rows 457

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition. The MP4 includes the synchronized real game audio mix captured from the AudioEngine post-compressor output while the same test tapped mute; cue counts/mute states are also recorded here.

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 6 | 5 | Enter: full real-key duel starts |
| 1033 | 36 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 1632 | 44 | M toggles sound back ON (audio.muted=false) |
| 1646 | 44 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1648 | 44 | first rush warning seen (tick 44) |
| 9144 | 404 | first broadSwing warning seen (tick 401) |
| 20849 | 1061 | first guard warning seen (tick 1058) |
| 49894 | 2690 | phase 2 seen (HP 356/600, musicPhase 2) |
| 50213 | 2702 | phase 2 mute check: M → muted=true |
| 50528 | 2726 | phase 2 mute check: M → muted=false |
| 83026 | 4513 | phase 3 seen (HP 180/600, musicPhase 3) |
| 83343 | 4531 | phase 3 mute check: M → muted=true |
| 83662 | 4550 | phase 3 mute check: M → muted=false |
| 85613 | 4645 | first spin warning seen (tick 4642) |
| 117594 | 6353 | playthrough ended in mode=result (sim tick 6353, HP Guan Yu 72, Lü Bu 0) |
| 118313 | 4 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 260 | 13 | fighting | 1 | idle 13 | 100 | walk 12 | 600 | 0 | 1 (muted) |
| 508 | 21 | fighting | 1 | idle 21 | 100 | walk 20 | 600 | 0 | 1 (muted) |
| 756 | 28 | fighting | 1 | idle 28 | 100 | walk 27 | 600 | 0 | 2 (muted) |
| 1003 | 36 | fighting | 1 | idle 36 | 100 | walk 35 | 600 | 0 | 2 (muted) |
| 1300 | 39 | fighting | 1 | idle 39 | 100 | walk 38 | 600 | 0 | 3 |
| 1564 | 42 | fighting | 1 | idle 42 | 100 | rushWindup 1 [rush] | 600 | 0 | 4 |
| 1756 | 48 | fighting | 1 | walk/walk 3 | 100 | rushWindup 7 [rush] | 600 | 0 | 4 |
| 2002 | 55 | fighting | 1 | walk/walk 10 | 100 | rushWindup 14 [rush] | 600 | 0 | 4 |
| 2252 | 63 | fighting | 1 | walk/walk 18 | 100 | rushWindup 22 [rush] | 600 | 0 | 5 |
| 2506 | 71 | fighting | 1 | walk/walk 26 | 100 | rushWindup 30 [rush] | 600 | 0 | 5 |
| 2757 | 78 | fighting | 1 | walk/walk 33 | 100 | rushCharge 1 | 600 | 0 | 6 |
| 3011 | 86 | fighting | 1 | walk/walk 41 | 100 | rushCharge 9 | 600 | 0 | 6 |
| 3343 | 92 | fighting | 1 | walk/walk 47 | 100 | rushCharge 15 | 600 | 0 | 6 |
| 3508 | 97 | fighting | 1 | walk/walk 52 | 100 | rushCharge 20 | 600 | 0 | 7 |
| 3751 | 107 | fighting | 1 | walk/walk 62 | 100 | rushCharge 30 | 600 | 0 | 7 |
| 4006 | 120 | fighting | 1 | walk/walk 75 | 100 | rushRecover 4 | 600 | 0 | 8 |
| 4306 | 132 | fighting | 1 | attack/attack1 2 | 100 | rushRecover 16 | 600 | 0 | 9 |
| 4502 | 149 | fighting | 1 | attack/attack1 19 | 100 | rushRecover 33 | 600 | 0 | 9 |
| 4863 | 166 | fighting | 1 | attack/attack2 1 | 100 | walk 5 | 594 | 1 | 11 |
| 5027 | 180 | fighting | 1 | attack/attack2 15 | 100 | idle 7 | 594 | 1 | 11 |
| 5438 | 191 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 588 | 2 | 12 |
| 5517 | 204 | fighting | 1 | attack/attack3 2 | 100 | idle 1 | 588 | 2 | 13 |
| 5786 | 228 | fighting | 1 | attack/attack3 26 | 100 | hit 1 | 580 | 3 | 14 |
| 6010 | 242 | fighting | 1 | attack/attack3 40 | 100 | hit 15 | 580 | 3 | 14 |
| 6388 | 256 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 580 | 3 | 15 |
| 6509 | 267 | fighting | 1 | attack/attack4 24 | 100 | idle 24 | 580 | 3 | 15 |
| 6751 | 285 | fighting | 1 | attack/attack4 42 | 100 | knockdown 6 | 566 | 4 | 16 |
| 7008 | 300 | fighting | 1 | attack/attack4 57 | 100 | knockdown 21 | 566 | 4 | 16 |
| 7252 | 316 | fighting | 1 | attack/attack4 73 | 100 | knockdown 37 | 566 | 4 | 16 |
| 7655 | 322 | fighting | 1 | idle 3 | 100 | getup 3 | 566 | 4 | 16 |
| 7763 | 328 | fighting | 1 | idle 9 | 100 | getup 9 | 566 | 4 | 16 |
| 8007 | 344 | fighting | 1 | idle 25 | 100 | getup 25 | 566 | 4 | 16 |
| 8335 | 356 | fighting | 1 | idle 37 | 100 | idle 3 | 566 | 4 | 16 |
| 8501 | 371 | fighting | 1 | idle 52 | 100 | idle 18 | 566 | 4 | 16 |
| 8757 | 387 | fighting | 1 | idle 68 | 100 | idle 34 | 566 | 4 | 16 |
| 9139 | 404 | fighting | 1 | idle 85 | 100 | broadSwing 4 [broadSwing] | 566 | 4 | 17 |
| 9259 | 415 | fighting | 1 | walk/walk 10 | 100 | broadSwing 15 [broadSwing] | 566 | 4 | 17 |
| 9505 | 433 | fighting | 1 | walk/walk 28 | 100 | broadSwing 33 [broadSwing] | 566 | 4 | 18 |
| 9754 | 448 | fighting | 1 | walk/walk 43 | 100 | broadSwing 48 | 566 | 4 | 20 |
| 10001 | 455 | fighting | 1 | walk/walk 50 | 100 | broadSwing 55 | 566 | 4 | 20 |
| 10255 | 467 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 67 | 566 | 0 | 20 |
| 10506 | 490 | fighting | 1 | attack/attack1 28 | 100 | broadSwing 90 | 560 | 1 | 20 |
| 10778 | 502 | fighting | 1 | attack/attack2 5 | 100 | walk 5 | 560 | 1 | 20 |
| 11269 | 523 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 554 | 2 | 20 |
| 11503 | 551 | fighting | 1 | attack/attack3 17 | 100 | idle 16 | 554 | 2 | 20 |
| 11762 | 562 | fighting | 1 | attack/attack3 28 | 100 | hit 3 | 546 | 3 | 20 |
| 12013 | 582 | fighting | 1 | attack/attack4 7 | 100 | idle 7 | 546 | 3 | 20 |
| 12253 | 593 | fighting | 1 | attack/attack4 18 | 100 | idle 18 | 546 | 3 | 20 |
| 12508 | 613 | fighting | 1 | attack/attack4 38 | 100 | knockdown 2 | 532 | 4 | 20 |
| 12757 | 629 | fighting | 1 | attack/attack4 54 | 100 | knockdown 18 | 532 | 4 | 20 |
| 13001 | 642 | fighting | 1 | attack/attack4 67 | 100 | knockdown 31 | 532 | 4 | 20 |
| 13462 | 654 | fighting | 1 | idle 3 | 100 | getup 3 | 532 | 4 | 20 |
| 13512 | 656 | fighting | 1 | idle 5 | 100 | getup 5 | 532 | 4 | 20 |
| 13751 | 672 | fighting | 1 | idle 21 | 100 | getup 21 | 532 | 4 | 20 |
| 14133 | 688 | fighting | 1 | idle 37 | 100 | idle 3 | 532 | 4 | 20 |
| 14256 | 699 | fighting | 1 | idle 48 | 100 | idle 14 | 532 | 4 | 20 |
| 14504 | 718 | fighting | 1 | idle 67 | 100 | idle 33 | 532 | 4 | 20 |
| 14816 | 730 | fighting | 1 | idle 79 | 100 | broadSwing 4 [broadSwing] | 532 | 4 | 20 |
| 15012 | 745 | fighting | 1 | walk/walk 14 | 100 | broadSwing 19 [broadSwing] | 532 | 4 | 20 |
| 15262 | 763 | fighting | 1 | walk/walk 32 | 100 | broadSwing 37 [broadSwing] | 532 | 4 | 20 |
| 15637 | 779 | fighting | 1 | walk/walk 48 | 100 | broadSwing 53 | 532 | 4 | 20 |
| 15909 | 793 | fighting | 1 | attack/attack1 4 | 100 | broadSwing 67 | 532 | 0 | 20 |
| 16009 | 802 | fighting | 1 | attack/attack1 13 | 100 | broadSwing 76 | 532 | 0 | 20 |
| 16407 | 825 | fighting | 1 | attack/attack2 1 | 100 | walk 2 | 526 | 1 | 20 |
| 16515 | 835 | fighting | 1 | attack/attack2 11 | 100 | idle 2 | 526 | 1 | 20 |
| 17128 | 849 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 520 | 2 | 20 |
| 17426 | 868 | fighting | 1 | attack/attack3 7 | 100 | idle 6 | 520 | 2 | 20 |
| 17505 | 880 | fighting | 1 | attack/attack3 19 | 100 | idle 18 | 520 | 2 | 20 |
| 17770 | 902 | fighting | 1 | attack/attack4 | 100 | idle | 512 | 3 | 20 |
| 18102 | 916 | fighting | 1 | attack/attack4 14 | 100 | idle 14 | 512 | 3 | 20 |
| 18254 | 926 | fighting | 1 | attack/attack4 24 | 100 | idle 24 | 512 | 3 | 20 |
| 18508 | 945 | fighting | 1 | attack/attack4 43 | 100 | knockdown 7 | 498 | 4 | 20 |
| 18757 | 959 | fighting | 1 | attack/attack4 57 | 100 | knockdown 21 | 498 | 4 | 20 |
| 19003 | 975 | fighting | 1 | attack/attack4 73 | 100 | knockdown 37 | 498 | 4 | 20 |
| 19453 | 981 | fighting | 1 | idle 3 | 100 | getup 3 | 498 | 4 | 20 |
| 19515 | 983 | fighting | 1 | idle 5 | 100 | getup 5 | 498 | 4 | 20 |
| 19755 | 1000 | fighting | 1 | idle 22 | 100 | getup 22 | 498 | 4 | 20 |
| 20139 | 1015 | fighting | 1 | idle 37 | 100 | idle 3 | 498 | 4 | 20 |
| 20263 | 1026 | fighting | 1 | idle 48 | 100 | idle 14 | 498 | 4 | 20 |
| 20508 | 1046 | fighting | 1 | idle 68 | 100 | idle 34 | 498 | 4 | 20 |
| 20848 | 1061 | fighting | 1 | idle 83 | 100 | guard 3 [guard] | 498 | 4 | 20 |
| 21002 | 1073 | fighting | 1 | idle 95 | 100 | guard 15 [guard] | 498 | 4 | 20 |
| 21261 | 1090 | fighting | 1 | idle 112 | 100 | guard 32 [guard] | 498 | 4 | 20 |
| 21516 | 1100 | fighting | 1 | idle 122 | 100 | guard 42 [guard] | 498 | 4 | 20 |
| 21758 | 1118 | fighting | 1 | idle 140 | 100 | idle 2 | 498 | 0 | 20 |
| 22118 | 1136 | fighting | 1 | idle 158 | 100 | broadSwing 4 [broadSwing] | 498 | 0 | 20 |
| 22255 | 1149 | fighting | 1 | walk/walk 12 | 100 | broadSwing 17 [broadSwing] | 498 | 0 | 20 |
| 22508 | 1165 | fighting | 1 | walk/walk 3 | 100 | broadSwing 33 [broadSwing] | 498 | 0 | 20 |
| 22758 | 1181 | fighting | 1 | walk/walk 19 | 100 | broadSwing 49 | 498 | 0 | 20 |
| 23224 | 1195 | fighting | 1 | attack/attack1 1 | 100 | broadSwing 63 | 498 | 0 | 20 |
| 23250 | 1202 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 70 | 498 | 0 | 20 |
| 23506 | 1223 | fighting | 1 | attack/attack1 29 | 100 | broadSwing 91 | 492 | 1 | 20 |
| 23773 | 1238 | fighting | 1 | attack/attack2 9 | 100 | walk 9 | 492 | 1 | 20 |
| 24456 | 1255 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 486 | 2 | 20 |
| 24505 | 1265 | fighting | 1 | attack/attack2 36 | 100 | hit 14 | 486 | 2 | 20 |
| 24763 | 1280 | fighting | 1 | attack/attack3 14 | 100 | idle 13 | 486 | 2 | 20 |
| 25001 | 1303 | fighting | 1 | attack/attack3 37 | 100 | hit 12 | 478 | 3 | 20 |
| 25365 | 1320 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 478 | 3 | 20 |
| 25503 | 1330 | fighting | 1 | attack/attack4 23 | 100 | idle 23 | 478 | 3 | 20 |
| 25752 | 1349 | fighting | 1 | attack/attack4 42 | 100 | knockdown 6 | 464 | 4 | 20 |
| 26007 | 1363 | fighting | 1 | attack/attack4 56 | 100 | knockdown 20 | 464 | 4 | 20 |
| 26251 | 1378 | fighting | 1 | attack/attack4 71 | 100 | knockdown 35 | 464 | 4 | 20 |
| 26703 | 1386 | fighting | 1 | idle 3 | 100 | getup 3 | 464 | 4 | 20 |
| 26755 | 1390 | fighting | 1 | idle 7 | 100 | getup 7 | 464 | 4 | 20 |
| 27005 | 1406 | fighting | 1 | idle 23 | 100 | getup 23 | 464 | 4 | 20 |
| 27391 | 1421 | fighting | 1 | idle 38 | 100 | walk 3 | 464 | 4 | 20 |
| 27500 | 1432 | fighting | 1 | idle 49 | 100 | idle 10 | 464 | 4 | 20 |
| 27751 | 1450 | fighting | 1 | idle 67 | 100 | idle 28 | 464 | 4 | 20 |
| 28066 | 1462 | fighting | 1 | idle 79 | 100 | broadSwing 2 [broadSwing] | 464 | 4 | 20 |
| 28259 | 1479 | fighting | 1 | walk/walk 16 | 100 | broadSwing 19 [broadSwing] | 464 | 4 | 20 |
| 28523 | 1497 | fighting | 1 | walk/walk 34 | 100 | broadSwing 37 [broadSwing] | 464 | 4 | 20 |
| 28895 | 1511 | fighting | 1 | walk/walk 48 | 100 | broadSwing 51 | 464 | 4 | 20 |
| 29132 | 1525 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 65 | 464 | 0 | 20 |
| 29264 | 1537 | fighting | 1 | attack/attack1 17 | 100 | broadSwing 77 | 464 | 0 | 20 |
| 29656 | 1559 | fighting | 1 | attack/attack2 4 | 100 | walk 2 | 458 | 1 | 20 |
| 29757 | 1567 | fighting | 1 | attack/attack2 12 | 100 | walk 10 | 458 | 1 | 20 |
| 30299 | 1580 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 452 | 2 | 20 |
| 30566 | 1600 | fighting | 1 | attack/attack3 8 | 100 | idle 4 | 452 | 2 | 20 |
| 30765 | 1617 | fighting | 1 | attack/attack3 25 | 100 | hit | 444 | 3 | 20 |
| 31004 | 1632 | fighting | 1 | attack/attack3 40 | 100 | hit 15 | 444 | 3 | 20 |
| 31334 | 1646 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 444 | 3 | 20 |
| 31512 | 1659 | fighting | 1 | attack/attack4 26 | 100 | idle 23 | 444 | 3 | 20 |
| 31752 | 1675 | fighting | 1 | attack/attack4 42 | 100 | knockdown 6 | 430 | 4 | 20 |
| 32003 | 1691 | fighting | 1 | attack/attack4 58 | 100 | knockdown 22 | 430 | 4 | 20 |
| 32256 | 1707 | fighting | 1 | attack/attack4 74 | 100 | knockdown 38 | 430 | 4 | 20 |
| 32571 | 1711 | fighting | 1 | idle 2 | 100 | getup 2 | 430 | 4 | 20 |
| 32757 | 1723 | fighting | 1 | idle 14 | 100 | getup 14 | 430 | 4 | 20 |
| 33006 | 1739 | fighting | 1 | idle 30 | 100 | getup 30 | 430 | 4 | 20 |
| 33262 | 1748 | fighting | 1 | idle 39 | 100 | walk 4 | 430 | 4 | 20 |
| 33502 | 1768 | fighting | 1 | idle 59 | 100 | idle 19 | 430 | 4 | 20 |
| 33754 | 1782 | fighting | 1 | idle 73 | 100 | idle 33 | 430 | 4 | 20 |
| 34047 | 1793 | fighting | 1 | idle 84 | 100 | guard 3 [guard] | 430 | 4 | 20 |
| 34261 | 1812 | fighting | 1 | idle 103 | 100 | guard 22 [guard] | 430 | 4 | 20 |
| 34506 | 1828 | fighting | 1 | idle 119 | 100 | guard 38 [guard] | 430 | 4 | 20 |
| 34755 | 1840 | fighting | 1 | idle 131 | 100 | guard 50 [guard] | 430 | 4 | 20 |
| 35008 | 1857 | fighting | 1 | idle 148 | 100 | idle 9 | 430 | 0 | 20 |
| 35251 | 1868 | fighting | 1 | walk/walk 1 | 100 | broadSwing 5 [broadSwing] | 430 | 0 | 20 |
| 35507 | 1886 | fighting | 1 | walk/walk 19 | 100 | broadSwing 23 [broadSwing] | 430 | 0 | 20 |
| 35776 | 1905 | fighting | 1 | walk/walk 38 | 100 | broadSwing 42 [broadSwing] | 430 | 0 | 20 |
| 36091 | 1917 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 430 | 0 | 20 |
| 36408 | 1928 | fighting | 1 | attack/attack1 4 | 100 | broadSwing 65 | 430 | 0 | 20 |
| 36502 | 1935 | fighting | 1 | attack/attack1 11 | 100 | broadSwing 72 | 430 | 0 | 20 |
| 36757 | 1950 | fighting | 1 | attack/attack1 26 | 100 | broadSwing 87 | 424 | 1 | 20 |
| 37096 | 1966 | fighting | 1 | attack/attack2 7 | 100 | walk 6 | 424 | 1 | 20 |
| 37262 | 1980 | fighting | 1 | attack/attack2 21 | 100 | idle 8 | 424 | 1 | 20 |
| 37634 | 1990 | fighting | 1 | attack/attack2 31 | 100 | hit 9 | 418 | 2 | 20 |
| 37751 | 2001 | fighting | 1 | attack/attack3 5 | 100 | idle 1 | 418 | 2 | 20 |
| 38021 | 2028 | fighting | 1 | attack/attack3 32 | 100 | hit 7 | 410 | 3 | 20 |
| 38251 | 2041 | fighting | 1 | attack/attack4 4 | 100 | idle 1 | 410 | 3 | 20 |
| 38507 | 2050 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 410 | 3 | 20 |
| 38757 | 2070 | fighting | 1 | attack/attack4 33 | 100 | idle 30 | 410 | 3 | 20 |
| 39004 | 2085 | fighting | 1 | attack/attack4 48 | 100 | knockdown 12 | 396 | 4 | 20 |
| 39256 | 2101 | fighting | 1 | attack/attack4 64 | 100 | knockdown 28 | 396 | 4 | 20 |
| 39859 | 2115 | fighting | 1 | idle 2 | 100 | getup 2 | 396 | 4 | 20 |
| 40002 | 2124 | fighting | 1 | idle 11 | 100 | getup 11 | 396 | 4 | 20 |
| 40251 | 2138 | fighting | 1 | idle 25 | 100 | getup 25 | 396 | 4 | 20 |
| 40537 | 2151 | fighting | 1 | idle 38 | 100 | walk 3 | 396 | 4 | 20 |
| 40751 | 2168 | fighting | 1 | idle 55 | 100 | idle 15 | 396 | 4 | 20 |
| 41003 | 2183 | fighting | 1 | idle 70 | 100 | idle 30 | 396 | 4 | 20 |
| 41340 | 2198 | fighting | 1 | idle 85 | 100 | broadSwing 3 [broadSwing] | 396 | 4 | 20 |
| 41502 | 2211 | fighting | 1 | walk/walk 12 | 100 | broadSwing 16 [broadSwing] | 396 | 4 | 20 |
| 41765 | 2230 | fighting | 1 | walk/walk 31 | 100 | broadSwing 35 [broadSwing] | 396 | 4 | 20 |
| 42013 | 2244 | fighting | 1 | walk/walk 45 | 100 | broadSwing 49 | 396 | 4 | 20 |
| 42256 | 2256 | fighting | 1 | idle 1 | 100 | broadSwing 61 | 396 | 0 | 20 |
| 42516 | 2271 | fighting | 1 | attack/attack1 13 | 100 | broadSwing 76 | 396 | 0 | 20 |
| 42751 | 2289 | fighting | 1 | attack/attack1 31 | 100 | broadSwing 94 | 390 | 1 | 20 |
| 43009 | 2302 | fighting | 1 | attack/attack2 9 | 100 | walk 10 | 390 | 1 | 20 |
| 43502 | 2322 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 384 | 2 | 20 |
| 43760 | 2342 | fighting | 1 | attack/attack3 12 | 100 | idle 8 | 384 | 2 | 20 |
| 44024 | 2358 | fighting | 1 | attack/attack3 28 | 100 | hit 3 | 376 | 3 | 20 |
| 44255 | 2372 | fighting | 1 | attack/attack4 1 | 100 | walk | 376 | 3 | 20 |
| 44599 | 2384 | fighting | 1 | attack/attack4 13 | 100 | idle 10 | 376 | 3 | 20 |
| 44758 | 2398 | fighting | 1 | attack/attack4 27 | 100 | idle 24 | 376 | 3 | 20 |
| 45007 | 2417 | fighting | 1 | attack/attack4 46 | 100 | knockdown 10 | 362 | 4 | 20 |
| 45262 | 2431 | fighting | 1 | attack/attack4 60 | 100 | knockdown 24 | 362 | 4 | 20 |
| 45501 | 2446 | fighting | 1 | attack/attack4 75 | 100 | knockdown 39 | 362 | 4 | 20 |
| 45837 | 2450 | fighting | 1 | idle 3 | 100 | getup 3 | 362 | 4 | 20 |
| 46015 | 2460 | fighting | 1 | idle 13 | 100 | getup 13 | 362 | 4 | 20 |
| 46251 | 2476 | fighting | 1 | idle 29 | 100 | getup 29 | 362 | 4 | 20 |
| 46523 | 2485 | fighting | 1 | idle 38 | 100 | walk 3 | 362 | 4 | 20 |
| 46753 | 2504 | fighting | 1 | idle 57 | 100 | idle 17 | 362 | 4 | 20 |
| 47005 | 2521 | fighting | 1 | idle 74 | 100 | idle 34 | 362 | 4 | 20 |
| 47263 | 2528 | fighting | 1 | idle 81 | 100 | guard 3 [guard] | 362 | 4 | 20 |
| 47501 | 2550 | fighting | 1 | idle 103 | 100 | guard 25 [guard] | 362 | 4 | 20 |
| 47898 | 2568 | fighting | 1 | idle 121 | 100 | guard 43 [guard] | 362 | 4 | 20 |
| 48013 | 2576 | fighting | 1 | idle 129 | 100 | guard 51 [guard] | 362 | 4 | 20 |
| 48253 | 2595 | fighting | 1 | idle 148 | 100 | idle 12 | 362 | 0 | 20 |
| 48535 | 2607 | fighting | 1 | idle 160 | 100 | broadSwing 3 [broadSwing] | 362 | 0 | 20 |
| 48754 | 2625 | fighting | 1 | walk/walk 17 | 100 | broadSwing 21 [broadSwing] | 362 | 0 | 20 |
| 49020 | 2642 | fighting | 1 | walk/walk 34 | 100 | broadSwing 38 [broadSwing] | 362 | 0 | 20 |
| 49443 | 2659 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 362 | 0 | 20 |
| 49514 | 2667 | fighting | 1 | idle 2 | 100 | broadSwing 63 | 362 | 0 | 20 |
| 49777 | 2681 | fighting | 1 | attack/attack1 13 | 100 | broadSwing 77 | 362 | 0 | 20 |
| 50009 | 2699 | fighting | 2 | attack/attack1 31 | 100 | broadSwing 95 | 356 | 1 | 20 (muted) |
| 50252 | 2704 | fighting | 2 | attack/attack2 1 | 100 | phaseShift 3 | 356 | 1 | 20 |
| 50505 | 2726 | fighting | 2 | attack/attack2 23 | 100 | phaseShift 25 | 350 | 2 | 20 |
| 50896 | 2740 | fighting | 2 | attack/attack3 | 100 | walk 4 | 350 | 2 | 20 |
| 51012 | 2753 | fighting | 2 | attack/attack3 13 | 100 | idle 9 | 350 | 2 | 20 |
| 51257 | 2766 | fighting | 2 | attack/attack3 26 | 100 | guard 11 [guard] | 350 | 0 | 20 |
| 51504 | 2787 | fighting | 2 | attack/attack3 47 | 100 | guard 32 [guard] | 350 | 0 | 20 |
| 51765 | 2797 | fighting | 2 | attack/attack3 57 | 100 | guard 42 [guard] | 350 | 0 | 20 |
| 52009 | 2809 | fighting | 2 | idle 11 | 100 | guard 54 [guard] | 350 | 0 | 20 |
| 52252 | 2823 | fighting | 2 | idle 25 | 100 | idle 10 | 350 | 0 | 20 |
| 52504 | 2838 | fighting | 2 | walk/walk 2 | 100 | broadSwing 8 [broadSwing] | 350 | 0 | 20 |
| 52757 | 2862 | fighting | 2 | walk/walk 26 | 100 | broadSwing 32 [broadSwing] | 350 | 0 | 20 |
| 53009 | 2878 | fighting | 2 | walk/walk 42 | 100 | broadSwing 48 | 350 | 0 | 20 |
| 53251 | 2887 | fighting | 2 | walk/walk 51 | 100 | broadSwing 57 | 350 | 0 | 20 |
| 53504 | 2901 | fighting | 2 | attack/attack1 10 | 100 | broadSwing 71 | 350 | 0 | 20 |
| 53769 | 2923 | fighting | 2 | attack/attack1 32 | 100 | broadSwing 93 | 344 | 1 | 20 |
| 54012 | 2932 | fighting | 2 | attack/attack2 6 | 100 | walk 5 | 344 | 1 | 20 |
| 54647 | 2954 | fighting | 2 | attack/attack2 28 | 100 | hit 6 | 338 | 2 | 20 |
| 54984 | 2968 | fighting | 2 | attack/attack3 5 | 100 | idle 1 | 338 | 2 | 20 |
| 55021 | 2975 | fighting | 2 | attack/attack3 12 | 100 | idle 8 | 338 | 2 | 20 |
| 55253 | 2996 | fighting | 2 | attack/attack3 33 | 100 | hit 8 | 330 | 3 | 20 |
| 55503 | 3010 | fighting | 2 | attack/attack4 6 | 100 | idle 3 | 330 | 3 | 20 |
| 55756 | 3022 | fighting | 2 | attack/attack4 18 | 100 | idle 15 | 330 | 3 | 20 |
| 56009 | 3040 | fighting | 2 | attack/attack4 36 | 100 | knockdown | 316 | 4 | 20 |
| 56257 | 3056 | fighting | 2 | attack/attack4 52 | 100 | knockdown 16 | 316 | 4 | 20 |
| 56506 | 3072 | fighting | 2 | attack/attack4 68 | 100 | knockdown 32 | 316 | 4 | 20 |
| 57091 | 3083 | fighting | 2 | idle 3 | 100 | getup 3 | 316 | 4 | 20 |
| 57262 | 3093 | fighting | 2 | idle 13 | 100 | getup 13 | 316 | 4 | 20 |
| 57503 | 3109 | fighting | 2 | idle 29 | 100 | getup 29 | 316 | 4 | 20 |
| 57826 | 3115 | fighting | 2 | idle 35 | 100 | walk | 316 | 4 | 20 |
| 58012 | 3127 | fighting | 2 | idle 47 | 100 | idle 6 | 316 | 4 | 20 |
| 58255 | 3143 | fighting | 2 | idle 63 | 100 | idle 22 | 316 | 4 | 20 |
| 58516 | 3157 | fighting | 2 | idle 77 | 100 | idle 36 | 316 | 4 | 20 |
| 58751 | 3168 | fighting | 2 | walk/walk 4 | 100 | broadSwing 8 [broadSwing] | 316 | 4 | 20 |
| 59009 | 3186 | fighting | 2 | walk/walk 22 | 100 | broadSwing 26 [broadSwing] | 316 | 4 | 20 |
| 59250 | 3202 | fighting | 2 | walk/walk 38 | 100 | broadSwing 42 [broadSwing] | 316 | 4 | 20 |
| 59577 | 3215 | fighting | 2 | walk/walk 51 | 100 | broadSwing 55 | 316 | 4 | 20 |
| 59861 | 3227 | fighting | 2 | attack/attack1 5 | 100 | broadSwing 67 | 316 | 0 | 20 |
| 60038 | 3247 | fighting | 2 | attack/attack1 25 | 100 | broadSwing 87 | 310 | 1 | 20 |
| 60288 | 3258 | fighting | 2 | attack/attack2 1 | 100 | walk 1 | 310 | 1 | 20 |
| 60501 | 3276 | fighting | 2 | attack/attack2 19 | 100 | idle 9 | 310 | 1 | 20 |
| 60960 | 3285 | fighting | 2 | attack/attack2 28 | 100 | hit 6 | 304 | 2 | 20 |
| 61008 | 3291 | fighting | 2 | attack/attack2 34 | 100 | hit 12 | 304 | 2 | 20 |
| 61257 | 3307 | fighting | 2 | attack/attack3 13 | 100 | idle 10 | 304 | 2 | 20 |
| 61504 | 3330 | fighting | 2 | attack/attack3 36 | 100 | hit 11 | 296 | 3 | 20 |
| 61895 | 3347 | fighting | 2 | attack/attack4 12 | 100 | idle 9 | 296 | 3 | 20 |
| 62009 | 3357 | fighting | 2 | attack/attack4 22 | 100 | idle 19 | 296 | 3 | 20 |
| 62261 | 3375 | fighting | 2 | attack/attack4 40 | 100 | knockdown 4 | 282 | 4 | 20 |
| 62510 | 3390 | fighting | 2 | attack/attack4 55 | 100 | knockdown 19 | 282 | 4 | 20 |
| 62757 | 3405 | fighting | 2 | attack/attack4 70 | 100 | knockdown 34 | 282 | 4 | 20 |
| 63181 | 3414 | fighting | 2 | idle 3 | 100 | getup 3 | 282 | 4 | 20 |
| 63262 | 3420 | fighting | 2 | idle 9 | 100 | getup 9 | 282 | 4 | 20 |
| 63503 | 3435 | fighting | 2 | idle 24 | 100 | getup 24 | 282 | 4 | 20 |
| 63838 | 3448 | fighting | 2 | idle 37 | 100 | walk 2 | 282 | 4 | 20 |
| 64005 | 3463 | fighting | 2 | idle 52 | 100 | idle 11 | 282 | 4 | 20 |
| 64257 | 3480 | fighting | 2 | idle 69 | 100 | idle 28 | 282 | 4 | 20 |
| 64578 | 3492 | fighting | 2 | idle 81 | 100 | guard 4 [guard] | 282 | 4 | 20 |
| 64762 | 3507 | fighting | 2 | idle 96 | 100 | guard 19 [guard] | 282 | 4 | 20 |
| 65009 | 3525 | fighting | 2 | idle 114 | 100 | guard 37 [guard] | 282 | 4 | 20 |
| 65264 | 3536 | fighting | 2 | idle 125 | 100 | guard 48 [guard] | 282 | 4 | 20 |
| 65508 | 3555 | fighting | 2 | idle 144 | 100 | idle 9 | 282 | 0 | 20 |
| 65828 | 3568 | fighting | 2 | idle 157 | 100 | broadSwing 2 [broadSwing] | 282 | 0 | 20 |
| 66008 | 3583 | fighting | 2 | walk/walk 14 | 100 | broadSwing 17 [broadSwing] | 282 | 0 | 20 |
| 66276 | 3602 | fighting | 2 | walk/walk 33 | 100 | broadSwing 36 [broadSwing] | 282 | 0 | 20 |
| 66502 | 3615 | fighting | 2 | walk/walk 46 | 100 | broadSwing 49 | 282 | 0 | 20 |
| 66754 | 3622 | fighting | 2 | walk/walk 53 | 100 | broadSwing 56 | 282 | 0 | 20 |
| 67017 | 3632 | fighting | 2 | attack/attack1 6 | 100 | broadSwing 66 | 282 | 0 | 20 |
| 67257 | 3656 | fighting | 2 | attack/attack1 30 | 100 | broadSwing 90 | 276 | 1 | 20 |
| 67553 | 3665 | fighting | 2 | attack/attack2 4 | 100 | walk 2 | 276 | 1 | 20 |
| 68182 | 3686 | fighting | 2 | attack/attack2 25 | 100 | hit 3 | 270 | 2 | 20 |
| 68276 | 3698 | fighting | 2 | attack/attack3 | 100 | hit 15 | 270 | 2 | 20 |
| 68507 | 3707 | fighting | 2 | attack/attack3 9 | 100 | idle 5 | 270 | 2 | 20 |
| 68751 | 3729 | fighting | 2 | attack/attack3 31 | 100 | hit 6 | 262 | 3 | 20 |
| 69015 | 3744 | fighting | 2 | attack/attack4 5 | 100 | idle 2 | 262 | 3 | 20 |
| 69298 | 3753 | fighting | 2 | attack/attack4 14 | 100 | idle 11 | 262 | 3 | 20 |
| 69509 | 3772 | fighting | 2 | attack/attack4 33 | 100 | idle 30 | 262 | 3 | 20 |
| 69758 | 3789 | fighting | 2 | attack/attack4 50 | 100 | knockdown 14 | 248 | 4 | 20 |
| 70015 | 3804 | fighting | 2 | attack/attack4 65 | 100 | knockdown 29 | 248 | 4 | 20 |
| 70506 | 3817 | fighting | 2 | idle 2 | 100 | getup 2 | 248 | 4 | 20 |
| 70753 | 3832 | fighting | 2 | idle 17 | 100 | getup 17 | 248 | 4 | 20 |
| 71003 | 3847 | fighting | 2 | idle 32 | 100 | getup 32 | 248 | 4 | 20 |
| 71255 | 3857 | fighting | 2 | idle 42 | 100 | idle 2 | 248 | 4 | 20 |
| 71502 | 3877 | fighting | 2 | idle 62 | 100 | idle 22 | 248 | 4 | 20 |
| 71751 | 3892 | fighting | 2 | idle 77 | 100 | idle 37 | 248 | 4 | 20 |
| 72003 | 3903 | fighting | 2 | walk/walk 4 | 100 | broadSwing 7 [broadSwing] | 248 | 4 | 20 |
| 72251 | 3922 | fighting | 2 | walk/walk 23 | 100 | broadSwing 26 [broadSwing] | 248 | 4 | 20 |
| 72502 | 3937 | fighting | 2 | walk/walk 38 | 100 | broadSwing 41 [broadSwing] | 248 | 4 | 20 |
| 72818 | 3949 | fighting | 2 | walk/walk 5 | 100 | broadSwing 53 | 248 | 4 | 20 |
| 73047 | 3960 | fighting | 2 | attack/attack1 4 | 100 | broadSwing 64 | 248 | 0 | 20 |
| 73253 | 3981 | fighting | 2 | attack/attack1 25 | 100 | broadSwing 85 | 242 | 1 | 20 |
| 73559 | 3996 | fighting | 2 | attack/attack2 5 | 100 | walk 3 | 242 | 1 | 20 |
| 73756 | 4011 | fighting | 2 | attack/attack2 20 | 100 | idle 6 | 242 | 1 | 20 |
| 74262 | 4020 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 236 | 2 | 20 |
| 74590 | 4033 | fighting | 2 | attack/attack3 5 | 100 | idle 1 | 236 | 2 | 20 |
| 74754 | 4050 | fighting | 2 | attack/attack3 22 | 100 | idle 18 | 236 | 2 | 20 |
| 75002 | 4065 | fighting | 2 | attack/attack3 37 | 100 | hit 12 | 228 | 3 | 20 |
| 75401 | 4082 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 228 | 3 | 20 |
| 75507 | 4090 | fighting | 2 | attack/attack4 21 | 100 | idle 18 | 228 | 3 | 20 |
| 75761 | 4110 | fighting | 2 | attack/attack4 41 | 100 | knockdown 5 | 214 | 4 | 20 |
| 76012 | 4125 | fighting | 2 | attack/attack4 56 | 100 | knockdown 20 | 214 | 4 | 20 |
| 76264 | 4140 | fighting | 2 | attack/attack4 71 | 100 | knockdown 35 | 214 | 4 | 20 |
| 76763 | 4147 | fighting | 2 | idle 2 | 100 | getup 2 | 214 | 4 | 20 |
| 77007 | 4162 | fighting | 2 | idle 17 | 100 | getup 17 | 214 | 4 | 20 |
| 77253 | 4177 | fighting | 2 | idle 32 | 100 | getup 32 | 214 | 4 | 20 |
| 77502 | 4187 | fighting | 2 | idle 42 | 100 | idle 2 | 214 | 4 | 20 |
| 77757 | 4207 | fighting | 2 | idle 62 | 100 | idle 22 | 214 | 4 | 20 |
| 78013 | 4222 | fighting | 2 | idle 77 | 100 | idle 37 | 214 | 4 | 20 |
| 78263 | 4226 | fighting | 2 | idle 81 | 100 | guard 2 [guard] | 214 | 4 | 20 |
| 78504 | 4241 | fighting | 2 | idle 96 | 100 | guard 17 [guard] | 214 | 4 | 20 |
| 78758 | 4256 | fighting | 2 | idle 111 | 100 | guard 32 [guard] | 214 | 4 | 20 |
| 79072 | 4268 | fighting | 2 | idle 123 | 100 | guard 44 [guard] | 214 | 4 | 20 |
| 79262 | 4284 | fighting | 2 | idle 139 | 100 | idle 2 | 214 | 4 | 20 |
| 79507 | 4301 | fighting | 2 | idle 156 | 100 | idle 19 | 214 | 0 | 20 |
| 79756 | 4311 | fighting | 2 | walk/walk 5 | 100 | broadSwing 9 [broadSwing] | 214 | 0 | 20 |
| 80007 | 4331 | fighting | 2 | walk/walk 25 | 100 | broadSwing 29 [broadSwing] | 214 | 0 | 20 |
| 80260 | 4346 | fighting | 2 | walk/walk 40 | 100 | broadSwing 44 | 214 | 0 | 20 |
| 80510 | 4356 | fighting | 2 | walk/walk 50 | 100 | broadSwing 54 | 214 | 0 | 20 |
| 80775 | 4372 | fighting | 2 | attack/attack1 10 | 100 | broadSwing 70 | 214 | 0 | 20 |
| 81026 | 4393 | fighting | 2 | attack/attack1 31 | 100 | broadSwing 91 | 208 | 1 | 20 |
| 81276 | 4403 | fighting | 2 | attack/attack2 6 | 100 | walk 4 | 208 | 1 | 20 |
| 81773 | 4426 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 202 | 2 | 20 |
| 82005 | 4450 | fighting | 2 | attack/attack3 16 | 100 | idle 12 | 202 | 2 | 20 |
| 82275 | 4467 | fighting | 2 | attack/attack3 33 | 100 | hit 8 | 194 | 3 | 20 |
| 82514 | 4481 | fighting | 2 | attack/attack4 6 | 100 | idle 3 | 194 | 3 | 20 |
| 82764 | 4492 | fighting | 2 | attack/attack4 17 | 100 | idle 14 | 194 | 3 | 20 |
| 83005 | 4511 | fighting | 3 | attack/attack4 36 | 100 | knockdown | 180 | 4 | 20 |
| 83257 | 4526 | fighting | 3 | attack/attack4 51 | 100 | knockdown 15 | 180 | 4 | 20 (muted) |
| 83513 | 4541 | fighting | 3 | attack/attack4 66 | 100 | knockdown 30 | 180 | 4 | 20 |
| 84007 | 4554 | fighting | 3 | idle 3 | 100 | getup 3 | 180 | 4 | 20 |
| 84258 | 4569 | fighting | 3 | idle 18 | 100 | getup 18 | 180 | 4 | 20 |
| 84509 | 4584 | fighting | 3 | idle 33 | 100 | getup 33 | 180 | 4 | 20 |
| 84762 | 4592 | fighting | 3 | attack/attack1 2 | 100 | phaseShift 6 | 180 | 4 | 20 |
| 85015 | 4613 | fighting | 3 | attack/attack1 23 | 100 | phaseShift 27 | 174 | 5 | 20 |
| 85253 | 4625 | fighting | 3 | attack/attack2 | 100 | walk 4 | 174 | 5 | 20 |
| 85611 | 4645 | fighting | 3 | attack/attack2 20 | 100 | spinWindup 5 [spin] | 174 | 5 | 20 |
| 85801 | 4652 | fighting | 3 | attack/attack2 27 | 100 | spinWindup 12 [spin] | 168 | 6 | 20 |
| 86088 | 4672 | fighting | 3 | attack/attack3 10 | 100 | spinWindup 32 [spin] | 168 | 6 | 20 |
| 86368 | 4682 | fighting | 3 | knockdown/knockdown 6 | 86 | spin 8 | 168 | 0 | 20 |
| 86507 | 4700 | fighting | 3 | knockdown/knockdown 24 | 86 | spin 26 | 168 | 0 | 20 |
| 86757 | 4719 | fighting | 3 | getup/getup 11 | 86 | spin 45 | 168 | 0 | 20 |
| 87001 | 4734 | fighting | 3 | getup/getup 26 | 86 | spin 60 | 168 | 0 | 20 |
| 87270 | 4738 | fighting | 3 | getup/getup 30 | 86 | spin 64 | 168 | 0 | 20 |
| 87556 | 4751 | fighting | 3 | idle 7 | 86 | spin 77 | 168 | 0 | 20 |
| 87763 | 4757 | fighting | 3 | attack/attack1 5 | 86 | spin 83 | 168 | 0 | 20 |
| 88165 | 4781 | fighting | 3 | attack/attack1 29 | 86 | hit 9 | 162 | 1 | 20 |
| 88258 | 4793 | fighting | 3 | attack/attack2 6 | 86 | idle 2 | 162 | 1 | 20 |
| 88624 | 4814 | fighting | 3 | attack/attack2 27 | 86 | hit 5 | 156 | 2 | 20 |
| 88753 | 4824 | fighting | 3 | attack/attack3 | 86 | hit 15 | 156 | 2 | 20 |
| 89024 | 4840 | fighting | 3 | attack/attack3 16 | 86 | idle 13 | 156 | 2 | 20 |
| 89276 | 4860 | fighting | 3 | attack/attack3 36 | 86 | hit 11 | 148 | 3 | 20 |
| 89516 | 4873 | fighting | 3 | attack/attack4 8 | 86 | idle 5 | 148 | 3 | 20 |
| 89753 | 4883 | fighting | 3 | attack/attack4 18 | 86 | idle 15 | 148 | 3 | 20 |
| 90006 | 4903 | fighting | 3 | attack/attack4 38 | 86 | knockdown 2 | 134 | 4 | 20 |
| 90261 | 4918 | fighting | 3 | attack/attack4 53 | 86 | knockdown 17 | 134 | 4 | 20 |
| 90503 | 4933 | fighting | 3 | attack/attack4 68 | 86 | knockdown 32 | 134 | 4 | 20 |
| 90942 | 4944 | fighting | 3 | idle 3 | 86 | getup 3 | 134 | 4 | 20 |
| 91005 | 4948 | fighting | 3 | idle 7 | 86 | getup 7 | 134 | 4 | 20 |
| 91260 | 4963 | fighting | 3 | idle 22 | 86 | getup 22 | 134 | 4 | 20 |
| 91613 | 4978 | fighting | 3 | idle 37 | 86 | walk 2 | 134 | 4 | 20 |
| 91762 | 4991 | fighting | 3 | idle 50 | 86 | idle 10 | 134 | 4 | 20 |
| 92001 | 5008 | fighting | 3 | idle 67 | 86 | idle 27 | 134 | 4 | 20 |
| 92357 | 5023 | fighting | 3 | idle 82 | 86 | broadSwing 2 [broadSwing] | 134 | 4 | 20 |
| 92507 | 5036 | fighting | 3 | walk/walk 12 | 86 | broadSwing 15 [broadSwing] | 134 | 4 | 20 |
| 92774 | 5055 | fighting | 3 | walk/walk 31 | 86 | broadSwing 34 [broadSwing] | 134 | 4 | 20 |
| 93011 | 5068 | fighting | 3 | walk/walk 44 | 86 | broadSwing 47 | 134 | 4 | 20 |
| 93257 | 5079 | fighting | 3 | walk/walk 55 | 86 | broadSwing 58 | 134 | 4 | 20 |
| 93503 | 5093 | fighting | 3 | attack/attack1 10 | 86 | broadSwing 72 | 134 | 0 | 20 |
| 93757 | 5113 | fighting | 3 | attack/attack1 30 | 86 | broadSwing 92 | 128 | 1 | 20 |
| 94025 | 5124 | fighting | 3 | attack/attack2 6 | 86 | walk 6 | 128 | 1 | 20 |
| 94701 | 5144 | fighting | 3 | attack/attack2 26 | 86 | hit 4 | 122 | 2 | 20 |
| 94754 | 5154 | fighting | 3 | attack/attack2 36 | 86 | hit 14 | 122 | 2 | 20 |
| 95025 | 5175 | fighting | 3 | attack/attack3 20 | 86 | idle 17 | 122 | 2 | 20 |
| 95252 | 5190 | fighting | 3 | attack/attack3 35 | 86 | hit 10 | 114 | 3 | 20 |
| 95572 | 5209 | fighting | 3 | attack/attack4 13 | 86 | idle 10 | 114 | 3 | 20 |
| 95757 | 5224 | fighting | 3 | attack/attack4 28 | 86 | idle 25 | 114 | 3 | 20 |
| 96000 | 5240 | fighting | 3 | attack/attack4 44 | 86 | knockdown 8 | 100 | 4 | 20 |
| 96252 | 5255 | fighting | 3 | attack/attack4 59 | 86 | knockdown 23 | 100 | 4 | 20 |
| 96502 | 5270 | fighting | 3 | attack/attack4 74 | 86 | knockdown 38 | 100 | 4 | 20 |
| 96958 | 5274 | fighting | 3 | idle 2 | 86 | getup 2 | 100 | 4 | 20 |
| 97009 | 5278 | fighting | 3 | idle 6 | 86 | getup 6 | 100 | 4 | 20 |
| 97252 | 5293 | fighting | 3 | idle 21 | 86 | getup 21 | 100 | 4 | 20 |
| 97645 | 5309 | fighting | 3 | idle 37 | 86 | walk 2 | 100 | 4 | 20 |
| 97758 | 5319 | fighting | 3 | idle 47 | 86 | idle 7 | 100 | 4 | 20 |
| 98013 | 5338 | fighting | 3 | idle 66 | 86 | idle 26 | 100 | 4 | 20 |
| 98369 | 5354 | fighting | 3 | walk/walk 1 | 86 | broadSwing 6 [broadSwing] | 100 | 4 | 20 |
| 98502 | 5365 | fighting | 3 | walk/walk 12 | 86 | broadSwing 17 [broadSwing] | 100 | 4 | 20 |
| 98757 | 5383 | fighting | 3 | walk/walk 30 | 86 | broadSwing 35 [broadSwing] | 100 | 4 | 20 |
| 99002 | 5398 | fighting | 3 | walk/walk 45 | 86 | broadSwing 50 | 100 | 4 | 20 |
| 99462 | 5417 | fighting | 3 | attack/attack1 8 | 86 | broadSwing 69 | 100 | 0 | 20 |
| 99501 | 5420 | fighting | 3 | attack/attack1 11 | 86 | broadSwing 72 | 100 | 0 | 20 |
| 99766 | 5443 | fighting | 3 | attack/attack1 34 | 86 | broadSwing 95 | 94 | 1 | 20 |
| 100006 | 5454 | fighting | 3 | attack/attack2 10 | 86 | idle 1 | 94 | 1 | 20 |
| 100467 | 5470 | fighting | 3 | attack/attack2 26 | 86 | hit 4 | 88 | 2 | 20 |
| 100501 | 5477 | fighting | 3 | attack/attack2 33 | 86 | hit 11 | 88 | 2 | 20 |
| 100757 | 5503 | fighting | 3 | attack/attack3 22 | 86 | idle 19 | 88 | 2 | 20 |
| 101003 | 5518 | fighting | 3 | attack/attack3 37 | 86 | hit 12 | 80 | 3 | 20 |
| 101388 | 5535 | fighting | 3 | attack/attack4 13 | 86 | idle 10 | 80 | 3 | 20 |
| 101507 | 5545 | fighting | 3 | attack/attack4 23 | 86 | idle 20 | 80 | 3 | 20 |
| 101751 | 5563 | fighting | 3 | attack/attack4 41 | 86 | knockdown 5 | 66 | 4 | 20 |
| 102006 | 5576 | fighting | 3 | attack/attack4 54 | 86 | knockdown 18 | 66 | 4 | 20 |
| 102257 | 5592 | fighting | 3 | attack/attack4 70 | 86 | knockdown 34 | 66 | 4 | 20 |
| 102634 | 5600 | fighting | 3 | idle 2 | 86 | getup 2 | 66 | 4 | 20 |
| 102757 | 5608 | fighting | 3 | idle 10 | 86 | getup 10 | 66 | 4 | 20 |
| 103002 | 5623 | fighting | 3 | idle 25 | 86 | getup 25 | 66 | 4 | 20 |
| 103307 | 5635 | fighting | 3 | idle 37 | 86 | walk 2 | 66 | 4 | 20 |
| 103509 | 5650 | fighting | 3 | idle 52 | 86 | idle 12 | 66 | 4 | 20 |
| 103760 | 5668 | fighting | 3 | idle 70 | 86 | idle 30 | 66 | 4 | 20 |
| 104166 | 5681 | fighting | 3 | idle 83 | 86 | spinWindup 3 [spin] | 66 | 4 | 20 |
| 104265 | 5687 | fighting | 3 | walk/walk 5 | 86 | spinWindup 9 [spin] | 66 | 4 | 20 |
| 104636 | 5704 | fighting | 3 | walk/walk 22 | 86 | spinWindup 26 [spin] | 66 | 4 | 20 |
| 104755 | 5714 | fighting | 3 | walk/walk 4 | 86 | spin 2 | 66 | 4 | 20 |
| 105026 | 5732 | fighting | 3 | idle 1 | 86 | spin 20 | 66 | 4 | 20 |
| 105255 | 5742 | fighting | 3 | attack/attack1 8 | 86 | spin 30 | 66 | 0 | 20 |
| 105509 | 5762 | fighting | 3 | attack/attack1 28 | 86 | spin 50 | 60 | 1 | 20 |
| 105765 | 5777 | fighting | 3 | attack/attack2 8 | 86 | spin 65 | 60 | 1 | 20 |
| 106003 | 5792 | fighting | 3 | attack/attack2 23 | 86 | spin 80 | 54 | 2 | 20 |
| 106433 | 5804 | fighting | 3 | attack/attack2 35 | 86 | walk 7 | 54 | 2 | 20 |
| 106525 | 5815 | fighting | 3 | attack/attack3 9 | 86 | idle 9 | 54 | 2 | 20 |
| 106870 | 5830 | fighting | 3 | attack/attack3 24 | 86 | broadSwing 9 [broadSwing] | 54 | 2 | 20 |
| 107026 | 5840 | fighting | 3 | attack/attack3 34 | 86 | broadSwing 19 [broadSwing] | 46 | 3 | 20 |
| 107261 | 5854 | fighting | 3 | attack/attack4 7 | 86 | broadSwing 33 [broadSwing] | 46 | 3 | 20 |
| 107701 | 5866 | fighting | 3 | hit/hit 5 | 72 | broadSwing 45 | 46 | 0 | 20 |
| 108214 | 5877 | fighting | 3 | idle | 72 | broadSwing 56 | 46 | 0 | 20 |
| 108414 | 5891 | fighting | 3 | attack/attack1 6 | 72 | broadSwing 70 | 46 | 0 | 20 |
| 108509 | 5904 | fighting | 3 | attack/attack1 19 | 72 | broadSwing 83 | 46 | 0 | 20 |
| 108823 | 5922 | fighting | 3 | attack/attack2 2 | 72 | walk 4 | 40 | 1 | 20 |
| 109195 | 5943 | fighting | 3 | attack/attack2 23 | 72 | hit 1 | 34 | 2 | 20 |
| 109376 | 5951 | fighting | 3 | attack/attack2 31 | 72 | hit 9 | 34 | 2 | 20 |
| 109501 | 5965 | fighting | 3 | attack/attack3 8 | 72 | idle 4 | 34 | 2 | 20 |
| 109809 | 5987 | fighting | 3 | attack/attack3 30 | 72 | hit 5 | 26 | 3 | 20 |
| 110003 | 6001 | fighting | 3 | attack/attack4 3 | 72 | idle | 26 | 3 | 20 |
| 110254 | 6013 | fighting | 3 | attack/attack4 15 | 72 | idle 12 | 26 | 3 | 20 |
| 110509 | 6033 | fighting | 3 | attack/attack4 35 | 72 | idle 32 | 26 | 3 | 20 |
| 110758 | 6048 | fighting | 3 | attack/attack4 50 | 72 | knockdown 14 | 12 | 4 | 20 |
| 111010 | 6063 | fighting | 3 | attack/attack4 65 | 72 | knockdown 29 | 12 | 4 | 20 |
| 111492 | 6076 | fighting | 3 | idle 2 | 72 | getup 2 | 12 | 4 | 20 |
| 111757 | 6093 | fighting | 3 | idle 19 | 72 | getup 19 | 12 | 4 | 20 |
| 112155 | 6110 | fighting | 3 | idle 36 | 72 | walk 1 | 12 | 4 | 20 |
| 112263 | 6118 | fighting | 3 | idle 44 | 72 | idle 5 | 12 | 4 | 20 |
| 112507 | 6138 | fighting | 3 | idle 64 | 72 | idle 25 | 12 | 4 | 20 |
| 112758 | 6153 | fighting | 3 | idle 79 | 72 | idle 40 | 12 | 4 | 20 |
| 113020 | 6161 | fighting | 3 | idle 87 | 72 | guard 4 [guard] | 12 | 4 | 20 |
| 113257 | 6182 | fighting | 3 | idle 108 | 72 | guard 25 [guard] | 12 | 4 | 20 |
| 113633 | 6200 | fighting | 3 | idle 126 | 72 | guard 43 [guard] | 12 | 4 | 20 |
| 113765 | 6210 | fighting | 3 | idle 136 | 72 | guard 53 [guard] | 12 | 4 | 20 |
| 114003 | 6215 | fighting | 3 | idle 141 | 72 | idle | 12 | 0 | 20 |
| 114259 | 6215 | fighting | 3 | idle 141 | 72 | idle | 12 | 0 | 20 |
| 114507 | 6230 | fighting | 3 | idle 156 | 72 | idle 15 | 12 | 0 | 20 |
| 114761 | 6238 | fighting | 3 | idle 164 | 72 | broadSwing 2 [broadSwing] | 12 | 0 | 20 |
| 115003 | 6259 | fighting | 3 | walk/walk 20 | 72 | broadSwing 23 [broadSwing] | 12 | 0 | 20 |
| 115266 | 6275 | fighting | 3 | walk/walk 36 | 72 | broadSwing 39 [broadSwing] | 12 | 0 | 20 |
| 115611 | 6290 | fighting | 3 | walk/walk 51 | 72 | broadSwing 54 | 12 | 0 | 20 |
| 115862 | 6304 | fighting | 3 | attack/attack1 8 | 72 | broadSwing 68 | 12 | 0 | 20 |
| 116001 | 6317 | fighting | 3 | attack/attack1 21 | 72 | broadSwing 81 | 6 | 1 | 20 |
| 116416 | 6336 | fighting | 3 | attack/attack2 5 | 72 | walk 3 | 6 | 1 | 20 |
| 116503 | 6344 | fighting | 3 | attack/attack2 13 | 72 | idle | 6 | 1 | 20 |
| 116891 | 6353 | fighting | 3 | idle | 72 | defeat 5 | 0 | 2 | 20 |
| 117133 | 6353 | fighting | 3 | idle | 72 | defeat 12 | 0 | 2 | 20 |
| 117255 | 6353 | fighting | 3 | idle | 72 | defeat 23 | 0 | 2 | 20 |
| 117558 | 6353 | result | 3 | victory/victory 2 | 72 | defeat 36 | 0 | 2 | 20 |
| 117757 | 6353 | result | 3 | victory/victory 18 | 72 | defeat 52 | 0 | 2 | 20 |
| 118005 | 6353 | result | 3 | victory/victory 36 | 72 | defeat 70 | 0 | 2 | 20 |
| 118311 | 4 | fighting | 1 | idle 4 | 100 | walk 3 | 600 | 0 | 20 |
| 118500 | 21 | fighting | 1 | idle 21 | 100 | walk 20 | 600 | 0 | 20 |

> Video playback note: raw wall 118.5 s vs simulated 105.95 s; the MP4 is time-compressed by factor 1.118 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
>
> Audio note: synchronized live game mix (post-compressor procedural music/cues, silence while muted) captured with MediaRecorder; audio start offset in raw video 1.845 s; same time-compression applied (atempo). Raw audio: e2e/.artifacts/footage/full-duel-audio.webm.
