---
title: Installation
description: System requirements, macOS installers, first-launch setup, and local storage details.
section: Getting Started
order: 2
---

YARA Local AI Studio is available as a native desktop app. Initial v1.0.0 release installers target **macOS 12.0 or later** on both Apple Silicon and Intel Macs.

## Installers

| Platform | Architecture | Installer Artifact | Local Engine |
| :--- | :--- | :--- | :--- |
| **macOS (Apple Silicon)** | `arm64` (M1–M4) | [`YARA-AI-Studio_1.0.0_aarch64.dmg`](https://github.com/yara-releases/yara-studio-releases/releases/download/v1.0.0/YARA-AI-Studio_1.0.0_aarch64.dmg) | Built-in (Metal + CPU) |
| **macOS (Intel)** | `x86_64` | [`YARA-AI-Studio_1.0.0_x64.dmg`](https://github.com/yara-releases/yara-studio-releases/releases/download/v1.0.0/YARA-AI-Studio_1.0.0_x64.dmg) | Built-in (CPU + Accelerate) |
| **Windows** | `x64` (`.msi` / NSIS) | Planned | Coming later |
| **Linux** | `x64` (`.deb` / `AppImage`) | Planned | Coming later |

> View full release notes and SHA-256 checksums on the [v1.0.0 Release page](https://github.com/yara-releases/yara-studio-releases/releases/tag/v1.0.0) or on the [YARA AI Studio downloads page](/studio#downloads).

## First Launch on macOS (Gatekeeper)

Initial unsigned beta `.dmg` builds display a macOS Gatekeeper warning on first launch until Apple Developer ID signing and notarization are enabled.

1. Drag **YARA AI Studio.app** into your **Applications** folder.
2. Open the app once and dismiss the warning dialog.
3. Open **System Settings → Privacy & Security**.
4. Scroll to the Security section and click **Open Anyway** next to YARA AI Studio.

## Zero-Setup Local Engine

macOS installers include a ready-to-use local inference engine—no Homebrew or extra command-line packages are required. If you already have an existing local runtime installed on your system (such as Ollama or another compatible tool), YARA can connect to or use it automatically.

## Local Data Folder

All of your data stays strictly on your computer inside `~/.yara`:

- Conversation history, settings, evaluation results, and Learn progress
- Downloaded and imported model weights (`.gguf` files, including multi-part split models)
- Local document collections for RAG search

To check your hardware profile, engine status, and offline readiness anytime, open **Diagnostics** in the sidebar.
