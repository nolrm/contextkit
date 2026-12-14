**Short answer:** keep one `AGENTS.md` as the source of truth, and make every
other tool's file point at it. `CLAUDE.md` and `GEMINI.md` can import it with
`@AGENTS.md`; Cursor and Codex read `AGENTS.md` directly; Copilot reads it too,
and `.github/copilot-instructions.md` can carry a copy for surfaces that don't.

## Why rules drift

Each AI tool started with its own file: `CLAUDE.md`, `.cursorrules` then
`.cursor/rules/*.mdc`, `.github/copilot-instructions.md`, `GEMINI.md`,
`.windsurfrules`, `CONVENTIONS.md` for Aider. On a team where people use
different tools, someone updates one file and not the others. A month later
Claude writes tests one way and Copilot another.

## Which file each tool reads

| Tool | Reads `AGENTS.md`? | Its own file |
|---|---|---|
| Codex | Yes | `AGENTS.md` |
| Cursor | Yes | `.cursor/rules/*.mdc` |
| GitHub Copilot | Yes, in most surfaces | `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md` |
| Claude Code | Via import | `CLAUDE.md` |
| Gemini CLI | Via import | `GEMINI.md` |
| Windsurf | Copy | `.windsurfrules` |
| Aider | Copy | `CONVENTIONS.md` |

## Without a tool

1. Write the shared rules in `AGENTS.md` at the repo root.
2. `CLAUDE.md` and `GEMINI.md`: replace the body with `@AGENTS.md`.
3. Copilot, Windsurf, Aider: copy the body into their file, and add a CI step
   or script that fails when the copies differ from `AGENTS.md`.
4. Delete old `.cursorrules` files so Cursor doesn't load stale rules.

## With ContextKit

The first person runs `ck install` and picks their tool. Everyone else adds
theirs:

```bash
ck claude     # CLAUDE.md (imports AGENTS.md) + .claude/skills/ + .claude/rules/
ck cursor     # .cursor/rules/ (scoped .mdc files)
ck copilot    # .github/copilot-instructions.md + .github/instructions/
ck codex      # AGENTS.md + .codex/skills/
ck gemini     # GEMINI.md (imports AGENTS.md)
ck windsurf   # .windsurfrules
ck aider      # CONVENTIONS.md
```

Every integration writes the same `AGENTS.md`. Files that can't import get the
same body, and `ck update` rewrites them all when ContextKit's block changes.
Your own text in those files is left alone; ContextKit only owns what sits
between its markers.

Topic rules (testing, code style) live once in `.contextkit/standards/` and are
rendered in each tool's own scoped format. See
[path-scoped rules](/guides/path-scoped-ai-coding-rules).

## Limitations

- Copied files (Copilot, Windsurf, Aider) are only as fresh as your last
  `ck update`. Run it after editing the shared block.
- Tool-specific features (Claude Code skills, Cursor's manual rules) still live
  in each tool's own folder.

## FAQ

**Should we commit the generated files?** Yes, so teammates get them on
clone. Commit `AGENTS.md`, the bridge files, and `.contextkit/standards/`.

**What if I already have a long CLAUDE.md?** Run `ck update` and then
`/ck update` in Claude Code: it shows which parts of your custom text to move
into `AGENTS.md` and asks before each change.

## Sources

- [AGENTS.md](https://agents.md)
- [Manage Claude's memory, Claude Code docs](https://code.claude.com/docs/en/memory)
- [Rules, Cursor docs](https://cursor.com/docs/context/rules)
- [Custom instructions support, GitHub Docs](https://docs.github.com/en/copilot/reference/custom-instructions-support)
