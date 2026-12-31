---
title: MCP Server & IDE Integrations
description: Connect external coding agents, IDEs, and Python frameworks to YARA Studio via MCP JSON-RPC 2.0 and OpenAI-compatible presets.
section: Developers
order: 3
---

YARA Studio acts both as an **MCP client** (running allowlisted tool servers inside the app) and as a **loopback MCP server** at `POST http://127.0.0.1:12345/mcp`.

## Built-in MCP Server

Server name: `yara-local-ai-studio` · Supported JSON-RPC methods: `initialize`, `notifications/initialized`, `ping`, `tools/list`, `tools/call`, `resources/list`, `resources/read`.

### Exposed Tools

| Tool Name | Purpose | Key Arguments |
| :--- | :--- | :--- |
| `yara_list_models` | List installed local models and active session status | *(none)* |
| `yara_generate` | Generate text with the currently loaded local model | `prompt` (required), `max_tokens`, `temperature` |
| `yara_search_rag` | Hybrid vector + lexical search over local RAG collections | `query` (required), `collection_id`, `top_k` |
| `yara_hardware_telemetry` | Return live CPU, memory, swap, disk, and pressure metrics | *(none)* |
| `ws_tree` / `ws_glob` / `ws_search` / `ws_read` | Capability-scoped folder browsing & reading across attached `mount://` folders (respects secret denylists & `.gitignore`) | `mount_id`, `path` / `pattern` / `query` |
| `ws_propose_patch` / `ws_propose_file_ops` | Stage transactional Change Plans with SHA-256 locks, diff preview, atomic apply, and 1-click non-Git Undo Journal (requires write permission toggle) | `mount_id`, `path`, patch / ops |

### Exposed Resources

| URI | Description |
| :--- | :--- |
| `yara://models` | Catalog of installed models and active session state (JSON) |
| `yara://hardware/telemetry` | Point-in-time CPU, unified memory, swap, disk, and memory pressure (JSON) |

### Example MCP Request

```bash
curl http://127.0.0.1:12345/mcp \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_YARA_API_KEY>" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "yara_hardware_telemetry",
      "arguments": {}
    }
  }'
```

## Standalone Custom MCP Entries & Live SSE Discovery (Schema v19)

- **Local Declarative Entries (`local-custom`):** Define custom MCP **Tools**, **Resources**, and **Prompts** directly in **Tools & MCP** (persisted in SQLite). Declarative local tools are clearly labeled **Template / Mock Tool** with a quick link to register a real MCP server when you need live APIs, databases, or executable code.
- **Live SSE Client (`McpSseClient`):** Connect remote or local HTTP/SSE MCP servers using JSON-RPC 2.0 (`tools/*`, `resources/*`, `prompts/*`). Strictly enforces HTTPS or loopback HTTP only, rejects embedded URL credentials, blocks link-local/metadata SSRF hosts, disables redirects, caps responses at 2 MB, and times out after 5 seconds.
- **Server Management & Secret Hygiene:** Edit registered MCP servers in place, configure **Arguments (JSON array)** and **Environment Variables (JSON object)**, and store secrets in your OS vault (returned masked as `••••••••` over IPC and preserved cleanly on re-save).

## Optional Computer Use Integration (Desktop Helper)

Enable optional screen-assisted workflows from **Tools & MCP -> Computer Use** without bundling extra binaries into the base installer:

- **One-Click Managed Helper:** Downloads the official native helper with streamed progress and strict SHA-256 verification before install, with one-click removal anytime.
- **4-Tier Safety & Fallbacks:** Evaluates host RAM, loaded model vision capability, and OS permissions. Text-only or memory-constrained setups stay safe in **Dry-Run Plan** mode (with a vision-filtered **Quick Load Model** shortcut).
- **Strict Controls & Overlays:** Mutating actions require **Ask-Before** approval and are blocked in Read-Only mode, paired with physical mouse/keyboard takeover pause, double-`Escape` stop, live macOS active-window capture, and sanitized `#1..#N` overlay previews that auto-flag sensitive fields.

## IDE & Framework Presets

### VS Code (Continue Extension)

Add to `~/.continue/config.json`:

```json
{
  "models": [
    {
      "title": "YARA Local Studio",
      "provider": "openai",
      "model": "local-model",
      "apiBase": "http://127.0.0.1:12345/v1",
      "apiKey": "<YOUR_YARA_API_KEY>"
    }
  ]
}
```

### Cursor AI Editor

Open **Cursor Settings → Models** and configure:

```text
Base URL: http://127.0.0.1:12345/v1
API Key:  <YOUR_YARA_API_KEY>
Model:    default (or loaded artifact display name)
```

### OpenAI Python SDK

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:12345/v1",
    api_key="<YOUR_YARA_API_KEY>",
)

response = client.chat.completions.create(
    model="default",
    messages=[{"role": "user", "content": "Summarize why local AI matters in 2 sentences."}],
    temperature=0.2,
)
print(response.choices[0].message.content)
```

LangChain (`ChatOpenAI`) and LlamaIndex (`OpenAILike`) presets are also generated directly inside the **API Server** screen with your active port and token.
