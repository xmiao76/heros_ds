# Contact traces — every damaging window

Captured 2026-12-16T11:52:39.620Z at 1280×720 in Chrome (canvas build, served from the production bundle).

The verification-only __duel.hold(true) holds the frame clock and __duel.stepTicks(1) advances exactly one normal fixed simulation step at a time (input/controller, damage, events, audio, HUD); the page is given two animation frames to draw before each screenshot. Inputs are real Playwright key events sent while held; forced boss moves/positions are stated per action. Every screenshot is the actual rendered page. HP is snapshotted at pre/contact/post; once = expected damage at contact and unchanged at post.

Each clip → frame mapping lists the manifest frame shown at the captured state tick, its atlas page and the clip/anchor position (`production-archive/processing/animation_config.json`); the reference sheet with the same frame is linked. `once` is measured from the HP snapshots: the expected damage at contact and no further change by the post frame.

| action | damage | contact tick (state / game) | HP before → contact → post | once | contact frame (atlas page, clip s) |
| --- | ---: | --- | --- | --- | --- |
| player-attack1 · attack1 | 6 | 20 / 25 | 600 → 594 → 594 | yes | attack1_010 (gy-1, 2.177s) |
| player-attack2 · attack2 | 6 | 22 / 62 | 594 → 588 → 588 | yes | attack2_011 (gy-1, 2.1s) |
| player-attack3 · attack3 | 8 | 25 / 102 | 588 → 580 → 580 | yes | attack3_012 (gy-2, 2.8s) |
| player-attack4 · attack4 | 14 | 36 / 154 | 580 → 566 → 566 | yes | attack4_015 (gy-3, 1.61s) |
| player-jumpKick · jumpKick | 12 | 8 / 17 | 600 → 588 → 588 | yes | jumpKick_004 (gy-4, 1.32s) |
| player-burst · burst | 20 | 18 / 20 | 600 → 580 → 580 | yes | burst_009 (gy-5, 0.947s) |
| player-rush · rush | 10 | 6 / 13 | 600 → 590 → 590 | yes | rush_003 (gy-4, 1.72s) |
| boss-broadSwing · hit | 14 | 40 / 44 | 100 → 86 → 86 | yes | broadSwing_013 (lb-1, 2.55s) |
| boss-spin · knockdown | 14 | 2 / 38 | 100 → 86 → 86 | yes | spin_001 (lb-7, 2.31s) |
| boss-rush · hit | 13 | 35 / 73 | 100 → 87 → 87 | yes | rushCharge_017 (lb-4, 2.904s) |
| boss-grabThrow · knockdown | 15 | 36 / 96 | 100 → 85 → 85 | yes | knockdown_000 (lb-8, 0.9s) |

## player-attack1

Real J chain at dx=180; boss AI frozen.

HP before → contact → post: **600 → 594 → 594** (expected 6, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [player-attack1-pre-chrome-1280x720.jpg](docs/screenshots/contact/player-attack1-pre-chrome-1280x720.jpg) | 23 | attack/18/attack1, HP 100, (500,590) | idle/23/idle, HP 600, (680,590) | attack1_009 @ frame tick 18 | gy-attack1 · 2.085s · public/assets/fighters/gy-1.webp · sheet production-archive/reference-sheets/player/attack1.png |
| contact | [player-attack1-contact-chrome-1280x720.jpg](docs/screenshots/contact/player-attack1-contact-chrome-1280x720.jpg) | 25 | attack/20/attack1, HP 100, (500,590) | hit/0/hit, HP 594, (680,590) | attack1_010 @ frame tick 20 | gy-attack1 · 2.177s · public/assets/fighters/gy-1.webp · sheet production-archive/reference-sheets/player/attack1.png |
| post | [player-attack1-post-chrome-1280x720.jpg](docs/screenshots/contact/player-attack1-post-chrome-1280x720.jpg) | 33 | attack/28/attack1, HP 100, (500,590) | hit/8/hit, HP 594, (683.8,590) | attack1_014 @ frame tick 28 | gy-attack1 · 2.512s · public/assets/fighters/gy-1.webp · sheet production-archive/reference-sheets/player/attack1.png |

## player-attack2

Real J chain at dx=180; boss AI frozen.

HP before → contact → post: **594 → 588 → 588** (expected 6, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [player-attack2-pre-chrome-1280x720.jpg](docs/screenshots/contact/player-attack2-pre-chrome-1280x720.jpg) | 60 | attack/20/attack2, HP 100, (500,590) | idle/19/idle, HP 594, (684.7,590) | attack2_010 @ frame tick 20 | gy-attack2 · 1.986s · public/assets/fighters/gy-1.webp · sheet production-archive/reference-sheets/player/attack2.png |
| contact | [player-attack2-contact-chrome-1280x720.jpg](docs/screenshots/contact/player-attack2-contact-chrome-1280x720.jpg) | 62 | attack/22/attack2, HP 100, (500,590) | hit/0/hit, HP 588, (684.7,590) | attack2_011 @ frame tick 22 | gy-attack2 · 2.1s · public/assets/fighters/gy-1.webp · sheet production-archive/reference-sheets/player/attack2.png |
| post | [player-attack2-post-chrome-1280x720.jpg](docs/screenshots/contact/player-attack2-post-chrome-1280x720.jpg) | 70 | attack/30/attack2, HP 100, (500,590) | hit/8/hit, HP 588, (688.5,590) | attack2_015 @ frame tick 30 | gy-attack2 · 2.407s · public/assets/fighters/gy-2.webp · sheet production-archive/reference-sheets/player/attack2.png |

## player-attack3

Real J chain at dx=180; boss AI frozen.

HP before → contact → post: **588 → 580 → 580** (expected 8, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [player-attack3-pre-chrome-1280x720.jpg](docs/screenshots/contact/player-attack3-pre-chrome-1280x720.jpg) | 99 | attack/22/attack3, HP 100, (500,590) | idle/21/idle, HP 588, (689.5,590) | attack3_011 @ frame tick 22 | gy-attack3 · 2.668s · public/assets/fighters/gy-2.webp · sheet production-archive/reference-sheets/player/attack3.png |
| contact | [player-attack3-contact-chrome-1280x720.jpg](docs/screenshots/contact/player-attack3-contact-chrome-1280x720.jpg) | 102 | attack/25/attack3, HP 100, (500,590) | hit/0/hit, HP 580, (689.5,590) | attack3_012 @ frame tick 24 | gy-attack3 · 2.8s · public/assets/fighters/gy-2.webp · sheet production-archive/reference-sheets/player/attack3.png |
| post | [player-attack3-post-chrome-1280x720.jpg](docs/screenshots/contact/player-attack3-post-chrome-1280x720.jpg) | 109 | attack/32/attack3, HP 100, (500,590) | hit/7/hit, HP 580, (693.3,590) | attack3_016 @ frame tick 32 | gy-attack3 · 2.98s · public/assets/fighters/gy-2.webp · sheet production-archive/reference-sheets/player/attack3.png |

## player-attack4

Chain at dx=180 for hits 1–3; boss moved to dx=202 during attack3 chain window for clearer attack4 contact framing (inside 204 px reach).

HP before → contact → post: **580 → 566 → 566** (expected 14, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [player-attack4-pre-chrome-1280x720.jpg](docs/screenshots/contact/player-attack4-pre-chrome-1280x720.jpg) | 150 | attack/32/attack4, HP 100, (500,590) | idle/32/idle, HP 580, (703,590) | attack4_013 @ frame tick 32 | gy-attack4 · 1.542s · public/assets/fighters/gy-3.webp · sheet production-archive/reference-sheets/player/attack4.png |
| contact | [player-attack4-contact-chrome-1280x720.jpg](docs/screenshots/contact/player-attack4-contact-chrome-1280x720.jpg) | 154 | attack/36/attack4, HP 100, (500,590) | knockdown/0/knockdown, HP 566, (703,590) | attack4_015 @ frame tick 36 | gy-attack4 · 1.61s · public/assets/fighters/gy-3.webp · sheet production-archive/reference-sheets/player/attack4.png |
| post | [player-attack4-post-chrome-1280x720.jpg](docs/screenshots/contact/player-attack4-post-chrome-1280x720.jpg) | 162 | attack/44/attack4, HP 100, (500,590) | knockdown/8/knockdown, HP 566, (713.6,590) | attack4_016 @ frame tick 42 | gy-attack4 · 1.67s · public/assets/fighters/gy-3.webp · sheet production-archive/reference-sheets/player/attack4.png |

## player-jumpKick

Stationary jump kick at dx=100; boss AI frozen.

HP before → contact → post: **600 → 588 → 588** (expected 12, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [player-jumpKick-pre-chrome-1280x720.jpg](docs/screenshots/contact/player-jumpKick-pre-chrome-1280x720.jpg) | 13 | jumpKick/4/jumpKick, HP 100, (500,590) | idle/13/idle, HP 600, (600,590) | jumpKick_002 @ frame tick 4 | gy-jump-kick · 1.135s · public/assets/fighters/gy-4.webp · sheet production-archive/reference-sheets/player/jumpKick.png |
| contact | [player-jumpKick-contact-chrome-1280x720.jpg](docs/screenshots/contact/player-jumpKick-contact-chrome-1280x720.jpg) | 17 | jumpKick/8/jumpKick, HP 100, (500,590) | hit/0/hit, HP 588, (600,590) | jumpKick_004 @ frame tick 8 | gy-jump-kick · 1.32s · public/assets/fighters/gy-4.webp · sheet production-archive/reference-sheets/player/jumpKick.png |
| post | [player-jumpKick-post-chrome-1280x720.jpg](docs/screenshots/contact/player-jumpKick-post-chrome-1280x720.jpg) | 25 | jumpKick/16/jumpKick, HP 100, (500,590) | hit/8/hit, HP 588, (605.5,590) | jumpKick_008 @ frame tick 16 | gy-jump-kick · 1.64s · public/assets/fighters/gy-4.webp · sheet production-archive/reference-sheets/player/jumpKick.png |

## player-burst

J+K chord at dx=164 (boundary of the 360° ellipse); also costs Guan Yu 5 HP once.

HP before → contact → post: **600 → 580 → 580** (expected 20, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [player-burst-pre-chrome-1280x720.jpg](docs/screenshots/contact/player-burst-pre-chrome-1280x720.jpg) | 16 | burst/14/burst, HP 100, (500,590) | idle/16/idle, HP 600, (664,590) | burst_007 @ frame tick 14 | gy-dragon-burst · 0.87s · public/assets/fighters/gy-5.webp · sheet production-archive/reference-sheets/player/burst.png |
| contact | [player-burst-contact-chrome-1280x720.jpg](docs/screenshots/contact/player-burst-contact-chrome-1280x720.jpg) | 20 | burst/18/burst, HP 95, (500,590) | knockdown/0/knockdown, HP 580, (664,590) | burst_009 @ frame tick 18 | gy-dragon-burst · 0.947s · public/assets/fighters/gy-5.webp · sheet production-archive/reference-sheets/player/burst.png |
| post | [player-burst-post-chrome-1280x720.jpg](docs/screenshots/contact/player-burst-post-chrome-1280x720.jpg) | 28 | burst/26/burst, HP 95, (500,590) | knockdown/8/knockdown, HP 580, (674.7,590) | burst_013 @ frame tick 26 | gy-dragon-burst · 1.12s · public/assets/fighters/gy-5.webp · sheet production-archive/reference-sheets/player/burst.png |

## player-rush

Double-tap D then J during the dash (real key events, stepped tick by tick); boss AI frozen.

HP before → contact → post: **600 → 590 → 590** (expected 10, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [player-rush-pre-chrome-1280x720.jpg](docs/screenshots/contact/player-rush-pre-chrome-1280x720.jpg) | 10 | rush/3/rush, HP 100, (547,590) | idle/10/idle, HP 600, (660,590) | rush_001 @ frame tick 2 | gy-rush · 1.31s · public/assets/fighters/gy-3.webp · sheet production-archive/reference-sheets/player/rush.png |
| contact | [player-rush-contact-chrome-1280x720.jpg](docs/screenshots/contact/player-rush-contact-chrome-1280x720.jpg) | 13 | rush/6/rush, HP 100, (554.2,590) | hit/0/hit, HP 590, (660,590) | rush_003 @ frame tick 6 | gy-rush · 1.72s · public/assets/fighters/gy-4.webp · sheet production-archive/reference-sheets/player/rush.png |
| post | [player-rush-post-chrome-1280x720.jpg](docs/screenshots/contact/player-rush-post-chrome-1280x720.jpg) | 23 | rush/16/rush, HP 100, (590,590) | hit/10/hit, HP 590, (666.1,590) | rush_008 @ frame tick 16 | gy-rush · 2.473s · public/assets/fighters/gy-4.webp · sheet production-archive/reference-sheets/player/rush.png |

## boss-broadSwing

Guan Yu stands inside the reachable zone (dx=200); rig-fallback fangtian halberd; boss AI frozen, move forced in place.

HP before → contact → post: **100 → 86 → 86** (expected 14, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [boss-broadSwing-pre-chrome-1280x720.jpg](docs/screenshots/contact/boss-broadSwing-pre-chrome-1280x720.jpg) | 38 | idle/38/idle, HP 100, (620,590) | broadSwing/34/broadSwing, HP 600, (820,590) | broadSwing_011 @ frame tick 33 | lb-broad-swing · 2.28s · public/assets/fighters/lb-1.webp · sheet production-archive/reference-sheets/boss/broadSwing.png |
| contact | [boss-broadSwing-contact-chrome-1280x720.jpg](docs/screenshots/contact/boss-broadSwing-contact-chrome-1280x720.jpg) | 44 | hit/0/hit, HP 86, (620,590) | broadSwing/40/broadSwing, HP 600, (820,590) | broadSwing_013 @ frame tick 39 | lb-broad-swing · 2.55s · public/assets/fighters/lb-1.webp · sheet production-archive/reference-sheets/boss/broadSwing.png |
| post | [boss-broadSwing-post-chrome-1280x720.jpg](docs/screenshots/contact/boss-broadSwing-post-chrome-1280x720.jpg) | 50 | hit/6/hit, HP 86, (609.9,590) | broadSwing/46/broadSwing, HP 600, (820,590) | broadSwing_015 @ frame tick 45 | lb-broad-swing · 2.673s · public/assets/fighters/lb-1.webp · sheet production-archive/reference-sheets/boss/broadSwing.png |

## boss-spin

Inside the 360° ellipse at dx=140; boss AI frozen, move forced in place.

HP before → contact → post: **100 → 86 → 86** (expected 14, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [boss-spin-pre-chrome-1280x720.jpg](docs/screenshots/contact/boss-spin-pre-chrome-1280x720.jpg) | 32 | idle/32/idle, HP 100, (620,590) | spinWindup/30/spinWindup, HP 600, (760,590) | spinWindup_015 @ frame tick 30 | lb-spin-windup · 2.891s · public/assets/fighters/lb-7.webp · sheet production-archive/reference-sheets/boss/spinWindup.png |
| contact | [boss-spin-contact-chrome-1280x720.jpg](docs/screenshots/contact/boss-spin-contact-chrome-1280x720.jpg) | 38 | knockdown/0/knockdown, HP 86, (620,590) | spin/2/spin, HP 600, (760,590) | spin_001 @ frame tick 2 | lb-spin · 2.31s · public/assets/fighters/lb-7.webp · sheet production-archive/reference-sheets/boss/spin.png |
| post | [boss-spin-post-chrome-1280x720.jpg](docs/screenshots/contact/boss-spin-post-chrome-1280x720.jpg) | 48 | knockdown/10/knockdown, HP 86, (609.7,590) | spin/12/spin, HP 600, (760,590) | spin_005 @ frame tick 10 | lb-spin · 2.518s · public/assets/fighters/lb-7.webp · sheet production-archive/reference-sheets/boss/spin.png |

## boss-rush

Guan Yu in the locked lane at dx=450; boss AI frozen, move forced in place; contact is the exact collision tick.

HP before → contact → post: **100 → 87 → 87** (expected 13, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [boss-rush-pre-chrome-1280x720.jpg](docs/screenshots/contact/boss-rush-pre-chrome-1280x720.jpg) | 32 | idle/32/idle, HP 100, (350,590) | rushWindup/30/rush, HP 600, (800,590) | rushWindup_015 @ frame tick 30 | lb-rush-windup · 2.95s · public/assets/fighters/lb-3.webp · sheet production-archive/reference-sheets/boss/rushWindup.png |
| contact | [boss-rush-contact-chrome-1280x720.jpg](docs/screenshots/contact/boss-rush-contact-chrome-1280x720.jpg) | 73 | hit/0/hit, HP 87, (350,590) | rushCharge/35/rush, HP 600, (438.3,590) | rushCharge_017 @ frame tick 34 | lb-rush-charge · 2.904s · public/assets/fighters/lb-4.webp · sheet production-archive/reference-sheets/boss/rushCharge.png |
| post | [boss-rush-post-chrome-1280x720.jpg](docs/screenshots/contact/boss-rush-post-chrome-1280x720.jpg) | 77 | hit/4/hit, HP 87, (343.4,590) | rushRecover/0/rush, HP 600, (438.3,590) | rushRecover_000 @ frame tick 0 | lb-rush-charge · 3s · public/assets/fighters/lb-4.webp · sheet production-archive/reference-sheets/boss/rushRecover.png |

## boss-grabThrow

Pre frame is the arm-extended lb-grab-hold-a3 hold; contact frame is the throw landing (the only damage tick); post is getup. Centered at dx=100; boss AI frozen, move forced in place.

HP before → contact → post: **100 → 85 → 85** (expected 15, once = yes).

| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |
| --- | --- | ---: | --- | --- | --- | --- |
| pre | [boss-grabThrow-pre-chrome-1280x720.jpg](docs/screenshots/contact/boss-grabThrow-pre-chrome-1280x720.jpg) | 42 | grabbed/8/grabbed, HP 100, (496,590) | grabHold/8/grab, HP 600, (700,590) | grabHold_004 @ frame tick 8 | lb-grab-hold-a3 · 2.2s · public/assets/fighters/lb-5.webp · sheet production-archive/reference-sheets/boss/grabHold.png |
| contact | [boss-grabThrow-contact-chrome-1280x720.jpg](docs/screenshots/contact/boss-grabThrow-contact-chrome-1280x720.jpg) | 96 | knockdown/0/knockdown, HP 85, (256,590) | throw/36/grab, HP 600, (700,590) | knockdown_000 @ frame tick 0 | lb-knockdown · 0.9s · public/assets/fighters/lb-8.webp · sheet production-archive/reference-sheets/boss/knockdown.png |
| post | [boss-grabThrow-post-chrome-1280x720.jpg](docs/screenshots/contact/boss-grabThrow-post-chrome-1280x720.jpg) | 164 | idle/0/idle, HP 85, (256,590) | idle/58/idle, HP 600, (700,590) | idle_000 @ frame tick 0 | lb-idle · 0.1s · public/assets/fighters/lb-0.webp · sheet production-archive/reference-sheets/boss/idle.png |

