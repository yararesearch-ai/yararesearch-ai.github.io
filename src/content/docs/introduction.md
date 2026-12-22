---
title: Introduction
description: What YARA Local AI Studio is, its core principles, and what stays private on your device.
section: Getting Started
order: 1
badge: v1.0.0
---

**YARA Local AI Studio** is a desktop application and local AI workspace for discovering, downloading, running, evaluating, and serving open-weights language models directly on your own hardware.

## Core Principles

- **Local-First & Offline-Ready:** Once models are downloaded, chat, document search (RAG), evaluation, benchmarking, and local API serving work completely offline.
- **Built-In Reliability:** Inference runs separately from the workspace interface so a model error or out-of-memory event never crashes your app or corrupts your chat history.
- **Ready Out of the Box:** macOS installers include everything needed to run local GGUF models immediately—no Homebrew or command-line setup required.
- **Private by Default:** Your local API server listens on `127.0.0.1:12345` only and never exposes your machine to the network unless you explicitly opt in.
- **Zero Silent Telemetry:** Prompts, generated responses, documents, and hardware details never leave your computer.

## What You Can Do

| Workspace | Purpose |
| :--- | :--- |
| **Discover & My Models** | Find models sized to your hardware, inspect GGUF files, and connect existing local or external providers |
| **Chat & Playground** | Run private conversations, search local documents (RAG), test voice dictation, and tune generation settings |
| **Model Lab** | Benchmark speed, run side-by-side sweeps, score outputs with LLM-as-a-Judge, and measure live perplexity |
| **Tools & MCP** | Connect allowlisted external tools with explicit user approval and build repeatable workflows |
| **API Server** | Serve OpenAI, Anthropic, Embeddings, Rerank, and MCP endpoints locally for your apps and editors |
| **Learn** | Explore interactive offline tracks, parameter labs, concept cards, and troubleshooting challenges |

## Next Steps

- Continue to [Installation](/studio/docs/installation) to set up YARA AI Studio on macOS.
- Explore every workspace in [Core Features](/studio/docs/features).
- Connect editors and scripts using the [API Reference](/studio/docs/api-reference) and [SDKs](/studio/docs/sdks).
