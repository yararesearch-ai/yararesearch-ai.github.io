---
title: Use Cases by Role
description: Flagship local AI workflows for developers, ML engineers, security teams, students, researchers, regulated industries, enterprises, product teams, field engineers, and ops teams.
section: Core Guide
order: 5
---

YARA AI Studio is built to serve real day-to-day workflows entirely on your own hardware - zero token bills, zero rate limits, and zero silent data egress. Below are the **10 flagship role-based use cases** powered by capabilities shipped inside Studio today.

## Headline Workflows

- **For Developers:** Run your coding agent locally - zero token limits, zero API bills, reversible edits.
- **For Learners & Teams:** The only local AI workspace that lets you run models AND learn how they work from first principles.
- **For Regulated Industries:** Private RAG, policy guardrails, red-teaming, and audit logs - running 100% on your own hardware.

## Use Cases by Role

| Role / Persona | Flagship Use Case ("Why YARA Studio Instead of Cloud AI?") | Studio Features That Power It |
| :--- | :--- | :--- |
| **Software Developers** | **Unlimited Local Coding Agent Backend** - plug Continue, Cursor, Cline, or terminal coding agents into `127.0.0.1` for Claude Code / Codex-style workflows with zero token bills, zero rate limits, and full repo privacy. | OpenAI/Anthropic-compatible API Server, MCP Server (`/mcp`), `mount://` folder mounts with non-Git **Transactional Undo Journal**, SHA-256 tool pinning. |
| **AI / ML Engineers** | **Pre-Ship Model Evaluation & Quant Lab** - compare models, quants (`Q4_K_M` vs `Q8_0`), and KV-cache profiles systematically on *your* hardware before committing a model to production. | Model Lab batch sweeps, custom eval datasets, `pass@k` / `pass^k`, `p99` jitter, **LLM-as-a-Judge**, Optimizer Fitness Score, Live Perplexity. |
| **Agent & Security Engineers** | **Offline Agent Red-Teaming & Policy Sandbox** - test prompt injection, secret leaks, tool-chain loops, and **Lethal Trifecta** risks locally before deploying any agent to users. | Agents & Safety Lab (`L0-L4` Autonomy Ladder, Rules/Skills/Personas, Guardrails, Lifecycle Hooks, Circuit Breaker, Red-Team suite, Snapshots). |
| **Students, Career-Switchers & Educators** | **Interactive Local AI Bootcamp (Zero Cloud Cost)** - learn Math, Deep Learning, Transformers, RAG, and Multimodal AI by dragging sliders, running labs, reading 15 papers, and earning shareable credentials. | Learn Module (`11` tracks, `78` lessons, `11` Interactive Labs, `32` inline mini-labs), `15` AI Research papers with visual mechanisms, `Local Tutor`, Custom Lesson Packs, **Hex-Node Achievements**. |
| **Researchers & Analysts** | **Private Deep-Literature & PDF Synthesis** - ingest sensitive drafts, internal studies, or 50-page PDFs and ask cited questions with zero risk of leaking unpublished work to training pipelines. | Air-gapped Local RAG + hybrid vector/lexical search + clickable inline citations, **Math/Paper Reader**, persistent SQLite Markdown notes, Custom Research Packs. |
| **Legal, Finance, Healthcare & Compliance** | **Privileged Document Triage & Audit-Ready AI** - review contracts, claims, SOPs, or clinical notes completely offline with strict licensing and full auditability. | Air-gapped Local RAG, **Enterprise Policy Profiles** (commercial-license checks, secret redaction), Audit Log, `14` built-in **Industry Playbooks**. |
| **Enterprise IT / Platform Teams** | **Standardized, Governed Local AI Packs** - package approved rules, skills, eval suites, and policies into one portable `.yara-pack` so every employee runs the same safe local setup. | `.yara-pack` import/export, Capability Snapshots, Enterprise Policy & Governance, YMARS verified model acquisition & checksums, API rate limiting. |
| **Product Managers, Founders & Writers** | **Offline Strategy, Spec & Content Co-Pilot** - draft PRDs, structured JSON specs, competitive analyses, or voice-dictated notes on flights and in confidential strategy sessions with zero subscription sprawl. | Chat + **Artifact Canvas**, Structured JSON Schema output, offline **Voice (STT/TTS)**, Saved Prompt Templates, Local RAG, zero account required. |
| **Edge / Field / OT Engineers** | **Zero-Internet Diagnostics & Vision Triage** - run diagnostics manuals, inspect equipment photos/schematics with local VLMs, and query SOPs inside hangars, factories, rigs, or air-gapped sites. | Hardware Safety Gate, Multimodal Vision (`--mmproj`), offline RAG manuals, **Learning Mode / Diagnostics** RAM telemetry. |
| **Support & Operations Teams (NOC / Helpdesk)** | **Fast Local Ticket & Incident Triage** - classify severity, extract structured JSON fields, and look up exact error codes from internal runbooks with low latency and zero data egress. | Hybrid lexical + vector RAG (preserves exact error codes like `HTTP_429`), **CDM / Classifier** support, Prompt Templates, Local API Gateway. |

## Related Guides

- [Core Features](/studio/docs/features)
- [Built-in Learn Module](/studio/docs/learn-module)
- [Industry Playbooks](/studio/docs/industry-playbooks)
- [Agents & Safety](/studio/docs/agents-and-safety)
- [MCP Server & IDE Integrations](/studio/docs/mcp-and-integrations)
