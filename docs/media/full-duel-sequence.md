# full-duel — timestamped gameplay sequence

Recorded 2026-12-16T11:30:04.845Z at 1280×720, Chrome (real keyboard events).
Wall 126.26 s · simulated 108.25 s across 1 scene(s) at 60 Hz · rows 474

Notes: Full AI-driven duel played with real Playwright keyboard events by the practiced-player bot; no staged hits. Mute toggled at the start and at each phase transition; audio cues are procedural Web Audio (no audio track is captured in the video — cue counts and mute states are in this sequence and the e2e report).

## Markers

| ms | sim tick | marker |
| ---: | ---: | --- |
| 2 | 4 | Enter: full real-key duel starts |
| 244 | 11 | M toggles sound OFF (audio.muted=true, unlock=true, context=running) |
| 480 | 19 | M toggles sound back ON (audio.muted=false) |
| 503 | 19 | phase 1 seen (HP 600/600, musicPhase 1) |
| 1525 | 42 | first rush warning seen (tick 41) |
| 9694 | 405 | first guard warning seen (tick 403) |
| 11081 | 481 | first broadSwing warning seen (tick 478) |
| 56067 | 2849 | phase 2 seen (HP 356/600, musicPhase 2) |
| 56381 | 2858 | phase 2 mute check: M → muted=true |
| 56627 | 2861 | phase 2 mute check: M → muted=false |
| 90876 | 4738 | phase 3 seen (HP 180/600, musicPhase 3) |
| 91039 | 4748 | phase 3 mute check: M → muted=true |
| 91220 | 4760 | phase 3 mute check: M → muted=false |
| 99941 | 5199 | first spin warning seen (tick 5196) |
| 125330 | 6491 | playthrough ended in mode=result (sim tick 6491, HP Guan Yu 44, Lü Bu 0) |
| 126063 | 4 | Enter on result overlay: retry starts a fresh duel (100/600) |

## State changes (simulation ticks)

| ms | tick | mode | phase | Guan Yu | HP | Lü Bu | HP | combo | audio cues |
| ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: | --- |
| 282 | 13 | fighting | 1 | idle 13 | 100 | walk 12 | 600 | 0 | 2 |
| 504 | 19 | fighting | 1 | idle 19 | 100 | walk 18 | 600 | 0 | 2 |
| 759 | 27 | fighting | 1 | idle 27 | 100 | walk 26 | 600 | 0 | 3 |
| 1002 | 34 | fighting | 1 | idle 34 | 100 | walk 33 | 600 | 0 | 3 |
| 1251 | 38 | fighting | 1 | idle 38 | 100 | walk 37 | 600 | 0 | 3 |
| 1523 | 42 | fighting | 1 | idle 42 | 100 | rushWindup 1 [rush] | 600 | 0 | 4 |
| 1762 | 49 | fighting | 1 | walk/walk 6 | 100 | rushWindup 8 [rush] | 600 | 0 | 4 |
| 2000 | 57 | fighting | 1 | walk/walk 14 | 100 | rushWindup 16 [rush] | 600 | 0 | 4 |
| 2256 | 64 | fighting | 1 | walk/walk 21 | 100 | rushWindup 23 [rush] | 600 | 0 | 5 |
| 2508 | 72 | fighting | 1 | walk/walk 29 | 100 | rushWindup 31 [rush] | 600 | 0 | 5 |
| 2758 | 80 | fighting | 1 | walk/walk 5 | 100 | rushCharge 3 | 600 | 0 | 5 |
| 3000 | 87 | fighting | 1 | walk/walk 12 | 100 | rushCharge 10 | 600 | 0 | 5 |
| 3315 | 91 | fighting | 1 | walk/walk 16 | 100 | rushCharge 14 | 600 | 0 | 6 |
| 3515 | 98 | fighting | 1 | walk/walk 23 | 100 | rushCharge 21 | 600 | 0 | 6 |
| 3753 | 105 | fighting | 1 | walk/walk 30 | 100 | rushCharge 28 | 600 | 0 | 6 |
| 4003 | 115 | fighting | 1 | walk/walk 8 | 100 | rushCharge 38 | 600 | 0 | 6 |
| 4445 | 133 | fighting | 1 | attack/attack1 3 | 100 | rushRecover 17 | 600 | 0 | 8 |
| 4506 | 139 | fighting | 1 | attack/attack1 9 | 100 | rushRecover 23 | 600 | 0 | 8 |
| 4944 | 162 | fighting | 1 | attack/attack1 32 | 100 | walk 1 | 594 | 1 | 9 |
| 5001 | 168 | fighting | 1 | attack/attack2 3 | 100 | walk 7 | 594 | 1 | 10 |
| 5628 | 195 | fighting | 1 | attack/attack2 30 | 100 | hit 8 | 588 | 2 | 11 |
| 5757 | 205 | fighting | 1 | attack/attack3 3 | 100 | idle 2 | 588 | 2 | 12 |
| 6188 | 232 | fighting | 1 | attack/attack3 30 | 100 | hit 5 | 580 | 3 | 13 |
| 6288 | 241 | fighting | 1 | attack/attack3 39 | 100 | hit 14 | 580 | 3 | 13 |
| 6615 | 255 | fighting | 1 | attack/attack4 12 | 100 | idle 12 | 580 | 3 | 14 |
| 6763 | 269 | fighting | 1 | attack/attack4 26 | 100 | idle 26 | 580 | 3 | 14 |
| 7000 | 286 | fighting | 1 | attack/attack4 43 | 100 | knockdown 7 | 566 | 4 | 15 |
| 7251 | 302 | fighting | 1 | attack/attack4 59 | 100 | knockdown 23 | 566 | 4 | 15 |
| 7502 | 316 | fighting | 1 | attack/attack4 73 | 100 | knockdown 37 | 566 | 4 | 15 |
| 7900 | 322 | fighting | 1 | idle 3 | 100 | getup 3 | 566 | 4 | 15 |
| 8003 | 330 | fighting | 1 | idle 11 | 100 | getup 11 | 566 | 4 | 15 |
| 8250 | 344 | fighting | 1 | idle 25 | 100 | getup 25 | 566 | 4 | 15 |
| 8668 | 355 | fighting | 1 | idle 36 | 100 | idle 2 | 566 | 4 | 15 |
| 8756 | 359 | fighting | 1 | idle 40 | 100 | idle 6 | 566 | 4 | 15 |
| 9009 | 375 | fighting | 1 | idle 56 | 100 | idle 22 | 566 | 4 | 15 |
| 9250 | 391 | fighting | 1 | idle 72 | 100 | idle 38 | 566 | 4 | 15 |
| 9693 | 405 | fighting | 1 | idle 86 | 100 | guard 3 [guard] | 566 | 4 | 16 |
| 9754 | 409 | fighting | 1 | idle 90 | 100 | guard 7 [guard] | 566 | 4 | 16 |
| 10009 | 425 | fighting | 1 | idle 106 | 100 | guard 23 [guard] | 566 | 4 | 16 |
| 10258 | 438 | fighting | 1 | idle 119 | 100 | guard 36 [guard] | 566 | 4 | 16 |
| 10510 | 445 | fighting | 1 | idle 126 | 100 | guard 43 [guard] | 566 | 4 | 16 |
| 10752 | 466 | fighting | 1 | idle 147 | 100 | idle 6 | 566 | 0 | 17 |
| 11076 | 481 | fighting | 1 | idle 162 | 100 | broadSwing 4 [broadSwing] | 566 | 0 | 18 |
| 11260 | 495 | fighting | 1 | walk/walk 13 | 100 | broadSwing 18 [broadSwing] | 566 | 0 | 18 |
| 11500 | 514 | fighting | 1 | walk/walk 3 | 100 | broadSwing 37 [broadSwing] | 566 | 0 | 19 |
| 11754 | 527 | fighting | 1 | walk/walk 16 | 100 | broadSwing 50 | 566 | 0 | 20 |
| 12019 | 540 | fighting | 1 | idle 1 | 100 | broadSwing 63 | 566 | 0 | 20 |
| 12250 | 550 | fighting | 1 | attack/attack1 8 | 100 | broadSwing 73 | 566 | 0 | 20 |
| 12730 | 578 | fighting | 1 | attack/attack2 1 | 100 | walk 4 | 560 | 1 | 20 |
| 12755 | 581 | fighting | 1 | attack/attack2 4 | 100 | walk 7 | 560 | 1 | 20 |
| 13425 | 606 | fighting | 1 | attack/attack2 29 | 100 | hit 7 | 554 | 2 | 20 |
| 13510 | 610 | fighting | 1 | attack/attack2 33 | 100 | hit 11 | 554 | 2 | 20 |
| 13754 | 626 | fighting | 1 | attack/attack3 12 | 100 | idle 11 | 554 | 2 | 20 |
| 14247 | 643 | fighting | 1 | attack/attack3 29 | 100 | hit 4 | 546 | 3 | 20 |
| 14508 | 659 | fighting | 1 | attack/attack4 4 | 100 | idle 4 | 546 | 3 | 20 |
| 14803 | 666 | fighting | 1 | attack/attack4 11 | 100 | idle 11 | 546 | 3 | 20 |
| 15002 | 687 | fighting | 1 | attack/attack4 32 | 100 | idle 32 | 546 | 3 | 20 |
| 15258 | 703 | fighting | 1 | attack/attack4 48 | 100 | knockdown 12 | 532 | 4 | 20 |
| 15510 | 718 | fighting | 1 | attack/attack4 63 | 100 | knockdown 27 | 532 | 4 | 20 |
| 16136 | 734 | fighting | 1 | idle 3 | 100 | getup 3 | 532 | 4 | 20 |
| 16254 | 742 | fighting | 1 | idle 11 | 100 | getup 11 | 532 | 4 | 20 |
| 16503 | 756 | fighting | 1 | idle 25 | 100 | getup 25 | 532 | 4 | 20 |
| 16873 | 767 | fighting | 1 | idle 36 | 100 | idle 2 | 532 | 4 | 20 |
| 17000 | 775 | fighting | 1 | idle 44 | 100 | idle 10 | 532 | 4 | 20 |
| 17256 | 789 | fighting | 1 | idle 58 | 100 | idle 24 | 532 | 4 | 20 |
| 17509 | 805 | fighting | 1 | idle 74 | 100 | idle 40 | 532 | 4 | 20 |
| 17753 | 812 | fighting | 1 | idle 81 | 100 | guard 6 [guard] | 532 | 4 | 20 |
| 18006 | 833 | fighting | 1 | idle 102 | 100 | guard 27 [guard] | 532 | 4 | 20 |
| 18404 | 849 | fighting | 1 | idle 118 | 100 | guard 43 [guard] | 532 | 4 | 20 |
| 18505 | 861 | fighting | 1 | idle 130 | 100 | guard 55 [guard] | 532 | 4 | 20 |
| 18756 | 879 | fighting | 1 | idle 148 | 100 | idle 15 | 532 | 0 | 20 |
| 19047 | 888 | fighting | 1 | idle 157 | 100 | broadSwing 3 [broadSwing] | 532 | 0 | 20 |
| 19260 | 909 | fighting | 1 | walk/walk 20 | 100 | broadSwing 24 [broadSwing] | 532 | 0 | 20 |
| 19500 | 924 | fighting | 1 | walk/walk 35 | 100 | broadSwing 39 [broadSwing] | 532 | 0 | 20 |
| 19886 | 939 | fighting | 1 | walk/walk 8 | 100 | broadSwing 54 | 532 | 0 | 20 |
| 20015 | 951 | fighting | 1 | idle 2 | 100 | broadSwing 66 | 532 | 0 | 20 |
| 20274 | 958 | fighting | 1 | attack/attack1 6 | 100 | broadSwing 73 | 532 | 0 | 20 |
| 20710 | 985 | fighting | 1 | attack/attack1 33 | 100 | walk 3 | 526 | 1 | 20 |
| 20771 | 990 | fighting | 1 | attack/attack2 3 | 100 | idle 2 | 526 | 1 | 20 |
| 21007 | 1003 | fighting | 1 | attack/attack2 16 | 100 | idle 15 | 526 | 1 | 20 |
| 21688 | 1015 | fighting | 1 | attack/attack2 28 | 100 | hit 6 | 520 | 2 | 20 |
| 21758 | 1024 | fighting | 1 | attack/attack3 | 100 | hit 15 | 520 | 2 | 20 |
| 22024 | 1030 | fighting | 1 | attack/attack3 6 | 100 | idle 5 | 520 | 2 | 20 |
| 22251 | 1047 | fighting | 1 | attack/attack3 23 | 100 | idle 22 | 520 | 2 | 20 |
| 22519 | 1063 | fighting | 1 | attack/attack3 39 | 100 | hit 14 | 512 | 3 | 20 |
| 22922 | 1074 | fighting | 1 | attack/attack4 9 | 100 | idle 9 | 512 | 3 | 20 |
| 23004 | 1078 | fighting | 1 | attack/attack4 13 | 100 | idle 13 | 512 | 3 | 20 |
| 23258 | 1094 | fighting | 1 | attack/attack4 29 | 100 | idle 29 | 512 | 3 | 20 |
| 23505 | 1110 | fighting | 1 | attack/attack4 45 | 100 | knockdown 9 | 498 | 4 | 20 |
| 23753 | 1124 | fighting | 1 | attack/attack4 59 | 100 | knockdown 23 | 498 | 4 | 20 |
| 24009 | 1140 | fighting | 1 | attack/attack4 75 | 100 | knockdown 39 | 498 | 4 | 20 |
| 24400 | 1144 | fighting | 1 | idle 3 | 100 | getup 3 | 498 | 4 | 20 |
| 24502 | 1150 | fighting | 1 | idle 9 | 100 | getup 9 | 498 | 4 | 20 |
| 24755 | 1164 | fighting | 1 | idle 23 | 100 | getup 23 | 498 | 4 | 20 |
| 25134 | 1178 | fighting | 1 | idle 37 | 100 | idle 3 | 498 | 4 | 20 |
| 25253 | 1190 | fighting | 1 | idle 49 | 100 | idle 15 | 498 | 4 | 20 |
| 25502 | 1209 | fighting | 1 | idle 68 | 100 | idle 34 | 498 | 4 | 20 |
| 25807 | 1220 | fighting | 1 | idle 79 | 100 | guard 4 [guard] | 498 | 4 | 20 |
| 26008 | 1236 | fighting | 1 | idle 95 | 100 | guard 20 [guard] | 498 | 4 | 20 |
| 26262 | 1255 | fighting | 1 | idle 114 | 100 | guard 39 [guard] | 498 | 4 | 20 |
| 26500 | 1262 | fighting | 1 | idle 121 | 100 | guard 46 [guard] | 498 | 4 | 20 |
| 26752 | 1284 | fighting | 1 | idle 143 | 100 | idle 10 | 498 | 0 | 20 |
| 27055 | 1295 | fighting | 1 | idle 154 | 100 | broadSwing 3 [broadSwing] | 498 | 0 | 20 |
| 27262 | 1312 | fighting | 1 | walk/walk 16 | 100 | broadSwing 20 [broadSwing] | 498 | 0 | 20 |
| 27500 | 1330 | fighting | 1 | walk/walk 34 | 100 | broadSwing 38 [broadSwing] | 498 | 0 | 20 |
| 27899 | 1346 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 498 | 0 | 20 |
| 28168 | 1358 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 498 | 0 | 20 |
| 28255 | 1369 | fighting | 1 | attack/attack1 16 | 100 | broadSwing 77 | 498 | 0 | 20 |
| 28684 | 1395 | fighting | 1 | attack/attack2 7 | 100 | walk 6 | 492 | 1 | 20 |
| 28750 | 1400 | fighting | 1 | attack/attack2 12 | 100 | idle | 492 | 1 | 20 |
| 29184 | 1415 | fighting | 1 | attack/attack2 27 | 100 | hit 5 | 486 | 2 | 20 |
| 29258 | 1426 | fighting | 1 | attack/attack3 1 | 100 | idle | 486 | 2 | 20 |
| 29514 | 1451 | fighting | 1 | attack/attack3 26 | 100 | hit 1 | 478 | 3 | 20 |
| 29754 | 1464 | fighting | 1 | attack/attack3 39 | 100 | hit 14 | 478 | 3 | 20 |
| 30080 | 1477 | fighting | 1 | attack/attack4 11 | 100 | idle 11 | 478 | 3 | 20 |
| 30264 | 1491 | fighting | 1 | attack/attack4 25 | 100 | idle 25 | 478 | 3 | 20 |
| 30500 | 1510 | fighting | 1 | attack/attack4 44 | 100 | knockdown 8 | 464 | 4 | 20 |
| 30750 | 1524 | fighting | 1 | attack/attack4 58 | 100 | knockdown 22 | 464 | 4 | 20 |
| 31000 | 1540 | fighting | 1 | attack/attack4 74 | 100 | knockdown 38 | 464 | 4 | 20 |
| 31407 | 1544 | fighting | 1 | idle 2 | 100 | getup 2 | 464 | 4 | 20 |
| 31501 | 1550 | fighting | 1 | idle 8 | 100 | getup 8 | 464 | 4 | 20 |
| 31752 | 1565 | fighting | 1 | idle 23 | 100 | getup 23 | 464 | 4 | 20 |
| 32158 | 1580 | fighting | 1 | idle 38 | 100 | idle 1 | 464 | 4 | 20 |
| 32256 | 1589 | fighting | 1 | idle 47 | 100 | idle 10 | 464 | 4 | 20 |
| 32505 | 1609 | fighting | 1 | idle 67 | 100 | idle 30 | 464 | 4 | 20 |
| 32879 | 1620 | fighting | 1 | idle 78 | 100 | broadSwing 2 [broadSwing] | 464 | 4 | 20 |
| 33000 | 1628 | fighting | 1 | walk/walk 7 | 100 | broadSwing 10 [broadSwing] | 464 | 4 | 20 |
| 33261 | 1644 | fighting | 1 | walk/walk 1 | 100 | broadSwing 26 [broadSwing] | 464 | 4 | 20 |
| 33523 | 1660 | fighting | 1 | walk/walk 17 | 100 | broadSwing 42 [broadSwing] | 464 | 4 | 20 |
| 33910 | 1673 | fighting | 1 | walk/walk 30 | 100 | broadSwing 55 | 464 | 4 | 20 |
| 34236 | 1688 | fighting | 1 | attack/attack1 6 | 100 | broadSwing 70 | 464 | 0 | 20 |
| 34250 | 1692 | fighting | 1 | attack/attack1 10 | 100 | broadSwing 74 | 464 | 0 | 20 |
| 34732 | 1719 | fighting | 1 | attack/attack2 2 | 100 | walk 4 | 458 | 1 | 20 |
| 34773 | 1723 | fighting | 1 | attack/attack2 6 | 100 | idle 1 | 458 | 1 | 20 |
| 35268 | 1739 | fighting | 1 | attack/attack2 22 | 100 | hit | 452 | 2 | 20 |
| 35679 | 1742 | fighting | 1 | attack/attack2 25 | 100 | hit 3 | 452 | 2 | 20 |
| 35754 | 1748 | fighting | 1 | attack/attack2 31 | 100 | hit 9 | 452 | 2 | 20 |
| 36098 | 1759 | fighting | 1 | attack/attack3 5 | 100 | idle 1 | 452 | 2 | 20 |
| 36262 | 1774 | fighting | 1 | attack/attack3 20 | 100 | idle 16 | 452 | 2 | 20 |
| 36500 | 1792 | fighting | 1 | attack/attack3 38 | 100 | hit 13 | 444 | 3 | 20 |
| 36858 | 1806 | fighting | 1 | attack/attack4 11 | 100 | idle 8 | 444 | 3 | 20 |
| 37002 | 1820 | fighting | 1 | attack/attack4 25 | 100 | idle 22 | 444 | 3 | 20 |
| 37251 | 1837 | fighting | 1 | attack/attack4 42 | 100 | knockdown 6 | 430 | 4 | 20 |
| 37515 | 1853 | fighting | 1 | attack/attack4 58 | 100 | knockdown 22 | 430 | 4 | 20 |
| 37754 | 1868 | fighting | 1 | attack/attack4 73 | 100 | knockdown 37 | 430 | 4 | 20 |
| 38246 | 1874 | fighting | 1 | idle 3 | 100 | getup 3 | 430 | 4 | 20 |
| 38501 | 1889 | fighting | 1 | idle 18 | 100 | getup 18 | 430 | 4 | 20 |
| 38931 | 1906 | fighting | 1 | idle 35 | 100 | walk | 430 | 4 | 20 |
| 39000 | 1915 | fighting | 1 | idle 44 | 100 | idle 4 | 430 | 4 | 20 |
| 39254 | 1935 | fighting | 1 | idle 64 | 100 | idle 24 | 430 | 4 | 20 |
| 39645 | 1952 | fighting | 1 | idle 81 | 100 | guard 3 [guard] | 430 | 4 | 20 |
| 39752 | 1963 | fighting | 1 | idle 92 | 100 | guard 14 [guard] | 430 | 4 | 20 |
| 40012 | 1980 | fighting | 1 | idle 109 | 100 | guard 31 [guard] | 430 | 4 | 20 |
| 40341 | 1993 | fighting | 1 | idle 122 | 100 | guard 44 [guard] | 430 | 4 | 20 |
| 40505 | 2007 | fighting | 1 | idle 136 | 100 | idle | 430 | 4 | 20 |
| 40865 | 2026 | fighting | 1 | idle 155 | 100 | broadSwing 2 [broadSwing] | 430 | 0 | 20 |
| 41005 | 2039 | fighting | 1 | walk/walk 12 | 100 | broadSwing 15 [broadSwing] | 430 | 0 | 20 |
| 41251 | 2056 | fighting | 1 | walk/walk 29 | 100 | broadSwing 32 [broadSwing] | 430 | 0 | 20 |
| 41501 | 2071 | fighting | 1 | walk/walk 44 | 100 | broadSwing 47 | 430 | 0 | 20 |
| 41761 | 2078 | fighting | 1 | walk/walk 51 | 100 | broadSwing 54 | 430 | 0 | 20 |
| 42007 | 2090 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 66 | 430 | 0 | 20 |
| 42250 | 2113 | fighting | 1 | attack/attack1 28 | 100 | broadSwing 89 | 424 | 1 | 20 |
| 42502 | 2124 | fighting | 1 | attack/attack2 4 | 100 | walk 3 | 424 | 1 | 20 |
| 43041 | 2146 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 418 | 2 | 20 |
| 43253 | 2174 | fighting | 1 | attack/attack3 17 | 100 | idle 13 | 418 | 2 | 20 |
| 43610 | 2186 | fighting | 1 | attack/attack3 29 | 100 | hit 4 | 410 | 3 | 20 |
| 43750 | 2194 | fighting | 1 | attack/attack3 37 | 100 | hit 12 | 410 | 3 | 20 |
| 44158 | 2209 | fighting | 1 | attack/attack4 11 | 100 | idle 8 | 410 | 3 | 20 |
| 44255 | 2218 | fighting | 1 | attack/attack4 20 | 100 | idle 17 | 410 | 3 | 20 |
| 44500 | 2240 | fighting | 1 | attack/attack4 42 | 100 | knockdown 6 | 396 | 4 | 20 |
| 44759 | 2253 | fighting | 1 | attack/attack4 55 | 100 | knockdown 19 | 396 | 4 | 20 |
| 45003 | 2269 | fighting | 1 | attack/attack4 71 | 100 | knockdown 35 | 396 | 4 | 20 |
| 45503 | 2277 | fighting | 1 | idle 3 | 100 | getup 3 | 396 | 4 | 20 |
| 45752 | 2291 | fighting | 1 | idle 17 | 100 | getup 17 | 396 | 4 | 20 |
| 46007 | 2307 | fighting | 1 | idle 33 | 100 | getup 33 | 396 | 4 | 20 |
| 46263 | 2317 | fighting | 1 | idle 43 | 100 | idle 3 | 396 | 4 | 20 |
| 46503 | 2337 | fighting | 1 | idle 63 | 100 | idle 23 | 396 | 4 | 20 |
| 46878 | 2353 | fighting | 1 | idle 79 | 100 | broadSwing 3 [broadSwing] | 396 | 4 | 20 |
| 47008 | 2364 | fighting | 1 | walk/walk 10 | 100 | broadSwing 14 [broadSwing] | 396 | 4 | 20 |
| 47251 | 2382 | fighting | 1 | walk/walk 28 | 100 | broadSwing 32 [broadSwing] | 396 | 4 | 20 |
| 47502 | 2398 | fighting | 1 | walk/walk 44 | 100 | broadSwing 48 | 396 | 4 | 20 |
| 47757 | 2405 | fighting | 1 | walk/walk 51 | 100 | broadSwing 55 | 396 | 4 | 20 |
| 48025 | 2417 | fighting | 1 | attack/attack1 6 | 100 | broadSwing 67 | 396 | 0 | 20 |
| 48251 | 2440 | fighting | 1 | attack/attack1 29 | 100 | broadSwing 90 | 390 | 1 | 20 |
| 48545 | 2450 | fighting | 1 | attack/attack2 4 | 100 | walk 3 | 390 | 1 | 20 |
| 49245 | 2472 | fighting | 1 | attack/attack2 26 | 100 | hit 4 | 384 | 2 | 20 |
| 49571 | 2487 | fighting | 1 | attack/attack3 4 | 100 | idle | 384 | 2 | 20 |
| 49762 | 2501 | fighting | 1 | attack/attack3 18 | 100 | idle 14 | 384 | 2 | 20 |
| 50010 | 2517 | fighting | 1 | attack/attack3 34 | 100 | hit 9 | 376 | 3 | 20 |
| 50254 | 2531 | fighting | 1 | attack/attack4 7 | 100 | idle 4 | 376 | 3 | 20 |
| 50505 | 2538 | fighting | 1 | attack/attack4 14 | 100 | idle 11 | 376 | 3 | 20 |
| 50759 | 2559 | fighting | 1 | attack/attack4 35 | 100 | idle 32 | 376 | 3 | 20 |
| 51000 | 2576 | fighting | 1 | attack/attack4 52 | 100 | knockdown 16 | 362 | 4 | 20 |
| 51261 | 2592 | fighting | 1 | attack/attack4 68 | 100 | knockdown 32 | 362 | 4 | 20 |
| 51859 | 2602 | fighting | 1 | idle 2 | 100 | getup 2 | 362 | 4 | 20 |
| 52008 | 2610 | fighting | 1 | idle 10 | 100 | getup 10 | 362 | 4 | 20 |
| 52257 | 2625 | fighting | 1 | idle 25 | 100 | getup 25 | 362 | 4 | 20 |
| 52614 | 2638 | fighting | 1 | idle 38 | 100 | walk 3 | 362 | 4 | 20 |
| 52750 | 2650 | fighting | 1 | idle 50 | 100 | idle 10 | 362 | 4 | 20 |
| 53002 | 2669 | fighting | 1 | idle 69 | 100 | idle 29 | 362 | 4 | 20 |
| 53365 | 2684 | fighting | 1 | idle 84 | 100 | guard 3 [guard] | 362 | 4 | 20 |
| 53502 | 2697 | fighting | 1 | idle 97 | 100 | guard 16 [guard] | 362 | 4 | 20 |
| 53762 | 2714 | fighting | 1 | idle 114 | 100 | guard 33 [guard] | 362 | 4 | 20 |
| 54070 | 2725 | fighting | 1 | idle 125 | 100 | guard 44 [guard] | 362 | 4 | 20 |
| 54250 | 2740 | fighting | 1 | idle 140 | 100 | idle 1 | 362 | 0 | 20 |
| 54501 | 2760 | fighting | 1 | idle 160 | 100 | idle 21 | 362 | 0 | 20 |
| 54754 | 2770 | fighting | 1 | walk/walk 4 | 100 | broadSwing 8 [broadSwing] | 362 | 0 | 20 |
| 55018 | 2792 | fighting | 1 | walk/walk 26 | 100 | broadSwing 30 [broadSwing] | 362 | 0 | 20 |
| 55264 | 2805 | fighting | 1 | walk/walk 39 | 100 | broadSwing 43 [broadSwing] | 362 | 0 | 20 |
| 55562 | 2816 | fighting | 1 | walk/walk 50 | 100 | broadSwing 54 | 362 | 0 | 20 |
| 55875 | 2831 | fighting | 1 | attack/attack1 5 | 100 | broadSwing 69 | 362 | 0 | 20 |
| 56004 | 2842 | fighting | 1 | attack/attack1 16 | 100 | broadSwing 80 | 362 | 0 | 20 |
| 56378 | 2858 | fighting | 2 | attack/attack1 32 | 100 | idle | 356 | 1 | 20 (muted) |
| 56625 | 2861 | fighting | 2 | attack/attack2 | 100 | phaseShift 2 | 356 | 1 | 20 |
| 56756 | 2872 | fighting | 2 | attack/attack2 11 | 100 | phaseShift 13 | 356 | 1 | 20 |
| 57130 | 2892 | fighting | 2 | attack/attack2 31 | 100 | phaseShift 33 | 350 | 2 | 20 |
| 57250 | 2901 | fighting | 2 | attack/attack3 3 | 100 | walk 7 | 350 | 2 | 20 |
| 57515 | 2914 | fighting | 2 | attack/attack3 16 | 100 | guard 5 [guard] | 350 | 2 | 20 |
| 57756 | 2937 | fighting | 2 | attack/attack3 39 | 100 | guard 28 [guard] | 350 | 0 | 20 |
| 58118 | 2950 | fighting | 2 | attack/attack3 52 | 100 | guard 41 [guard] | 350 | 0 | 20 |
| 58372 | 2962 | fighting | 2 | idle 6 | 100 | guard 53 [guard] | 350 | 0 | 20 |
| 58595 | 2973 | fighting | 2 | idle 17 | 100 | idle 6 | 350 | 0 | 20 |
| 58852 | 2991 | fighting | 2 | idle 35 | 100 | broadSwing 5 [broadSwing] | 350 | 0 | 20 |
| 59010 | 3010 | fighting | 2 | walk/walk 18 | 100 | broadSwing 24 [broadSwing] | 350 | 0 | 20 |
| 59250 | 3027 | fighting | 2 | walk/walk 35 | 100 | broadSwing 41 [broadSwing] | 350 | 0 | 20 |
| 59576 | 3040 | fighting | 2 | walk/walk 48 | 100 | broadSwing 54 | 350 | 0 | 20 |
| 59934 | 3058 | fighting | 2 | attack/attack1 9 | 100 | broadSwing 72 | 350 | 0 | 20 |
| 60000 | 3066 | fighting | 2 | attack/attack1 17 | 100 | broadSwing 80 | 350 | 0 | 20 |
| 60396 | 3089 | fighting | 2 | attack/attack2 5 | 100 | walk 6 | 344 | 1 | 20 |
| 60507 | 3097 | fighting | 2 | attack/attack2 13 | 100 | idle 2 | 344 | 1 | 20 |
| 61221 | 3110 | fighting | 2 | attack/attack2 26 | 100 | hit 4 | 338 | 2 | 20 |
| 61252 | 3117 | fighting | 2 | attack/attack2 33 | 100 | hit 11 | 338 | 2 | 20 |
| 61581 | 3135 | fighting | 2 | attack/attack3 14 | 100 | idle 10 | 338 | 2 | 20 |
| 61911 | 3157 | fighting | 2 | attack/attack3 36 | 100 | hit 11 | 330 | 3 | 20 |
| 62002 | 3164 | fighting | 2 | attack/attack4 2 | 100 | walk 1 | 330 | 3 | 20 |
| 62255 | 3175 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 330 | 3 | 20 |
| 62508 | 3198 | fighting | 2 | attack/attack4 36 | 100 | knockdown | 316 | 4 | 20 |
| 62758 | 3213 | fighting | 2 | attack/attack4 51 | 100 | knockdown 15 | 316 | 4 | 20 |
| 63012 | 3229 | fighting | 2 | attack/attack4 67 | 100 | knockdown 31 | 316 | 4 | 20 |
| 63500 | 3241 | fighting | 2 | idle 3 | 100 | getup 3 | 316 | 4 | 20 |
| 63750 | 3255 | fighting | 2 | idle 17 | 100 | getup 17 | 316 | 4 | 20 |
| 64009 | 3271 | fighting | 2 | idle 33 | 100 | getup 33 | 316 | 4 | 20 |
| 64253 | 3281 | fighting | 2 | idle 43 | 100 | idle 2 | 316 | 4 | 20 |
| 64501 | 3300 | fighting | 2 | idle 62 | 100 | idle 21 | 316 | 4 | 20 |
| 64934 | 3317 | fighting | 2 | idle 79 | 100 | guard 3 [guard] | 316 | 4 | 20 |
| 65007 | 3323 | fighting | 2 | idle 85 | 100 | guard 9 [guard] | 316 | 4 | 20 |
| 65250 | 3346 | fighting | 2 | idle 108 | 100 | guard 32 [guard] | 316 | 4 | 20 |
| 65586 | 3357 | fighting | 2 | idle 119 | 100 | guard 43 [guard] | 316 | 4 | 20 |
| 65757 | 3371 | fighting | 2 | idle 133 | 100 | guard 57 [guard] | 316 | 4 | 20 |
| 66129 | 3390 | fighting | 2 | idle 152 | 100 | broadSwing 4 [broadSwing] | 316 | 0 | 20 |
| 66259 | 3401 | fighting | 2 | walk/walk 7 | 100 | broadSwing 15 [broadSwing] | 316 | 0 | 20 |
| 66501 | 3421 | fighting | 2 | walk/walk 3 | 100 | broadSwing 35 [broadSwing] | 316 | 0 | 20 |
| 66753 | 3435 | fighting | 2 | walk/walk 9 | 100 | broadSwing 49 | 316 | 0 | 20 |
| 67237 | 3452 | fighting | 2 | attack/attack1 6 | 100 | broadSwing 66 | 316 | 0 | 20 |
| 67505 | 3479 | fighting | 2 | attack/attack1 33 | 100 | broadSwing 93 | 310 | 1 | 20 |
| 67759 | 3488 | fighting | 2 | attack/attack2 7 | 100 | walk 5 | 310 | 1 | 20 |
| 68473 | 3507 | fighting | 2 | attack/attack2 26 | 100 | hit 4 | 304 | 2 | 20 |
| 68509 | 3514 | fighting | 2 | attack/attack2 33 | 100 | hit 11 | 304 | 2 | 20 |
| 68805 | 3527 | fighting | 2 | attack/attack3 9 | 100 | idle 6 | 304 | 2 | 20 |
| 69003 | 3548 | fighting | 2 | attack/attack3 30 | 100 | hit 5 | 296 | 3 | 20 |
| 69261 | 3563 | fighting | 2 | attack/attack4 4 | 100 | idle 1 | 296 | 3 | 20 |
| 69501 | 3575 | fighting | 2 | attack/attack4 16 | 100 | idle 13 | 296 | 3 | 20 |
| 69755 | 3593 | fighting | 2 | attack/attack4 34 | 100 | idle 31 | 296 | 3 | 20 |
| 70008 | 3609 | fighting | 2 | attack/attack4 50 | 100 | knockdown 14 | 282 | 4 | 20 |
| 70257 | 3625 | fighting | 2 | attack/attack4 66 | 100 | knockdown 30 | 282 | 4 | 20 |
| 70792 | 3637 | fighting | 2 | idle 2 | 100 | getup 2 | 282 | 4 | 20 |
| 71009 | 3649 | fighting | 2 | idle 14 | 100 | getup 14 | 282 | 4 | 20 |
| 71251 | 3664 | fighting | 2 | idle 29 | 100 | getup 29 | 282 | 4 | 20 |
| 71535 | 3673 | fighting | 2 | idle 38 | 100 | walk 3 | 282 | 4 | 20 |
| 71761 | 3692 | fighting | 2 | idle 57 | 100 | idle 16 | 282 | 4 | 20 |
| 72001 | 3708 | fighting | 2 | idle 73 | 100 | idle 32 | 282 | 4 | 20 |
| 72270 | 3718 | fighting | 2 | walk/walk 2 | 100 | broadSwing 7 [broadSwing] | 282 | 4 | 20 |
| 72500 | 3739 | fighting | 2 | walk/walk 23 | 100 | broadSwing 28 [broadSwing] | 282 | 4 | 20 |
| 72750 | 3753 | fighting | 2 | walk/walk 37 | 100 | broadSwing 42 [broadSwing] | 282 | 4 | 20 |
| 73068 | 3766 | fighting | 2 | walk/walk 50 | 100 | broadSwing 55 | 282 | 4 | 20 |
| 73343 | 3778 | fighting | 2 | attack/attack1 5 | 100 | broadSwing 67 | 282 | 0 | 20 |
| 73508 | 3796 | fighting | 2 | attack/attack1 23 | 100 | broadSwing 85 | 276 | 1 | 20 |
| 73821 | 3812 | fighting | 2 | attack/attack2 4 | 100 | walk 4 | 276 | 1 | 20 |
| 74000 | 3826 | fighting | 2 | attack/attack2 18 | 100 | idle 9 | 276 | 1 | 20 |
| 74380 | 3837 | fighting | 2 | attack/attack2 29 | 100 | hit 7 | 270 | 2 | 20 |
| 74514 | 3845 | fighting | 2 | attack/attack3 | 100 | hit 15 | 270 | 2 | 20 |
| 74752 | 3858 | fighting | 2 | attack/attack3 13 | 100 | idle 9 | 270 | 2 | 20 |
| 75140 | 3876 | fighting | 2 | attack/attack3 31 | 100 | hit 6 | 262 | 3 | 20 |
| 75264 | 3884 | fighting | 2 | attack/attack3 39 | 100 | hit 14 | 262 | 3 | 20 |
| 75526 | 3899 | fighting | 2 | attack/attack4 13 | 100 | idle 10 | 262 | 3 | 20 |
| 75756 | 3917 | fighting | 2 | attack/attack4 31 | 100 | idle 28 | 262 | 3 | 20 |
| 76006 | 3934 | fighting | 2 | attack/attack4 48 | 100 | knockdown 12 | 248 | 4 | 20 |
| 76254 | 3947 | fighting | 2 | attack/attack4 61 | 100 | knockdown 25 | 248 | 4 | 20 |
| 76984 | 3965 | fighting | 2 | idle 3 | 100 | getup 3 | 248 | 4 | 20 |
| 77260 | 3981 | fighting | 2 | idle 19 | 100 | getup 19 | 248 | 4 | 20 |
| 77701 | 3997 | fighting | 2 | idle 35 | 100 | walk | 248 | 4 | 20 |
| 77750 | 4005 | fighting | 2 | idle 43 | 100 | idle 3 | 248 | 4 | 20 |
| 78002 | 4026 | fighting | 2 | idle 64 | 100 | idle 24 | 248 | 4 | 20 |
| 78260 | 4040 | fighting | 2 | idle 78 | 100 | idle 38 | 248 | 4 | 20 |
| 78504 | 4050 | fighting | 2 | idle 88 | 100 | guard 9 [guard] | 248 | 4 | 20 |
| 78754 | 4070 | fighting | 2 | idle 108 | 100 | guard 29 [guard] | 248 | 4 | 20 |
| 79085 | 4084 | fighting | 2 | idle 122 | 100 | guard 43 [guard] | 248 | 4 | 20 |
| 79256 | 4100 | fighting | 2 | idle 138 | 100 | idle 1 | 248 | 4 | 20 |
| 79515 | 4115 | fighting | 2 | idle 153 | 100 | idle 16 | 248 | 0 | 20 |
| 79750 | 4127 | fighting | 2 | walk/walk 4 | 100 | broadSwing 9 [broadSwing] | 248 | 0 | 20 |
| 80006 | 4145 | fighting | 2 | walk/walk 22 | 100 | broadSwing 27 [broadSwing] | 248 | 0 | 20 |
| 80260 | 4161 | fighting | 2 | walk/walk 38 | 100 | broadSwing 43 [broadSwing] | 248 | 0 | 20 |
| 80569 | 4171 | fighting | 2 | walk/walk 48 | 100 | broadSwing 53 | 248 | 0 | 20 |
| 80938 | 4193 | fighting | 2 | attack/attack1 9 | 100 | broadSwing 75 | 248 | 0 | 20 |
| 81005 | 4200 | fighting | 2 | attack/attack1 16 | 100 | broadSwing 82 | 248 | 0 | 20 |
| 81431 | 4220 | fighting | 2 | attack/attack2 1 | 100 | walk 5 | 242 | 1 | 20 |
| 81505 | 4224 | fighting | 2 | attack/attack2 5 | 100 | idle 3 | 242 | 1 | 20 |
| 81756 | 4240 | fighting | 2 | attack/attack2 21 | 100 | idle 19 | 242 | 1 | 20 |
| 82241 | 4244 | fighting | 2 | attack/attack2 25 | 100 | hit 3 | 236 | 2 | 20 |
| 82500 | 4270 | fighting | 2 | attack/attack3 14 | 100 | idle 10 | 236 | 2 | 20 |
| 82907 | 4285 | fighting | 2 | attack/attack3 29 | 100 | hit 4 | 228 | 3 | 20 |
| 83007 | 4291 | fighting | 2 | attack/attack3 35 | 100 | hit 10 | 228 | 3 | 20 |
| 83436 | 4308 | fighting | 2 | attack/attack4 11 | 100 | idle 8 | 228 | 3 | 20 |
| 83508 | 4314 | fighting | 2 | attack/attack4 17 | 100 | idle 14 | 228 | 3 | 20 |
| 83750 | 4334 | fighting | 2 | attack/attack4 37 | 100 | knockdown 1 | 214 | 4 | 20 |
| 84009 | 4350 | fighting | 2 | attack/attack4 53 | 100 | knockdown 17 | 214 | 4 | 20 |
| 84260 | 4366 | fighting | 2 | attack/attack4 69 | 100 | knockdown 33 | 214 | 4 | 20 |
| 84809 | 4375 | fighting | 2 | idle 2 | 100 | getup 2 | 214 | 4 | 20 |
| 85003 | 4387 | fighting | 2 | idle 14 | 100 | getup 14 | 214 | 4 | 20 |
| 85260 | 4401 | fighting | 2 | idle 28 | 100 | getup 28 | 214 | 4 | 20 |
| 85522 | 4410 | fighting | 2 | idle 37 | 100 | walk 2 | 214 | 4 | 20 |
| 85750 | 4429 | fighting | 2 | idle 56 | 100 | idle 16 | 214 | 4 | 20 |
| 86000 | 4446 | fighting | 2 | idle 73 | 100 | idle 33 | 214 | 4 | 20 |
| 86277 | 4457 | fighting | 2 | idle 84 | 100 | guard 4 [guard] | 214 | 4 | 20 |
| 86504 | 4475 | fighting | 2 | idle 102 | 100 | guard 22 [guard] | 214 | 4 | 20 |
| 86751 | 4492 | fighting | 2 | idle 119 | 100 | guard 39 [guard] | 214 | 4 | 20 |
| 87001 | 4502 | fighting | 2 | idle 129 | 100 | guard 49 [guard] | 214 | 4 | 20 |
| 87260 | 4521 | fighting | 2 | idle 148 | 100 | idle 10 | 214 | 0 | 20 |
| 87501 | 4528 | fighting | 2 | idle 155 | 100 | broadSwing 3 [broadSwing] | 214 | 0 | 20 |
| 87755 | 4551 | fighting | 2 | walk/walk 22 | 100 | broadSwing 26 [broadSwing] | 214 | 0 | 20 |
| 88009 | 4566 | fighting | 2 | walk/walk 37 | 100 | broadSwing 41 [broadSwing] | 214 | 0 | 20 |
| 88378 | 4579 | fighting | 2 | walk/walk 50 | 100 | broadSwing 54 | 214 | 0 | 20 |
| 88693 | 4595 | fighting | 2 | attack/attack1 6 | 100 | broadSwing 70 | 214 | 0 | 20 |
| 88770 | 4607 | fighting | 2 | attack/attack1 18 | 100 | broadSwing 82 | 214 | 0 | 20 |
| 89147 | 4626 | fighting | 2 | attack/attack2 2 | 100 | walk 4 | 208 | 1 | 20 |
| 89263 | 4638 | fighting | 2 | attack/attack2 14 | 100 | idle 5 | 208 | 1 | 20 |
| 89732 | 4655 | fighting | 2 | attack/attack2 31 | 100 | hit 9 | 202 | 2 | 20 |
| 89756 | 4659 | fighting | 2 | attack/attack2 35 | 100 | hit 13 | 202 | 2 | 20 |
| 90004 | 4685 | fighting | 2 | attack/attack3 24 | 100 | idle 20 | 202 | 2 | 20 |
| 90252 | 4702 | fighting | 2 | attack/attack4 | 100 | idle | 194 | 3 | 20 |
| 90533 | 4713 | fighting | 2 | attack/attack4 11 | 100 | idle 8 | 194 | 3 | 20 |
| 90750 | 4731 | fighting | 2 | attack/attack4 29 | 100 | idle 26 | 194 | 3 | 20 |
| 91004 | 4746 | fighting | 3 | attack/attack4 44 | 100 | knockdown 8 | 180 | 4 | 20 (muted) |
| 91260 | 4762 | fighting | 3 | attack/attack4 60 | 100 | knockdown 24 | 180 | 4 | 20 |
| 91500 | 4775 | fighting | 3 | attack/attack4 73 | 100 | knockdown 37 | 180 | 4 | 20 |
| 91936 | 4781 | fighting | 3 | idle 3 | 100 | getup 3 | 180 | 4 | 20 |
| 92000 | 4787 | fighting | 3 | idle 9 | 100 | getup 9 | 180 | 4 | 20 |
| 92250 | 4801 | fighting | 3 | idle 23 | 100 | getup 23 | 180 | 4 | 20 |
| 92760 | 4826 | fighting | 3 | attack/attack1 9 | 100 | phaseShift 13 | 180 | 4 | 20 |
| 93210 | 4850 | fighting | 3 | attack/attack1 33 | 100 | walk 2 | 174 | 5 | 20 |
| 93252 | 4855 | fighting | 3 | attack/attack2 3 | 100 | idle 2 | 174 | 5 | 20 |
| 93584 | 4867 | fighting | 3 | attack/attack2 15 | 100 | broadSwing 5 [broadSwing] | 174 | 5 | 20 |
| 93874 | 4879 | fighting | 3 | attack/attack2 27 | 100 | broadSwing 17 [broadSwing] | 168 | 6 | 20 |
| 94003 | 4890 | fighting | 3 | attack/attack3 1 | 100 | broadSwing 28 [broadSwing] | 168 | 6 | 20 |
| 94314 | 4907 | fighting | 3 | hit/hit 5 | 86 | broadSwing 45 | 168 | 0 | 20 |
| 94692 | 4913 | fighting | 3 | hit/hit 11 | 86 | broadSwing 51 | 168 | 0 | 20 |
| 95077 | 4931 | fighting | 3 | attack/attack1 | 86 | broadSwing 69 | 168 | 0 | 20 |
| 95416 | 4964 | fighting | 3 | attack/attack1 33 | 86 | idle | 162 | 1 | 20 |
| 95503 | 4976 | fighting | 3 | attack/attack2 10 | 86 | idle 12 | 162 | 1 | 20 |
| 95986 | 4996 | fighting | 3 | attack/attack2 30 | 86 | hit 8 | 156 | 2 | 20 |
| 96022 | 5003 | fighting | 3 | attack/attack3 | 86 | hit 15 | 156 | 2 | 20 |
| 96252 | 5026 | fighting | 3 | attack/attack3 23 | 86 | idle 19 | 156 | 2 | 20 |
| 96500 | 5033 | fighting | 3 | attack/attack3 30 | 86 | hit 5 | 148 | 3 | 20 |
| 96897 | 5056 | fighting | 3 | attack/attack4 12 | 86 | idle 10 | 148 | 3 | 20 |
| 97010 | 5067 | fighting | 3 | attack/attack4 23 | 86 | idle 21 | 148 | 3 | 20 |
| 97253 | 5085 | fighting | 3 | attack/attack4 41 | 86 | knockdown 5 | 134 | 4 | 20 |
| 97505 | 5101 | fighting | 3 | attack/attack4 57 | 86 | knockdown 21 | 134 | 4 | 20 |
| 97750 | 5115 | fighting | 3 | attack/attack4 71 | 86 | knockdown 35 | 134 | 4 | 20 |
| 98303 | 5123 | fighting | 3 | idle 3 | 86 | getup 3 | 134 | 4 | 20 |
| 98513 | 5135 | fighting | 3 | idle 15 | 86 | getup 15 | 134 | 4 | 20 |
| 98753 | 5148 | fighting | 3 | idle 28 | 86 | getup 28 | 134 | 4 | 20 |
| 99056 | 5156 | fighting | 3 | idle 36 | 86 | walk 1 | 134 | 4 | 20 |
| 99250 | 5166 | fighting | 3 | idle 46 | 86 | idle 6 | 134 | 4 | 20 |
| 99510 | 5182 | fighting | 3 | idle 62 | 86 | idle 22 | 134 | 4 | 20 |
| 99937 | 5199 | fighting | 3 | idle 79 | 86 | spinWindup 3 [spin] | 134 | 4 | 20 |
| 100002 | 5205 | fighting | 3 | walk/walk 5 | 86 | spinWindup 9 [spin] | 134 | 4 | 20 |
| 100336 | 5223 | fighting | 3 | walk/walk 23 | 86 | spinWindup 27 [spin] | 134 | 4 | 20 |
| 100501 | 5239 | fighting | 3 | walk/walk 39 | 86 | spin 9 | 134 | 4 | 20 |
| 100899 | 5255 | fighting | 3 | attack/attack1 3 | 86 | spin 25 | 134 | 4 | 20 |
| 101002 | 5262 | fighting | 3 | attack/attack1 10 | 86 | spin 32 | 134 | 0 | 20 |
| 101255 | 5279 | fighting | 3 | attack/attack1 27 | 86 | spin 49 | 128 | 1 | 20 |
| 101504 | 5292 | fighting | 3 | attack/attack2 5 | 86 | spin 62 | 128 | 1 | 20 |
| 101755 | 5308 | fighting | 3 | attack/attack2 21 | 86 | spin 78 | 128 | 1 | 20 |
| 102233 | 5320 | fighting | 3 | attack/attack2 33 | 86 | walk 5 | 122 | 2 | 20 |
| 102266 | 5323 | fighting | 3 | attack/attack2 36 | 86 | walk 8 | 122 | 2 | 20 |
| 102509 | 5341 | fighting | 3 | attack/attack3 17 | 86 | idle 14 | 122 | 2 | 20 |
| 102853 | 5352 | fighting | 3 | attack/attack3 28 | 86 | broadSwing 4 [broadSwing] | 114 | 3 | 20 |
| 103010 | 5367 | fighting | 3 | attack/attack4 2 | 86 | broadSwing 19 [broadSwing] | 114 | 3 | 20 |
| 103260 | 5377 | fighting | 3 | attack/attack4 12 | 86 | broadSwing 29 [broadSwing] | 114 | 3 | 20 |
| 103607 | 5393 | fighting | 3 | hit/hit 5 | 72 | broadSwing 45 | 114 | 0 | 20 |
| 104032 | 5402 | fighting | 3 | hit/hit 14 | 72 | broadSwing 54 | 114 | 0 | 20 |
| 104485 | 5421 | fighting | 3 | attack/attack1 5 | 72 | broadSwing 73 | 114 | 0 | 20 |
| 104500 | 5426 | fighting | 3 | attack/attack1 10 | 72 | broadSwing 78 | 114 | 0 | 20 |
| 104849 | 5450 | fighting | 3 | attack/attack1 34 | 72 | idle | 108 | 1 | 20 |
| 105006 | 5468 | fighting | 3 | attack/attack2 17 | 72 | idle 18 | 108 | 1 | 20 |
| 105401 | 5482 | fighting | 3 | attack/attack2 31 | 72 | hit 9 | 102 | 2 | 20 |
| 105507 | 5496 | fighting | 3 | attack/attack3 8 | 72 | idle 4 | 102 | 2 | 20 |
| 105848 | 5516 | fighting | 3 | attack/attack3 28 | 72 | hit 3 | 94 | 3 | 20 |
| 106007 | 5529 | fighting | 3 | attack/attack4 | 72 | idle | 94 | 3 | 20 |
| 106295 | 5541 | fighting | 3 | attack/attack4 12 | 72 | idle 9 | 94 | 3 | 20 |
| 106509 | 5559 | fighting | 3 | attack/attack4 30 | 72 | idle 27 | 94 | 3 | 20 |
| 106752 | 5578 | fighting | 3 | attack/attack4 49 | 72 | knockdown 13 | 80 | 4 | 20 |
| 107010 | 5592 | fighting | 3 | attack/attack4 63 | 72 | knockdown 27 | 80 | 4 | 20 |
| 107691 | 5608 | fighting | 3 | idle 3 | 72 | getup 3 | 80 | 4 | 20 |
| 107751 | 5611 | fighting | 3 | idle 6 | 72 | getup 6 | 80 | 4 | 20 |
| 108005 | 5627 | fighting | 3 | idle 22 | 72 | getup 22 | 80 | 4 | 20 |
| 108461 | 5641 | fighting | 3 | idle 36 | 72 | walk 1 | 80 | 4 | 20 |
| 108504 | 5645 | fighting | 3 | idle 40 | 72 | idle | 80 | 4 | 20 |
| 108758 | 5661 | fighting | 3 | idle 56 | 72 | idle 16 | 80 | 4 | 20 |
| 109012 | 5675 | fighting | 3 | idle 70 | 72 | idle 30 | 80 | 4 | 20 |
| 109441 | 5688 | fighting | 3 | idle 83 | 72 | spinWindup 3 [spin] | 80 | 4 | 20 |
| 109504 | 5692 | fighting | 3 | walk/walk 3 | 72 | spinWindup 7 [spin] | 80 | 4 | 20 |
| 109750 | 5708 | fighting | 3 | walk/walk 19 | 72 | spinWindup 23 [spin] | 80 | 4 | 20 |
| 110013 | 5716 | fighting | 3 | walk/walk 27 | 72 | spinWindup 31 [spin] | 80 | 4 | 20 |
| 110250 | 5737 | fighting | 3 | walk/walk 48 | 72 | spin 18 | 80 | 4 | 20 |
| 110573 | 5753 | fighting | 3 | attack/attack1 12 | 72 | spin 34 | 80 | 0 | 20 |
| 110750 | 5767 | fighting | 3 | attack/attack1 26 | 72 | spin 48 | 74 | 1 | 20 |
| 111001 | 5783 | fighting | 3 | attack/attack2 7 | 72 | spin 64 | 74 | 1 | 20 |
| 111253 | 5797 | fighting | 3 | attack/attack2 21 | 72 | spin 78 | 74 | 1 | 20 |
| 111710 | 5807 | fighting | 3 | attack/attack2 31 | 72 | walk 3 | 68 | 2 | 20 |
| 111760 | 5812 | fighting | 3 | attack/attack2 36 | 72 | walk 8 | 68 | 2 | 20 |
| 112024 | 5833 | fighting | 3 | attack/attack3 20 | 72 | idle 16 | 68 | 2 | 20 |
| 112329 | 5842 | fighting | 3 | attack/attack3 29 | 72 | hit 4 | 60 | 3 | 20 |
| 112509 | 5857 | fighting | 3 | attack/attack4 3 | 72 | idle 1 | 60 | 3 | 20 |
| 112808 | 5866 | fighting | 3 | attack/attack4 12 | 72 | idle 10 | 60 | 3 | 20 |
| 113002 | 5878 | fighting | 3 | attack/attack4 24 | 72 | idle 22 | 60 | 3 | 20 |
| 113258 | 5894 | fighting | 3 | attack/attack4 40 | 72 | knockdown 4 | 46 | 4 | 20 |
| 113507 | 5910 | fighting | 3 | attack/attack4 56 | 72 | knockdown 20 | 46 | 4 | 20 |
| 113750 | 5924 | fighting | 3 | attack/attack4 70 | 72 | knockdown 34 | 46 | 4 | 20 |
| 114248 | 5932 | fighting | 3 | idle 2 | 72 | getup 2 | 46 | 4 | 20 |
| 114504 | 5948 | fighting | 3 | idle 18 | 72 | getup 18 | 46 | 4 | 20 |
| 114756 | 5961 | fighting | 3 | idle 31 | 72 | getup 31 | 46 | 4 | 20 |
| 115009 | 5971 | fighting | 3 | idle 41 | 72 | idle 1 | 46 | 4 | 20 |
| 115255 | 5993 | fighting | 3 | idle 63 | 72 | idle 23 | 46 | 4 | 20 |
| 115505 | 6007 | fighting | 3 | idle 77 | 72 | idle 37 | 46 | 4 | 20 |
| 115770 | 6014 | fighting | 3 | idle 84 | 72 | spinWindup 3 [spin] | 46 | 4 | 20 |
| 116156 | 6038 | fighting | 3 | walk/walk 23 | 72 | spinWindup 27 [spin] | 46 | 4 | 20 |
| 116255 | 6048 | fighting | 3 | walk/walk 33 | 72 | spin 3 | 46 | 4 | 20 |
| 116500 | 6066 | fighting | 3 | idle 1 | 72 | spin 21 | 46 | 4 | 20 |
| 116772 | 6079 | fighting | 3 | attack/attack1 11 | 72 | spin 34 | 46 | 0 | 20 |
| 117002 | 6098 | fighting | 3 | attack/attack1 30 | 72 | spin 53 | 40 | 1 | 20 |
| 117254 | 6112 | fighting | 3 | attack/attack2 9 | 72 | spin 67 | 40 | 1 | 20 |
| 117941 | 6134 | fighting | 3 | attack/attack2 31 | 72 | walk 4 | 34 | 2 | 20 |
| 118025 | 6142 | fighting | 3 | attack/attack3 2 | 72 | idle 1 | 34 | 2 | 20 |
| 118414 | 6162 | fighting | 3 | attack/attack3 22 | 72 | broadSwing 4 [broadSwing] | 34 | 2 | 20 |
| 118512 | 6170 | fighting | 3 | attack/attack3 30 | 72 | broadSwing 12 [broadSwing] | 26 | 3 | 20 |
| 118922 | 6192 | fighting | 3 | attack/attack4 11 | 72 | broadSwing 34 [broadSwing] | 26 | 3 | 20 |
| 119179 | 6202 | fighting | 3 | hit/hit 4 | 58 | broadSwing 44 | 26 | 0 | 20 |
| 119560 | 6210 | fighting | 3 | hit/hit 12 | 58 | broadSwing 52 | 26 | 0 | 20 |
| 119962 | 6230 | fighting | 3 | attack/attack1 6 | 58 | broadSwing 72 | 26 | 0 | 20 |
| 120004 | 6239 | fighting | 3 | attack/attack1 15 | 58 | broadSwing 81 | 26 | 0 | 20 |
| 120302 | 6263 | fighting | 3 | attack/attack2 4 | 58 | idle 3 | 20 | 1 | 20 |
| 120847 | 6289 | fighting | 3 | attack/attack2 30 | 58 | spinWindup 8 [spin] | 14 | 2 | 20 |
| 121169 | 6311 | fighting | 3 | attack/attack3 15 | 58 | spinWindup 30 [spin] | 14 | 2 | 20 |
| 121409 | 6324 | fighting | 3 | knockdown/knockdown 7 | 44 | spin 9 | 14 | 0 | 20 |
| 121500 | 6335 | fighting | 3 | knockdown/knockdown 18 | 44 | spin 20 | 14 | 0 | 20 |
| 121750 | 6356 | fighting | 3 | getup/getup 7 | 44 | spin 41 | 14 | 0 | 20 |
| 122129 | 6373 | fighting | 3 | getup/getup 24 | 44 | spin 58 | 14 | 0 | 20 |
| 122253 | 6384 | fighting | 3 | getup/getup 35 | 44 | spin 69 | 14 | 0 | 20 |
| 122730 | 6397 | fighting | 3 | attack/attack1 3 | 44 | spin 82 | 14 | 0 | 20 |
| 122962 | 6404 | fighting | 3 | attack/attack1 10 | 44 | walk 4 | 14 | 0 | 20 |
| 123006 | 6412 | fighting | 3 | attack/attack1 18 | 44 | idle 7 | 14 | 0 | 20 |
| 123251 | 6425 | fighting | 3 | attack/attack1 31 | 44 | hit 11 | 8 | 1 | 20 |
| 123505 | 6451 | fighting | 3 | attack/attack2 22 | 44 | hit | 2 | 2 | 20 |
| 123767 | 6459 | fighting | 3 | attack/attack2 30 | 44 | hit 8 | 2 | 2 | 20 |
| 124077 | 6472 | fighting | 3 | attack/attack3 6 | 44 | idle 2 | 2 | 2 | 20 |
| 124611 | 6491 | fighting | 3 | idle | 44 | defeat 3 | 0 | 3 | 20 |
| 124838 | 6491 | fighting | 3 | idle | 44 | defeat 12 | 0 | 3 | 20 |
| 125000 | 6491 | fighting | 3 | idle | 44 | defeat 26 | 0 | 3 | 20 |
| 125283 | 6491 | result | 3 | victory/victory 2 | 44 | defeat 36 | 0 | 3 | 20 |
| 125500 | 6491 | result | 3 | victory/victory 21 | 44 | defeat 55 | 0 | 3 | 20 |
| 125753 | 6491 | result | 3 | victory/victory 38 | 44 | defeat 72 | 0 | 3 | 20 |
| 126062 | 4 | fighting | 1 | idle 4 | 100 | walk 3 | 600 | 0 | 20 |
| 126261 | 21 | fighting | 1 | idle 21 | 100 | walk 20 | 600 | 0 | 20 |

> Video playback note: raw wall 126.26 s vs simulated 108.25 s; the MP4 is time-compressed by factor 1.166 to the 60 Hz game clock. Raw WebM: e2e/.artifacts/footage/full-duel.webm. Sequence rows/markers keep raw wall times.
