"""Extract one frame near the end of a clip (used as chained-action reference).

Usage: python last_frame.py <clip.mp4> <out.png> [offset_seconds_from_end]
"""
from __future__ import annotations

import pathlib
import subprocess
import sys

import imageio_ffmpeg


def main() -> None:
    src = pathlib.Path(sys.argv[1]).resolve()
    dst = pathlib.Path(sys.argv[2]).resolve()
    offset = float(sys.argv[3]) if len(sys.argv) > 3 else 0.2
    dst.parent.mkdir(parents=True, exist_ok=True)
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [ff, "-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-sseof", f"-{offset}", "-i", str(src), "-frames:v", "1", str(dst)],
        check=True,
    )
    print(f"wrote {dst}")


if __name__ == "__main__":
    main()
