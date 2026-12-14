**Short answer:** put each topic's rules in its own file and give it a file
pattern. Claude Code reads `paths:` in `.claude/rules/*.md`, Cursor reads
`globs:` in `.cursor/rules/*.mdc`, and Copilot reads `applyTo:` in
`.github/instructions/*.instructions.md`. The rules then load only when the
agent works on matching files.

## Why scope rules

Your testing conventions matter when the agent writes a test, not when it
edits a README. Loading every rule in every session wastes context and makes
the important rules easier to miss. Scoped rules keep the always-loaded part
small.

## The three formats

**Claude Code**, `.claude/rules/testing.md`:

```markdown
---
paths:
  - "**/*.test.*"
  - "**/__tests__/**"
---
- Use Vitest, not Jest. Import from `vitest`.
- One behaviour per test; name it after the behaviour.
```

**Cursor**, `.cursor/rules/testing.mdc`:

```markdown
---
description: Testing conventions
globs: **/*.test.*,**/__tests__/**
alwaysApply: false
---
- Use Vitest, not Jest. Import from `vitest`.
```

**GitHub Copilot**, `.github/instructions/testing.instructions.md`:

```markdown
---
applyTo: "**/*.test.*,**/__tests__/**"
---
- Use Vitest, not Jest. Import from `vitest`.
```

A rule file without a pattern (no `paths:` in Claude Code, `alwaysApply: true`
in Cursor) loads in every session, like `AGENTS.md`.

## Without a tool

Write the three files above for each topic, and keep their bodies identical
by hand. This works, but the copies drift as soon as one tool's file is
edited.

## With ContextKit

Write each topic once in `.contextkit/standards/` and map it to paths in
`.contextkit/config.yml` (`/ck setup` writes this for you):

```yaml
context_rules:
  - file: standards/testing.md
    paths: ["**/*.test.*", "**/*.spec.*", "**/__tests__/**"]
  - file: standards/code-style.md
    paths: ["src/**", "lib/**", "app/**"]
```

`ck update --force` renders each rule in every installed tool's format:

| Tool | File | Scope field |
|---|---|---|
| Claude Code | `.claude/rules/contextkit-<name>.md` | `paths:` |
| Cursor | `.cursor/rules/contextkit-<name>.mdc` | `globs:` |
| GitHub Copilot | `.github/instructions/contextkit-<name>.instructions.md` | `applyTo:` |

Stale `contextkit-*` files are removed; your own rule files are untouched.
`AGENTS.md` also lists each topic file, so tools without scoped rules (Codex,
Aider) still know where to look.

## Limitations

- Scoped rules load when the agent reads or edits a matching file. A rule
  about tests won't load while the agent is only planning, before it opens a
  test file. Put rules it needs up front in the short index instead.
- Pattern syntax differs a little between tools. Stick to simple globs like
  `src/**` and `**/*.test.*`.

## FAQ

**How many rule files is too many?** Group by area (testing, API, UI, data),
not by single rule. Five to ten topic files cover most projects.

**Do scoped rules work in Codex?** Codex reads nested `AGENTS.md` files by
folder instead of glob patterns. For a package with its own rules, add an
`AGENTS.md` in that folder.

## Sources

- [Manage Claude's memory, Claude Code docs](https://code.claude.com/docs/en/memory)
- [Rules, Cursor docs](https://cursor.com/docs/context/rules)
- [Adding repository custom instructions, GitHub Docs](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)
