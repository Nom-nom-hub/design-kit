"""Agent integrations table for Design Kit.

One entry per coding agent: where it reads command files from, which file
format it expects, and how a user invokes a Design Kit command in it.

Folders, file names and invocation prefixes were checked against Spec Kit's
integration source (github/spec-kit, commit
571736d35db0f0611f2faf90bc0703f2eb632670, 2026-12-22) on 2026-12-30.
Design Kit writes its own command text and keeps its own ``designkit.*``
command names.

Not in this table:

- ``hermes``: Spec Kit writes skills to ``~/.hermes/skills`` in the user's
  home folder, outside the project, so Design Kit does not write it.
- ``none``: Spec Kit's shared-scaffolding-only key, with no command files.
- ``windsurf``: Spec Kit at the checked commit ships no Windsurf integration.

``claude``, ``cursor`` and ``codex`` keep the folders and output Design Kit
shipped before this table existed, so current users and tests do not change.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from typing import Dict, List, Sequence, Tuple

FORMAT_LABELS: Dict[str, str] = {
    "markdown": "Markdown file with description frontmatter",
    "plain": "Markdown file with no frontmatter",
    "markdown-name": "Markdown file with name and description frontmatter",
    "prompt": "Prompt file with description frontmatter",
    "skill": "Skill folder with SKILL.md and name + description frontmatter",
    "toml": "TOML file with description and prompt",
    "yaml": "Goose YAML recipe with title, description and prompt",
    "one-file": "One plain Markdown file that lists all nine commands",
}


@dataclass(frozen=True)
class Integration:
    """One agent Design Kit can write command files for."""

    key: str
    name: str
    folder: str
    pattern: str
    fmt: str
    invocation: str
    spec_kit: str

    @property
    def format_label(self) -> str:
        return FORMAT_LABELS[self.fmt]

    def path(self, command: str) -> str:
        """Relative path of the file that holds one command."""
        return f"{self.folder}/{self.pattern.format(name=command)}"

    def invoke(self, command: str = "<name>") -> str:
        """How a user names one command in this agent."""
        return self.invocation.format(name=command)


def _markdown(
    key: str,
    name: str,
    folder: str,
    pattern: str,
    invocation: str,
    spec_kit: str,
    fmt: str = "markdown",
) -> Integration:
    return Integration(key, name, folder, pattern, fmt, invocation, spec_kit)


def _skill(
    key: str, name: str, folder: str, invocation: str, spec_kit: str
) -> Integration:
    return Integration(
        key,
        name,
        folder,
        "designkit-{name}/SKILL.md",
        "skill",
        invocation,
        spec_kit,
    )


INTEGRATIONS: Tuple[Integration, ...] = (
    # Design Kit's original three agents keep their folders and file output.
    _markdown(
        "claude",
        "Claude Code",
        ".claude/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "claude",
    ),
    _skill("codex", "Codex CLI", ".agents/skills", "$designkit-{name}", "codex"),
    _markdown(
        "cursor",
        "Cursor",
        ".cursor/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "cursor-agent",
        fmt="plain",
    ),
    # Markdown command, prompt, TOML and recipe agents.
    _markdown(
        "amp",
        "Amp",
        ".agents/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "amp",
    ),
    _markdown(
        "antigravity",
        "Antigravity",
        ".agents/skills",
        "designkit-{name}/SKILL.md",
        "/designkit-{name}",
        "agy",
        fmt="skill",
    ),
    _skill(
        "alquimia",
        "Alquimia AI",
        ".alquimia/skills",
        "/designkit-{name}",
        "alquimia",
    ),
    _markdown(
        "auggie",
        "Auggie CLI",
        ".augment/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "auggie",
    ),
    _skill("bob", "IBM Bob", ".bob/skills", "/designkit-{name}", "bob"),
    _markdown(
        "cline",
        "Cline",
        ".clinerules/workflows",
        "designkit-{name}.md",
        "/designkit-{name}",
        "cline",
        fmt="markdown-name",
    ),
    _markdown(
        "codebuddy",
        "CodeBuddy",
        ".codebuddy/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "codebuddy",
    ),
    _skill(
        "command-code",
        "Command Code",
        ".commandcode/skills",
        "$designkit-{name}",
        "command-code",
    ),
    _markdown(
        "copilot",
        "GitHub Copilot",
        ".github/prompts",
        "designkit.{name}.prompt.md",
        "/designkit.{name}",
        "copilot",
        fmt="prompt",
    ),
    _skill(
        "devin",
        "Devin for Terminal",
        ".devin/skills",
        "/designkit-{name}",
        "devin",
    ),
    _skill(
        "docker-agent",
        "Docker Agent",
        ".agents/skills",
        "/designkit-{name}",
        "docker-agent",
    ),
    _skill("droid", "Factory Droid", ".factory/skills", "/designkit-{name}", "droid"),
    _skill("dsh", "DeepSeek Harness", ".dsh/skills", "/designkit-{name}", "dsh"),
    _markdown(
        "firebender",
        "Firebender",
        ".firebender/commands",
        "designkit.{name}.mdc",
        "/designkit.{name}",
        "firebender",
    ),
    _markdown(
        "forge",
        "Forge",
        ".forge/commands",
        "designkit.{name}.md",
        "/designkit-{name}",
        "forge",
        fmt="markdown-name",
    ),
    Integration(
        "gemini",
        "Gemini CLI",
        ".gemini/commands",
        "designkit.{name}.toml",
        "toml",
        "/designkit.{name}",
        "gemini",
    ),
    Integration(
        "goose",
        "Goose",
        ".goose/recipes",
        "designkit.{name}.yaml",
        "yaml",
        "goose run --recipe .goose/recipes/designkit.{name}.yaml",
        "goose",
    ),
    _skill("grok", "Grok Build", ".grok/skills", "/designkit-{name}", "grok"),
    _markdown(
        "junie",
        "Junie",
        ".junie/commands",
        "designkit-{name}.md",
        "/designkit-{name}",
        "junie",
        fmt="markdown-name",
    ),
    _markdown(
        "kilocode",
        "Kilo Code",
        ".kilo/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "kilocode",
    ),
    _skill(
        "kimi",
        "Kimi Code",
        ".kimi-code/skills",
        "/skill:designkit-{name}",
        "kimi",
    ),
    _markdown(
        "kiro",
        "Kiro CLI",
        ".kiro/prompts",
        "designkit.{name}.md",
        "/designkit.{name}",
        "kiro-cli",
    ),
    _skill("lingma", "Lingma", ".lingma/skills", "/designkit-{name}", "lingma"),
    _skill(
        "mcode",
        "MiniMax Code",
        ".minimax/skills",
        "/designkit-{name}",
        "mcode",
    ),
    _skill("muse", "Muse Code", ".agents/skills", "/designkit-{name}", "muse"),
    _markdown(
        "omp",
        "Oh My Pi",
        ".omp/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "omp",
    ),
    _markdown(
        "opencode",
        "opencode",
        ".opencode/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "opencode",
    ),
    _markdown(
        "pi",
        "Pi Coding Agent",
        ".pi/prompts",
        "designkit.{name}.md",
        "/designkit.{name}",
        "pi",
    ),
    _skill(
        "qodercli",
        "Qoder CLI",
        ".qoder/skills",
        "/designkit-{name}",
        "qodercli",
    ),
    _markdown(
        "qwen",
        "Qwen Code",
        ".qwen/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "qwen",
    ),
    _skill(
        "rovodev",
        "RovoDev ACLI",
        ".rovodev/skills",
        "/designkit-{name}",
        "rovodev",
    ),
    _markdown(
        "shai",
        "SHAI",
        ".shai/commands",
        "designkit.{name}.md",
        "/designkit.{name}",
        "shai",
    ),
    Integration(
        "tabnine",
        "Tabnine CLI",
        ".tabnine/agent/commands",
        "designkit.{name}.toml",
        "toml",
        "/designkit.{name}",
        "tabnine",
    ),
    _skill("trae", "Trae", ".trae/skills", "/designkit-{name}", "trae"),
    _skill("vibe", "Mistral Vibe", ".vibe/skills", "/designkit-{name}", "vibe"),
    _skill("zcode", "ZCode", ".zcode/skills", "$designkit-{name}", "zcode"),
    _skill("zed", "Zed", ".agents/skills", "/designkit-{name}", "zed"),
    # One plain file for any agent that is not in this table.
    Integration(
        "generic",
        "Any other agent",
        ".designkit",
        "COMMANDS.md",
        "one-file",
        "ask your agent to run {name} from .designkit/COMMANDS.md",
        "generic",
    ),
)

BY_KEY: Dict[str, Integration] = {item.key: item for item in INTEGRATIONS}
AGENTS: Tuple[str, ...] = tuple(item.key for item in INTEGRATIONS)


def _frontmatter(body: str, description: str, name: str = "") -> str:
    lines = ["---"]
    if name:
        lines.append(f"name: {name}")
    lines.append(f"description: {description}")
    lines.append("---")
    lines.append("")
    return "\n".join(lines) + "\n" + body


def _toml_string(value: str) -> str:
    """Return a valid TOML string for *value* (single line or multi-line)."""
    if "\n" not in value:
        escaped = value.replace("\\", "\\\\").replace('"', '\\"')
        return f'"{escaped}"'
    if '"""' not in value:
        escaped = value.replace("\\", "\\\\")
        if escaped.endswith('"'):
            return '"""\n' + escaped + '\\\n"""'
        return '"""\n' + escaped + '"""'
    if "'''" not in value and not value.endswith("'"):
        return "'''\n" + value + "'''"
    return json.dumps(value, ensure_ascii=False)


def _toml_file(description: str, body: str) -> str:
    return (
        f"description = {_toml_string(description)}\n\n"
        f"prompt = {_toml_string(body.rstrip(chr(10)))}\n"
    )


def _yaml_quote(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def _yaml_file(command: str, description: str, body: str) -> str:
    indented = "\n".join(
        f"  {line}" if line else "" for line in body.rstrip("\n").split("\n")
    )
    lines = [
        "version: 1.0.0",
        f"title: {_yaml_quote('Design Kit ' + command)}",
        f"description: {_yaml_quote(description)}",
        "author:",
        "  contact: design-kit",
        "parameters:",
        "  - key: args",
        "    input_type: string",
        "    requirement: optional",
        '    default: ""',
        '    description: "User input passed to the command."',
        "extensions:",
        "  - type: builtin",
        "    name: developer",
        "activities:",
        "  - Design Kit",
        "prompt: |2",
        indented,
        "",
    ]
    return "\n".join(lines)


def render_command(
    integration: Integration, command: str, body: str, description: str
) -> Tuple[str, str]:
    """Return (relative path, file content) for one command."""
    path = integration.path(command)
    fmt = integration.fmt
    if fmt in ("markdown", "prompt"):
        return path, _frontmatter(body, description)
    if fmt == "plain":
        return path, body
    if fmt in ("skill", "markdown-name"):
        return path, _frontmatter(body, description, name=f"designkit-{command}")
    if fmt == "toml":
        return path, _toml_file(description, body)
    if fmt == "yaml":
        return path, _yaml_file(command, description, body)
    raise ValueError(f"Unknown integration format: {fmt}")  # pragma: no cover


def render_commands_index(
    integration: Integration,
    commands: Sequence[str],
    bodies: Dict[str, str],
    descriptions: Dict[str, str],
) -> Tuple[str, str]:
    """Return (relative path, content) for the generic single-file mode."""
    lines: List[str] = [
        "# Design Kit commands",
        "",
        "One plain file for any coding agent that is not in Design Kit's",
        "integration table. It lists the nine Design Kit commands and how any",
        "agent should run them.",
        "",
        "## How to run",
        "",
        "1. Read `.designkit/memory/constitution.md` first.",
        "2. Make the next design folder with",
        '   `python3 .designkit/scripts/new_design.py "<Title>"`.',
        "3. Ask your agent to run one command by name, for example:",
        '   "Run the Design Kit `design` command from `.designkit/COMMANDS.md`."',
        "4. Give the agent that command's section of this file as its",
        "   instructions, then review its output before the next command.",
        "5. Run the commands in order: constitution, design, clarify, direction,",
        "   tasks, analyze, checklist, implement, review.",
        "",
        "## The nine commands",
        "",
        "| Command | How to run it | What it does |",
        "| --- | --- | --- |",
    ]
    for name in commands:
        lines.append(
            f"| `{name}` | {integration.invoke(name)} | {descriptions[name]} |"
        )
    lines += ["", "The nine command texts follow, one section each.", ""]
    for name in commands:
        lines += [f"---", "", bodies[name].rstrip("\n"), ""]
    return integration.path("all"), "\n".join(lines) + "\n"
