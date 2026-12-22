---
title: Industry Playbooks
description: How YARA Research extended YARA Studio with 14 domain-specific playbooks so professionals can see exactly how local AI works in their industry.
section: Core Guide
order: 3
---

Most AI tools focus only on model mechanics - downloads, quantization, and chat. For professionals outside machine learning, the hardest question is simpler: **how is AI actually used safely and practically inside my industry?**

**YARA Research extended YARA Studio with a dedicated Industry tab** so engineers, analysts, clinicians, legal teams, educators, and operators can learn local AI through concrete, real-world workflows - with zero-egress architectures, evaluation checks, and ready-to-run patterns instead of abstract hype.

## 14 Built-In Industry Playbooks

Every playbook lives offline inside **Learn -> Industry**, alongside hands-on labs and customizable team packs:

| Industry | Real-World Local AI Focus |
| :--- | :--- |
| **BFSI** | Policy QA, claims triage, audit-ready zero-egress RAG, JSON schemas, and SIEM logs |
| **Healthcare** | Air-gapped clinical note structuring, offline voice STT/TTS, and hallucination confidence checks |
| **Life Sciences & Pharma** | Two-stage SOP and literature search (Hybrid RAG + Rerank) and reproducible CSV/JSONL evaluation suites |
| **Telecom** | NOC alarm triage, exact error-code retrieval, OSS/BSS ticket routing, and conditional DAG workflows |
| **Automotive & Manufacturing** | Offline shop-floor edge diagnostics, compact quantized models, and `--mmproj` diagram inspection |
| **Retail & CPG** | Private catalog normalization, structured attribute extraction, SKU search, and batch sweeps |
| **Enterprise ERP & Public Sector** | Clean-core Salesforce, ServiceNow, and SAP suites with least-privilege MCP controls |
| **Legal & Professional Services** | Privileged NDA/MSA contract review, clause extraction, citation verification, and auditability |
| **Energy, Utilities & Oil/Gas** | Air-gapped OT field manuals, `--mmproj` gauge checks, and SHA-256 weight verification |
| **Aerospace, Defense & Maritime** | Strictly offline hangar and fleet AI, split-free storage, and reproducible audit compliance |
| **Logistics & Supply Chain** | Structured bill-of-lading (BOL) parsing, exact HS-code hybrid RAG, and high-volume batch runs |
| **Media, Publishing & Localization** | Keeping unreleased scripts private while adapting house style via `--lora-scaled` and local voice |
| **Education & Research** | Offline campus labs, custom lesson packs, and the grounded Local Tutor with zero student data leaving the machine |
| **Semiconductors & High-Tech** | IP-protected RTL and build-log triage with high draft-acceptance speculative decoding |

## Build Your Own Internal Playbooks

Organizations and educators are not limited to the 14 built-in sectors. Inside **Learn -> Industry -> Import Pack**, you can **clone any built-in sector template** or **drag and drop custom `.json` or `.md` packs** (auto-detected format) to share onboarding playbooks, domain checklists, quizzes, and reference architectures offline with your team.

## Related Guides

- Start with the [Introduction](/studio/docs) to see YARA Studio's core principles.
- Explore the hands-on labs in the [Built-in Learn Module](/studio/docs/learn-module).
- Review security and offline controls in [Troubleshooting & Security](/studio/docs/troubleshooting).
