"""Pose definitions (textured-rig animation) for Guan Yu and Lü Bu.

All times are 60 Hz ticks.  Every animation's total duration matches the combat
simulation so the renderer can map simulation ticks directly to frames and event
markers line up with hit ticks.

Conventions (frame pixels, y down, angle in degrees):
  rot  : counter-clockwise on screen about the layer pivot (as implemented by
         rig_render.py).  For Guan Yu (faces +x / right):
           - weapon_arms: positive lifts the blade up/back (towards -x), negative
             swings it down/forward (towards +x)
           - torso/head: negative leans/nods forward (towards +x)
           - legs: positive swings the foot forward (towards +x)
           - cape: negative trails behind (towards -x)
         Lü Bu faces -x (left), so his pose functions are authored in the same
         "forward is positive" spirit for his own facing and orient_pose() flips
         the rotation sign of every layer except the free arm (which was authored
         directly in canvas angles).
  dx/dy: translation of the layer in frame pixels (screen space)
"""
from __future__ import annotations

from dataclasses import dataclass, field
from math import cos, pi, sin
from typing import Callable

from rig_render import Rig


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def clamp01(v: float) -> float:
    return 0.0 if v < 0.0 else 1.0 if v > 1.0 else v


def smooth(u: float) -> float:
    return u * u * (3.0 - 2.0 * u)


def ease_out(u: float) -> float:
    return 1.0 - (1.0 - u) ** 3


def ease_in(u: float) -> float:
    return u ** 3


def kf(t: float, pts: list[tuple[float, float]], ease: Callable[[float], float] = smooth) -> float:
    """Keyframe interpolation: smoothstep between consecutive (tick, value) points."""
    if t <= pts[0][0]:
        return float(pts[0][1])
    if t >= pts[-1][0]:
        return float(pts[-1][1])
    for (t0, v0), (t1, v1) in zip(pts, pts[1:]):
        if t0 <= t <= t1:
            u = (t - t0) / (t1 - t0) if t1 > t0 else 1.0
            return v0 + (v1 - v0) * ease(u)
    return float(pts[-1][1])


def xf(rot: float = 0.0, dx: float = 0.0, dy: float = 0.0) -> dict:
    return {"dx": float(dx), "dy": float(dy), "rot": float(rot)}


def even(total: int, n: int) -> list[int]:
    return [round(i * total / n) for i in range(n)]


@dataclass
class AnimDef:
    name: str
    total: int
    loop: bool
    frames: list[int]
    pose: Callable[[float], dict]
    events: list[tuple[str, int]] = field(default_factory=list)
    source: str = "rig"


# ===========================================================================
# GUAN YU  (faces right in the master)
# ===========================================================================

def gy_idle(t: float) -> dict:
    p = 2 * pi * t / 96.0
    br = sin(p)
    return {
        "torso": xf(rot=0.8 * br, dy=1.2 - 1.2 * cos(p)),
        "head": xf(rot=-1.2 * sin(p + 0.4), dy=0.8 - 0.8 * cos(p + 0.2)),
        "weapon_arms": xf(rot=1.4 * sin(p + 0.8), dy=0.5 - 0.5 * cos(p + 0.6)),
        "cape": xf(rot=-2.0 - 2.2 * sin(p + 0.5)),
        "leg_back": xf(rot=0.4 * br),
        "leg_front": xf(rot=-0.4 * br),
    }


def gy_walk(t: float) -> dict:
    p = 2 * pi * t / 40.0
    s = sin(p)
    c2 = cos(2 * p)
    return {
        "leg_front": xf(rot=10.0 * s, dy=-3.0 * max(0.0, s)),
        "leg_back": xf(rot=-10.0 * s, dy=-3.0 * max(0.0, -s)),
        "torso": xf(rot=2.0 + 1.2 * s, dy=-1.0 + 1.4 * c2),
        "head": xf(rot=-1.5 + 1.0 * sin(2 * p + 0.5), dy=-1.0 + 1.0 * c2),
        "weapon_arms": xf(rot=2.2 * sin(p + 0.6), dy=-0.8 + 1.5 * c2),
        "cape": xf(rot=-4.0 - 3.0 * sin(2 * p + 1.0)),
    }


def gy_dash(t: float) -> dict:
    env = kf(t, [(0, 0.0), (3, 1.0), (9, 1.0), (14, 0.25)])
    return {
        "torso": xf(rot=-17.0 * env, dx=3.0 * env, dy=2.0 * env),
        "head": xf(rot=7.0 * env, dx=2.0 * env, dy=2.0 * env),
        "weapon_arms": xf(rot=16.0 * env, dx=-3.0 * env, dy=1.0 * env),
        "cape": xf(rot=-24.0 * env - 2.0 * sin(2 * pi * t / 7.0)),
        "leg_front": xf(rot=16.0 * env, dy=-2.0 * env),
        "leg_back": xf(rot=-20.0 * env, dy=-1.0 * env),
    }


def gy_rush(t: float) -> dict:
    lean = kf(t, [(0, 0.0), (2, 4.0), (4, -20.0), (16, -22.0), (23, 3.0), (30, 0.0)])
    env = kf(t, [(0, 0.0), (2, 0.0), (5, 1.0), (16, 1.0), (24, 0.0)])
    step = kf(t, [(0, 0.0), (4, 1.0), (10, -1.0), (16, 1.0), (22, 0.0)])
    return {
        "torso": xf(rot=lean, dx=2.0 * env, dy=1.5 * env),
        "head": xf(rot=-6.0 * env, dy=1.0 * env),
        "weapon_arms": xf(rot=kf(t, [(0, 0), (2, 14), (4, -48), (16, -58), (22, -34), (30, 0)]),
                          dx=kf(t, [(0, 0), (4, 5), (16, 4), (30, 0)]),
                          dy=kf(t, [(0, 0), (4, 2), (16, 2), (30, 0)])),
        "cape": xf(rot=kf(t, [(0, 0), (3, -6), (7, -26), (16, -24), (24, -6), (30, 0)])),
        "leg_front": xf(rot=kf(t, [(0, 0), (4, 16), (10, -12), (16, 16), (24, 2), (30, 0)]), dy=-2.0 * abs(step) * env),
        "leg_back": xf(rot=kf(t, [(0, 0), (4, -18), (10, 14), (16, -18), (24, -2), (30, 0)]), dy=-1.5 * env),
    }


def _gy_attack_common(torso_rot, torso_dy, head_rot, a_rot, a_dx, a_dy, cape_rot, lf_rot, lb_rot, lf_dy=None, lb_dy=None):
    return {
        "torso": xf(rot=torso_rot, dy=torso_dy),
        "head": xf(rot=head_rot, dy=torso_dy * 0.7),
        "weapon_arms": xf(rot=a_rot, dx=a_dx, dy=a_dy),
        "cape": xf(rot=cape_rot),
        "leg_front": xf(rot=lf_rot, dy=(lf_dy or 0.0)),
        "leg_back": xf(rot=lb_rot, dy=(lb_dy or 0.0)),
    }


def gy_attack1(t: float) -> dict:
    # high diagonal cut from back to front
    return _gy_attack_common(
        torso_rot=kf(t, [(0, 0), (3, 5), (6, -9), (10, -11), (16, -3), (22, 0)]),
        torso_dy=kf(t, [(0, 0), (3, -1), (6, 2), (10, 3), (22, 0)]),
        head_rot=kf(t, [(0, 0), (3, 3), (6, -5), (10, -6), (22, 0)]),
        a_rot=kf(t, [(0, 0), (3, 40), (6, -82), (10, -104), (15, -70), (19, -24), (22, 0)]),
        a_dx=kf(t, [(0, 0), (3, -3), (6, 5), (10, 6), (16, 2), (22, 0)]),
        a_dy=kf(t, [(0, 0), (3, -3), (6, 1), (10, 2), (22, 0)]),
        cape_rot=kf(t, [(0, 0), (3, -3), (8, -13), (14, -4), (22, 0)]),
        lf_rot=kf(t, [(0, 0), (3, -2), (6, 7), (10, 9), (16, 2), (22, 0)]),
        lb_rot=kf(t, [(0, 0), (3, 0), (6, -8), (10, -10), (22, 0)]),
    )


def gy_attack2(t: float) -> dict:
    # low rising backhand cut
    return _gy_attack_common(
        torso_rot=kf(t, [(0, 0), (4, -7), (7, 5), (10, 7), (16, 2), (24, 0)]),
        torso_dy=kf(t, [(0, 0), (4, 3), (7, -1), (10, -2), (24, 0)]),
        head_rot=kf(t, [(0, 0), (4, -3), (7, 3), (10, 4), (24, 0)]),
        a_rot=kf(t, [(0, 0), (2, -22), (4, -36), (7, 24), (10, 44), (15, 30), (20, 10), (24, 0)]),
        a_dx=kf(t, [(0, 0), (4, 3), (7, 5), (10, 4), (24, 0)]),
        a_dy=kf(t, [(0, 0), (4, 2), (7, -3), (10, -4), (24, 0)]),
        cape_rot=kf(t, [(0, 0), (4, 2), (9, -11), (16, -3), (24, 0)]),
        lf_rot=kf(t, [(0, 0), (4, -2), (7, 8), (10, 9), (16, 2), (24, 0)]),
        lb_rot=kf(t, [(0, 0), (4, 2), (7, -7), (10, -8), (24, 0)]),
    )


def gy_attack3(t: float) -> dict:
    # overhead chop
    return _gy_attack_common(
        torso_rot=kf(t, [(0, 0), (4, 4), (6, 8), (9, -11), (12, -13), (20, -4), (28, 0)]),
        torso_dy=kf(t, [(0, 0), (6, -2), (9, 3), (12, 4), (28, 0)]),
        head_rot=kf(t, [(0, 0), (6, 4), (9, -6), (12, -7), (28, 0)]),
        a_rot=kf(t, [(0, 0), (3, 30), (6, 74), (9, -74), (12, -98), (17, -94), (23, -44), (28, 0)]),
        a_dx=kf(t, [(0, 0), (6, -5), (9, 4), (12, 5), (28, 0)]),
        a_dy=kf(t, [(0, 0), (6, -6), (9, 2), (12, 3), (28, 0)]),
        cape_rot=kf(t, [(0, 0), (6, 2), (12, -15), (19, -4), (28, 0)]),
        lf_rot=kf(t, [(0, 0), (6, -2), (9, 9), (12, 10), (20, 3), (28, 0)]),
        lb_rot=kf(t, [(0, 0), (6, 1), (9, -9), (12, -11), (28, 0)]),
    )


def gy_attack4(t: float) -> dict:
    # heavy finisher: long wind-up, sweeping strike, knockdown
    return _gy_attack_common(
        torso_rot=kf(t, [(0, 0), (4, 4), (8, 10), (11, 9), (13, -14), (18, -16), (26, -6), (34, -1), (38, 0)]),
        torso_dy=kf(t, [(0, 0), (8, -3), (13, 4), (18, 5), (24, 2), (38, 0)]),
        head_rot=kf(t, [(0, 0), (8, 5), (13, -7), (18, -8), (26, -2), (38, 0)]),
        a_rot=kf(t, [(0, 0), (4, 35), (8, 88), (11, 92), (13, -78), (17, -106), (22, -110), (27, -86), (32, -36), (38, 0)]),
        a_dx=kf(t, [(0, 0), (8, -8), (13, 7), (18, 8), (28, 3), (38, 0)]),
        a_dy=kf(t, [(0, 0), (8, -7), (13, 3), (17, 4), (28, 1), (38, 0)]),
        cape_rot=kf(t, [(0, 0), (8, 3), (14, -10), (19, -20), (26, -8), (33, 2), (38, 0)]),
        lf_rot=kf(t, [(0, 0), (8, -3), (13, 11), (18, 12), (27, 4), (38, 0)]),
        lb_rot=kf(t, [(0, 0), (8, 2), (13, -12), (18, -14), (27, -4), (38, 0)]),
    )


def gy_jump(t: float) -> dict:
    p = 2 * pi * t / 16.0
    return {
        "torso": xf(rot=-4.0 + 1.2 * sin(p)),
        "head": xf(rot=3.0),
        "weapon_arms": xf(rot=12.0 + 2.5 * sin(p + 0.5), dy=-5.0),
        "cape": xf(rot=-18.0 - 4.0 * sin(p + 0.3)),
        "leg_front": xf(rot=14.0 + 2.0 * sin(p), dy=-6.0),
        "leg_back": xf(rot=-16.0 - 2.5 * sin(p), dy=-4.0),
    }


def gy_jump_kick(t: float) -> dict:
    return _gy_attack_common(
        torso_rot=kf(t, [(0, -5), (2, -15), (6, -11), (10, -5), (14, 0)]),
        torso_dy=kf(t, [(0, 0), (2, 1), (14, 0)]),
        head_rot=kf(t, [(0, 2), (2, 6), (10, 2), (14, 0)]),
        a_rot=kf(t, [(0, 8), (2, -70), (5, -94), (10, -72), (14, -20)]),
        a_dx=kf(t, [(0, 0), (2, 5), (6, 5), (14, 1)]),
        a_dy=kf(t, [(0, -2), (2, 2), (6, 2), (14, 0)]),
        cape_rot=kf(t, [(0, -10), (2, -20), (10, -12), (14, -6)]),
        lf_rot=kf(t, [(0, 8), (2, 28), (6, 24), (10, 8), (14, 2)]),
        lb_rot=kf(t, [(0, -8), (2, -18), (10, -10), (14, -4)]),
        lf_dy=kf(t, [(0, -2), (2, -4), (14, -2)]),
    )


def gy_land(t: float) -> dict:
    return _gy_attack_common(
        torso_rot=kf(t, [(0, -4), (2, -5), (7, 0)]),
        torso_dy=kf(t, [(0, 5), (3, 3), (7, 0)]),
        head_rot=kf(t, [(0, -3), (3, -2), (7, 0)]),
        a_rot=kf(t, [(0, 4), (7, 0)]),
        a_dx=0.0,
        a_dy=kf(t, [(0, 4), (3, 2), (7, 0)]),
        cape_rot=kf(t, [(0, 5), (3, 2), (7, 0)]),
        lf_rot=kf(t, [(0, 7), (3, 4), (7, 0)]),
        lb_rot=kf(t, [(0, -7), (3, -4), (7, 0)]),
    )


def gy_dragon_burst(t: float) -> dict:
    # Protected spinning strike: wind-up, full 360° whirl, settle.
    spin = kf(t, [(0, 0), (8, 46), (11, 0), (14, -110), (17, -225), (20, -335), (23, -376),
                  (28, -368), (38, -362), (46, -360)])
    return {
        "weapon_arms": xf(
            rot=spin,
            dx=kf(t, [(0, 0), (8, -4), (14, 4), (22, 0), (46, 0)]),
            dy=kf(t, [(0, 0), (8, -5), (14, 0), (24, 0), (46, 0)]),
        ),
        "torso": xf(
            rot=kf(t, [(0, 0), (8, 8), (12, -12), (16, 7), (20, -9), (24, 5), (31, 0), (46, 0)]),
            dy=kf(t, [(0, 0), (8, -2), (12, 4), (22, 4), (31, 0), (46, 0)]),
        ),
        "head": xf(rot=kf(t, [(0, 0), (8, 4), (14, -6), (20, 6), (26, -4), (34, 0), (46, 0)]),
                   dy=kf(t, [(0, 0), (12, 3), (30, 0), (46, 0)])),
        "leg_front": xf(rot=kf(t, [(0, 0), (8, -4), (14, 11), (20, -7), (26, 7), (34, 0), (46, 0)]),
                        dy=kf(t, [(0, 0), (14, -1), (20, -3), (28, 0), (46, 0)])),
        "leg_back": xf(rot=kf(t, [(0, 0), (8, 3), (14, -9), (20, 8), (26, -9), (34, 0), (46, 0)]),
                       dy=kf(t, [(0, 0), (14, -1), (20, -3), (28, 0), (46, 0)])),
        "cape": xf(rot=kf(t, [(0, 0), (8, -6), (13, -24), (20, -26), (27, -10), (35, 4), (41, 0), (46, 0)])),
    }


def gy_hit(t: float) -> dict:
    return _gy_attack_common(
        torso_rot=kf(t, [(0, 0), (2, 10), (8, 6), (14, 1), (22, 0)]),
        torso_dy=kf(t, [(0, 0), (2, 2), (10, 1), (22, 0)]),
        head_rot=kf(t, [(0, 0), (2, 9), (8, 3), (22, 0)]),
        a_rot=kf(t, [(0, 0), (2, 10), (8, 4), (22, 0)]),
        a_dx=kf(t, [(0, 0), (2, -5), (10, -2), (22, 0)]),
        a_dy=kf(t, [(0, 0), (2, 1), (22, 0)]),
        cape_rot=kf(t, [(0, 0), (3, -12), (12, -3), (22, 0)]),
        lf_rot=kf(t, [(0, 0), (2, -6), (10, -2), (22, 0)]),
        lb_rot=kf(t, [(0, 0), (2, -10), (10, -4), (22, 0)]),
    )


def _gy_lying(t: float, base: float = 1.0) -> dict:
    """Lying on his back pose; `base` eases the whole collapse in during falls."""
    b = base
    return {
        "torso": xf(rot=66.0 * b, dx=-10.0 * b, dy=31.0 * b),
        "head": xf(rot=17.0 * b, dx=-8.0 * b, dy=34.0 * b),
        "weapon_arms": xf(rot=34.0 * b, dx=-16.0 * b, dy=24.0 * b),
        "leg_front": xf(rot=18.0 * b, dx=6.0 * b, dy=-28.0 * b),
        "leg_back": xf(rot=-8.0 * b, dx=4.0 * b, dy=-30.0 * b),
        "cape": xf(rot=-26.0 * b, dy=10.0 * b),
    }


def gy_knockdown(t: float) -> dict:
    # launched (0..12) then lying (12..40)
    b = kf(t, [(0, 0.0), (3, 0.28), (8, 0.82), (12, 1.0), (40, 1.0)], ease_out)
    wob = 0.0 if t < 12 else sin(2 * pi * (t - 12) / 40.0)
    pose = _gy_lying(t, b)
    pose["torso"]["rot"] += 2.0 * wob * 0.4
    pose["head"]["rot"] += 3.0 * wob * 0.5
    pose["weapon_arms"]["rot"] += 2.5 * wob
    pose["cape"]["rot"] += 4.0 * wob
    return pose


def gy_getup(t: float) -> dict:
    b = kf(t, [(0, 1.0), (5, 0.72), (11, 0.22), (15, 0.04), (18, 0.0)])
    return _gy_lying(t, b)


def gy_grabbed(t: float) -> dict:
    p = 2 * pi * t / 20.0
    return {
        "torso": xf(rot=6.0 + 3.0 * sin(p), dy=2.0 + 1.0 * sin(p)),
        "head": xf(rot=-8.0 + 4.0 * sin(p + 0.5)),
        "weapon_arms": xf(rot=22.0 + 3.0 * sin(p + 0.8), dx=-4.0, dy=4.0),
        "leg_front": xf(rot=12.0 + 6.0 * sin(p), dy=-7.0),
        "leg_back": xf(rot=-6.0 - 5.0 * sin(p + 0.6), dy=-6.0),
        "cape": xf(rot=-6.0 + 4.0 * sin(p + 1.2)),
    }


def gy_thrown(t: float) -> dict:
    # airborne tumble that approaches the lying pose on landing
    b = kf(t, [(0, 0.25), (8, 0.48), (16, 0.74), (24, 1.0)])
    flip = 6.0 * sin(2 * pi * t / 16.0) * (1.0 - t / 26.0)
    pose = _gy_lying(t, b)
    pose["torso"]["rot"] += flip
    pose["weapon_arms"]["rot"] += flip * 1.6
    pose["leg_front"]["rot"] += flip * 1.2
    pose["leg_back"]["rot"] -= flip * 0.8
    pose["cape"]["rot"] -= 8.0
    return pose


def gy_victory(t: float) -> dict:
    p = 2 * pi * t / 60.0
    return {
        "torso": xf(rot=2.0 + 0.6 * sin(p + 0.3), dy=-1.0 + 1.2 * sin(p)),
        "head": xf(rot=3.5 + 1.5 * sin(p + 0.4), dy=-1.0 + 0.8 * sin(p)),
        "weapon_arms": xf(rot=5.0 + 1.4 * sin(p + 0.6), dx=-1.0, dy=-2.0 + 0.6 * sin(p)),
        "cape": xf(rot=-3.0 - 3.0 * sin(p + 0.5)),
        "leg_front": xf(rot=1.0),
        "leg_back": xf(rot=-1.0),
    }


def gy_defeat(t: float) -> dict:
    p = 2 * pi * t / 60.0
    br = sin(p)
    return {
        "torso": xf(rot=-20.0 + 0.8 * br, dx=3.0, dy=24.0 + 0.8 * br),
        "head": xf(rot=-16.0 + 1.2 * sin(p + 0.4), dx=4.0, dy=25.0),
        "weapon_arms": xf(rot=20.0 + 0.8 * br, dx=8.0, dy=20.0),
        "leg_front": xf(rot=-22.0, dx=2.0, dy=2.0),
        "leg_back": xf(rot=-32.0, dx=2.0, dy=4.0),
        "cape": xf(rot=-8.0 - 1.5 * br, dy=12.0),
    }


# ===========================================================================
# LÜ BU  (faces left in the master)
# ===========================================================================

def lb_idle(t: float) -> dict:
    p = 2 * pi * t / 64.0
    br = sin(p)
    return {
        "torso": xf(rot=0.7 * br, dy=1.4 - 1.4 * cos(p)),
        "head": xf(rot=-1.4 * sin(p + 0.4), dy=0.9 - 0.9 * cos(p + 0.2)),
        "weapon_arm": xf(rot=1.8 * sin(p + 0.7), dy=0.6 - 0.6 * cos(p + 0.5)),
        "free_arm": xf(rot=1.8 * sin(p + 0.9)),
        "cape": xf(rot=-3.0 - 4.0 * sin(p + 0.6)),
        "leg_back": xf(rot=0.4 * br),
        "leg_front": xf(rot=-0.4 * br),
    }


def lb_walk(t: float) -> dict:
    p = 2 * pi * t / 48.0
    s = sin(p)
    c2 = cos(2 * p)
    return {
        "leg_front": xf(rot=9.0 * s, dy=-3.0 * max(0.0, s)),
        "leg_back": xf(rot=-9.0 * s, dy=-3.0 * max(0.0, -s)),
        "torso": xf(rot=2.5 + 1.0 * s, dy=-0.8 + 1.8 * c2),
        "head": xf(rot=-1.0 + 1.2 * sin(2 * p + 0.5), dy=-1.0 + 1.3 * c2),
        "weapon_arm": xf(rot=2.6 * sin(p + 0.5), dy=-0.6 + 1.6 * c2),
        "free_arm": xf(rot=-4.0 * s),
        "cape": xf(rot=-6.0 - 4.0 * sin(2 * p + 0.8)),
    }


def lb_guard(t: float) -> dict:
    g = kf(t, [(0, 0.0), (5, 1.0), (47, 1.0), (53, 0.9), (62, 0.0)])
    tremor = 0.5 * sin(2 * pi * t / 9.0) * kf(t, [(0, 0.0), (6, 1.0), (46, 1.0), (52, 0.0)])
    return {
        "torso": xf(rot=-6.0 * g + tremor * 0.4, dy=4.0 * g),
        "head": xf(rot=-3.0 * g, dy=3.0 * g),
        "weapon_arm": xf(rot=26.0 * g + tremor, dx=-7.0 * g, dy=-2.0 * g),
        "free_arm": xf(rot=-28.0 * g + tremor * 0.8, dy=-2.0 * g),
        "cape": xf(rot=2.0 * g),
        "leg_front": xf(rot=-5.0 * g, dy=1.0 * g),
        "leg_back": xf(rot=7.0 * g, dy=1.0 * g),
    }


def lb_broad_swing(t: float) -> dict:
    # massive overhead-to-front halberd sweep; hit tick 42, recovery to 84
    return {
        "weapon_arm": xf(
            rot=kf(t, [(0, 0), (10, 30), (24, 74), (36, 90), (40, 86), (42, -12), (45, -72),
                       (52, -98), (62, -92), (72, -50), (84, 0)]),
            dx=kf(t, [(0, 0), (24, 10), (40, 10), (46, -8), (54, -10), (70, -4), (84, 0)]),
            dy=kf(t, [(0, 0), (30, -8), (44, 2), (54, 4), (72, 1), (84, 0)]),
        ),
        "torso": xf(
            rot=kf(t, [(0, 0), (14, 8), (32, 12), (40, 10), (45, -16), (52, -18), (64, -8), (84, 0)]),
            dy=kf(t, [(0, 0), (30, -3), (45, 5), (52, 5), (70, 2), (84, 0)]),
        ),
        "head": xf(
            rot=kf(t, [(0, 0), (30, 4), (45, -8), (54, -8), (70, -2), (84, 0)]),
            dy=kf(t, [(0, 0), (30, -2), (45, 4), (70, 1), (84, 0)]),
        ),
        "free_arm": xf(rot=kf(t, [(0, 0), (24, 18), (42, -24), (54, -30), (72, -8), (84, 0)])),
        "cape": xf(rot=kf(t, [(0, 0), (24, -4), (38, -10), (46, -28), (56, -16), (68, 2), (76, 5), (84, 0)])),
        "leg_front": xf(rot=kf(t, [(0, 0), (30, -6), (42, 11), (54, 13), (72, 4), (84, 0)])),
        "leg_back": xf(rot=kf(t, [(0, 0), (30, 4), (42, -13), (54, -15), (72, -4), (84, 0)])),
    }


def lb_rush_windup(t: float) -> dict:
    # crouch, aim the halberd like a lance towards -x (he faces left)
    return {
        "weapon_arm": xf(
            rot=kf(t, [(0, 0), (10, 26), (26, 72), (36, 86), (40, 84)]),
            dx=kf(t, [(0, 0), (20, 5), (36, 0), (40, 0)]),
            dy=kf(t, [(0, 0), (20, 4), (36, 2), (40, 2)]),
        ),
        "torso": xf(
            rot=kf(t, [(0, 0), (12, 6), (30, -8), (40, -11)]),
            dy=kf(t, [(0, 0), (20, 4), (32, 3), (40, 3)]),
        ),
        "head": xf(rot=kf(t, [(0, 0), (20, 2), (40, 5)]), dy=kf(t, [(0, 0), (20, 3), (40, 3)])),
        "free_arm": xf(rot=kf(t, [(0, 0), (20, 14), (40, 22)])),
        "cape": xf(rot=kf(t, [(0, 0), (14, -4), (32, -10), (40, -8)])),
        "leg_front": xf(rot=kf(t, [(0, 0), (20, -2), (40, -8)]), dy=kf(t, [(0, 0), (30, 2), (40, 2)])),
        "leg_back": xf(rot=kf(t, [(0, 0), (20, 4), (40, 10)]), dy=kf(t, [(0, 0), (36, -1), (40, -1)])),
    }


def lb_rush_move(t: float) -> dict:
    p = 2 * pi * t / 12.0
    s = sin(p)
    c2 = cos(2 * p)
    return {
        "weapon_arm": xf(rot=84.0 + 2.0 * sin(2 * p), dx=-1.0, dy=2.0 + 1.2 * c2),
        "torso": xf(rot=-17.0 + 1.5 * s, dy=3.5 + 1.2 * c2),
        "head": xf(rot=7.0, dy=3.0),
        "free_arm": xf(rot=14.0 - 5.0 * s),
        "cape": xf(rot=-30.0 - 5.0 * sin(2 * p + 0.6)),
        "leg_front": xf(rot=18.0 * s, dy=-3.0 * max(0.0, s)),
        "leg_back": xf(rot=-18.0 * s, dy=-3.0 * max(0.0, -s)),
    }


def lb_rush_recover(t: float) -> dict:
    return {
        "weapon_arm": xf(
            rot=kf(t, [(0, 84), (8, 72), (20, 36), (32, 10), (40, -3), (46, 0)]),
            dx=kf(t, [(0, -1), (16, 0), (46, 0)]),
            dy=kf(t, [(0, 2), (12, 3), (28, 1), (46, 0)]),
        ),
        "torso": xf(
            rot=kf(t, [(0, -17), (10, -6), (22, 4), (34, -1), (46, 0)]),
            dy=kf(t, [(0, 3.5), (10, 2), (24, 3), (36, 1), (46, 0)]),
        ),
        "head": xf(rot=kf(t, [(0, 7), (12, 2), (26, -2), (46, 0)]), dy=kf(t, [(0, 3), (20, 1), (46, 0)])),
        "free_arm": xf(rot=kf(t, [(0, 14), (14, 6), (30, -4), (46, 0)])),
        "cape": xf(rot=kf(t, [(0, -30), (8, -18), (20, -4), (30, 3), (40, -1), (46, 0)])),
        "leg_front": xf(rot=kf(t, [(0, 8), (12, 6), (28, -2), (46, 0)]), dy=kf(t, [(0, -2), (20, 0), (46, 0)])),
        "leg_back": xf(rot=kf(t, [(0, -14), (12, -8), (28, 2), (46, 0)]), dy=kf(t, [(0, -2), (20, 0), (46, 0)])),
    }


def lb_grab_windup(t: float) -> dict:
    # free (left) hand reaches forward towards -x
    return {
        "free_arm": xf(rot=kf(t, [(0, 0), (10, -22), (24, -62), (34, -78), (36, -80)]),
                       dy=kf(t, [(0, 0), (24, -2), (36, -3)])),
        "torso": xf(rot=kf(t, [(0, 0), (20, -6), (36, -10)]), dy=kf(t, [(0, 0), (28, 2), (36, 2)])),
        "head": xf(rot=kf(t, [(0, 0), (24, -4), (36, -5)]), dy=kf(t, [(0, 0), (28, 2), (36, 2)])),
        "weapon_arm": xf(rot=kf(t, [(0, 0), (16, 14), (34, 20)]), dx=kf(t, [(0, 0), (24, -4), (36, -4)])),
        "cape": xf(rot=kf(t, [(0, 0), (20, -6), (36, -4)])),
        "leg_front": xf(rot=kf(t, [(0, 0), (24, -4), (36, -5)]), dy=kf(t, [(0, 0), (28, 1), (36, 1)])),
        "leg_back": xf(rot=kf(t, [(0, 0), (24, 6), (36, 8)])),
    }


def lb_grab_hold(t: float) -> dict:
    p = 2 * pi * t / 12.0
    strain = 2.0 * sin(p)
    return {
        "free_arm": xf(rot=-96.0 + strain, dy=-4.0),
        "torso": xf(rot=4.0 + 0.8 * sin(p + 0.4), dy=0.5),
        "head": xf(rot=2.0, dy=1.0),
        "weapon_arm": xf(rot=20.0, dx=-6.0, dy=1.0),
        "cape": xf(rot=2.0 + 2.0 * sin(p + 0.8)),
        "leg_front": xf(rot=-3.0, dy=1.0),
        "leg_back": xf(rot=5.0, dy=1.0),
    }


def lb_throw_recover(t: float) -> dict:
    return {
        "free_arm": xf(rot=kf(t, [(0, -72), (5, -112), (10, -42), (20, -8), (34, 0)]),
                       dy=kf(t, [(0, -2), (5, -5), (20, 0), (34, 0)])),
        "torso": xf(rot=kf(t, [(0, 4), (5, -15), (12, -10), (22, -2), (34, 0)]),
                    dy=kf(t, [(0, 0), (6, 4), (20, 1), (34, 0)])),
        "head": xf(rot=kf(t, [(0, 0), (6, 5), (16, 1), (34, 0)]), dy=kf(t, [(0, 0), (6, 3), (20, 0), (34, 0)])),
        "weapon_arm": xf(rot=kf(t, [(0, 20), (10, 10), (24, 2), (34, 0)]), dx=kf(t, [(0, -6), (16, -2), (34, 0)])),
        "cape": xf(rot=kf(t, [(0, -4), (7, -12), (20, -3), (34, 0)])),
        "leg_front": xf(rot=kf(t, [(0, -4), (7, 6), (20, 2), (34, 0)])),
        "leg_back": xf(rot=kf(t, [(0, 6), (7, -6), (20, -2), (34, 0)])),
    }


def lb_grab_recover(t: float) -> dict:
    return {
        "free_arm": xf(rot=kf(t, [(0, -80), (8, -84), (18, -34), (28, -6), (34, 0)]),
                       dy=kf(t, [(0, -3), (8, -3), (20, 0), (34, 0)])),
        "torso": xf(rot=kf(t, [(0, -10), (9, -2), (18, -7), (26, -2), (34, 0)]),
                    dy=kf(t, [(0, 2), (10, 3), (24, 1), (34, 0)])),
        "head": xf(rot=kf(t, [(0, -5), (12, 2), (22, -3), (34, 0)]), dy=kf(t, [(0, 2), (20, 1), (34, 0)])),
        "weapon_arm": xf(rot=kf(t, [(0, 20), (12, 14), (24, 4), (34, 0)]), dx=kf(t, [(0, -4), (18, -2), (34, 0)])),
        "cape": xf(rot=kf(t, [(0, -4), (10, 3), (22, -3), (34, 0)])),
        "leg_front": xf(rot=kf(t, [(0, -5), (12, 3), (24, 0), (34, 0)])),
        "leg_back": xf(rot=kf(t, [(0, 8), (12, -2), (24, 0), (34, 0)])),
    }


def lb_spin_windup(t: float) -> dict:
    return {
        "torso": xf(rot=kf(t, [(0, 0), (10, 6), (24, -8), (34, -6)]), dy=kf(t, [(0, 0), (20, 5), (34, 4)])),
        "weapon_arm": xf(rot=kf(t, [(0, 0), (12, 20), (26, 56), (34, 62)]), dx=kf(t, [(0, 0), (26, 6), (34, 6)]),
                         dy=kf(t, [(0, 0), (20, -2), (34, -2)])),
        "free_arm": xf(rot=kf(t, [(0, 0), (18, -22), (34, -28)])),
        "head": xf(rot=kf(t, [(0, 0), (20, -3), (34, -3)]), dy=kf(t, [(0, 0), (20, 4), (34, 4)])),
        "cape": xf(rot=kf(t, [(0, 0), (20, -8), (34, -10)])),
        "leg_front": xf(rot=kf(t, [(0, 0), (20, 5), (34, 6)]), dy=kf(t, [(0, 0), (20, 2), (34, 2)])),
        "leg_back": xf(rot=kf(t, [(0, 0), (20, -7), (34, -8)]), dy=kf(t, [(0, 0), (20, 2), (34, 2)])),
    }


def lb_spin_active(t: float) -> dict:
    p = t / 20.0
    return {
        "weapon_arm": xf(rot=62.0 - 360.0 * p, dx=kf(t, [(0, 6), (6, -4), (12, 3), (20, -2)]), dy=-1.0),
        "torso": xf(rot=kf(t, [(0, -6), (5, -14), (10, 6), (15, -10), (20, -4)]), dy=4.0,
                    dx=kf(t, [(0, 0), (4, -3), (9, 3), (14, -3), (20, 0)])),
        "free_arm": xf(rot=kf(t, [(0, -28), (5, -72), (10, -48), (15, -80), (20, -44)])),
        "head": xf(rot=kf(t, [(0, -3), (5, 5), (10, -5), (15, 5), (20, -3)]), dy=4.0),
        "cape": xf(rot=kf(t, [(0, -10), (5, -26), (10, -20), (15, -28), (20, -22)])),
        "leg_front": xf(rot=kf(t, [(0, 6), (5, 10), (10, -4), (15, 10), (20, 4)]), dy=2.0),
        "leg_back": xf(rot=kf(t, [(0, -8), (5, -12), (10, 6), (15, -12), (20, -4)]), dy=2.0),
    }


def lb_spin_recover(t: float) -> dict:
    return {
        "weapon_arm": xf(rot=kf(t, [(0, -298), (12, -320), (26, -346), (40, -357), (56, -360)]),
                         dx=kf(t, [(0, -2), (16, -4), (34, 0), (56, 0)]),
                         dy=kf(t, [(0, -1), (10, 4), (30, 2), (56, 0)])),
        "torso": xf(rot=kf(t, [(0, -4), (9, 12), (19, 6), (29, -4), (41, 2), (56, 0)]),
                    dx=kf(t, [(0, 0), (8, 4), (18, -3), (28, 2), (40, 0), (56, 0)]),
                    dy=kf(t, [(0, 4), (14, 6), (34, 3), (56, 0)])),
        "head": xf(rot=kf(t, [(0, -3), (10, 8), (22, -6), (34, 4), (48, 0), (56, 0)]),
                   dy=kf(t, [(0, 4), (20, 5), (36, 2), (56, 0)])),
        "free_arm": xf(rot=kf(t, [(0, -44), (16, 10), (30, -8), (44, 0), (56, 0)])),
        "cape": xf(rot=kf(t, [(0, -22), (10, -8), (20, 4), (32, -4), (44, 2), (56, 0)])),
        "leg_front": xf(rot=kf(t, [(0, 4), (12, 8), (26, 2), (56, 0)]), dy=kf(t, [(0, 2), (16, 0), (56, 0)])),
        "leg_back": xf(rot=kf(t, [(0, -4), (12, -8), (26, -2), (56, 0)]), dy=kf(t, [(0, 2), (16, 0), (56, 0)])),
    }


def lb_hit(t: float) -> dict:
    return {
        "torso": xf(rot=kf(t, [(0, 0), (2, 8), (8, 3), (16, 0)]), dx=kf(t, [(0, 0), (2, 4), (10, 1), (16, 0)]),
                    dy=kf(t, [(0, 0), (2, 1), (16, 0)])),
        "head": xf(rot=kf(t, [(0, 0), (2, 7), (8, 2), (16, 0)]), dx=kf(t, [(0, 0), (2, 3), (16, 0)])),
        "weapon_arm": xf(rot=kf(t, [(0, 0), (2, 8), (8, 3), (16, 0)]), dx=kf(t, [(0, 0), (2, 3), (16, 0)])),
        "free_arm": xf(rot=kf(t, [(0, 0), (2, 10), (8, 3), (16, 0)])),
        "cape": xf(rot=kf(t, [(0, 0), (3, -10), (10, -2), (16, 0)])),
        "leg_front": xf(rot=kf(t, [(0, 0), (2, 4), (10, 1), (16, 0)])),
        "leg_back": xf(rot=kf(t, [(0, 0), (2, -5), (10, -1), (16, 0)])),
    }


def _lb_lying(t: float, base: float = 1.0) -> dict:
    b = base
    return {
        "torso": xf(rot=72.0 * b, dx=11.0 * b, dy=33.0 * b),
        "head": xf(rot=16.0 * b, dx=16.0 * b, dy=34.0 * b),
        "weapon_arm": xf(rot=56.0 * b, dx=16.0 * b, dy=25.0 * b),
        "free_arm": xf(rot=26.0 * b, dx=8.0 * b, dy=10.0 * b),
        "leg_front": xf(rot=14.0 * b, dx=4.0 * b, dy=-28.0 * b),
        "leg_back": xf(rot=-10.0 * b, dx=2.0 * b, dy=-30.0 * b),
        "cape": xf(rot=-6.0 * b, dx=6.0 * b, dy=14.0 * b),
    }


def lb_knockdown(t: float) -> dict:
    b = kf(t, [(0, 0.0), (3, 0.3), (9, 0.86), (13, 1.0), (44, 1.0)], ease_out)
    wob = 0.0 if t < 13 else sin(2 * pi * (t - 13) / 44.0)
    pose = _lb_lying(t, b)
    pose["torso"]["rot"] += 1.2 * wob
    pose["head"]["rot"] += 2.5 * wob
    pose["weapon_arm"]["rot"] += 2.0 * wob
    pose["cape"]["rot"] += 3.0 * wob
    return pose


def lb_getup(t: float) -> dict:
    b = kf(t, [(0, 1.0), (5, 0.74), (11, 0.24), (15, 0.04), (18, 0.0)])
    return _lb_lying(t, b)


def lb_phase_shift(t: float) -> dict:
    flare = kf(t, [(0, 0.0), (7, 1.0), (17, 0.55), (26, 0.12), (30, 0.0)])
    tremor = 1.6 * sin(2 * pi * t / 5.0) * kf(t, [(0, 0.0), (5, 1.0), (22, 1.0), (29, 0.0)])
    return {
        "torso": xf(rot=-9.0 * flare + tremor * 0.5, dy=kf(t, [(0, 0), (6, 5), (16, -2), (26, 1), (30, 0)]),
                    dx=tremor * 0.6),
        "head": xf(rot=11.0 * flare + tremor, dy=kf(t, [(0, 0), (6, 4), (16, -1), (30, 0)])),
        "weapon_arm": xf(rot=34.0 * flare + tremor, dx=6.0 * flare, dy=-3.0 * flare),
        "free_arm": xf(rot=-38.0 * flare - tremor, dy=-3.0 * flare),
        "cape": xf(rot=kf(t, [(0, 0), (8, -22), (18, -9), (26, -2), (30, 0)])),
        "leg_front": xf(rot=9.0 * flare, dy=1.0 * flare),
        "leg_back": xf(rot=-9.0 * flare, dy=1.0 * flare),
    }


def lb_victory(t: float) -> dict:
    p = 2 * pi * t / 60.0
    return {
        "torso": xf(rot=2.0 + 0.5 * sin(p + 0.3), dy=-1.0 + 1.3 * sin(p)),
        "head": xf(rot=4.0 + 1.4 * sin(p + 0.4), dy=-1.0 + 0.9 * sin(p)),
        "weapon_arm": xf(rot=12.0 + 1.5 * sin(p + 0.6), dx=-2.0, dy=-2.0 + 0.7 * sin(p)),
        "free_arm": xf(rot=-26.0 + 3.0 * sin(p + 0.5)),
        "cape": xf(rot=-4.0 - 4.0 * sin(p + 0.5)),
        "leg_front": xf(rot=1.0),
        "leg_back": xf(rot=-1.0),
    }


def lb_defeat(t: float) -> dict:
    p = 2 * pi * t / 60.0
    br = sin(p)
    return {
        "torso": xf(rot=-24.0 + 0.8 * br, dx=-2.0, dy=25.0 + 0.8 * br),
        "head": xf(rot=-18.0 + 1.2 * sin(p + 0.4), dy=21.0),
        "weapon_arm": xf(rot=28.0 + 0.8 * br, dx=-4.0, dy=15.0),
        "free_arm": xf(rot=12.0 + 1.0 * br, dy=10.0),
        "leg_front": xf(rot=-20.0, dx=-2.0, dy=2.0),
        "leg_back": xf(rot=-34.0, dx=-2.0, dy=4.0),
        "cape": xf(rot=6.0 - 1.5 * br, dy=12.0),
    }


# ===========================================================================
# Animation tables
# ===========================================================================

GUANYU_ANIMS: list[AnimDef] = [
    AnimDef("idle", 96, True, even(96, 8), gy_idle),
    AnimDef("walk", 40, True, even(40, 8), gy_walk, [("step_a", 10), ("step_b", 30)]),
    AnimDef("dash", 14, False, [0, 3, 6, 9, 12], gy_dash, [("dash", 0)]),
    AnimDef("rush", 30, False, [0, 3, 5, 9, 14, 19, 24], gy_rush, [("contact", 4), ("whoosh", 4)]),
    AnimDef("attack1", 22, False, [0, 3, 6, 10, 15, 19], gy_attack1, [("contact", 6), ("whoosh", 4)]),
    AnimDef("attack2", 24, False, [0, 3, 5, 7, 10, 15, 20], gy_attack2, [("contact", 7), ("whoosh", 4)]),
    AnimDef("attack3", 28, False, [0, 3, 6, 9, 12, 17, 23], gy_attack3, [("contact", 9), ("whoosh", 6)]),
    AnimDef("attack4", 38, False, [0, 4, 8, 11, 13, 17, 22, 28, 33], gy_attack4, [("contact", 13), ("whoosh", 10)]),
    AnimDef("jump", 16, True, [0, 4, 8, 12], gy_jump, [("jump", 0)]),
    AnimDef("jump_kick", 14, False, [0, 2, 5, 9, 12], gy_jump_kick, [("contact", 2), ("whoosh", 2)]),
    AnimDef("land", 7, False, [0, 2, 4], gy_land, [("land", 0)]),
    AnimDef("dragon_burst", 46, False, [0, 5, 8, 11, 14, 17, 20, 23, 28, 33, 39, 44], gy_dragon_burst,
            [("burst", 0), ("contact", 18), ("whoosh", 11)]),
    AnimDef("hit", 22, False, [0, 2, 5, 9, 14, 18], gy_hit, [("hit", 0)]),
    AnimDef("knockdown", 40, False, [0, 3, 6, 9, 12, 16, 24, 32], gy_knockdown, [("land", 12)]),
    AnimDef("getup", 18, False, [0, 4, 8, 12, 15], gy_getup, [("getup", 0)]),
    AnimDef("grabbed", 20, True, [0, 5, 10, 15], gy_grabbed),
    AnimDef("thrown", 24, False, [0, 4, 8, 12, 16, 20], gy_thrown, [("release", 0)]),
    AnimDef("victory", 60, True, even(60, 8), gy_victory),
    AnimDef("defeat", 60, True, [0, 8, 16, 24, 32, 40, 48, 54], gy_defeat),
]

LUBU_ANIMS: list[AnimDef] = [
    AnimDef("idle", 64, True, even(64, 8), lb_idle),
    AnimDef("walk", 48, True, even(48, 8), lb_walk, [("step_a", 14), ("step_b", 38)]),
    AnimDef("guard", 62, False, [0, 3, 6, 20, 34, 46, 48, 54], lb_guard, [("guard_up", 0), ("guard_down", 48)]),
    AnimDef("broad_swing", 84, False, [0, 8, 16, 24, 30, 36, 40, 42, 45, 48, 52, 58, 64, 70, 76, 81],
            lb_broad_swing, [("contact", 42), ("whoosh", 40), ("land", 46)]),
    AnimDef("rush_windup", 40, False, [0, 6, 14, 22, 30, 36, 39], lb_rush_windup, [("warn", 0)]),
    AnimDef("rush_move", 12, True, [0, 3, 6, 9], lb_rush_move),
    AnimDef("rush_recover", 46, False, [0, 4, 9, 14, 20, 28, 36, 42], lb_rush_recover, [("recover", 0)]),
    AnimDef("grab_windup", 36, False, [0, 6, 12, 20, 27, 33, 36], lb_grab_windup, [("warn", 0)]),
    AnimDef("grab_hold", 24, False, [0, 5, 10, 15, 20], lb_grab_hold),
    AnimDef("throw_recover", 34, False, [0, 3, 6, 10, 15, 21, 28], lb_throw_recover, [("release", 0)]),
    AnimDef("grab_recover", 34, False, [0, 5, 10, 16, 22, 28], lb_grab_recover),
    AnimDef("spin_windup", 34, False, [0, 6, 13, 20, 27, 32], lb_spin_windup, [("warn", 0)]),
    AnimDef("spin_active", 20, False, [0, 3, 6, 9, 12, 15, 18], lb_spin_active, [("contact", 0), ("whoosh", 0)]),
    AnimDef("spin_recover", 56, False, [0, 6, 12, 19, 26, 34, 42, 49], lb_spin_recover, [("recover", 0)]),
    AnimDef("hit", 16, False, [0, 2, 5, 9, 13], lb_hit, [("hit", 0)]),
    AnimDef("knockdown", 44, False, [0, 3, 6, 9, 13, 18, 27, 36], lb_knockdown, [("land", 13)]),
    AnimDef("getup", 18, False, [0, 4, 8, 12, 15], lb_getup, [("getup", 0)]),
    AnimDef("phase_shift", 30, False, [0, 4, 8, 12, 18, 24, 28], lb_phase_shift, [("phase", 0)]),
    AnimDef("victory", 60, True, [0, 8, 16, 24, 32, 40, 48, 54], lb_victory),
    AnimDef("defeat", 60, True, [0, 8, 16, 24, 32, 40, 48, 54], lb_defeat),
]

CHARACTERS = {
    "guan-yu": {"key": "guanYu", "anims": GUANYU_ANIMS},
    "lu-bu": {"key": "luBu", "anims": LUBU_ANIMS},
}

# Lü Bu faces left, so every authored rotation track except the free arm (already
# authored in canvas angles) is mirrored to canvas counter-clockwise angles.
_LUBU_FLIP = {"cape", "leg_back", "leg_front", "torso", "head", "weapon_arm"}


def orient_pose(slug: str, pose: dict) -> dict:
    if slug == "lu-bu":
        for name, xf_ in pose.items():
            if name in _LUBU_FLIP:
                xf_["rot"] = -xf_["rot"]
    return pose


def render_anim_frames(rig: Rig, anim: AnimDef) -> list:
    """Render every frame of an animation; returns list of PIL RGBA images."""
    return [rig.render(anim.pose(float(t))) for t in anim.frames]
