import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import { db, conversations, messages } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";
import {
  CreatePracticeConversationBody,
  GetPracticeConversationParams,
  DeletePracticeConversationParams,
  SendPracticeMessageParams,
  SendPracticeMessageBody,
  ListPracticeConversationsResponse,
  CreatePracticeConversationResponse,
  GetPracticeConversationResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/practice/conversations", async (req, res): Promise<void> => {
  const convs = await db
    .select()
    .from(conversations)
    .orderBy(asc(conversations.createdAt));

  res.json(
    ListPracticeConversationsResponse.parse(
      convs.map((c) => ({
        id: c.id,
        languageName: c.title.split("::")[0] ?? c.title,
        scenario: c.title.split("::")[1] ?? "Free chat",
        createdAt: c.createdAt.toISOString(),
      }))
    )
  );
});

router.post("/practice/conversations", async (req, res): Promise<void> => {
  const body = CreatePracticeConversationBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const title = `${body.data.languageName}::${body.data.scenario}`;
  const [conv] = await db.insert(conversations).values({ title }).returning();

  res.status(201).json(
    CreatePracticeConversationResponse.parse({
      id: conv.id,
      languageName: body.data.languageName,
      scenario: body.data.scenario,
      createdAt: conv.createdAt.toISOString(),
    })
  );
});

router.get("/practice/conversations/:id", async (req, res): Promise<void> => {
  const params = GetPracticeConversationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [conv] = await db
    .select()
    .from(conversations)
    .where(eq(conversations.id, params.data.id));

  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  const msgs = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, conv.id))
    .orderBy(asc(messages.createdAt));

  res.json(
    GetPracticeConversationResponse.parse({
      id: conv.id,
      languageName: conv.title.split("::")[0] ?? conv.title,
      scenario: conv.title.split("::")[1] ?? "Free chat",
      createdAt: conv.createdAt.toISOString(),
      messages: msgs.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
      })),
    })
  );
});

router.delete("/practice/conversations/:id", async (req, res): Promise<void> => {
  const params = DeletePracticeConversationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(conversations).where(eq(conversations.id, params.data.id));
  res.sendStatus(204);
});

router.post("/practice/conversations/:id/messages", async (req, res): Promise<void> => {
  const params = SendPracticeMessageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = SendPracticeMessageBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [conv] = await db
    .select()
    .from(conversations)
    .where(eq(conversations.id, params.data.id));

  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  const languageName = conv.title.split("::")[0] ?? conv.title;
  const scenario = conv.title.split("::")[1] ?? "Free chat";

  // Save user message
  await db.insert(messages).values({
    conversationId: conv.id,
    role: "user",
    content: body.data.content,
  });

  // Load full history
  const history = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, conv.id))
    .orderBy(asc(messages.createdAt));

  const systemPrompt = `You are a friendly, encouraging native speaker of ${languageName} helping someone practice conversation.

Scenario: ${scenario}

Your rules:
- Respond PRIMARILY in ${languageName}. Use short, natural sentences appropriate for a learner.
- After your ${languageName} response, add a brief English note in parentheses if you introduced new vocabulary or a tricky grammar point.
- Gently correct mistakes — restate the correct form naturally in your reply rather than lecturing.
- Keep responses concise (2-4 sentences max) so the learner isn't overwhelmed.
- Be warm, patient, and encouraging. Make the learner feel confident.
- Stay in the scenario context throughout the conversation.`;

  const chatMessages = [
    { role: "system" as const, content: systemPrompt },
    ...history.slice(0, -1).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user" as const, content: body.data.content },
  ];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullResponse = "";

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 800,
      messages: chatMessages,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        fullResponse += content;
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    // Save assistant reply only when we got one
    if (fullResponse) {
      await db.insert(messages).values({
        conversationId: conv.id,
        role: "assistant",
        content: fullResponse,
      });
    }
  } catch (err) {
    req.log.error({ err }, "OpenAI streaming failed");
    const isQuota = err instanceof Error && err.message.includes("quota");
    const errorMsg = isQuota
      ? "Your OpenAI API key has run out of credits. Add billing at platform.openai.com to continue."
      : "The AI is unavailable right now. Please try again in a moment.";
    res.write(`data: ${JSON.stringify({ error: errorMsg })}\n\n`);
  }

  res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  res.end();
});

export default router;
