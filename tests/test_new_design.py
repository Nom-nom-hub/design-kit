"""Tests for the design folder helper script installed by designkit init."""

from __future__ import annotations

import datetime
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from designkit.init import init_project  # noqa: E402


class NewDesignHelperTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        self.tmp = Path(self._tmp.name).resolve()
        init_project(self.tmp, here=True, agent="claude")
        self.script = self.tmp / ".designkit/scripts/new_design.py"

    def tearDown(self) -> None:
        self._tmp.cleanup()

    def run_helper(self, *args: str, cwd: Path | None = None) -> subprocess.CompletedProcess:
        return subprocess.run(
            [sys.executable, str(self.script), *args],
            cwd=str(cwd or self.tmp),
            capture_output=True,
            text=True,
            check=False,
        )

    def test_first_design_folder_is_001_and_prints_its_path(self) -> None:
        result = self.run_helper("Pricing Page")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.strip().splitlines()[-1], "designs/001-pricing-page")

        design_md = self.tmp / "designs/001-pricing-page/design.md"
        self.assertTrue(design_md.is_file())
        text = design_md.read_text(encoding="utf-8")
        self.assertIn("# Design: Pricing Page", text)
        self.assertIn("Design ID: 001", text)
        self.assertIn("Slug: pricing-page", text)
        self.assertIn("Date: " + datetime.date.today().isoformat(), text)
        self.assertNotIn("{{", text)
        self.assertIn("## 4. Real references", text)
        self.assertIn("[NEEDS DIRECTION:", text)
        self.assertIn("## 10. Success checks (measurable)", text)

    def test_numbering_increments_and_follows_the_highest_prefix(self) -> None:
        self.assertEqual(self.run_helper("Home").stdout.strip(), "designs/001-home")
        self.assertEqual(self.run_helper("About").stdout.strip(), "designs/002-about")

        (self.tmp / "designs/007-gap").mkdir()
        self.assertEqual(self.run_helper("Checkout").stdout.strip(), "designs/008-checkout")

        # Non-numbered folders and plain files do not affect numbering.
        (self.tmp / "designs/notes").mkdir()
        (self.tmp / "designs/README.md").write_text("notes\n", encoding="utf-8")
        self.assertEqual(self.run_helper("Receipt").stdout.strip(), "designs/009-receipt")

    def test_slugify_and_title_override(self) -> None:
        result = self.run_helper("  Hello,   World!! ", "--title", "Hello World")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.strip(), "designs/001-hello-world")
        text = (self.tmp / "designs/001-hello-world/design.md").read_text(encoding="utf-8")
        self.assertIn("# Design: Hello World", text)

        result = self.run_helper("!!!")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.strip(), "designs/002-design")

    def test_same_slug_twice_gets_a_new_number_and_keeps_old_files(self) -> None:
        self.assertEqual(self.run_helper("Pricing").stdout.strip(), "designs/001-pricing")
        first = (self.tmp / "designs/001-pricing/design.md")
        first.write_text("edited by hand\n", encoding="utf-8")

        self.assertEqual(self.run_helper("Pricing").stdout.strip(), "designs/002-pricing")
        self.assertEqual(first.read_text(encoding="utf-8"), "edited by hand\n")
        self.assertTrue((self.tmp / "designs/002-pricing/design.md").is_file())

    def test_runs_from_a_subfolder_and_finds_the_project_root(self) -> None:
        nested = self.tmp / "src" / "pages"
        nested.mkdir(parents=True)
        result = self.run_helper("Contact", cwd=nested)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.strip(), "designs/001-contact")
        self.assertTrue((self.tmp / "designs/001-contact/design.md").is_file())
        self.assertFalse((nested / "designs").exists())

    def test_missing_designkit_folder_is_an_error(self) -> None:
        with tempfile.TemporaryDirectory() as other:
            result = subprocess.run(
                [sys.executable, str(self.script), "Pricing"],
                cwd=other,
                capture_output=True,
                text=True,
                check=False,
            )
        self.assertEqual(result.returncode, 2)
        self.assertIn("Run `designkit init` first", result.stderr)


if __name__ == "__main__":
    unittest.main()
