---
title: AI Research & Achievements
description: Understand 15 foundational and frontier AI papers by doing on a laptop, import custom academic packs, and earn local-first YARA Hex-Node achievements.
section: Core Guide
order: 4
---

YARA Studio pairs an **Offline AI Research** module with **local-first Hex-Node Achievements** (ADR-069, SQLite Schema v16). Both live inside the **Learn** sidebar group, store 100% of progress locally in SQLite, and remain usable even in **Learning Mode Only** on constrained devices.

## Offline AI Research Module

Read and experiment with **15 curated foundational and frontier AI papers** (including *Attention Is All You Need*, *RoPE*, *LoRA*, *QLoRA*, *FlashAttention*, *Speculative Decoding*, *RAG*, *RRF*, *ColBERT*, *Chain-of-Thought*, *ReAct*, *DPO*, *LLM-as-a-Judge*, and *DeepSeek-R1 / GRPO*) across **6 reading tracks**:

- **Foundations**
- **Compression & Local Ops**
- **Retrieval & Grounding**
- **Reasoning & Prompting**
- **Agents**
- **Alignment & Evaluation**

### Three-Mode Learning Flow

1. **Discover Shelf (`All Papers`):** Lands on the full paper library so you can filter by track, tier, and host RAM fit right away.
2. **Guided Paper Reader:** Distilled breakdown, honest **Cluster vs. Laptop** note explaining what scales down cleanly, research lineage, interactive **Math Decoder**, a bespoke animated **Visual Mechanism** SVG card right below Math Decoder (for all 15 papers plus a fallback overview for custom packs, paced calmly at 5 seconds per stage with clickable stage dots, Play/Pause, Light/Dark parity, and `prefers-reduced-motion` support), persistent SQLite Markdown notes (with dirty-state `Save Notes` / `Saved`, a `128 KB` safety limit, non-destructive local **Rephrase** with gibberish/fragment checks and output caps, plus an **All Notes** unified notebook modal with search, track filters, and Markdown export), **Local Tutor** integration, and a **Source** button that opens the exact paper in your default browser. Opening any paper or toggling between **Guided Reader** and **Do the Lab** automatically scrolls to the top of the page.
3. **Do the Lab:** Hands-on exercises with a 3-stage hint ladder, reference solution, and production caveats:
   - **Tier 0 (Zero-Model):** Exact-math deterministic simulations (no GPU or weights required).
   - **Tier 1 (Local Model):** One-click **Playground** presets using your loaded local model.
   - **Tier 2 (Live Studio Lab):** Deep links directly into **Chat RAG**, **Model Lab**, or **Agents & Safety**.

### Custom Research Packs

Import custom **JSON** reading packs (bounded to **512 KB** and **60 papers**) directly from the **AI Research** screen. Optional `sourceUrl` links are strictly validated to require `https://` on allowlisted academic hosts (`arxiv.org`, `openreview.net`, `aclanthology.org`, `doi.org`, etc.).

## YARA Hex-Node Achievements

Earn custom isometric SVG badges derived from YARA's hex-cube mark, unlocked **retroactively and truthfully** directly from your real local SQLite workflows (zero cloud leaderboards, zero prompt text stored):

- **6 Categories:** *Core Mastery*, *Research Reader*, *Studio Builder*, *Safety & Reliability*, *Recall & Streaks*, and *Milestones* - covering all **12 Learn tracks** (including *Vector Theorist* for Math Foundations, *Gradient Builder* for Deep Learning Core, *Multimodal Architect* for Multimodal AI, and *Assistant Builder* for Build Your Personal Assistant) and all **11 Interactive Labs** (*Lab Experimenter*).
- **Proactive Celebration Moment:** Completing all requirements for a badge triggers a celebratory confetti modal in Studio's visual theme so milestones feel rewarding right when earned.
- **4 Tiers & XP Ladder:** **Node** (25 XP), **Core** (50 XP), **Systems** (100 XP), and **Apex** (200 XP), advancing from *Apprentice* to *Principal*.
- **Gentle Streaks (Weekend Grace):** Automatically forgives 1 missed day per 7-day window across Learn lessons, Research papers, and Glossary spaced repetition.
- **Local Credential Export:** Export earned badges as clean **PNG** or **SVG** credential cards containing a local SHA-256 verification checksum - generated 100% client-side with zero network access.
