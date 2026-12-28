---
title: Built-in Learn Module
description: Our core differentiator - learn AI and LLMs by doing through interactive offline labs, structured tracks, AI research papers, Hex-Node achievements, industry playbooks, debug challenges, and custom lesson packs.
section: Core Guide
order: 2
---

Unlike passive online documentation, the **Learn** module is the heart of YARA Studio's vision: **learn AI and LLMs by doing**, directly inside the same local workspace where you run real models. Every concept connects to hands-on experimentation, live hardware awareness, and zero cloud calls.

## What's Included

- **Interactive Labs (8 Hands-On Sandboxes):** Explore tokenization (instant live chip hover ID readout, Indic & multilingual token tax, compounding errors `p^n`, retry stacking, local vs. cloud cost, and precision/recall/F1), sampling parameters, hardware memory and quantization math, self-attention and KV cache, hybrid RAG chunking, adaptation strategy trade-offs, speculative decoding speedups, and Matryoshka vector truncation. The **Next-Token Sampling Simulator** lets you toggle between **Synthetic Simulation** (instant preset logits) and **Live Model** mode (real next-token predictions and top-8 probabilities from your loaded model).
- **Context-Aware Studio Handoff:** Every lab's action button carries your live lab context directly into the right screen - sending your tokenizer text or sampling sliders straight into **Playground**, enabling hardware-fit filtering in **Discover**, opening the **Knowledge Base (RAG)** pane in **Chat**, jumping directly to **Runtime Profiles** in **Settings**, or opening the **cURL (Embeddings)** snippet in **API Server**.
- **Learning Tracks (8 Tracks, 47 Lessons):** Focused core tracks covering LLM foundations (9 lessons including embeddings, RoPE, training pipeline, MoE vs. dense, and prefill vs. decode), running models locally, prompting and control, RAG and embeddings, evaluation and safety, agents/MCP/local APIs, **Agents & Safety Lab** (Waves A-E covering Rules, Skills, Personas, Guardrails, Memory, Hooks, Red-Teaming, Snapshots, Eval/SFT/DPO Flywheel, `.yara-pack`, Autonomy L0-L4, Dynamic MCP Tools, and CI evals), and Industry Playbooks - with persistent quizzes, `Passed` badges, auto-resume, copyable snippets, and 1-click **Try Preset in Playground** handoff.
- **Offline Research Module & Achievements:** Explore [15 curated AI research papers and YARA Hex-Node Achievements](/studio/docs/research-and-achievements) directly in the **Learn** sidebar group, fully accessible even in **Learning Mode Only** on low-RAM devices.
- **Industry Playbooks:** A dedicated **Industry** tab for all [14 built-in sector playbooks](/studio/docs/industry-playbooks) and your imported team lesson packs, keeping core LLM learning clean and domain playbooks easy to find.
- **Quickstart Recipes (7 Guided Walkthroughs):** Step-by-step guides covering common local AI, RAG, evaluation, agent safety, and headless CI workflows.
- **Concept Atlas (69 Terms):** Searchable, bookmarkable glossary of local AI concepts - including Capability-Scoped Mounts (`mount://`), Non-Git Transactional Undo Journal, MCP Stdio vs. SSE Transport, Device Safety Gate, Memory Safety & Headroom Guard, Automatic Loopback Worker Auth, Rules & Precedence, Progressive Disclosure Skills, Indirect Prompt Injection, Lethal Trifecta, Autonomy Ladder, Intent-Shaped Tools, Agent vs. Workflow, Memory Write Gate, Retry Stacking, Scale-Down Research Labs, and YARA Hex-Node Achievements - with TL;DR explanations, analogies, formulas, and direct links to the matching Studio workspace.
- **Debug Challenges (24 Troubleshooting Puzzles):** Practical scenarios auto-filtered to your host RAM, including **Context X-Ray Skills** overflow and **Memory Headroom Guard** puzzles.
- **Local Tutor Panel:** Ask follow-up questions inside any lesson using your currently loaded local model - grounded in the active lesson context, with formatted code blocks matching Chat and zero cloud calls.

## Custom Lesson Packs

Teams and educators can import custom **JSON** or **Markdown** lesson packs (drag and drop or pick a file with automatic format detection, up to 512 KB and 100 lessons per pack) directly into the **Industry** tab via the **Import Pack** modal.

- Progress and custom packs are saved locally in SQLite on your device.
- Export or reset your progress anytime with zero external sync or telemetry.
