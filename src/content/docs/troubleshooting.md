---
title: Troubleshooting & Security
description: Device safety gates, local engine setup, why no API keys are needed locally, memory pressure, and privacy/security defaults.
section: Operations
order: 1
---

## Device Safety Gate & "Learning Mode Only"

If YARA Studio detects very low RAM (`< 6 GB`), fewer than 2 CPU threads, a 32-bit OS, `< 6 GB` free disk space, or heavy live memory pressure (`< 2.5 GiB` free RAM right now), it opens a polite **Device Safety Check** modal over the app to prevent OS freezes and lost work.

- Click **Check Again** after freeing disk space or closing heavy apps (browsers, Docker, VMs). Every click displays a timestamped result showing the exact check(s) still paused or confirming full unlock.
- Click **Open Learning Mode Only** to use **Learn**, **AI Research**, **Achievements**, **AI Glossary**, **Settings**, and **Diagnostics** with zero local model load. Click **View Details** in the top banner anytime to reopen the full RAM/CPU/storage breakdown.

## Why Do Local Models Need Zero API Keys?

You **never** need to enter, view, or manage an API key to run local models in YARA Studio. Internally, Studio generates a random one-time 32-byte token inside Rust for each `llama-server` worker and attaches it automatically through a loopback-only Rust proxy. This protects your loaded model from other local apps or browser tabs without adding any setup for you. Optional API keys are only used if you explicitly connect a remote provider (such as OpenAI or OpenRouter).

## macOS Gatekeeper Blocks First Launch

On first launch, macOS may show an *"unidentified developer"* prompt for beta `.dmg` builds.

- Move **YARA Studio.app** into `/Applications`.
- Open **System Settings -> Privacy & Security -> Open Anyway**.
- Confirm the app starts and reports **Engine ready** in the top status bar.

## Local Engine Not Detected

macOS `.dmg` installers ship with a built-in local engine, so no Homebrew or separate setup is required. If **Diagnostics** reports that no engine is detected:

- Confirm you launched **YARA Studio.app** directly from `/Applications` rather than from inside a temporary folder.
- You can also connect an existing local runtime (such as Ollama or a compatible local server) from **Settings** or **My Models**.

## Out-of-Memory or Slow Responses

- Lower **GPU layers** or **context length** in your Runtime Profile.
- Switch to a smaller quantization (for example, `Q4_K_M` or `Q3_K_M`).
- For live perplexity runs in **Model Lab**, YARA automatically falls back to CPU if GPU memory is insufficient.

## Navigation & External Links

- Use the **Back / Forward** buttons in the top bar (or `Cmd/Ctrl + [` and `Cmd/Ctrl + ]`) to step through visited screens. In Learning Mode Only, paused screens are automatically skipped.
- External links (Research **Source**, Update downloads, Website, Markdown links, Hugging Face tokens, and loopback `/health`) open directly in your default system browser via strict URL validation (`https://` or loopback `http://127.0.0.1` / `localhost` only).

## Security & Privacy Defaults

| Control | Default Behavior |
| :--- | :--- |
| **Telemetry** | Disabled - zero external analytics or prompt uploads |
| **API Bind Address** | `127.0.0.1` (local device only) |
| **Local Worker Auth** | Automatic per-worker CSPRNG token kept strictly inside Rust |
| **Runtime Paths in UI** | Sanitized to friendly labels (e.g., *Bundled runtime*, *System runtime*) |
| **External Tools / MCP** | Allowlisted, SHA-256 pinned, and gated behind explicit user approval |
| **Network Node Probes** | Strictly opt-in; zero automatic LAN scanning |
| **Offline Operation** | All core features work without internet once models are downloaded |

## Reporting Issues

Include your OS version, hardware specs (RAM/unified memory), active model filename and quantization, and any error message shown in the app - omitting any private prompt text.
