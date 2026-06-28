---
name: SSE streaming error handling
description: Pattern for graceful OpenAI failures in SSE routes
---

SSE routes must set headers before any async work, then wrap OpenAI streaming in try/catch.

**Why:** If OpenAI throws (quota, network), an unhandled error after headers are sent crashes the stream silently on the client — the frontend gets an empty/broken stream with no way to show an error.

**How to apply:**
```ts
res.setHeader("Content-Type", "text/event-stream");
// ...
try {
  const stream = await openai.chat.completions.create({ stream: true, ... });
  for await (const chunk of stream) { res.write(`data: ${JSON.stringify({ content })}\n\n`); }
} catch (err) {
  const msg = err.message.includes("quota") ? "OpenAI credits exhausted..." : "AI unavailable";
  res.write(`data: ${JSON.stringify({ error: msg })}\n\n`);
}
res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
res.end();
```

Frontend must check `parsed.error` in the SSE loop and also check `!res.ok` before reading the stream body.
