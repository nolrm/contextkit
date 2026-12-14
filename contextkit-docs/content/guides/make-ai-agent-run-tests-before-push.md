**Short answer:** don't rely on instructions alone; use a git `pre-push` hook.
Writing "run the tests before pushing" in `AGENTS.md` helps, but the hook is
what guarantees it: git runs your lint, type, and test commands and refuses
the push if any fail, whether a person or an agent is pushing.

## Why instructions aren't enough

Agents skip steps when they're confident, when context runs low, or when a
long session has drifted from the start. A hook runs every time, outside the
model. The agent sees the failure output and fixes it, the same way it
would after a failing test it ran itself.

## Without a tool

Create `.githooks/pre-push`:

```bash
#!/bin/sh
set -e
npm run lint
npx tsc --noEmit
npm test
```

Then make it executable and point git at it:

```bash
chmod +x .githooks/pre-push
git config core.hooksPath .githooks
```

`core.hooksPath` is per clone, so every teammate has to run that command. In
Node.js projects, a `prepare` script in `package.json` can run it on
`npm install`. Husky and Lefthook do the same with more features.

## With ContextKit

`ck install` offers to install a `pre-push` hook and a `commit-msg` hook in
`.contextkit/hooks/` and sets `core.hooksPath` for you. In Node.js projects it
also adds a `prepare` script, so hooks turn on for anyone who runs
`npm install`.

The `pre-push` hook detects the project type and runs the checks that exist:

| Project | Checks |
|---|---|
| Node.js | TypeScript, ESLint, Prettier, `lint`/`format`/`build`/`test`/e2e scripts (npm, yarn, pnpm, or bun) |
| Python | ruff or flake8, mypy, black or ruff format, pytest |
| Go | go vet, golangci-lint, go test |
| Rust | cargo check, clippy, cargo test |

It also supports PHP, Ruby, Java, Kotlin, Swift, and .NET. Gates for tools
that aren't installed are skipped. Turn individual gates off for the whole
team in `.contextkit/quality-gates.yml`.

Code that already passed doesn't run twice: after every gate passes on a
clean tree, the hook records a fingerprint of that exact code, so a re-push
of the same code skips the gates. An agent can verify before pushing with
`.contextkit/hooks/pre-push < /dev/null`, and the push itself is then instant.
`CK_FORCE_GATES=1 git push` always runs them.

If the repo already uses Husky, Lefthook, or simple-git-hooks, `ck install`
suggests how to add the gates there instead of replacing your setup.

## Limitations

- Anyone can bypass a hook with `git push --no-verify`. Keep CI as the final
  check; the hook just catches failures minutes earlier.
- Hooks run on your machine, so a slow test suite makes every push slow. Move
  slow suites to CI and disable them in `quality-gates.yml`.

## FAQ

**Should I also tell the agent in AGENTS.md?** Yes. Put the exact commands in
the Commands section so it runs them while working, not only at push time.

**Can I enforce commit messages too?** The `commit-msg` hook enforces
Conventional Commits: `feat(auth): add login page`.

## Sources

- [githooks: pre-push, Git documentation](https://git-scm.com/docs/githooks#_pre_push)
- [git config core.hooksPath, Git documentation](https://git-scm.com/docs/git-config#Documentation/git-config.txt-corehooksPath)
- [Conventional Commits](https://www.conventionalcommits.org/)
