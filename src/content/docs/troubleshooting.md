---
title: Troubleshooting & Security
description: Common macOS Gatekeeper, local engine, memory pressure, and privacy/security reference.
section: Operations
order: 1
---

## macOS Gatekeeper Blocks First Launch

Until Apple Developer ID signing and notarization are enabled on release builds, macOS shows an *"unidentified developer"* prompt on first launch.

- Move **YARA AI Studio.app** into `/Applications`.
- Open **System Settings → Privacy & Security → Open Anyway**.
- Confirm the app starts and reports **Engine ready** in the top status bar.

## Local Engine Not Detected

macOS `.dmg` installers ship with a built-in local engine, so no Homebrew or separate setup is required. If **Diagnostics** reports that no engine is detected:

- Confirm you launched **YARA AI Studio.app** directly from `/Applications` rather than from inside a temporary folder.
- You can also connect an existing local runtime (such as Ollama or a compatible local server) from **Settings** or **My Models**.

## Out-of-Memory or Slow Responses

- Lower **GPU layers** or **context length** in your Runtime Profile.
- Switch to a smaller quantization (for example, `Q4_K_M` or `Q3_K_M`).
- For live perplexity runs in **Model Lab**, YARA automatically falls back to CPU if GPU memory is insufficient.

## Security & Privacy Defaults

| Control | Default Behavior |
| :--- | :--- |
| **Telemetry** | Disabled — zero external analytics or prompt uploads |
| **API Bind Address** | `127.0.0.1` (local device only) |
| **External Tools / MCP** | Allowlisted and gated behind explicit user approval |
| **Network Node Probes** | Strictly opt-in; zero automatic LAN scanning |
| **Offline Operation** | All core features work without internet once models are downloaded |

## Reporting Issues

Include your OS version, hardware specs (RAM/unified memory), active model filename and quantization, and any error message shown in the app—omitting any private prompt text.
