"""Command line entry point for Design Kit."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from . import __version__
from .init import AGENT_LOCATIONS, AGENTS, COMMANDS, InitResult, ProjectError, init_project


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="designkit",
        description="Design Kit: design spec first, tokens second, code last.",
    )
    parser.add_argument("--version", action="version", version=f"designkit {__version__}")

    sub = parser.add_subparsers(dest="command", required=True)
    p_init = sub.add_parser(
        "init",
        help="Add Design Kit templates, scripts, memory and slash commands to a project.",
        description=(
            "Drop Design Kit into a project. With no name, it uses the current folder "
            "when that folder is empty. Use --here to add Design Kit to an existing folder. "
            "Existing files are never overwritten: they are skipped and reported."
        ),
    )
    p_init.add_argument(
        "project",
        nargs="?",
        help="Create a new project folder with this name and set Design Kit up inside it.",
    )
    p_init.add_argument(
        "--here",
        action="store_true",
        help="Set up Design Kit in the current folder, even if it already has files.",
    )
    p_init.add_argument(
        "--agent",
        choices=(*AGENTS, "all"),
        default="claude",
        help="Agent command files to write: claude (default), codex, cursor, or all.",
    )
    return parser


def _print_result(result: InitResult) -> None:
    print(f"Design Kit v{__version__} -> {result.root}")
    for rel in result.created:
        print(f"  created  {rel}")
    for rel in result.skipped:
        print(f"  skip     {rel} (already exists, not changed)")

    for agent in result.agents:
        cmd_count = len(COMMANDS)
        print(f"Agent: {agent} -> {AGENT_LOCATIONS[agent]}/ ({cmd_count} command files)")

    print(
        f"{len(result.created)} file(s) created, {len(result.skipped)} skipped."
    )
    print("Next: read .designkit/memory/constitution.md, then run the constitution command in your agent.")
    print("Then: design -> clarify -> direction -> tasks -> checklist -> implement -> review.")


def main(argv=None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    if args.command == "init":
        try:
            result = init_project(
                Path.cwd(),
                project=args.project,
                here=args.here,
                agent=args.agent,
            )
        except ProjectError as exc:
            print(f"error: {exc}", file=sys.stderr)
            return 2
        _print_result(result)
        return 0

    parser.print_help()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
