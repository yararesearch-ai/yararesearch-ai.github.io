---
title: Core Features
description: Overview of the main workspaces inside YARA Studio - from model discovery and local RAG chat to live evaluation in Model Lab.
section: Core Guide
order: 1
---

YARA Studio groups its workspaces into four sidebar sections: **Studio**, **Build & Eval**, **Learn**, and **System**.

## Discover & My Models

- **Hardware-Aware Recommendations:** Automatically sizes candidate models against your detected RAM, unified/GPU memory, and available disk space.
- **Model Assistant:** Offline assistant that recommends models from the catalog and your installed library based on what you want to do.
- **GGUF Inspection & Integrity:** Inspects model metadata, detects multi-part split GGUFs (`-00001-of-00004.gguf`), and verifies SHA-256 checksums.
- **External Providers:** Connect an existing Ollama instance, opt-in networked compute nodes, or OpenAI-compatible endpoints without moving weights.

## Chat & Playground

- **Private Local Chat:** Multi-turn conversations saved locally with streaming responses, token/second speed readouts, and a context-aware **Continue** button.
- **Air-Gapped RAG w/ Retrieval Rank Trace:** Index local documents into collections and retrieve relevant context completely offline — inspecting vector rank, lexical rank, and final hybrid score inside Chat's Sources drawer.
- **Persona, Guardrails, Feedback & Forking:** Select any Persona (Rules + Skills + Guardrails), inspect the live **Context X-Ray** bar and **Execution Trace** waterfall, rate turns (`👍/👎`) into Eval/SFT/DPO JSONL datasets, or **Fork** any assistant message to replay with a different setup.
- **Voice Dictation & TTS:** Local microphone dictation (macOS permissions requested only when used) and voice synthesis testing.
- **Playground:** Fine-grained controls including temperature, `top_p`, `repeat_penalty`, max tokens, custom system prompts, and **per-column A/B/C Persona comparison** with execution traces.

## Model Lab

Model Lab runs **live measurements** directly against your loaded local models:

1. **Standard Suites:** Real time-to-first-token (TTFT), tok/s, total duration, and latency percentiles (`p50`, `p90`, `p99`).
2. **Batch Matrix Sweep:** Compare multiple prompts or models side by side.
3. **LLM-as-a-Judge:** Structured rubric grading of candidate outputs.
4. **Live Perplexity:** Measures actual perplexity against a local GGUF file on disk (with automatic CPU fallback when needed). The 7-quant comparison table beneath it is clearly labeled as a theoretical estimate.
5. **Runtime Profile Benchmarking:** Compare performance settings (attention, cache quantization, context length, batch size, and memory loading) and automatically restore your original profile afterward.

## Tools, MCP & Workflows

- **1-Click MCP Registry:** Add and manage allowlisted external MCP servers supporting tools, resources, and prompt templates.
- **Approval-Gated Execution:** Every tool invocation stays behind explicit user approval.
- **Visual Agent Workflows:** Chain prompts, document search, and approved tools inside a repeatable local workflow runner — including 3 built-in multi-agent patterns (**Router**, **Planner → Worker → Critic**, and **Parallel Map-Reduce**).

## Agents & Safety Lab

See the dedicated [Agents & Safety Lab](/studio/docs/agents-and-safety) guide covering layered **Rules (`AGENTS.md`)**, progressive-disclosure **Skills (`SKILL.md`)**, **Personas**, **Guardrails**, **Agent Memory**, declarative **Lifecycle Hooks**, **Scoped Tool Permissions & Circuit Breakers**, **10-probe Red-Teaming**, **Snapshots & Diffs**, **Feedback → Eval/SFT/DPO Flywheel**, and portable **`.yara-pack`** bundles.

## Enterprise & Diagnostics

- **Policy Profiles:** Export and import governance policies, license compliance checks, and scrollable audit logs with pinned headers.
- **Runtime Inventory:** View detected local, external, and optional inference engines.
- **Compute Node Monitor:** Opt-in health checks for user-configured external `/v1/models` endpoints with bounded timeouts and zero automatic network scanning.
