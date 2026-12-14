**Short answer:** a correction in chat only lasts until the session ends. To
make it stick, write it as one rule in the file the agent reads for that area,
such as `testing.md` for test mistakes or `AGENTS.md` for project-wide ones,
and keep a short log so you can see which mistakes keep coming back.

## Why agents repeat mistakes

Agents don't learn between sessions. Each new session starts from the model
plus the files it loads. If you told it "use our `Button` wrapper, not the raw
MUI one" yesterday, that lived in yesterday's conversation. Some tools save
memories automatically, but those are personal to you and not shared with the
team or other tools.

## Without a tool

1. When you correct the agent, state the fix as one rule: what to do, and
   when it applies. "In `src/components/`, import `Button` from `@/ui`, never
   from `@mui/material`."
2. Check the rule isn't already there. If a similar rule exists, sharpen it
   rather than adding a second one.
3. Put it where it applies: a topic file if it's about one area, the main
   instructions file if it's project-wide, a glossary if it's a term.
4. Skip it if a linter can enforce it. An ESLint `no-restricted-imports` rule
   beats any sentence.
5. Commit it, so teammates and their tools get it too.

## With ContextKit

Right after a correction, run:

```text
/learn
```

or state the rule directly:

```text
/learn "we use the MUI wrapper in @/ui, never raw MUI"
```

`/learn` rewrites the correction as one rule, searches the existing
standards for a duplicate, picks the right file (a topic file in
`.contextkit/standards/`, the short `index.md`, `glossary.md`, or
`architecture.md`), writes it in that file's style, and logs it with
`ck note`. It replies with one line: the rule and where it went.

The log lives in `.contextkit/corrections.md`, which `AGENTS.md` tells the
agent to check before repeating a known mistake. `/ck tidy` later promotes
corrections that keep recurring into standards.

## Limitations

- A rule makes a mistake less likely, not impossible. For rules that must
  hold, add a lint rule, a test, or a [pre-push check](/guides/make-ai-agent-run-tests-before-push).
- `/learn` skips one-off preferences and rules a linter already enforces, by
  design.
- Too many rules dilute each other. Review the file now and then; `/ck tidy`
  helps.

## FAQ

**Isn't Claude Code's memory enough?** Personal memory is useful for your own
preferences. Project rules belong in the repo, where teammates, reviewers, and
other AI tools see them.

**Where do I log a mistake without a rule yet?**
`ck note "AI keeps mocking the DB in integration tests" --category "AI Behavior"`
adds it to `.contextkit/corrections.md`.

## Sources

- [Manage Claude's memory, Claude Code docs](https://code.claude.com/docs/en/memory)
- [no-restricted-imports, ESLint](https://eslint.org/docs/latest/rules/no-restricted-imports)
