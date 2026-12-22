---
title: Local API Reference
description: HTTP endpoints exposed by YARA AI Studio's local API server, authentication headers, and curl examples.
section: Developers
order: 1
badge: OpenAI + Anthropic
---

YARA AI Studio includes a local HTTP API server that listens on **`http://127.0.0.1:12345`** by default. All endpoints are compatible with local clients and accept your configured local API key when authentication is enabled.

## Authentication

Pass your API key using either header (configured in **API Server** settings):

```bash
Authorization: Bearer <your-local-api-key>
# or (for Anthropic SDK compatibility)
x-api-key: <your-local-api-key>
```

> Avoid binding the server to `0.0.0.0` on untrusted networks. Local-only (`127.0.0.1`) binding is enforced by default.

## Endpoints

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Server and active model health check |
| `GET` | `/v1/health` | Versioned alias of `/health` |
| `GET` | `/v1/models` | List available local and connected external models |
| `GET` | `/v1/models/:model_id` | Inspect a single model entry |
| `POST` | `/v1/chat/completions` | OpenAI-compatible chat completions |
| `POST` | `/v1/completions` | OpenAI-compatible legacy text completions |
| `POST` | `/v1/embeddings` | Generate dense vector embeddings |
| `POST` | `/v1/messages` | Anthropic Messages-compatible endpoint |
| `POST` | `/v1/rerank` | Score and reorder documents by query relevance |
| `POST` | `/mcp` | JSON-RPC 2.0 Model Context Protocol endpoint |

## Dynamic Multi-Model Routing

When a request specifies `"model": "<name>"`, YARA checks the currently loaded model first to avoid unnecessary reloads. It swaps the active local model only when a different local model is requested.

## Examples

### List Installed Models

```bash
curl http://127.0.0.1:12345/v1/models \
  -H "Authorization: Bearer yara-local-key"
```

### OpenAI Chat Completions

```bash
curl http://127.0.0.1:12345/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer yara-local-key" \
  -d '{
    "model": "default",
    "messages": [
      { "role": "user", "content": "Explain quantization in one paragraph." }
    ],
    "temperature": 0.2,
    "max_tokens": 256
  }'
```

### Anthropic Messages

```bash
curl http://127.0.0.1:12345/v1/messages \
  -H "Content-Type: application/json" \
  -H "x-api-key: yara-local-key" \
  -d '{
    "model": "default",
    "max_tokens": 256,
    "system": "Be concise.",
    "messages": [
      { "role": "user", "content": "Summarize why local-only API binding matters." }
    ]
  }'
```

### Embeddings & Reranking

```bash
curl http://127.0.0.1:12345/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer yara-local-key" \
  -d '{ "model": "default", "input": ["Local-first AI", "Private workflows"] }'

curl http://127.0.0.1:12345/v1/rerank \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer yara-local-key" \
  -d '{
    "query": "How does YARA protect my data?",
    "documents": ["Unrelated note", "All prompts and models stay locally on your device."],
    "top_n": 1,
    "return_documents": true
  }'
```
