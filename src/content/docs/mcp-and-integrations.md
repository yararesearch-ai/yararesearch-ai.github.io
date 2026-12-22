---
title: MCP Server & IDE Integrations
description: Connect external coding agents, IDEs, and Python frameworks to YARA AI Studio via MCP JSON-RPC 2.0 and OpenAI-compatible presets.
section: Developers
order: 3
---

YARA AI Studio acts both as an **MCP client** (running allowlisted tool servers inside the app) and as a **loopback MCP server** at `POST http://127.0.0.1:12345/mcp`.

## Built-in MCP Server

Server name: `yara-local-ai-studio` · Supported JSON-RPC methods: `initialize`, `notifications/initialized`, `ping`, `tools/list`, `tools/call`, `resources/list`, `resources/read`.

### Exposed Tools

| Tool Name | Purpose | Key Arguments |
| :--- | :--- | :--- |
| `yara_list_models` | List installed local models and active session status | *(none)* |
| `yara_generate` | Generate text with the currently loaded local model | `prompt` (required), `max_tokens`, `temperature` |
| `yara_search_rag` | Hybrid vector + lexical search over local RAG collections | `query` (required), `collection_id`, `top_k` |
| `yara_hardware_telemetry` | Return live CPU, memory, swap, disk, and pressure metrics | *(none)* |

### Exposed Resources

| URI | Description |
| :--- | :--- |
| `yara://models` | Catalog of installed models and active session state (JSON) |
| `yara://hardware/telemetry` | Point-in-time CPU, unified memory, swap, disk, and memory pressure (JSON) |

### Example MCP Request

```bash
curl http://127.0.0.1:12345/mcp \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer yara-local-key" \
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
      "apiKey": "yara-local-key"
    }
  ]
}
```

### Cursor AI Editor

Open **Cursor Settings → Models** and configure:

```text
Base URL: http://127.0.0.1:12345/v1
API Key:  yara-local-key
Model:    default (or loaded artifact display name)
```

### OpenAI Python SDK

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:12345/v1",
    api_key="yara-local-key",
)

response = client.chat.completions.create(
    model="default",
    messages=[{"role": "user", "content": "Summarize why local AI matters in 2 sentences."}],
    temperature=0.2,
)
print(response.choices[0].message.content)
```

LangChain (`ChatOpenAI`) and LlamaIndex (`OpenAILike`) presets are also generated directly inside the **API Server** screen with your active port and token.
