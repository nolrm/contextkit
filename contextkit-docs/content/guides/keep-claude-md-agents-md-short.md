**Short answer:** as short as you can make it. Everything in `CLAUDE.md` or
`AGENTS.md`, plus every file they import, loads in every session. Keep that
always-loaded part to a short index, around 50 lines, and move topic detail
into files that load only when the agent works on matching paths.

## Why size matters

- **Context is shared.** Instructions, the files the agent reads, tool output,
  and the conversation all share one context window. Lines spent on rules
  that don't apply to this task are lines not spent on the task.
- **Long files bury the rules that matter.** A must-not rule on line 300 is
  easy to miss among style advice the model already follows.
- **Long files go stale.** Nobody reviews 600 lines when the code changes, and
  the agent follows outdated instructions as faithfully as current ones.

## How to shrink it

1. **Measure.** Count the lines in `CLAUDE.md`, `AGENTS.md`, every `@import`,
   and every rule file without a path scope. In Claude Code, `/memory` lists
   the loaded files and `/context` shows how much space they take.
2. **Delete what tools enforce.** Formatting, import order, and naming covered
   by Prettier or ESLint don't need prose.
3. **Delete generic advice.** "Write readable code" changes nothing.
4. **Move topic detail out.** Testing, API, and UI conventions go into
   [path-scoped rule files](/guides/path-scoped-ai-coding-rules).
5. **Keep a pointer table.** End the index with "when you touch X, read Y" so
   the agent knows where the detail went.

## With ContextKit

ContextKit's always-loaded file is `.contextkit/standards/index.md`, kept under
50 lines: what the project is, must/must-not rules, exact commands, and the
pointer table. Topic standards load by path.

Two commands keep it that way:

- **`ck check --context`** counts what Claude Code always loads (`CLAUDE.md` or
  `AGENTS.md`, their imports, and unscoped `.claude/rules` files) and warns
  above 400 lines. Change the budget with `context_budget_lines` in
  `.contextkit/config.yml`. It also flags instructions that point at missing
  files or removed skills. The pre-push hook runs it as a non-blocking warning.
- **`/ck tidy`** in your AI tool shrinks always-loaded context, prunes generic
  or linter-enforced rules, wires orphan docs into path rules, and promotes
  corrections that keep coming back.

## Limitations

- There's no line count that is right for every project. 400 is a warning
  threshold, not a target; a small project may need 30 lines.
- Line counts are a proxy. A few very long lines cost more than many short
  ones.

## FAQ

**Is a long CLAUDE.md ever fine?** For a solo, small project, maybe. Once
several people or several tools share it, split it.

**Where do one-off instructions go?** In the prompt for that task, not the
file. If you find yourself repeating one, [turn it into a rule](/guides/stop-ai-agent-repeating-mistakes).

## Sources

- [Manage Claude's memory, Claude Code docs](https://code.claude.com/docs/en/memory)
- [AGENTS.md](https://agents.md)
