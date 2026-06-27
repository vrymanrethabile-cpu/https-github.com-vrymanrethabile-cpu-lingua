import { Router, type IRouter } from "express";
import { Readable } from "node:stream";
import { openai } from "@workspace/integrations-openai-ai-server";
import { PronunciationInput, PronunciationResult } from "@workspace/api-zod";
import { toFile } from "openai";

const router: IRouter = Router();

router.post("/practice/pronunciation", async (req, res): Promise<void> => {
  const body = PronunciationInput.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const { targetPhrase, languageName, audioBase64 } = body.data;

  // Decode base64 audio
  let audioBuffer: Buffer;
  try {
    const base64Data = audioBase64.includes(",")
      ? audioBase64.split(",")[1]
      : audioBase64;
    audioBuffer = Buffer.from(base64Data!, "base64");
  } catch {
    res.status(400).json({ error: "Invalid audio data" });
    return;
  }

  // Transcribe with Whisper
  let transcription = "";
  try {
    const audioFile = await toFile(Readable.from(audioBuffer), "audio.webm", {
      type: "audio/webm",
    });
    const result = await openai.audio.transcriptions.create({
      model: "whisper-1",
      file: audioFile,
      language: undefined, // auto-detect
    });
    transcription = result.text.trim();
  } catch (err) {
    req.log.error({ err }, "Whisper transcription failed");
    res.status(500).json({ error: "Failed to transcribe audio" });
    return;
  }

  // Score pronunciation with GPT
  let score = 0;
  let feedback = "";
  let corrections: string[] = [];

  try {
    const prompt = `You are a language pronunciation coach for ${languageName}.

The learner was asked to say: "${targetPhrase}"
Whisper transcribed what they said as: "${transcription}"

Evaluate how accurately they pronounced the target phrase. Consider:
1. Whether the words match (accounting for spelling variations of phonetic transcription)
2. Any words that were skipped, mispronounced, or substituted
3. Overall intelligibility

Respond ONLY with valid JSON in this exact shape:
{
  "score": <integer 0-100>,
  "feedback": "<one encouraging sentence summarizing performance>",
  "corrections": [<up to 3 short strings, each pointing out a specific word or sound to improve — omit if score >= 90>]
}

Scoring guide:
- 90-100: Near-perfect, sounds like a native speaker
- 75-89: Very good, minor accent differences only
- 60-74: Good, mostly intelligible with a few errors
- 40-59: Fair, key words recognizable but noticeable errors
- 0-39: Needs more practice`;

    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 300,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(raw);
    score = Math.min(100, Math.max(0, Number(parsed.score) || 0));
    feedback = String(parsed.feedback ?? "Keep practicing!");
    corrections = Array.isArray(parsed.corrections) ? parsed.corrections.slice(0, 3) : [];
  } catch (err) {
    req.log.error({ err }, "GPT scoring failed");
    score = transcription.toLowerCase().trim() === targetPhrase.toLowerCase().trim() ? 95 : 50;
    feedback = "Transcription complete. Keep practicing!";
    corrections = [];
  }

  res.json(
    PronunciationResult.parse({ transcription, score, feedback, corrections })
  );
});

export default router;
