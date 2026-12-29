#!/usr/bin/env python3
"""Create the next numbered design folder with a design.md from the template.

Usage:
    python3 .designkit/scripts/new_design.py "Pricing page"
    python3 .designkit/scripts/new_design.py pricing --title "Pricing page"

The folder is designs/NNN-slug/ (001, 002, ...). The last line printed is the
new design folder path relative to the project root.
"""

from __future__ import annotations

import argparse
import datetime
import re
import sys
from pathlib import Path


def find_root(start: Path) -> Path:
    """Return the nearest folder that has a .designkit directory."""
    for parent in (start, *start.parents):
        if (parent / ".designkit").is_dir():
            return parent
    return start


def slugify(text: str) -> str:
    slug = text.strip().lower()
    slug = re.sub(r"[^a-z0-9]+", "-", slug)
    slug = re.sub(r"-{2,}", "-", slug).strip("-")
    return slug or "design"


def next_number(designs_dir: Path) -> int:
    """Return one more than the highest NNN prefix in designs/."""
    if not designs_dir.is_dir():
        return 1
    numbers = []
    for entry in designs_dir.iterdir():
        if entry.is_dir():
            match = re.match(r"^(\d+)-", entry.name)
            if match:
                numbers.append(int(match.group(1)))
    return max(numbers, default=0) + 1


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(
        description="Create the next numbered design folder with design.md from the Design Kit template."
    )
    parser.add_argument("name", help="Folder slug or page title, e.g. \"Pricing page\".")
    parser.add_argument("--title", help="Title for the design.md heading (default: the name you gave).")
    parser.add_argument("--root", help="Project root (default: nearest folder with .designkit).")
    args = parser.parse_args(argv)

    start = Path(args.root).resolve() if args.root else Path.cwd().resolve()
    root = start if args.root else find_root(start)
    template = root / ".designkit" / "templates" / "design-template.md"
    if not template.is_file():
        print(
            f"error: template not found at {template}. Run `designkit init` first.",
            file=sys.stderr,
        )
        return 2

    designs_dir = root / "designs"
    designs_dir.mkdir(exist_ok=True)
    number = next_number(designs_dir)
    design_id = f"{number:03d}"
    slug = slugify(args.name)
    folder = designs_dir / f"{design_id}-{slug}"
    try:
        folder.mkdir(parents=False, exist_ok=False)
    except FileExistsError:
        print(f"error: {folder} already exists.", file=sys.stderr)
        return 1

    title = (args.title or args.name).strip()
    content = template.read_text(encoding="utf-8")
    content = (
        content.replace("{{TITLE}}", title)
        .replace("{{SLUG}}", slug)
        .replace("{{DESIGN_ID}}", design_id)
        .replace("{{DATE}}", datetime.date.today().isoformat())
    )
    (folder / "design.md").write_text(content, encoding="utf-8", newline="\n")

    print(folder.relative_to(root).as_posix())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
