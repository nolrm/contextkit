# Standards Review Plan

Status: proposed (2026-11-19)

## Why

- Standards in `.contextkit/standards/` are read by agents while writing code, but nothing checks a finished change against them. Drift shows up only when a human reviewer happens to remember the rule.
- Reference: Cloudflare's [engineering standards enforcement](https://blog.cloudflare.com/engineering-standards-enforcement/). They review merge requests against MUST/SHOULD statements and graduate rules from advisory to blocking. Over about four months: about 230k findings and about 16k blocked merges. They publish no precision or override numbers.
- 2.0 removed the old generic `review` skill because it didn't use project rules. This plan brings review back only as **review against this project's standards, with citations**.

## Key insight: write in Markdown, generate the JSON

Structured rules (JSON) make review more accurate: a precise rule list, filtering by path or level, and stable IDs. The catch is that JSON is only as good as its upkeep, and nobody wants to hand-maintain a large, current JSON rule set.

Cloudflare doesn't hand-write JSON either. Authors write RFCs in prose, and an agent extracts each MUST/SHOULD statement into JSON. The JSON is a **build artifact**, so the staleness risk sits in the source docs, not in the format.

The ADR pattern has the same shape: a short decision summary followed by the longer context. Both are progressive disclosure, a compact rule first and the full reasoning on demand.

So:

```
source (human-written, Markdown)        generated (machine, JSON)
.contextkit/standards/*.md     ─┐
docs/adr/*.md  (if present)    ─┼─▶  ck rules build  ─▶  .contextkit/rules.json
.contextkit/product/decisions.md┘                        id · level · summary · paths · source#anchor · hash
```

- **Authors write rules once, in Markdown:** a one-line summary rule plus an optional longer "why".
- **`rules.json` is generated and never edited by hand.** `ck check` fails when it's out of date (source hash mismatch), the same way the plugin build drift check works.
- **The reviewer loads `rules.json` first**: only the summaries, filtered by the changed paths. It opens the source section only for rules it is about to cite.

## Source format

### Standards files

ADR-style: a summary line, then optional detail beneath it.

```markdown
### API input validation  {#api-validate-input}

Handlers MUST validate request bodies at the boundary.

Applies to: `src/routes/**`
Why: unvalidated bodies reached the DB in INC-142; zod schemas live in `src/schemas/`.
```

- **Heading anchor:** the stable ID. If it's absent, the build derives one from the heading and warns.
- **First sentence:** the summary rule. It has exactly one of MUST / MUST NOT / SHOULD / SHOULD NOT / MAY. If there is no keyword, it is treated as guidance and never cited.
- **`Applies to:`** is optional. It holds path globs used to filter rules per diff, and falls back to the file's path-scoped rule globs.
- **`Status: enforced`** is optional. The default is advisory.
- **Everything else** is the longer version. The reviewer reads it only when citing the rule.

### ADRs and decisions

If `docs/adr/` (or `docs/decisions/`) exists, the build reads each **accepted** ADR's Decision section and extracts its MUST/SHOULD sentences as rules, with the source set to the ADR file. Superseded or deprecated ADRs are skipped automatically. That gives teams that already write ADRs rules with no extra work. `.contextkit/product/decisions.md` entries are read the same way.

## Keeping standards current

Up-to-date standards are the real cost. Use what already exists:

- **`/doc`** (diff-driven): when a change touches code a rule's `Applies to:` points at, flag the rule for review.
- **`ck check`** flags rules whose `Applies to:` globs or referenced paths no longer match any file.
- **`/learn`** writes new rules in the source format, so the rule set grows from real corrections rather than an up-front writing effort.
- **`/ck tidy`** suggests demoting rules that are often dismissed, deleting rules that never fire, and moving lintable rules into linter config.

## Review design

Pipeline: **find → verify → rank → report**, the same shape as Claude Code's review pipeline (find in parallel, verify independently, dedupe and rank, post).

- **Find:** run per rule group or changed area. Use parallel subagents where the tool supports them, and do it inline otherwise.
- **Verify:** each candidate must quote the offending line and cite `rule-id` → `source#anchor`. A fresh-context verifier, which never sees the finder's reasoning, rejects any finding whose quote doesn't support the claim. This is the noise control, instead of self-reported confidence numbers.
- **Rank:** merge duplicates, then group the rest under three labels instead of numeric scores:
  - **Must fix:** a MUST rule broken by lines this diff added or changed.
  - **Should fix:** a SHOULD rule broken by lines this diff added or changed.
  - **Pre-existing:** a real violation in code the diff touches but didn't introduce. It is listed separately, never blocks, and is collapsed by default. Without this, legacy code buries every review.
- **Introduced vs pre-existing:** a violation on a `+` line inside a diff hunk is introduced. A violation elsewhere in a touched file is pre-existing. Moved code (a hunk that removes and re-adds the same lines) counts as pre-existing.
- **No citation means no finding.** General code-quality opinions are out of scope.
- **Blocking:** only `enforced` MUST violations introduced by the diff, and only with `--ci`. Locally, they produce a warning.
- **The review never approves.** It can flag or block, but it never stands in for human sign-off.
- **Dismissing a finding:** the user dismisses it with a reason. `/review` records it with `ck note "<rule-id>: <reason>" --category "Review Dismissals"`, and doesn't raise the same rule on the same lines again in this branch.

```
Standards review — 2 findings, 1 pre-existing (1 rejected in verification)

✗ Must fix    api-validate-input  enforced  src/routes/user.ts:42
  `const body = await req.json()` — no schema check. → standards/api.md#api-validate-input
△ Should fix  api-error-shape     advisory  src/routes/user.ts:58
  Returns `{ error }`, rule expects `{ code, message }`. → docs/adr/0007-error-shape.md
▸ Pre-existing (1) — collapsed
```

## Work

### Phase 1: `/review` without the build step (prove value)

- [ ] `commands/core/review.md` plus a registry entry. Update `lib/skills/retired.js` so the retired `review` isn't flagged as stale. Run `npm run build:plugin` and regenerate `.codex/skills/`.
- [ ] Reads the standards Markdown directly. Any directive sentence counts as a rule (MUST/SHOULD, or "must / never / always / use X / don't"), with its level inferred from the wording: must, never or always → Must fix, other imperatives → Should fix. Descriptive prose is never cited.
- [ ] Cites `file#heading` plus the quoted rule sentence. Runs find → verify → rank as designed above.
- [ ] Diff source: the branch vs its merge base with the default branch, or staged changes when given `--staged`.
- [ ] Dogfood on 2–3 repos (ContextKit itself plus two real projects), logging each finding as accepted or dismissed.

**Go / no-go for Phase 2:** under 20% dismissed, and at least one accepted finding a human reviewer wouldn't otherwise have caught. If dismissals run high because inferred rules are vague, Phase 2's strict format is the fix. If they run high for other reasons, rework verification before building more.

### Phase 2: the generated rule index

- [ ] `lib/utils/rules.js` parser for standards files, ADRs and `decisions.md`. `ck rules build` writes `.contextkit/rules.json`.
- [ ] Jest tests for the parser: anchors, derived IDs, keyword detection (including multiple or missing keywords), `Applies to:`, `Status:`, and ADR status filtering.
- [ ] `ck check` (`lib/commands/check.js`) adds a drift check (hash), duplicate-ID check, and dead-path check.
- [ ] `/review` reads `rules.json` first and filters by `Applies to:`.
- [ ] `/learn` and `/ck setup` write rules in the source format. `/ck update` offers to add anchors to existing rules (asks first).

### Phase 3: upkeep loop

- [ ] `/doc` flags rules affected by the diff.
- [ ] Dismissals logged per rule ID. `/ck tidy` acts on them.

### Phase 4 (optional): CI recipe, no runner

ContextKit ships no CI runner. `ck` has no model, and the 2.0 plan keeps the core focused on context, not workflow.

- [ ] `/review --ci` writes `.contextkit/review-result.json` (`{ blocking, findings[] }`) instead of an interactive report.
- [ ] Document a GitHub Actions recipe: run the skill through an existing agent CLI (for example `claude -p "/review --ci"`), then fail the job when `jq -e '.blocking' .contextkit/review-result.json` is true.

## Success checks

- Under 20% of shown findings are dismissed during dogfooding.
- The share of PRs with at least one accepted finding is tracked. Claude Code's team reported substantive comments on 16% of PRs before automated review and 54% after. A low share means the rules or the finder are weak. A high share with a high dismissal rate means noise.
- Every finding is traceable to a source line in a standards file or ADR.
- A repo with no directive rules gets "no rules to check", not invented findings.
- A typical PR (under 500 changed lines) is reviewed in under 3 minutes locally.
- `rules.json` is never edited by hand. `ck check` catches drift.

## Non-goals

- Hand-written JSON rule files.
- Numeric weights on rules or a compliance score.
- An RFC or approval workflow. Git review of the source files is the governance.
- General bug hunting or style review. That belongs to `/code-review` and linters.

## Open decisions

- Phase 1 rules: decided. Directive sentences count, with the level inferred from wording.
- CI: decided. A recipe with no ContextKit runner.
- Should `rules.json` be committed (reviewable, CI-ready) or gitignored and built on demand?
- ADR folder discovery: fixed paths (`docs/adr`, `docs/decisions`) or set in `config.yml`?
- Skill name: `/review` (reuses a retired name) vs `/check`.
- Sensitive paths: should standards support a `Review: human` marker on `Applies to:` globs (for example billing or CI workflows), so agents and `/review` say "needs a person" regardless of findings? This is context, not enforcement. Branch protection stays the actual gate.
