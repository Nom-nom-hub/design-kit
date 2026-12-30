"""Tests for the designkit CLI and the files it installs."""

from __future__ import annotations

import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from designkit import __version__  # noqa: E402
from designkit.init import (  # noqa: E402
    AGENTS,
    ASSETS,
    COMMANDS,
    COMMAND_DESCRIPTIONS,
    TEMPLATE_FILES,
    planned_files,
)
from designkit.integrations import BY_KEY, INTEGRATIONS  # noqa: E402

try:
    import tomllib
except ImportError:  # Python 3.9 and 3.10
    tomllib = None

SLOP_IDS = [f"S-{n:02d}" for n in range(1, 25)]
SECOND_FAMILY_IDS = [f"S-{n:02d}" for n in range(13, 19)]
THIRD_FAMILY_IDS = [f"S-{n:02d}" for n in range(19, 25)]
BAR_IDS = [f"B-{n:03d}" for n in range(1, 6)]
ACCESS_IDS = [f"A-{n:03d}" for n in range(1, 9)]


def run_cli(cwd: Path, *args: str) -> subprocess.CompletedProcess:
    env = os.environ.copy()
    env["PYTHONPATH"] = str(ROOT) + os.pathsep + env.get("PYTHONPATH", "")
    return subprocess.run(
        [sys.executable, "-m", "designkit", *args],
        cwd=str(cwd),
        env=env,
        capture_output=True,
        text=True,
        check=False,
    )


class InitTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        self.tmp = Path(self._tmp.name).resolve()

    def tearDown(self) -> None:
        self._tmp.cleanup()

    def assert_command_body(self, text: str, name: str) -> None:
        self.assertIn(f"/designkit.{name}", text)
        for heading in ("## What it reads", "## What it writes", "## Hard rules", "## Done When"):
            self.assertIn(heading, text)
        self.assertGreater(len(text), 1200)

    def test_init_here_on_clean_folder_defaults_to_claude(self) -> None:
        result = run_cli(self.tmp, "init", "--here")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("Design Kit v" + __version__, result.stdout)

        constitution = self.tmp / ".designkit/memory/constitution.md"
        self.assertTrue(constitution.is_file())
        self.assertEqual(
            constitution.read_text(encoding="utf-8"),
            (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8"),
        )
        self.assertIn("DRAFT", constitution.read_text(encoding="utf-8"))

        for name in TEMPLATE_FILES:
            self.assertTrue((self.tmp / ".designkit/templates" / name).is_file(), name)
        self.assertEqual(
            sorted(p.name for p in (self.tmp / ".designkit/templates").iterdir()),
            sorted(TEMPLATE_FILES),
        )

        script = self.tmp / ".designkit/scripts/new_design.py"
        self.assertTrue(script.is_file())
        if os.name != "nt":
            self.assertTrue(os.access(script, os.X_OK), "helper script should be executable")

        self.assertEqual(len(COMMANDS), 9)
        claude_dir = self.tmp / ".claude/commands"
        files = sorted(p.name for p in claude_dir.iterdir())
        self.assertEqual(files, sorted(f"designkit.{name}.md" for name in COMMANDS))
        for name in COMMANDS:
            text = (claude_dir / f"designkit.{name}.md").read_text(encoding="utf-8")
            self.assertTrue(text.startswith("---\ndescription: "), name)
            self.assert_command_body(text, name)

        self.assertFalse((self.tmp / ".cursor").exists())
        self.assertFalse((self.tmp / ".agents").exists())

        # 1 constitution + 7 templates + 1 script + 9 commands
        self.assertIn("18 file(s) created, 0 skipped.", result.stdout)

    def test_agent_cursor_writes_only_cursor_commands(self) -> None:
        result = run_cli(self.tmp, "init", "--here", "--agent", "cursor")
        self.assertEqual(result.returncode, 0, result.stderr)
        cursor_dir = self.tmp / ".cursor/commands"
        files = sorted(p.name for p in cursor_dir.iterdir())
        self.assertEqual(files, sorted(f"designkit.{name}.md" for name in COMMANDS))
        for name in COMMANDS:
            text = (cursor_dir / f"designkit.{name}.md").read_text(encoding="utf-8")
            self.assertTrue(text.startswith(f"# /designkit.{name}\n"), name)
            self.assert_command_body(text, name)
        self.assertFalse((self.tmp / ".claude").exists())
        self.assertFalse((self.tmp / ".agents").exists())
        self.assertIn("18 file(s) created, 0 skipped.", result.stdout)

    def test_agent_codex_writes_skills_with_frontmatter(self) -> None:
        result = run_cli(self.tmp, "init", "--here", "--agent", "codex")
        self.assertEqual(result.returncode, 0, result.stderr)
        skills = self.tmp / ".agents/skills"
        self.assertEqual(sorted(p.name for p in skills.iterdir()), sorted(f"designkit-{n}" for n in COMMANDS))
        for name in COMMANDS:
            skill = skills / f"designkit-{name}" / "SKILL.md"
            self.assertTrue(skill.is_file(), name)
            text = skill.read_text(encoding="utf-8")
            self.assertTrue(text.startswith("---\nname: designkit-" + name + "\ndescription: "), name)
            self.assertIn(COMMAND_DESCRIPTIONS[name], text)
            self.assert_command_body(text, name)
        self.assertFalse((self.tmp / ".claude").exists())
        self.assertFalse((self.tmp / ".cursor").exists())
        self.assertFalse((self.tmp / ".codex").exists(), "Codex custom prompts moved to .agents/skills")
        self.assertIn("18 file(s) created, 0 skipped.", result.stdout)

    def test_agent_claude_explicit(self) -> None:
        result = run_cli(self.tmp, "init", "--here", "--agent", "claude")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(len(list((self.tmp / ".claude/commands").iterdir())), 9)
        self.assertFalse((self.tmp / ".cursor").exists())
        self.assertFalse((self.tmp / ".agents").exists())

    def test_agent_all_writes_every_integration(self) -> None:
        result = run_cli(self.tmp, "init", "--here", "--agent", "all")
        self.assertEqual(result.returncode, 0, result.stderr)
        expected = planned_files("all")
        # 9 base files + 325 unique command files across 40 agents and generic.
        self.assertEqual(len(expected), 334)
        # The three original agents still get their files.
        self.assertEqual(len(list((self.tmp / ".claude/commands").glob("designkit.*.md"))), 9)
        self.assertEqual(len(list((self.tmp / ".cursor/commands").glob("designkit.*.md"))), 9)
        self.assertEqual(len(list((self.tmp / ".agents/skills").glob("designkit-*/SKILL.md"))), 9)
        actual = sorted(
            str(p.relative_to(self.tmp)) for p in self.tmp.rglob("*") if p.is_file()
        )
        self.assertEqual(actual, sorted(rel for rel, _, _ in expected))
        self.assertIn("334 file(s) created, 0 skipped.", result.stdout)
        for key in AGENTS:
            self.assertIn(f"Agent: {key} -> ", result.stdout)
        self.assertIn("Agent: generic -> .designkit/COMMANDS.md (1 file for 9 commands)", result.stdout)

    def test_second_run_skips_everything_and_changes_nothing(self) -> None:
        self.assertEqual(run_cli(self.tmp, "init", "--here").returncode, 0)

        constitution = self.tmp / ".designkit/memory/constitution.md"
        constitution.write_text("# My own rules\n", encoding="utf-8")
        template = self.tmp / ".designkit/templates/design-template.md"
        template.write_text("my template\n", encoding="utf-8")
        command = self.tmp / ".claude/commands/designkit.review.md"
        command.write_text("my review command\n", encoding="utf-8")

        result = run_cli(self.tmp, "init", "--here")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("0 file(s) created, 18 skipped.", result.stdout)
        self.assertIn("skip     .designkit/memory/constitution.md (already exists, not changed)", result.stdout)
        self.assertIn("skip     .designkit/templates/design-template.md", result.stdout)
        self.assertIn("skip     .claude/commands/designkit.review.md", result.stdout)
        self.assertEqual(constitution.read_text(encoding="utf-8"), "# My own rules\n")
        self.assertEqual(template.read_text(encoding="utf-8"), "my template\n")
        self.assertEqual(command.read_text(encoding="utf-8"), "my review command\n")

    def test_partial_existing_files_are_skipped_and_rest_created(self) -> None:
        memory = self.tmp / ".designkit/memory"
        memory.mkdir(parents=True)
        (memory / "constitution.md").write_text("KEEP ME\n", encoding="utf-8")

        result = run_cli(self.tmp, "init", "--here", "--agent", "cursor")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("17 file(s) created, 1 skipped.", result.stdout)
        self.assertEqual((memory / "constitution.md").read_text(encoding="utf-8"), "KEEP ME\n")
        self.assertTrue((self.tmp / ".designkit/templates/tokens.css").is_file())
        self.assertTrue((self.tmp / ".cursor/commands/designkit.direction.md").is_file())

    def test_non_empty_folder_needs_here_or_project_name(self) -> None:
        (self.tmp / "existing.txt").write_text("hello\n", encoding="utf-8")
        result = run_cli(self.tmp, "init")
        self.assertEqual(result.returncode, 2)
        self.assertIn("--here", result.stderr)
        self.assertFalse((self.tmp / ".designkit").exists())

        result = run_cli(self.tmp, "init", "--here")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertTrue((self.tmp / ".designkit/memory/constitution.md").is_file())
        self.assertTrue((self.tmp / "existing.txt").is_file())

    def test_init_new_project_folder(self) -> None:
        result = run_cli(self.tmp, "init", "my-app", "--agent", "codex")
        self.assertEqual(result.returncode, 0, result.stderr)
        app = self.tmp / "my-app"
        self.assertTrue((app / ".designkit/memory/constitution.md").is_file())
        self.assertTrue((app / ".designkit/scripts/new_design.py").is_file())
        self.assertEqual(len(list((app / ".agents/skills").glob("designkit-*/SKILL.md"))), 9)
        self.assertFalse((self.tmp / ".designkit").exists())
        self.assertIn("Design Kit v" + __version__ + " -> " + str(app), result.stdout)

    def test_init_project_folder_existing_and_not_empty_is_refused(self) -> None:
        app = self.tmp / "my-app"
        app.mkdir()
        (app / "keep.txt").write_text("keep\n", encoding="utf-8")
        result = run_cli(self.tmp, "init", "my-app")
        self.assertEqual(result.returncode, 2)
        self.assertIn("not empty", result.stderr)
        self.assertFalse((app / ".designkit").exists())

    def test_project_name_and_here_together_is_an_error(self) -> None:
        result = run_cli(self.tmp, "init", "my-app", "--here")
        self.assertEqual(result.returncode, 2)
        self.assertIn("not both", result.stderr)
        self.assertFalse((self.tmp / "my-app").exists())

    def test_invalid_agent_is_rejected(self) -> None:
        result = run_cli(self.tmp, "init", "--here", "--agent", "vscode")
        self.assertEqual(result.returncode, 2)
        self.assertIn("invalid choice", result.stderr)
        self.assertFalse((self.tmp / ".designkit").exists())

    def test_version_flag(self) -> None:
        result = run_cli(self.tmp, "--version")
        self.assertEqual(result.returncode, 0)
        self.assertEqual(result.stdout.strip(), f"designkit {__version__}")


class AgentIntegrationTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        self.tmp = Path(self._tmp.name).resolve()

    def tearDown(self) -> None:
        self._tmp.cleanup()

    def assert_command_shape(self, key: str, name: str, text: str) -> None:
        integration = BY_KEY[key]
        description = COMMAND_DESCRIPTIONS[name]
        body = (ASSETS / "commands" / f"{name}.md").read_text(encoding="utf-8")
        self.assertIn(f"# /designkit.{name}", text, f"{key}/{name}")
        for heading in ("## What it reads", "## What it writes", "## Hard rules", "## Done When"):
            self.assertIn(heading, text, f"{key}/{name}")
        if integration.fmt in ("markdown", "prompt"):
            self.assertTrue(text.startswith(f"---\ndescription: {description}\n---\n\n"), f"{key}/{name}")
            self.assertTrue(text.endswith(body), f"{key}/{name}")
        elif integration.fmt == "plain":
            self.assertEqual(text, body, f"{key}/{name}")
        elif integration.fmt in ("skill", "markdown-name"):
            self.assertTrue(
                text.startswith(
                    f"---\nname: designkit-{name}\ndescription: {description}\n---\n\n"
                ),
                f"{key}/{name}",
            )
            self.assertTrue(text.endswith(body), f"{key}/{name}")
        elif integration.fmt == "toml":
            if tomllib is not None:
                parsed = tomllib.loads(text)
                self.assertEqual(parsed["description"], description, f"{key}/{name}")
                self.assertEqual(parsed["prompt"], body.rstrip("\n"), f"{key}/{name}")
            else:  # pragma: no cover
                self.assertTrue(text.startswith(f'description = "{description}"'), key)
        elif integration.fmt == "yaml":
            self.assertTrue(text.startswith("version: 1.0.0\ntitle: "), f"{key}/{name}")
            self.assertIn(f'title: "Design Kit {name}"\n', text)
            self.assertIn(f'description: "{description}"\n', text)
            self.assertIn("prompt: |2\n", text)
            indented = "\n".join(
                f"  {line}" if line else "" for line in body.rstrip("\n").split("\n")
            )
            self.assertIn(indented, text, f"{key}/{name}")

    def test_integration_table_is_complete_and_well_formed(self) -> None:
        self.assertEqual(len(INTEGRATIONS), 41)
        self.assertEqual(len(AGENTS), 41)
        self.assertEqual(len(set(AGENTS)), 41, "keys must be unique")
        self.assertEqual(AGENTS[-1], "generic")
        self.assertEqual(AGENTS[:3], ("claude", "codex", "cursor"))
        for key in ("windsurf", "hermes", "none"):
            self.assertNotIn(key, AGENTS)
        for item in INTEGRATIONS:
            self.assertRegex(item.key, r"^[a-z][a-z0-9-]*$")
            self.assertTrue(item.name, item.key)
            self.assertTrue(item.spec_kit, item.key)
            self.assertTrue(item.folder and not item.folder.startswith(("/", "~")))
            self.assertIn("{name}", item.invocation, item.key)
            self.assertTrue(item.format_label)
            if item.fmt != "one-file":
                paths = [item.path(name) for name in COMMANDS]
                self.assertEqual(len(set(paths)), 9, item.key)
        # The original three agents keep their folders and file names.
        self.assertEqual(BY_KEY["claude"].path("design"), ".claude/commands/designkit.design.md")
        self.assertEqual(BY_KEY["codex"].path("design"), ".agents/skills/designkit-design/SKILL.md")
        self.assertEqual(BY_KEY["cursor"].path("design"), ".cursor/commands/designkit.design.md")
        # Tricky Spec Kit folders and extensions, checked against its source.
        expected = {
            "copilot": ".github/prompts/designkit.design.prompt.md",
            "gemini": ".gemini/commands/designkit.design.toml",
            "tabnine": ".tabnine/agent/commands/designkit.design.toml",
            "goose": ".goose/recipes/designkit.design.yaml",
            "cline": ".clinerules/workflows/designkit-design.md",
            "forge": ".forge/commands/designkit.design.md",
            "junie": ".junie/commands/designkit-design.md",
            "firebender": ".firebender/commands/designkit.design.mdc",
            "kiro": ".kiro/prompts/designkit.design.md",
            "kimi": ".kimi-code/skills/designkit-design/SKILL.md",
            "goose_invoke": "goose run --recipe .goose/recipes/designkit.design.yaml",
            "generic": ".designkit/COMMANDS.md",
        }
        self.assertEqual(BY_KEY["copilot"].path("design"), expected["copilot"])
        self.assertEqual(BY_KEY["gemini"].path("design"), expected["gemini"])
        self.assertEqual(BY_KEY["tabnine"].path("design"), expected["tabnine"])
        self.assertEqual(BY_KEY["goose"].path("design"), expected["goose"])
        self.assertEqual(BY_KEY["goose"].invoke("design"), expected["goose_invoke"])
        self.assertEqual(BY_KEY["cline"].path("design"), expected["cline"])
        self.assertEqual(BY_KEY["forge"].path("design"), expected["forge"])
        self.assertEqual(BY_KEY["forge"].invoke("design"), "/designkit-design")
        self.assertEqual(BY_KEY["forge"].fmt, "markdown-name")
        self.assertEqual(BY_KEY["junie"].path("design"), expected["junie"])
        self.assertEqual(BY_KEY["firebender"].path("design"), expected["firebender"])
        self.assertEqual(BY_KEY["kiro"].path("design"), expected["kiro"])
        self.assertEqual(BY_KEY["kimi"].path("design"), expected["kimi"])
        self.assertEqual(BY_KEY["kimi"].invoke("design"), "/skill:designkit-design")
        self.assertEqual(BY_KEY["codex"].invoke("design"), "$designkit-design")
        self.assertEqual(BY_KEY["copilot"].invoke("design"), "/designkit.design")
        self.assertEqual(BY_KEY["generic"].path("anything"), expected["generic"])
        # Shared skills folder: five agents read .agents/skills.
        shared = [i.key for i in INTEGRATIONS if i.folder == ".agents/skills" and i.fmt == "skill"]
        self.assertEqual(sorted(shared), ["antigravity", "codex", "docker-agent", "muse", "zed"])

    def test_every_key_is_accepted_and_files_land_in_the_right_place(self) -> None:
        base = {".designkit/memory/constitution.md"} | {
            f".designkit/templates/{name}" for name in TEMPLATE_FILES
        } | {".designkit/scripts/new_design.py"}
        for item in INTEGRATIONS:
            with self.subTest(agent=item.key):
                project = self.tmp / item.key
                project.mkdir()
                result = run_cli(project, "init", "--here", "--agent", item.key)
                self.assertEqual(result.returncode, 0, result.stderr)
                expected = {item.path(name) for name in COMMANDS}
                if item.fmt == "one-file":
                    expected = {item.path("all")}
                    self.assertEqual(expected, {".designkit/COMMANDS.md"})
                actual = {
                    str(p.relative_to(project))
                    for p in project.rglob("*")
                    if p.is_file()
                }
                self.assertEqual(actual, base | expected, item.key)
                if item.fmt == "one-file":
                    text = (project / ".designkit/COMMANDS.md").read_text(encoding="utf-8")
                    self.assertTrue(text.startswith("# Design Kit commands\n"), item.key)
                    self.assertIn("## The nine commands", text)
                    self.assertIn(".designkit/COMMANDS.md", text)
                    for name in COMMANDS:
                        self.assertIn(f"# /designkit.{name}", text)
                        self.assertIn(COMMAND_DESCRIPTIONS[name], text)
                        self.assertIn(f"| `{name}` | ask your agent to run {name} from .designkit/COMMANDS.md |", text)
                    table_rows = [line for line in text.splitlines() if line.startswith("| `")]
                    self.assertEqual(len(table_rows), 9)
                    self.assertIn("10 file(s) created, 0 skipped.", result.stdout)
                    self.assertIn(
                        "Agent: generic -> .designkit/COMMANDS.md (1 file for 9 commands)",
                        result.stdout,
                    )
                else:
                    for name in COMMANDS:
                        rel = item.path(name)
                        text = (project / rel).read_text(encoding="utf-8")
                        self.assert_command_shape(item.key, name, text)
                    self.assertIn("18 file(s) created, 0 skipped.", result.stdout)

    def test_agent_all_skips_existing_files_and_keeps_edits(self) -> None:
        first = run_cli(self.tmp, "init", "--here", "--agent", "all")
        self.assertEqual(first.returncode, 0, first.stderr)
        edited = {
            ".claude/commands/designkit.tasks.md": "my tasks command\n",
            ".agents/skills/designkit-design/SKILL.md": "my shared skill\n",
            ".gemini/commands/designkit.review.toml": "my toml\n",
            ".designkit/COMMANDS.md": "my plain file\n",
        }
        for rel, content in edited.items():
            (self.tmp / rel).write_text(content, encoding="utf-8")
        second = run_cli(self.tmp, "init", "--here", "--agent", "all")
        self.assertEqual(second.returncode, 0, second.stderr)
        self.assertIn("0 file(s) created, 334 skipped.", second.stdout)
        for rel, content in edited.items():
            self.assertEqual((self.tmp / rel).read_text(encoding="utf-8"), content, rel)
            self.assertIn(f"skip     {rel} (already exists, not changed)", second.stdout)

    def test_generic_writes_no_agent_folders(self) -> None:
        result = run_cli(self.tmp, "init", "--here", "--agent", "generic")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertTrue((self.tmp / ".designkit/COMMANDS.md").is_file())
        for folder in (".claude", ".cursor", ".agents", ".github", ".gemini"):
            self.assertFalse((self.tmp / folder).exists(), folder)

    def test_agents_command_lists_every_key_folder_and_invocation(self) -> None:
        result = run_cli(self.tmp, "agents")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("supports 40 agents plus generic (41 keys)", result.stdout)
        lines = [line for line in result.stdout.splitlines() if line.strip()]
        data = lines[1:]
        self.assertEqual(len(data), len(INTEGRATIONS))
        for item, line in zip(INTEGRATIONS, data):
            self.assertTrue(line.startswith(item.key + " "), line)
            self.assertIn(item.path("<name>"), line)
            self.assertIn(item.invoke("<name>"), line)
        self.assertTrue(data[0].startswith("claude"))
        self.assertTrue(data[-1].startswith("generic"))

    def test_designkit_agents_works_without_a_project_folder(self) -> None:
        with tempfile.TemporaryDirectory() as empty:
            result = run_cli(Path(empty), "agents")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("claude", result.stdout)


class InstalledAssetTests(unittest.TestCase):
    def test_all_command_assets_exist_and_have_required_sections(self) -> None:
        self.assertEqual(len(COMMANDS), 9)
        for name in COMMANDS:
            path = ASSETS / "commands" / f"{name}.md"
            self.assertTrue(path.is_file(), name)
            text = path.read_text(encoding="utf-8")
            self.assertTrue(text.startswith(f"# /designkit.{name}\n"), name)
            for heading in ("## What it reads", "## What it writes", "## Hard rules", "## Done When"):
                self.assertIn(heading, text, f"{name} missing {heading}")

    def test_constitution_template_has_draft_principles_and_full_slop_list(self) -> None:
        text = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        self.assertIn("DRAFT", text)
        self.assertIn("[Replace:", text)
        for rule in ("C-001", "C-002", "C-003"):
            self.assertIn(rule, text)
        for rule in ACCESS_IDS:
            self.assertIn(f"`{rule}`", text)
        for rule in BAR_IDS:
            self.assertIn(f"`{rule}`", text)
        for rule in SLOP_IDS:
            self.assertIn(f"| {rule} |", text)
        self.assertIn("What it looks like", text)

        lowered = text.lower()
        for phrase in (
            "purple or blue gradient hero",
            "three icon cards in a row",
            "fake stat cards",
            "emoji",
            "center everything",
            "glass blur panels",
            "inter as the only font",
            "gradient logo wordmarks",
            "unlock the power of",
            "generic stock hero art",
            "cream + terracotta",
            "oversized editorial serif hero",
            "never shows the product working",
            "words and rules",
            "1-2-3",
            "two pricing cards side by side",
            "the bar to clear",
            "the page that ...",
            "what is the one thing you remember?",
            "where does the page show the product doing its job?",
            "what it looks like",
            "app-screen defaults",
            "fake or decorative chrome",
            "dead controls",
            "rows of big stat cards",
            "bottom tab bar",
            "static app mock",
            "named real reference sites or products",
            "what is specifically borrowed",
            "why it fits this product",
            "clean and modern",
            "copy pass",
            "lorem ipsum",
            "invented number",
        ):
            self.assertIn(phrase, lowered, phrase)

    def test_slop_rules_and_review_command_use_rule_numbers(self) -> None:
        constitution = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        review = (ASSETS / "commands/review.md").read_text(encoding="utf-8")
        review_template = (ASSETS / "templates/review-template.md").read_text(encoding="utf-8")
        for rule in SLOP_IDS:
            self.assertIn(f"| {rule} |", constitution)
            self.assertIn(rule, review_template)
        self.assertIn("`S-01` to `S-24`", review)
        self.assertIn("cite the rule number", review)
        for rule in BAR_IDS:
            self.assertIn(rule, review_template)
        self.assertIn("What is the one thing you remember?", review)
        self.assertIn("Where does the page show the product doing its job?", review)
        self.assertIn("What is the one thing you remember?", review_template)
        self.assertIn("Where does the page show the product doing its job?", review_template)

    def test_second_slop_family_rows_are_checkable(self) -> None:
        text = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        rows = {}
        for line in text.splitlines():
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) == 3 and cells[0] in SECOND_FAMILY_IDS:
                rows[cells[0]] = cells
        self.assertEqual(sorted(rows), SECOND_FAMILY_IDS)
        # Every new rule is a MUST NOT with a non-empty "what it looks like" cell
        # that names a measurable signal, not a mood word.
        signals = {
            "S-13": ("hsl hue", "lightness"),
            "S-14": ("56px", "serif", "first 800px"),
            "S-15": ("selector", "main job", "first two viewports"),
            "S-16": ("0 images", "0 drawn illustrations", "0 keyframe animations"),
            "S-17": ("exactly 3", "ordered list"),
            "S-18": ("exactly 2", "price", "button"),
        }
        for rule in SECOND_FAMILY_IDS:
            self.assertIn("MUST NOT", rows[rule][1], rule)
            looks = rows[rule][2].lower()
            self.assertGreater(len(looks), 80, rule)
            for word in signals[rule]:
                self.assertIn(word, looks, f"{rule} missing signal '{word}'")
        for rule in ("S-13", "S-14", "S-15", "S-16", "S-17", "S-18"):
            self.assertNotIn("vibes", rows[rule][2].lower())

    def test_third_slop_family_rows_are_checkable(self) -> None:
        text = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        rows = {}
        for line in text.splitlines():
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) == 3 and cells[0] in THIRD_FAMILY_IDS:
                rows[cells[0]] = cells
        self.assertEqual(sorted(rows), THIRD_FAMILY_IDS)
        # Each app-screen rule names a concrete signal, not a mood word.
        signals = {
            "S-19": ("fake", "[data-titlebar]", "status bar"),
            "S-20": ("three", "24px", "equal cards"),
            "S-21": ("dead", 'href="#"', "label"),
            "S-22": ("empty state", "loading or error state", "n/a: <reason>"),
            "S-23": ("title bar", "bottom tab bar", "13-16px"),
            "S-24": ("working control in the first viewport", "changes visible data", "read-only"),
        }
        for rule in THIRD_FAMILY_IDS:
            self.assertIn("MUST NOT", rows[rule][1], rule)
            looks = rows[rule][2].lower()
            self.assertGreater(len(looks), 100, rule)
            for word in signals[rule]:
                self.assertIn(word, looks, f"{rule} missing signal '{word}'")
            self.assertNotIn("vibes", looks)

    def test_reference_rule_b004_requires_named_references_with_borrowed_traits(self) -> None:
        constitution = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        design_cmd = (ASSETS / "commands/design.md").read_text(encoding="utf-8")
        direction_cmd = (ASSETS / "commands/direction.md").read_text(encoding="utf-8")
        review_cmd = (ASSETS / "commands/review.md").read_text(encoding="utf-8")
        analyze_cmd = (ASSETS / "commands/analyze.md").read_text(encoding="utf-8")
        direction_tpl = (ASSETS / "templates/direction-template.md").read_text(encoding="utf-8")
        review_tpl = (ASSETS / "templates/review-template.md").read_text(encoding="utf-8")
        checklist_cmd = (ASSETS / "commands/checklist.md").read_text(encoding="utf-8")

        self.assertIn("`B-004`", constitution)
        lowered = constitution.lower()
        for phrase in (
            "at least two named real reference sites or products",
            "layout, type, color or motion",
            "why it fits this product",
            "clean and modern",
            "critical fail in `direction` and `review`",
        ):
            self.assertIn(phrase, lowered, phrase)

        for text in (design_cmd, direction_cmd, review_cmd, analyze_cmd):
            self.assertIn("B-004", text)
            self.assertIn("clean and modern", text.lower())
        self.assertIn("STOP and send the work back to `design`", direction_cmd)
        self.assertIn("fewer than TWO named real reference", direction_cmd)
        self.assertIn("Why it fits this product", direction_cmd)
        self.assertIn("What is borrowed (layout / type / color / motion)", design_cmd)
        self.assertIn("Why it fits this product", design_cmd)
        self.assertIn("Reference check (`B-004`)", review_cmd)
        self.assertIn("References (`B-004`)", analyze_cmd)
        self.assertIn("References (B-004)", direction_tpl)
        self.assertIn("Where it shows (token / layout / selector)", direction_tpl)
        self.assertIn("References (B-004)", review_tpl)
        self.assertIn("named real references", checklist_cmd)

    def test_copy_rule_b005_runs_a_copy_pass_in_design_and_review(self) -> None:
        constitution = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        design_cmd = (ASSETS / "commands/design.md").read_text(encoding="utf-8")
        review_cmd = (ASSETS / "commands/review.md").read_text(encoding="utf-8")
        review_tpl = (ASSETS / "templates/review-template.md").read_text(encoding="utf-8")
        analyze_cmd = (ASSETS / "commands/analyze.md").read_text(encoding="utf-8")
        design_tpl = (ASSETS / "templates/design-template.md").read_text(encoding="utf-8")

        self.assertIn("`B-005`", constitution)
        lowered = constitution.lower()
        for phrase in (
            "copy pass",
            "no lorem ipsum",
            "label names what happens when it is used",
            "headline names one concrete thing",
            "invented number",
            "label that does not match the action",
            "makes the verdict fail",
        ):
            self.assertIn(phrase, lowered, phrase)

        for text in (design_cmd, review_cmd, analyze_cmd, design_tpl):
            self.assertIn("B-005", text)
        self.assertIn("Copy pass (`B-005`)", review_cmd)
        self.assertIn("does the label match the action", review_cmd.lower())
        self.assertIn("vague", review_cmd.lower())
        self.assertIn("Copy pass (B-005)", review_tpl)
        self.assertIn("Every button, tab and menu label names what really happens", review_tpl)
        self.assertIn("invented numbers", design_cmd.lower())
        self.assertIn("Copy pass (`B-005`)", analyze_cmd)

    def test_app_screen_rules_cover_chrome_density_controls_and_states(self) -> None:
        constitution = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        design_cmd = (ASSETS / "commands/design.md").read_text(encoding="utf-8")
        direction_cmd = (ASSETS / "commands/direction.md").read_text(encoding="utf-8")
        review_cmd = (ASSETS / "commands/review.md").read_text(encoding="utf-8")
        analyze_cmd = (ASSETS / "commands/analyze.md").read_text(encoding="utf-8")
        review_tpl = (ASSETS / "templates/review-template.md").read_text(encoding="utf-8")
        implement_cmd = (ASSETS / "commands/implement.md").read_text(encoding="utf-8")

        for rule in THIRD_FAMILY_IDS:
            self.assertIn(f"| {rule} |", constitution)
            self.assertIn(rule, review_cmd)
            self.assertIn(rule, review_tpl)
            self.assertIn(rule, analyze_cmd)
        for phrase in (
            "App-screen checks",
            "App type and chrome",
            "Density (`S-23`)",
            "First-viewport working control",
            "Lists, tables and forms states",
            "Dead controls",
            "fake title bar",
            "static mock",
        ):
            self.assertIn(phrase, review_cmd + review_tpl, phrase)
        for surface in ("landing page", "web app screen", "desktop app window", "mobile app screen"):
            self.assertIn(surface, design_cmd, surface)
            self.assertIn(surface, review_cmd, surface)
        self.assertIn("NO website marketing left rail", direction_cmd)
        self.assertIn("no marketing left rail", implement_cmd)
        for phrase in (
            "workspace body 13-16px",
            "workspace headings 18-28px",
            "32-48px",
            "bottom tab bar",
            "working minimize/maximize/close",
        ):
            self.assertIn(phrase, direction_cmd, phrase)
        self.assertIn("App screens (`S-19` to `S-24`)", analyze_cmd)
        self.assertIn("no dead control", implement_cmd)

    def test_cli_version_is_four_oh(self) -> None:
        self.assertEqual(__version__, "0.4.0")

    def test_bar_to_clear_is_a_positive_gate_in_template_and_review(self) -> None:
        constitution = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        direction = (ASSETS / "templates/direction-template.md").read_text(encoding="utf-8")
        direction_cmd = (ASSETS / "commands/direction.md").read_text(encoding="utf-8")
        review_cmd = (ASSETS / "commands/review.md").read_text(encoding="utf-8")
        review_template = (ASSETS / "templates/review-template.md").read_text(encoding="utf-8")
        checklist = (ASSETS / "templates/checklist-template.md").read_text(encoding="utf-8")
        checklist_cmd = (ASSETS / "commands/checklist.md").read_text(encoding="utf-8")
        self.assertIn("## 5. The bar to clear", constitution)
        for rule in BAR_IDS:
            self.assertIn(f"`{rule}`", constitution)
        self.assertIn('"The page that ..."', constitution)
        self.assertIn("CRITICAL FAIL", constitution)
        for mood in ("clean", "warm", "modern", "editorial", "tasteful"):
            self.assertIn(mood, constitution.lower())
        # direction.md must write the named idea; review must quote it and answer both questions.
        self.assertIn("Named idea (B-001)", direction)
        self.assertIn("The page that ...", direction)
        self.assertIn("Named idea (B-001)", direction_cmd)
        self.assertIn("The page that ...", direction_cmd)
        for question in (
            "What is the one thing you remember?",
            "Where does the page show the product doing its job?",
        ):
            self.assertIn(question, review_cmd)
        self.assertIn("CRITICAL", review_cmd)
        self.assertIn("B-001", review_cmd)
        self.assertIn("B-002", review_cmd)
        self.assertIn("B-003", review_cmd)
        self.assertIn("S-13", review_cmd)
        self.assertIn("S-18", review_cmd)
        self.assertIn("do not polish it", review_cmd)
        # checklist template and command carry the bar questions too.
        self.assertIn("B-001", checklist)
        self.assertIn("B-002", checklist)
        self.assertIn("B-004", checklist)
        self.assertIn("B-005", checklist)
        self.assertIn("S-13..S-18", checklist)
        self.assertIn("S-19..S-24", checklist)
        self.assertIn("repeat the screen's one idea", checklist_cmd)
        self.assertIn("all slop families", checklist_cmd.lower())
        for rule in ("B-004", "B-005"):
            self.assertIn(rule, constitution)
            self.assertIn(rule, direction)
            self.assertIn(rule, direction_cmd)
            self.assertIn(rule, review_cmd)
            self.assertIn(rule, review_template)
            self.assertIn(rule, checklist)

    def test_installed_constitution_and_commands_are_updated_together(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            result = run_cli(Path(tmp), "init", "--here", "--agent", "all")
            self.assertEqual(result.returncode, 0, result.stderr)
            root = Path(tmp)
            installed = (root / ".designkit/memory/constitution.md").read_text(encoding="utf-8")
            review = (root / ".claude/commands/designkit.review.md").read_text(encoding="utf-8")
            codex = (root / ".agents/skills/designkit-review/SKILL.md").read_text(encoding="utf-8")
            template = (root / ".designkit/templates/review-template.md").read_text(encoding="utf-8")
            self.assertIn("| S-24 |", installed)
            self.assertIn("`B-005`", installed)
            self.assertIn("`S-01` to `S-24`", review)
            self.assertIn("Copy pass (`B-005`)", review)
            self.assertIn("Reference check (`B-004`)", review)
            self.assertIn("What is the one thing you remember?", review)
            self.assertIn("Where does the page show the product doing its job?", codex)
            self.assertIn("S-24", template)
            self.assertIn("B-004", template)
            self.assertIn("bar to clear", installed.lower())

    def test_design_and_direction_templates_have_required_parts(self) -> None:
        design = (ASSETS / "templates/design-template.md").read_text(encoding="utf-8")
        for piece in (
            "{{TITLE}}",
            "{{DESIGN_ID}}",
            "{{SLUG}}",
            "{{DATE}}",
            "VR-001",
            "CP-001",
            "IX-001",
            "ST-001",
            "[NEEDS DIRECTION:",
            "4.5:1",
            "360px",
            "44x44px",
            "200% zoom",
            "Surface:",
            "Why it fits this product",
            "What is borrowed (layout / type / color / motion)",
            "B-004",
            "B-005",
        ):
            self.assertIn(piece, design, piece)

        direction = (ASSETS / "templates/direction-template.md").read_text(encoding="utf-8")
        for piece in (
            "Constitution check gate",
            "Violations",
            "Named idea (B-001)",
            "The page that ...",
            "S-18",
            "S-19",
            "S-24",
            "B-004",
            "B-005",
            "focus-visible",
            "disabled",
            "loading",
            "Phone behavior (360px)",
            "App chrome and working controls",
            "References (B-004)",
            "Why it fits this product",
            "Where it shows (token / layout / selector)",
            "Token map",
        ):
            self.assertIn(piece, direction, piece)

        tasks = (ASSETS / "templates/tasks-template.md").read_text(encoding="utf-8")
        self.assertIn("[P]", tasks)
        self.assertIn("Phase 1", tasks)
        self.assertIn("Coverage", tasks)

    def test_tokens_starter_has_required_groups(self) -> None:
        tokens = (ASSETS / "templates/tokens.css").read_text(encoding="utf-8")
        self.assertIn(":root {", tokens)
        for token in (
            "--color-bg",
            "--color-text",
            "--color-accent",
            "--font-display",
            "--font-body",
            "--text-base",
            "--leading-normal",
            "--weight-bold",
            "--space-4",
            "--radius-sm",
            "--border-hair",
            "--shadow-md",
            "--duration-fast",
            "--ease-out",
            "--container-max",
            "--gutter",
            "--z-header",
        ):
            self.assertIn(token + ":", tokens, token)
        self.assertIn("STARTER VALUES", tokens)


if __name__ == "__main__":
    unittest.main()
