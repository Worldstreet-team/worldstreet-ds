#!/usr/bin/env python3
"""Audit required package files, metadata, and SKILL.md links."""
from __future__ import annotations
import re
import sys
from pathlib import Path

REQUIRED = {
    "SKILL.md", "agents/openai.yaml", "assets/design-spec-template.md", "assets/component-spec-template.md", "assets/evaluation-report-template.md",
    "scripts/audit_package.py", "references/doctrine.md", "references/definitions-operating-model.md",
    "references/foundations.md", "references/layout-responsive.md",
    "references/content-interaction-patterns.md",
    "references/platform-adaptation.md", "references/navigation-search-wayfinding.md", "references/accessibility-content.md",
    "references/implementation-recipes.md", "references/evaluation.md", "references/design-system-handoff.md",
}

def main() -> int:
    root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
    errors = [f"missing: {p}" for p in sorted(REQUIRED) if not (root / p).is_file()]
    skill = root / "SKILL.md"
    if skill.is_file():
        text = skill.read_text(encoding="utf-8")
        if not re.search(r"(?m)^name:\s*universal-flat-ui\s*$", text):
            errors.append("SKILL.md name must be universal-flat-ui")
        for link in re.findall(r"\[[^]]+\]\(([^)]+)\)", text):
            target = link.split("#", 1)[0]
            if "://" not in target and not (root / target).exists():
                errors.append(f"broken SKILL.md link: {link}")
    for name in ("README.md", "CHANGELOG.md", "INSTALLATION_GUIDE.md", "QUICK_REFERENCE.md"):
        if (root / name).exists():
            errors.append(f"extraneous file: {name}")
    if errors:
        print("Package audit failed:\n" + "\n".join(f"- {e}" for e in errors))
        return 1
    print(f"Package audit passed: {len(REQUIRED)} required files present.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
