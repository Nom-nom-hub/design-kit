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
from designkit.init import ASSETS, COMMANDS, COMMAND_DESCRIPTIONS, TEMPLATE_FILES  # noqa: E402

SLOP_IDS = [f"S-{n:02d}" for n in range(1, 13)]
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

    def test_agent_all_writes_all_three(self) -> None:
        result = run_cli(self.tmp, "init", "--here", "--agent", "all")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(len(list((self.tmp / ".claude/commands").glob("designkit.*.md"))), 9)
        self.assertEqual(len(list((self.tmp / ".cursor/commands").glob("designkit.*.md"))), 9)
        self.assertEqual(len(list((self.tmp / ".agents/skills").glob("designkit-*/SKILL.md"))), 9)
        # 9 base files + 27 command files
        self.assertIn("36 file(s) created, 0 skipped.", result.stdout)
        self.assertIn("Agent: claude", result.stdout)
        self.assertIn("Agent: codex", result.stdout)
        self.assertIn("Agent: cursor", result.stdout)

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
            "what it looks like",
        ):
            self.assertIn(phrase, lowered, phrase)

    def test_slop_rules_and_review_command_use_rule_numbers(self) -> None:
        constitution = (ASSETS / "templates/constitution-template.md").read_text(encoding="utf-8")
        review = (ASSETS / "commands/review.md").read_text(encoding="utf-8")
        review_template = (ASSETS / "templates/review-template.md").read_text(encoding="utf-8")
        for rule in SLOP_IDS:
            self.assertIn(f"| {rule} |", constitution)
            self.assertIn(rule, review_template)
        self.assertIn("`S-01` to `S-12`", review)
        self.assertIn("cite the rule number", review)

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
        ):
            self.assertIn(piece, design, piece)

        direction = (ASSETS / "templates/direction-template.md").read_text(encoding="utf-8")
        for piece in (
            "Constitution check gate",
            "Violations",
            "focus-visible",
            "disabled",
            "loading",
            "Phone behavior (360px)",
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
