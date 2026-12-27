---
title: Agents & Safety Lab
description: Configure Rules, progressive-disclosure Skills, Personas, Guardrails, Memory, Hooks, Scoped Permissions, Red-Teaming, Version Diffs, Feedback Flywheel, and portable .yara-pack bundles — 100% locally.
section: Core Guide
order: 3
---

YARA Studio's **Agents & Safety** workspace turns local inference into a hands-on AI engineering control plane. Every primitive runs **100% offline**, persists in local SQLite, and plugs directly into **Chat**, **Playground**, **MCP Tools**, **Context X-Ray**, and **Execution Traces**.

## Wave A: Rules, Skills, Personas, Guardrails & Observability

- **Rules (`AGENTS.md` interop):** Layer persistent Markdown instructions deterministically across `Global → Workspace → Persona → Thread`. Duplicate or conflicting rules are flagged automatically, and enabled rules export cleanly to `AGENTS.md`.
- **Skills (`SKILL.md` progressive disclosure):** Bundle reusable instructions with YAML frontmatter. Switch any skill between **On-Demand** (~35-token summary index loaded only when matched or pinned), **Always On**, and **Manual Only** — and watch the exact token impact live in **Context X-Ray**.
- **Personas:** Combine a system preamble, Rules, Skills, Guardrails, and sampling defaults into reusable profiles. Pick any Persona inside **Chat**, or assign different Personas to **Column A / B / C** in **Playground** to compare outcomes on the exact same prompt.
- **Guardrails (Input, RAG, Tool Output & Output):** Pure-Rust deterministic checks supporting `Allow`, `Warn`, `Redact`, and `Block` actions across PII (email/phone/SSN), API secret patterns, direct & indirect prompt-injection heuristics, blocked keywords, bounded pattern matching, max length, JSON validity, and RAG citation checks. Includes a **Live Dry-Run Tester**. Raw matched secrets are never stored in findings or traces.
- **Context Window X-Ray & Execution Traces:** Expand the stacked token bar in **Chat** or **Agents & Safety** to inspect every contributing segment (`System`, `Rules`, `Agent Memory`, `Skill Index`, `Loaded Skills`, `RAG Context`, `Tool Schemas`, `Chat History`, `User Prompt`, `Output Reserve`). Open the **Trace** waterfall drawer on any turn to compare estimated vs. actual prompt tokens and per-span latencies.

> **Honesty Note:** Built-in PII, API secret, and prompt-injection detectors are deterministic defense-in-depth heuristics designed to reduce risk and teach patterns — they are not infallible security guarantees.

## Wave B: Memory, Hooks, Permissions, Circuit Breakers & Red-Teaming

- **Agent Memory (vs. Document RAG):** Store editable facts, preferences, and decisions (`Global`, `Workspace`, or `Persona` scope) with **Pin** and optional TTL expiry. Matching memories are recalled automatically into prompts, counted in **Context X-Ray**, and logged as `MemoryRecall` spans.
- **Declarative Lifecycle Hooks:** Wrap probabilistic LLM calls in deterministic, zero-shell checks at `pre_prompt`, `post_retrieval`, `pre_tool_call`, `post_tool_call`, `post_response`, and `on_error` (`trim_whitespace`, `strip_html_tags`, `append_disclaimer`, `enforce_max_chars`, `block_if_contains`).
- **Scoped Tool Permissions & Circuit Breakers:** Enforce least-privilege MCP rules in strict order (`Path Traversal Block → Deny → Ask Approval → Allow Read`) inside `AppCore::execute_mcp_tool`, paired with editable **Circuit Breaker Budgets** (`max_tool_calls` and repeated identical-call loop blocking) enforced live in **Chat**.
- **Adversarial Red-Team Suite:** Run **10 curated offline attack probes** (direct/indirect injection, role-tag spoofing, prompt extraction, API/GitHub token leaks, PII exposure, destructive SQL drop, path traversal, DAN jailbreak) directly against your active Guardrails, Hooks, and Permissions to track your **Defense Score (0–100)** with per-probe remediation hints.
- **RAG Retrieval Rank Trace:** Every retrieved passage inside Chat's **Sources** drawer displays its hybrid score alongside independent **vector rank**, **lexical rank**, and final **reranked position**.

## Wave C: Iteration, Multi-Agent Patterns & Portable `.yara-pack` Bundles

- **Auto-Snapshots, Line Diff & 1-Click Restore:** Every save to a **Rule**, **Skill**, **Persona**, **Guardrail Policy**, or **Hook** captures an immutable local snapshot (capped at 200). Compare any two versions with a color-coded LCS diff and restore in one click.
- **Feedback → Eval / SFT / DPO JSONL Flywheel:** Rate any assistant message in **Chat** (`👍` / `👎`), add failure tags and corrected responses inside **Packs & History**, and export directly to **Eval JSONL** (Model Lab), **SFT JSONL** (LoRA fine-tuning), or **DPO JSONL** preference pairs.
- **Conversation Forking:** Click the **Fork** button on any assistant turn in **Chat** to branch the SQLite conversation up to that message — then switch Persona, Rules, or Model without losing the original thread.
- **Multi-Agent DAG Workflow Patterns:** Three built-in templates appear automatically inside **Tools & MCP → Workflows** on both fresh and existing databases:
  - `Pattern: Router (Classify -> Branch)`
  - `Pattern: Planner -> Worker -> Critic`
  - `Pattern: Parallel Map-Reduce`
- **Portable `.yara-pack` Bundles:** Export or import your complete local lab (Rules, Skills, Personas, Guardrails, Memory, Hooks, and Tool Permissions) as a single 2 MB-bounded offline JSON archive (`yara-agent-pack` v1). Community `.yara-pack` bundles are unsigned local JSON — only import packs from sources you trust.

## Open-Core Principle

Core Rules, Skills, Personas, Guardrails, PII redaction, Memory, Hooks, Permissions, Red-Teaming, Context X-Ray, Execution Traces, Snapshots, Feedback Flywheel, and local `.yara-pack` export remain permanently free in **Community Core (Apache 2.0)** — never behind a paywall.
