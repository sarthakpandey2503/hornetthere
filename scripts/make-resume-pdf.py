"""Render scripts/resume.html to public/resume.pdf via Chrome/Edge headless."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "scripts" / "resume.html"
DEST = ROOT / "public" / "resume.pdf"

BROWSERS = [
    Path(r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"),
    Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe"),
    Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
    Path(r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"),
]


def browser() -> Path:
    for path in BROWSERS:
        if path.exists():
            return path
    raise SystemExit("Chrome or Edge is required to print the resume PDF.")


def main() -> None:
    dest = DEST
    dest.parent.mkdir(parents=True, exist_ok=True)
    url = HTML.resolve().as_uri()
    cmd = [
        str(browser()),
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={dest}",
        url,
    ]
    result = subprocess.run(cmd, check=False)
    if result.returncode != 0 or not dest.exists():
        sys.exit(result.returncode or 1)
    print(dest)


if __name__ == "__main__":
    main()
