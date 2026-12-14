import fs from "node:fs"
import path from "node:path"
import { marked } from "marked"

export type GuideTopic = "AGENTS.md" | "Rules" | "Workflow" | "Quality Gates"

export interface Guide {
  slug: string
  /** <title> without the "| ContextKit" suffix (the layout template adds it). */
  title: string
  /** Meta description: the answer in ~150 characters. */
  description: string
  /** The question, in the searcher's words. */
  h1: string
  /** ISO dates. `updated` also feeds the sitemap's lastModified. */
  published: string
  updated: string
  topic: GuideTopic
  /** Slugs of other guides, shown under "Related guides". */
  related: string[]
  /** The docs page this guide leans on most. */
  docs: { href: string; label: string }
}

/**
 * Every guide published under /guides. Each body lives in
 * `content/guides/<slug>.md`. One search question per guide: answer first,
 * the way without ContextKit, then the ContextKit way, limitations, FAQ, sources.
 */
export const GUIDES: Guide[] = [
  {
    slug: "agents-md-vs-claude-md",
    title: "AGENTS.md vs CLAUDE.md: Use One File for Claude Code, Codex, and Cursor",
    description:
      "Claude Code reads CLAUDE.md; Codex, Cursor, and Copilot read AGENTS.md. Keep one file by putting your rules in AGENTS.md and importing it from CLAUDE.md.",
    h1: "AGENTS.md vs CLAUDE.md: which one do you need?",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "AGENTS.md",
    related: ["share-ai-coding-rules-claude-cursor-copilot", "how-to-write-agents-md"],
    docs: { href: "/docs/how-context-works", label: "How context works" },
  },
  {
    slug: "how-to-write-agents-md",
    title: "How to Write a Good AGENTS.md (With a Template)",
    description:
      "A good AGENTS.md is short: what the project is, exact commands, the rules an agent would otherwise break, and where to read more. Template and checklist inside.",
    h1: "How to write a good AGENTS.md",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "AGENTS.md",
    related: ["keep-claude-md-agents-md-short", "agents-md-vs-claude-md"],
    docs: { href: "/docs/project-structure", label: "Project structure" },
  },
  {
    slug: "share-ai-coding-rules-claude-cursor-copilot",
    title: "How to Share One Set of AI Coding Rules Across Claude Code, Cursor, and Copilot",
    description:
      "Teams on different AI tools drift apart. Keep one AGENTS.md as the source and point CLAUDE.md, GEMINI.md, Copilot, and Windsurf files at it.",
    h1: "How to share one set of AI coding rules across Claude Code, Cursor, and Copilot",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "AGENTS.md",
    related: ["agents-md-vs-claude-md", "path-scoped-ai-coding-rules"],
    docs: { href: "/docs/platform-examples", label: "Platform examples" },
  },
  {
    slug: "path-scoped-ai-coding-rules",
    title: "How to Load AI Coding Rules Only for Matching Files (paths, globs, applyTo)",
    description:
      "Load testing rules only when the agent touches tests: Claude Code `paths:`, Cursor `globs:`, and Copilot `applyTo:`, and how to keep all three in sync.",
    h1: "How to load AI coding rules only for the files they apply to",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "Rules",
    related: ["keep-claude-md-agents-md-short", "share-ai-coding-rules-claude-cursor-copilot"],
    docs: { href: "/docs/how-context-works", label: "How context works" },
  },
  {
    slug: "keep-claude-md-agents-md-short",
    title: "How Long Should CLAUDE.md or AGENTS.md Be? Keeping Always-Loaded Context Small",
    description:
      "Every line in CLAUDE.md or AGENTS.md loads in every session. Keep the always-loaded part to a short index and move topic detail into path-scoped rules.",
    h1: "How long should CLAUDE.md or AGENTS.md be?",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "Rules",
    related: ["path-scoped-ai-coding-rules", "how-to-write-agents-md"],
    docs: { href: "/docs/slash-commands", label: "Slash commands (/ck tidy)" },
  },
  {
    slug: "stop-ai-agent-repeating-mistakes",
    title: "How to Stop an AI Coding Agent From Repeating the Same Mistake",
    description:
      "Corrections in chat are forgotten next session. Turn each correction into one rule in the file the agent reads for that area, and log it.",
    h1: "How to stop an AI coding agent from repeating the same mistake",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "Workflow",
    related: ["how-to-write-agents-md", "keep-claude-md-agents-md-short"],
    docs: { href: "/docs/slash-commands", label: "Slash commands (/learn)" },
  },
  {
    slug: "make-ai-agent-run-tests-before-push",
    title: "How to Make AI Coding Agents Run Lint and Tests Before They Push",
    description:
      "Instructions alone don't guarantee an agent runs your checks. A pre-push git hook does: it blocks the push until lint, types, and tests pass.",
    h1: "How to make AI coding agents run lint and tests before they push",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "Quality Gates",
    related: ["stop-ai-agent-repeating-mistakes", "keep-ai-agent-on-track-long-task"],
    docs: { href: "/docs/quality-gates", label: "Quality gates" },
  },
  {
    slug: "keep-ai-agent-on-track-long-task",
    title: "How to Keep an AI Coding Agent on Track During a Long Task",
    description:
      "Long agent sessions drift after compaction. Write a one-page goal file with checkable outcomes, have the agent re-read it, and review each outcome in a fresh context.",
    h1: "How to keep an AI coding agent on track during a long task",
    published: "2026-12-15",
    updated: "2026-12-15",
    topic: "Workflow",
    related: ["make-ai-agent-run-tests-before-push", "stop-ai-agent-repeating-mistakes"],
    docs: { href: "/docs/goal", label: "/goal" },
  },
]

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug)
}

export function getGuideHtml(slug: string): string {
  const file = path.join(process.cwd(), "content", "guides", `${slug}.md`)
  return marked.parse(fs.readFileSync(file, "utf-8"), { async: false })
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}
