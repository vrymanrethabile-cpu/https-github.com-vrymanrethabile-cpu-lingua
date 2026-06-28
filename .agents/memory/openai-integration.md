---
name: OpenAI integration pattern
description: How to use OpenAI in api-server routes without direct openai package imports
---

The api-server does not have `openai` as a direct dependency. All OpenAI access goes through `@workspace/integrations-openai-ai-server`.

**Why:** esbuild resolves imports at bundle time; if `openai` isn't in api-server's own `package.json`, the build fails with "Could not resolve openai".

**How to apply:** 
- Import `{ openai }` from `@workspace/integrations-openai-ai-server` in route files.
- For helpers like `toFile`, re-export them from `lib/integrations-openai-ai-server/src/index.ts` first.
- Use model `gpt-4o-mini` for chat; `whisper-1` for audio transcription.
