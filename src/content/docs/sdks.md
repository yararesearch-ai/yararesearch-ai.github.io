---
title: Client SDKs
description: Lightweight client SDKs for calling YARA AI Studio's local API from JavaScript/TypeScript and Python.
section: Developers
order: 2
---

YARA AI Studio provides lightweight, **zero-dependency** client libraries covering chat completions, Anthropic messages, embeddings, reranking, and MCP calls.

## JavaScript / TypeScript SDK (`@yara/sdk`)

```ts
import { YaraStudioClient } from '@yara/sdk';

const client = new YaraStudioClient({
  baseUrl: 'http://127.0.0.1:12345',
  apiKey: 'yara-local-key',
});

const models = await client.listModels();
console.log(models.data.map((m) => m.id));

const chat = await client.chatCompletions({
  model: 'default',
  messages: [{ role: 'user', content: 'Hello from YARA SDK!' }],
  temperature: 0.2,
  max_tokens: 256,
});

const msg = await client.anthropicMessages({
  model: 'default',
  max_tokens: 256,
  system: 'Respond in one sentence.',
  messages: [{ role: 'user', content: 'What is GGUF?' }],
});

const embeds = await client.embeddings(['local AI', 'offline RAG']);

const ranked = await client.rerank({
  query: 'offline privacy',
  documents: ['Cloud telemetry', 'Zero silent data collection'],
  top_n: 1,
});

const tools = await client.mcpCall('tools/list');
```

## Python SDK (`yara-ai-studio`)

Requires Python `>=3.9` (standard library only, no extra packages).

```python
from yara_studio import YaraStudioClient

client = YaraStudioClient(
    base_url="http://127.0.0.1:12345",
    api_key="yara-local-key",
    timeout=60.0,
)

print(client.health())
print(client.list_models())

chat = client.chat_completions(
    model="default",
    messages=[{"role": "user", "content": "Hello from Python!"}],
    temperature=0.2,
    max_tokens=256,
)

msg = client.anthropic_messages(
    model="default",
    messages=[{"role": "user", "content": "What is perplexity?"}],
    max_tokens=256,
    system="Be concise.",
)

embeds = client.embeddings(["local AI", "offline RAG"])

ranked = client.rerank(
    query="local privacy",
    documents=["Uploads prompts to cloud", "Runs models privately on your machine"],
    top_n=1,
    return_documents=True,
)

tools = client.mcp_call("tools/list")
```
