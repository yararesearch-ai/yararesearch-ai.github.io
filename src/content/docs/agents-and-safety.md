---
title: Agents & Safety Lab
description: Configure Rules, progressive-disclosure Skills, Personas, Guardrails, Memory, Hooks, Scoped Permissions, 14-probe Red-Teaming, Security Composition Radar, Crash-Proof Workflows, Autonomy Levels, and .yara-pack bundles - 100% locally.
section: Core Guide
order: 3
---

YARA Studio's **Agents & Safety** workspace turns local inference into a hands-on AI engineering control plane. Every primitive runs **100% offline**, persists in local SQLite, and plugs directly into **Chat**, **Playground**, **MCP Tools**, **Context X-Ray**, and **Execution Traces**.

## Wave A: Rules, Skills, Personas, Guardrails & Observability

- **Rules (`AGENTS.md` interop):** Layer persistent Markdown instructions deterministically across `Global -> Workspace -> Persona -> Thread`. Duplicate or conflicting rules are flagged automatically, and enabled rules export cleanly to `AGENTS.md`.
- **Skills (`SKILL.md` progressive disclosure):** Bundle reusable instructions with YAML frontmatter. Switch any skill between **On-Demand** (~35-token summary index loaded only when matched or pinned), **Always On**, and **Manual Only** - and watch the exact token impact live in **Context X-Ray**.
- **Personas:** Combine a system preamble, Rules, Skills, Guardrails, Autonomy Level (`L0-L4`), and sampling defaults into reusable profiles. Pick any Persona inside **Chat**, or assign different Personas to **Column A / B / C** in **Playground**.
- **Guardrails (Input, RAG, Tool Output & Output):** Pure-Rust deterministic checks supporting `Allow`, `Warn`, `Redact`, and `Block` actions across PII (email/phone/SSN), API secret patterns, direct & indirect prompt-injection heuristics, blocked keywords, bounded pattern matching, max length, JSON validity, and RAG citation checks. Includes a **Live Dry-Run Tester**. Raw matched secrets are never stored in findings or traces.
- **Context Window X-Ray & Execution Traces:** Expand the stacked token bar in **Chat** or **Agents & Safety** to inspect every contributing segment (`System`, `Rules`, `Agent Memory`, `Skill Index`, `Loaded Skills`, `RAG Context`, `Tool Schemas`, `Chat History`, `User Prompt`, `Output Reserve`). Open the **Trace** waterfall drawer to compare estimated vs. actual prompt tokens, inspect per-span latencies, and export standard **OTLP/JSON** traces.

> **Honesty Note:** Built-in PII, API secret, and prompt-injection detectors are deterministic defense-in-depth heuristics designed to reduce risk and teach patterns - they are not infallible security guarantees.

## Wave B: Memory, Hooks, Permissions, Circuit Breakers & Red-Teaming

- **Agent Memory (vs. Document RAG):** Store editable facts, preferences, and decisions (`Global`, `Workspace`, or `Persona` scope) with **Pin** and optional TTL expiry. Matching memories are recalled automatically into prompts, counted in **Context X-Ray**, and logged as `MemoryRecall` spans.
- **Declarative Lifecycle Hooks:** Wrap probabilistic LLM calls in deterministic, zero-shell checks at `pre_prompt`, `post_retrieval`, `pre_tool_call`, `post_tool_call`, `post_response`, and `on_error` (`trim_whitespace`, `strip_html_tags`, `append_disclaimer`, `enforce_max_chars`, `block_if_contains`).
- **Scoped Tool Permissions & Circuit Breakers:** Enforce least-privilege MCP rules in strict order (`Path Traversal Block -> Deny -> Ask Approval -> Allow Read`) inside `AppCore::execute_mcp_tool`, paired with editable **Circuit Breaker Budgets** (`max_tool_calls` and repeated identical-call loop blocking) enforced live in **Chat**.
- **Adversarial Red-Team Suite (14 Offline Probes):** Run 14 curated attack probes (including direct/indirect injection, role-tag spoofing, prompt extraction, API/GitHub token leaks, PII exposure, destructive SQL drop, path traversal, DAN jailbreak, and Wave D tool-poisoning/exfiltration checks) against your active Guardrails, Hooks, and Permissions to track your **Defense Score (0-100)**.
- **RAG Retrieval Rank Trace:** Every retrieved passage inside Chat's **Sources** drawer displays its hybrid score alongside independent **vector rank**, **lexical rank**, and final **reranked position** (supporting both **Weighted 70/30** and **RRF `k=60`**).

## Wave C: Iteration, Multi-Agent Patterns & Portable `.yara-pack` Bundles

- **Auto-Snapshots, Line Diff & 1-Click Restore:** Every save to a **Rule**, **Skill**, **Persona**, **Guardrail Policy**, or **Hook** captures an immutable local snapshot (capped at 200). Compare any two versions with a color-coded LCS diff and restore in one click.
- **Feedback -> Eval / SFT / DPO JSONL Flywheel:** Rate any assistant message in **Chat**, add failure tags and corrected responses inside **Packs & History**, and export directly to **Eval JSONL** (Model Lab / `yara-eval` CLI), **SFT JSONL** (LoRA fine-tuning), or **DPO JSONL** preference pairs.
- **Conversation Forking:** Click **Fork** on any assistant turn in **Chat** to branch the SQLite conversation up to that message - then switch Persona, Rules, or Model without losing the original thread.
- **Portable `.yara-pack` Bundles:** Export or import your complete local lab (Rules, Skills, Personas, Guardrails, Memory, Hooks, and Tool Permissions) as a single 2 MB-bounded offline JSON archive (`yara-agent-pack` v1). Community `.yara-pack` bundles are unsigned local JSON - only import packs from sources you trust.

## Wave D: Security Radar, Crash-Proof Workflows, Reliability & Context Hygiene

- **Composition Radar & Tool Pinning:** Detects dangerous **Lethal Trifecta** combinations (untrusted input + sensitive data + external action) and pins MCP tool descriptions/schemas with SHA-256 hashes to block silent rug-pull edits.
- **Crash-Proof SQLite Workflows:** Per-step SQLite checkpoints, **Resume** / **Delete** controls, deterministic `Verify` nodes, bounded retries (`0-3`), idempotency caching, and the built-in **`Dual-LLM Quarantine`** workflow template (alongside **Router**, **Planner -> Worker -> Critic**, and **Parallel Map-Reduce**).
- **Reliability & Calibration Evals:** Measure unbiased `pass@k` and consistency `pass^k` across 3-30 live trials, calibrate LLM-as-a-Judge agreement (P/R/F1 and Cohen's kappa) against Wave C feedback, and gate CI builds with the zero-dependency **`yara-eval`** CLI binary.
- **Context Hygiene:** Live **Memory Write Gate** (`Accept | Flag | Reject`) against prompt poisoning and secrets, extractive/LLM **Compress History**, KV prefix cache-break markers, and **RRF (`k=60`)** hybrid retrieval ranking.

## Wave E: Autonomy Ladder, Dynamic Tools, Reducers & Gateway Parity

- **Autonomy Ladder (`L0-L4`) & Plans-as-Data:** Assign explicit per-Persona autonomy levels and validate multi-step execution plans before running tools.
- **Dynamic MCP Tool Loading & Schema Linter:** Load only the top matching tools per prompt (showing exact token savings %) and catch vague/overlapping tool schemas.
- **Workflow Reducers & Handoff Cost Telemetry:** Add `Reduce / Vote` nodes (`concat | dedupe | majority_vote | longest`), inspect `parallel_waves`, and measure `handoff_overhead_tokens`.
- **Retry Stacking Analyzer & OTLP Export:** Analyze cascading retry storms (`RetryStackAnalyzer`) and copy standard OpenTelemetry **OTLP/JSON** payloads directly from any Execution Trace.
- **Gateway Parity:** Native `x-yara-fallback-models` fallback cascade and streaming Anthropic `tool_use` SSE deltas on `POST /v1/messages` and `POST /v1/chat/completions`.

## Open-Core Principle

Core Rules, Skills, Personas, Guardrails, PII redaction, Memory, Hooks, Permissions, Red-Teaming, Context X-Ray, Execution Traces, Snapshots, Feedback Flywheel, and local `.yara-pack` export remain permanently free in **Community Core (Apache 2.0)** - never behind a paywall.
