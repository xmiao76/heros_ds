"""Per-clip tick windows for the Muse-generated clips.

Each entry maps a clip (id from muse_plan.py) to the part of the generated video that
represents the simulated action:
  window: [t0, t1] in clip seconds mapped linearly onto ticks 0..(total-1), or
  anchors: [[t, tick], ...] pairs (clip seconds -> simulation tick, linear between anchors),
           used when the visual contact moment must line up with the simulation's hit tick.
  frames: number of sampled frames packed into the atlas (evenly spread over the ticks,
          unless 'ticks' lists the exact tick offsets).
The times come from the reviewed contact sheets (work/clip-review/) and motion report
of each clip; the hit ticks are the simulation's (see src/game/sim/moves.ts and
src/game/constants.ts).
"""
from __future__ import annotations

CONFIGS: dict[str, dict] = {
    # ---------------- Guan Yu ----------------
    "gy-idle": {"window": [0.35, 3.65], "frames": 24},
    "gy-walk": {"window": [0.45, 3.90], "frames": 20},
    "gy-dash": {"window": [0.85, 1.85], "frames": 14},
    # rush: hit while lunging; contact around clip 1.5 s -> rush tick 6
    "gy-rush": {"anchors": [[0.80, 0], [1.50, 6], [2.00, 16], [2.45, 29]], "frames": 20},
    # chain hit ticks: attack1 tick 6, attack2 tick 7, attack3 tick 9, attack4 tick 13
    "gy-attack1": {"anchors": [[0.45, 0], [1.15, 6], [1.75, 16], [2.35, 21]], "frames": 16},
    "gy-attack2": {"anchors": [[0.40, 0], [1.05, 7], [1.60, 17], [2.20, 23]], "frames": 16},
    "gy-attack3": {"anchors": [[0.40, 0], [1.55, 9], [2.00, 18], [2.50, 27]], "frames": 18},
    "gy-attack4": {"anchors": [[0.75, 0], [2.15, 13], [2.90, 26], [3.45, 37]], "frames": 20},
    "gy-jump": {"window": [0.10, 3.90], "frames": 8},
    # jump kick: active window 2..10, visual boot extended around clip 1.35 s
    "gy-jump-kick": {"anchors": [[0.90, 0], [1.35, 3], [1.75, 8], [2.10, 13]], "frames": 14},
    "gy-land": {"window": [0.05, 0.95], "frames": 7},
    "gy-hit": {"anchors": [[0.95, 0], [1.35, 5], [2.20, 14], [3.00, 21]], "frames": 14},
    "gy-knockdown": {"window": [0.35, 2.35], "frames": 20},
    "gy-getup": {"window": [1.30, 3.60], "frames": 18},
    "gy-grabbed": {"window": [2.55, 3.80], "frames": 8},
    "gy-thrown": {"window": [1.20, 2.65], "frames": 18},
    "gy-victory": {"window": [6.20, 9.90], "frames": 16},
    "gy-defeat": {"window": [2.00, 3.95], "frames": 16},
    # ---------------- Lü Bu ----------------
    "lb-idle": {"window": [1.90, 3.90], "frames": 20, "calibTime": 1.90},
    "lb-walk": {"window": [1.90, 3.90], "frames": 20, "calibTime": 1.90},
    # guard active window 6..47: raise 0->8, hold to 46, lower to 61
    "lb-guard": {"anchors": [[1.30, 0], [2.20, 8], [3.10, 46], [3.75, 61]], "frames": 18},
    "lb-rush-windup": {"window": [0.30, 2.90], "frames": 16},
    "lb-rush-move": {"window": [0.90, 3.90], "frames": 8},
    "lb-rush-recover": {"window": [0.30, 3.20], "frames": 18},
    # grab at tick 36: the hand is fully extended around clip 1.05-1.32 s
    "lb-grab-windup": {"anchors": [[0.25, 0], [1.05, 22], [1.32, 35]], "frames": 14},
    "lb-grab-hold": {"window": [0.15, 1.50], "frames": 8},
    "lb-throw-recover": {"window": [0.30, 2.40], "frames": 16},
    "lb-grab-recover": {"window": [0.30, 2.20], "frames": 16},
    "lb-spin-windup": {"window": [0.30, 2.80], "frames": 14},
    "lb-spin-active": {"window": [0.50, 3.50], "frames": 16},
    "lb-spin-recover": {"window": [0.40, 3.40], "frames": 18},
    "lb-hit": {"anchors": [[0.60, 0], [0.95, 4], [1.50, 10], [2.00, 15]], "frames": 12},
    "lb-knockdown": {"window": [0.55, 2.45], "frames": 20},
    "lb-getup": {"window": [1.30, 3.50], "frames": 18},
    "lb-phase-shift": {"window": [1.00, 3.60], "frames": 16},
    "lb-victory": {"window": [5.50, 9.90], "frames": 16},
    "lb-defeat": {"window": [2.20, 3.95], "frames": 16},
}
