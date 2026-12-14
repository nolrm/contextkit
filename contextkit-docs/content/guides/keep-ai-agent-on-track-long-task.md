**Short answer:** write the task down as a one-page goal file before the agent
starts: a few checkable outcomes, how each will be verified, and what's out of
scope. Tell the agent to re-read it every session and after the context is
compacted, and have a fresh-context reviewer check each outcome against it.

## Why long tasks drift

In a long session the original request scrolls away. When the context fills
up, tools summarize earlier turns, and details such as "don't change the
public API" can get lost. The agent keeps working confidently toward
something slightly different from what you asked. The fix is a durable goal
that lives in a file, not in the chat.

## Without a tool

Create `GOAL.md` in the repo:

```markdown
# Goal: CSV export for reports

## Outcomes (I own these)
1. A user can export any report as CSV from the report page.
2. Exports over 10k rows stream instead of timing out.
3. Dates in the CSV use ISO 8601.

## Checks (agent owns these)
- O1: e2e test clicks Export, file downloads, header row matches columns.
- O2: integration test with 50k rows completes under 5s.

## Non-goals
- No Excel format. No scheduled exports.

## Progress
- Done: -
- Next: O1
```

Start each session with "Read GOAL.md first." After each outcome, open a new
session and ask it to review only the diff against that outcome.

## With ContextKit

```text
/goal "CSV export for reports"
```

`/goal` drafts the goal file at `.contextkit/goals/<slug>.md`, asks up to four
multiple-choice questions per round, and waits for you to approve the
outcomes. Then:

1. The agent builds in its own loop (plan, edit, test, fix) and re-reads the
   goal file every session and after compaction. `AGENTS.md` tells every tool
   to read an active goal before starting work.
2. Changes to checks are logged in the file's Changes section with a reason.
   Changes you'd notice (scope, UX, dropping an outcome) are asked first.
3. Each outcome gets tests plus a review by a fresh subagent that sees only
   the goal file, the outcome, and the diff. After three review rounds without
   agreement, it asks you.
4. One commit per outcome, then `status: done` and a summary.

`/goal status` shows progress; `/goal done` closes it out.

## Limitations

- A goal file doesn't make a vague goal clear. Outcomes need to be checkable
  by someone who wasn't in the conversation.
- The fresh-context review uses subagents, which work best in Claude Code and
  Codex. In other tools, run the review step in a new chat yourself.

## FAQ

**How many outcomes?** Three to seven. More than that is two goals.

**Can I use /goal without the rest of ContextKit?**
Yes: `ck install --global goal` installs just the skill to `~/.claude/skills/`.

## Sources

- [Manage Claude's memory, Claude Code docs](https://code.claude.com/docs/en/memory)
- [ContextKit /goal docs](/docs/goal)
