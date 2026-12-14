**Short answer:** a good `AGENTS.md` is short and specific. It says what the
project is, lists the exact commands to build and test it, states the rules an
agent would otherwise break, and points to where more detail lives. Anything
the agent can work out from the code, or that a linter already enforces, stays
out.

## Why short beats complete

Every line in `AGENTS.md` is loaded into every session, whether the task is a
CSS fix or a database migration. A long file costs context on every request
and buries the rules that matter. Agents also follow instructions literally:
an outdated line is worse than no line, because the agent obeys it.

## What to put in it

1. **What this is.** One line: the product and the stack. "Next.js 15 app
   router, Postgres via Drizzle, deployed on Vercel."
2. **Commands.** The exact commands, copy-paste ready: install, dev, test a
   single file, lint, typecheck. Agents guess these badly.
3. **Must / must not.** Rules that aren't visible in the code. "Never edit
   files in `src/generated/`; run `pnpm codegen`." "All money is in cents."
   Add the file that shows why, when there is one.
4. **Where to read more.** A "when you touch X, read Y" table pointing at
   topic files (testing, API, components), so detail loads only when needed.

## What to leave out

- Style rules your formatter or linter already enforces.
- Generic advice ("write clean code", "add tests") that every model already
  follows.
- Long architecture essays. Link to a doc instead.
- Anything that only applied to one past task.

## Template

```markdown
# AGENTS.md

## What This Is
Next.js 15 (app router) + Drizzle/Postgres. Deployed on Vercel.

## Commands
- Install: `pnpm install`
- Test one file: `pnpm vitest run path/to/file.test.ts`
- Lint + types: `pnpm lint && pnpm typecheck`

## Must / Must Not
- Never edit `src/generated/`; run `pnpm codegen` (see `scripts/codegen.ts`).
- Money is integer cents everywhere (`src/lib/money.ts`).
- Server actions live in `app/**/actions.ts`, not in components.

## When You Touch X → Read Y
| When you touch… | Read |
|---|---|
| tests | `docs/standards/testing.md` |
| `src/db/` | `docs/standards/database.md` |
```

## With ContextKit

`ck install` creates `AGENTS.md` and a skeleton `.contextkit/standards/`
folder. Run `/ck setup` in Claude Code, Cursor, or Codex: it reads your
codebase and fills in a short `index.md` (capped at about 50 lines) with the
four sections above, writes topic files such as `testing.md` and
`code-style.md`, and maps each to the paths it applies to. `AGENTS.md` points
agents at the index first.

Later, `/ck tidy` prunes rules that are generic or already enforced by a
linter, and `ck check --context` warns when always-loaded context grows past
its budget.

## Limitations

- `/ck setup` drafts from the code it can see. Review the must/must-not list:
  the rules that matter most are often ones the code doesn't show.
- No file makes an agent follow a rule every time. Back the important ones
  with a check, such as a lint rule or a [pre-push hook](/guides/make-ai-agent-run-tests-before-push).

## FAQ

**How long should AGENTS.md be?** As short as it can be while still covering
the four sections. See [how long CLAUDE.md or AGENTS.md should be](/guides/keep-claude-md-agents-md-short).

**Is there a required format?** No. `AGENTS.md` is plain Markdown with no
required headings or frontmatter.

## Sources

- [AGENTS.md](https://agents.md)
- [Manage Claude's memory, Claude Code docs](https://code.claude.com/docs/en/memory)
