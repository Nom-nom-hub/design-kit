"""Scaffold Design Kit files into a project."""

from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Optional

ASSETS = Path(__file__).resolve().parent / "assets"

AGENTS = ("claude", "codex", "cursor")

COMMANDS = (
    "constitution",
    "design",
    "clarify",
    "direction",
    "tasks",
    "analyze",
    "checklist",
    "implement",
    "review",
)

# One-line descriptions. Used for the Codex skill frontmatter and Claude command frontmatter.
COMMAND_DESCRIPTIONS: Dict[str, str] = {
    "constitution": "Create or amend the project design constitution: core principles, look defaults, the bar to clear, accessibility floors and the slop list.",
    "design": "Write design.md for one page or screen before any pixels: surface, audience, feeling, named real references, real copy, content, sections, states and measurable checks.",
    "clarify": "Ask up to five sharp taste or scope questions about design.md, one at a time, and record the answers back into it.",
    "direction": "Turn design.md into direction.md and tokens.css with named references, exact values, app chrome and working controls, component states and a constitution check gate.",
    "tasks": "Turn direction.md and tokens.css into a priority-ordered tasks.md with [P] markers and requirement IDs.",
    "analyze": "Read-only cross-check of design.md, direction.md, tokens.css and tasks.md: coverage, drift, constitution, named references, copy pass, app screens, states and contrast.",
    "checklist": "Write a plain-English yes/no design review checklist for the owner, including references, copy and app controls, traced to requirement and rule IDs.",
    "implement": "Build from tasks.md using tokens.css only, ticking tasks phase by phase.",
    "review": "Open the running page or app screen, screenshot at 360 and 1440, answer the bar questions, run the reference check and copy pass, grade the app checks, all 24 slop rules and the measurable checks, save review.md, and fix until PASS.",
}

TEMPLATE_FILES = (
    "constitution-template.md",
    "design-template.md",
    "direction-template.md",
    "tasks-template.md",
    "checklist-template.md",
    "review-template.md",
    "tokens.css",
)

AGENT_LOCATIONS = {
    "claude": ".claude/commands",
    "codex": ".agents/skills",
    "cursor": ".cursor/commands",
}


class ProjectError(Exception):
    """A user-facing problem that stops scaffolding."""


@dataclass
class InitResult:
    root: Path
    agent: str
    created: List[str] = field(default_factory=list)
    skipped: List[str] = field(default_factory=list)

    @property
    def agents(self) -> List[str]:
        return list(AGENTS) if self.agent == "all" else [self.agent]


def read_asset(*parts: str) -> str:
    return ASSETS.joinpath(*parts).read_text(encoding="utf-8")


def _claude_file(body: str, description: str) -> str:
    return f"---\ndescription: {description}\n---\n\n{body}"


def _codex_file(body: str, name: str, description: str) -> str:
    return (
        "---\n"
        f"name: designkit-{name}\n"
        f"description: {description}\n"
        "---\n\n"
        f"{body}"
    )


def command_files(agent: str) -> List[tuple]:
    """Return (relative path, content, executable) for one agent's command files."""
    files = []
    for name in COMMANDS:
        body = read_asset("commands", f"{name}.md")
        description = COMMAND_DESCRIPTIONS[name]
        if agent == "claude":
            files.append((f".claude/commands/designkit.{name}.md", _claude_file(body, description), False))
        elif agent == "cursor":
            files.append((f".cursor/commands/designkit.{name}.md", body, False))
        elif agent == "codex":
            rel = f".agents/skills/designkit-{name}/SKILL.md"
            files.append((rel, _codex_file(body, name, description), False))
        else:  # pragma: no cover - guarded by argparse and init_project
            raise ProjectError(f"Unknown agent: {agent}")
    return files


def planned_files(agent: str) -> List[tuple]:
    """Return (relative path, content, executable) for everything init writes."""
    files = []
    constitution = read_asset("templates", "constitution-template.md")
    files.append((".designkit/memory/constitution.md", constitution, False))
    for name in TEMPLATE_FILES:
        files.append((f".designkit/templates/{name}", read_asset("templates", name), False))
    files.append((".designkit/scripts/new_design.py", read_asset("scripts", "new_design.py"), True))
    agents = list(AGENTS) if agent == "all" else [agent]
    for one in agents:
        files.extend(command_files(one))
    return files


def _is_empty(path: Path) -> bool:
    return not any(path.iterdir())


def init_project(
    cwd: Path,
    project: Optional[str] = None,
    here: bool = False,
    agent: str = "claude",
) -> InitResult:
    if agent not in (*AGENTS, "all"):
        raise ProjectError(f"Unknown agent '{agent}'. Pick one of: {', '.join(AGENTS)}, all.")
    if project and here:
        raise ProjectError("Use either a project name or --here, not both.")

    cwd = Path(cwd).resolve()

    if project:
        target = (cwd / project).resolve()
        if target.exists():
            if not target.is_dir():
                raise ProjectError(f"'{project}' exists and is not a folder.")
            if not _is_empty(target):
                raise ProjectError(
                    f"Folder '{project}' already exists and is not empty. "
                    f"Use --here inside it to add Design Kit without overwriting anything."
                )
        target.mkdir(parents=True, exist_ok=True)
    elif here:
        if not cwd.is_dir():
            raise ProjectError(f"Folder does not exist: {cwd}")
        target = cwd
    else:
        if not _is_empty(cwd):
            raise ProjectError(
                "The current folder is not empty. Use `designkit init --here` to add Design Kit "
                "to it, or `designkit init <name>` to create a new project folder."
            )
        target = cwd

    result = InitResult(root=target, agent=agent)

    for rel, content, executable in planned_files(agent):
        dest = target / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        try:
            with open(dest, "x", encoding="utf-8", newline="\n") as handle:
                handle.write(content)
        except FileExistsError:
            result.skipped.append(rel)
            continue
        if executable and os.name != "nt":
            dest.chmod(0o755)
        result.created.append(rel)

    return result
