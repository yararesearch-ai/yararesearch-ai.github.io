---
title: Core Features
description: Overview of the main workspaces inside YARA Studio - from hardware-safe startup and local RAG chat to live evaluation, AI Research, and Hex-Node achievements.
section: Core Guide
order: 1
---

YARA Studio groups its workspaces into four sidebar sections: **Studio**, **Build & Eval**, **Learn**, and **System**. Top-bar **Back / Forward** history buttons (`Cmd/Ctrl + [` and `Cmd/Ctrl + ]`) let you step smoothly across screens after jumping between labs, help chips, and workspaces, and an interactive **Studio Tour** helps first-time users explore key controls.

## Device Safety Gate & Learning Mode Only

Before loading or downloading models, Studio evaluates your machine 100% locally across 4 protective tiers:

- **Ready:** Full Studio access with continuous live RAM monitoring before every model load.
- **Lightweight Only (6-10 GB RAM):** Guides you toward compact 1B-2B quantized models and blocks oversized loads that would freeze your OS.
- **Temporarily Busy:** Pauses model loading when capable hardware is low on live free RAM (`< 2.5 GiB` or critical pressure) so your open apps stay safe.
- **Unsupported (`< 6 GB RAM`, `< 2 cores`, `32-bit OS`, or `< 6 GB free disk`):** Displays a calm, frosted-glass **Device Safety Check** modal with plain-English checks, **Check Again** timestamped status feedback, **Close Studio**, and **Open Learning Mode Only** (pauses local AI while keeping **Learn**, **AI Research**, **Achievements**, **AI Glossary**, **Settings**, and **Diagnostics** open).

If the OS memory probe cannot be verified, Studio warns gently instead of falsely locking you out.

## Discover & My Models

- **Hardware-Aware Recommendations:** Automatically sizes candidate models against your detected RAM, unified/GPU memory, and available disk space.
- **Model Assistant:** Offline assistant with a progressive 4-step local analysis strip, calm word-burst reveal (**Skip** + `prefers-reduced-motion`), and staggered candidate cards recommending models from the catalog and your installed library.
- **GGUF Inspection & Integrity:** Inspects model metadata, detects multi-part split GGUFs (`-00001-of-00004.gguf`), and verifies fail-closed SHA-256 checksums.
- **External Providers:** Connect an existing Ollama instance, opt-in networked compute nodes, or OpenAI-compatible endpoints without moving weights.

## Chat & Playground

- **Private Local Chat:** Multi-turn conversations saved locally in SQLite with streaming responses, token/second speed readouts, automatic internal loopback worker authentication (zero user API keys required for local models), and a context-aware **Continue** button.
- **Right-Side Knowledge Base & Workspace Folders Panes:** Open **Local RAG & Knowledge Base** as a slide-over right-side pane (matching **Trace** and **Sources**) with `Documents`, `Collections`, `Test Search`, **Weighted 70/30** vs. **RRF (`k=60`)** ranking, and retrieval rank trace. Open **Folders** to attach capability-scoped local folders (`mount://<id>/<path>`) with built-in secret denylists (`.env*`, `*.pem`, `.ssh/**`), `@mount://` autocomplete, per-mount write toggles (`Create`, `Edit`, `Move / Rename`, `Delete`), **Staged Change Plans**, atomic apply, incremental file index caching, and a **1-click non-Git Undo Journal** (inline backups up to `256 KiB` plus content-addressed local undo backups up to `16 MiB` with checksum verification).
- **Quick Load Local Model & Slash Commands:** Load or switch installed models directly from a **Quick Load Local Model** modal wherever a model is needed (Chat top bar, Research, Local Tutor, Sampling Lab, Glossary Tutor, Discover Assistant, and Achievements) without losing your place. Trigger quick actions from the composer with slash commands, and view generated code/HTML/SVG in the **Smart Split / Overlay Artifact Canvas** (automatically collapses **Sessions** on wider viewports, with two-step `Esc` handling).
- **Configuration Modal:** Open **Prompting & Inference Parameters** (presets, system prompt, temperature, max tokens, and strict JSON Schema) in a centered modal matching the **Voice Settings** modal.
- **Persona, Guardrails, Feedback & Forking:** Select any of **22 built-in Personas** (Rules + Skills + Guardrails, plus **13 Starter Skills**), inspect the live **Context X-Ray** bar (with KV prefix cache-break markers, workspace token tracking, and **Compress History**), open the **Execution Trace** waterfall (with **Export OTLP**), rate turns into Eval/SFT/DPO JSONL datasets, or **Fork** any assistant message.
- **Voice Dictation, Hands-Free Talk Mode & Local TTS:** Live 7-bar microphone waveform, timer, silence hint, `Cancel` / `Stop` / `Send`, and `Cmd/Ctrl+Shift+M` shortcut, plus an inline **Hands-Free Talk Mode** bar above the composer with persistent `Speak On` / `Speak Off`. TTS uses local OS voices, and STT clearly discloses that offline availability depends on platform/OS speech settings.
- **Actionable Export Toasts:** Every file export confirms your OS Downloads folder and offers a 1-click **Show in Finder** / **Open Downloads** action.
- **Playground:** Fine-grained controls including temperature, `top_p`, `repeat_penalty`, max tokens, custom system prompts, **Prompt Template Library** (with **Others** filter chip), and **per-column A/B/C Persona comparison** with execution traces.

## Model Lab

Model Lab runs **live measurements** directly against your loaded local models:

1. **Standard Suites:** Real time-to-first-token (TTFT), tok/s, total duration, and latency percentiles (`p50`, `p90`, `p99`).
2. **Batch Matrix Sweep:** Compare multiple prompts or models side by side.
3. **LLM-as-a-Judge & Calibration:** Structured rubric grading plus agreement %, P/R/F1, and Cohen's kappa against your local feedback.
4. **Reliability (`pass@k` / `pass^k`):** Multi-trial consistency evaluation (3-30 runs) plus the headless **`yara-eval`** CLI for CI gates.
5. **Live Perplexity:** Measures actual perplexity against a local GGUF file on disk (with automatic CPU fallback when needed).
6. **Runtime Profile Benchmarking:** Compare performance settings and automatically restore your original profile afterward.

## Tools, MCP & Workflows

- **1-Click MCP Registry & Custom Entries:** Add, edit, and manage allowlisted external MCP servers (Stdio or live HTTP/SSE JSON-RPC 2.0 with Args/Env JSON and masked secrets) plus standalone declarative `local-custom` tools/resources/prompts persisted in SQLite.
- **Optional Computer Use (Desktop Helper):** Guided 4-tier hardware/model readiness check with one-click managed installation and removal (checksum-verified before setup), **Off / Dry-Run / Guide / Assisted Drive** modes, **Ask-Before** approval toggles, physical takeover pause, double-`Escape` stop, live macOS active-window capture, and sanitized numbered `#1..#N` overlay previews. Text-only or low-RAM machines stay safe with Dry-Run planning and vision-filtered **Quick Load Model** instead of broken actions.
- **Async Sandboxed Execution & Schema Pinning:** Tool calls, Dynamic Tool Loading, Schema Linting, and SHA-256 rug-pull pinning run off the UI thread with responsive `Loader2` button spinners.
- **Visual Agent Workflows:** Chain prompts, document search, `Verify` nodes, `Reduce / Vote` reducers, and approved tools with SQLite crash-proof checkpoints, conditional branching, and 4 built-in patterns (**Router**, **Planner -> Worker -> Critic**, **Parallel Map-Reduce**, and **Dual-LLM Quarantine**).

## Agents, Safety, Research & Achievements

- See [Agents & Safety Lab](/studio/docs/agents-and-safety) covering Waves A-E (Rules, Skills, Personas, Guardrails, Memory, Hooks, Permissions, 14-probe Red-Teaming, Lethal Trifecta Radar, Autonomy L0-L4, Snapshots, Feedback Flywheel, and `.yara-pack`).
- See [AI Research & Achievements](/studio/docs/research-and-achievements) covering the 15-paper offline Research module, Tier 0/1/2 scale-down labs, custom research packs, and YARA Hex-Node badges.

## Home, Enterprise & Diagnostics

- **Local Usage & Estimated Cost Avoided:** Compact usage card on **Home** and **Diagnostics** tracking daily local token volume across Chat, Playground, Workflows, and Local API with selectable `Small` / `Mid` / `Frontier` comparison baselines and reset controls (zero prompt text stored).
- **Policy Profiles & Legal Notices:** Edit policies in place or clone as custom profiles, export/import governance bundles, enforce license compliance checks, inspect scrollable audit logs with pinned headers, and review terms, privacy, and model licenses anytime in the non-blocking **Legal Notices** modal (**Welcome** & **About**).
- **Device Compatibility & Runtime Inventory:** Displays plain-English RAM/CPU/storage checks and friendly runtime source labels (e.g., *Bundled runtime*, *Managed local runtime*, *System runtime*) without exposing raw local filesystem paths.
- **Compute Node Monitor:** Opt-in health checks for user-configured external `/v1/models` endpoints with bounded timeouts and zero automatic network scanning.
- **Safe External Browser Links:** Research **Source**, Update, About, Markdown, Discover token, and loopback `/health` links launch directly in your default system browser via strict URL validation.
