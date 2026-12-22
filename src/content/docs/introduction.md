---
title: Introduction
description: Learn AI and LLMs by doing, privately on your own hardware. What YARA Studio is, why it is different, and what stays on your device.
section: Getting Started
order: 1
badge: v1.0.0
---

**YARA Studio** is a local-first AI workspace built around two connected goals: **running open-weights language models privately on your own hardware** and **helping you learn AI and LLMs by doing**.

Many tools let you download models, chat locally, or start an OpenAI-compatible server. What makes YARA Studio different is that the runtime itself is an **interactive, offline learning lab** - letting you inspect real token probabilities, test quantization and memory math, experiment with RAG chunking, debug realistic failure modes, and carry what you learn straight into live workloads.

## Core Principles

- **Learn AI & LLMs by Doing:** Go beyond passive docs or black-box chat. Explore interactive labs (live next-token sampling, tokenization, attention & KV cache, quantization math, RAG chunking, and Matryoshka vectors), structured learning tracks, industry playbooks, and real debugging challenges directly inside the studio - and carry live lab settings straight into Playground, Chat, Discover, and Settings.
- **Local-First & Offline-Ready:** Once models are downloaded, learning labs, chat, document search (RAG), evaluation, benchmarking, and local API serving work completely offline.
- **Built-In Reliability:** Inference runs separately from the workspace interface so a model error or out-of-memory event never crashes your app or corrupts your chat history.
- **Ready Out of the Box:** macOS installers include everything needed to run local GGUF models immediately - no Homebrew or command-line setup required.
- **Private by Default:** Your local API server listens on `127.0.0.1:12345` only and never exposes your machine to the network unless you explicitly opt in.
- **Zero Silent Telemetry:** Prompts, generated responses, documents, and hardware details never leave your computer.

## What You Can Do

| Workspace | Purpose |
| :--- | :--- |
| **Learn (Core USP)** | Learn AI and LLMs by doing with interactive offline labs (including live model next-token sampling), structured tracks, [14 industry playbooks](/studio/docs/industry-playbooks), concept atlas, and debugging challenges |
| **Discover & My Models** | Find models sized to your hardware, inspect GGUF files, and connect existing local or external providers |
| **Chat & Playground** | Run private conversations, search local documents (RAG), test voice dictation, and tune generation settings |
| **Model Lab** | Benchmark speed, run side-by-side sweeps, score outputs with LLM-as-a-Judge, and measure live perplexity |
| **Tools & MCP** | Connect allowlisted external tools with explicit user approval and build repeatable workflows |
| **API Server** | Serve OpenAI, Anthropic, Embeddings, Rerank, and MCP endpoints locally for your apps and editors |

## Next Steps

- Continue to [Installation](/studio/docs/installation) to set up YARA Studio on macOS.
- Dive into our signature [Built-in Learn Module](/studio/docs/learn-module) to see how hands-on learning works inside the app.
- Explore how local AI applies to real sectors in [Industry Playbooks](/studio/docs/industry-playbooks).
- Explore every workspace in [Core Features](/studio/docs/features).
- Connect editors and scripts using the [API Reference](/studio/docs/api-reference) and [SDKs](/studio/docs/sdks).
