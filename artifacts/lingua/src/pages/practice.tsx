import { useState, useRef, useEffect, useCallback } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useListLanguages, useGetProgress, useListPracticeConversations,
  useCreatePracticeConversation, useDeletePracticeConversation,
  useCheckPronunciation, useListVocab, getListPracticeConversationsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Send, Plus, Trash2, MessageCircle, Globe, ChevronRight, X,
  Mic, MicOff, RotateCcw, Volume2, ChevronLeft, ChevronRight as ChevronRightIcon,
} from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };
type Tab = "conversation" | "pronunciation";

const SCENARIOS: Record<string, string[]> = {
  beginner: [
    "Introduce yourself at a coffee shop",
    "Ask for directions to the train station",
    "Order food at a restaurant",
    "Buy something at a market",
    "Talk about your family",
  ],
  intermediate: [
    "Discuss your weekend plans",
    "Talk about your work or studies",
    "Describe a movie you recently watched",
    "Chat with a neighbor about the weather",
    "Make a hotel reservation",
  ],
  advanced: [
    "Debate current events",
    "Discuss your favorite book",
    "Negotiate a price at a market",
    "Describe a problem and ask for advice",
    "Talk about cultural differences",
  ],
};

function ScoreRing({ score }: { score: number }) {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : score >= 40 ? "#f97316" : "#ef4444";
  return (
    <svg width={100} height={100} viewBox="0 0 100 100">
      <circle cx={50} cy={50} r={r} fill="none" stroke="#e5e7eb" strokeWidth={8} />
      <circle
        cx={50} cy={50} r={r} fill="none" stroke={color} strokeWidth={8}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" transform="rotate(-90 50 50)"
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
      <text x={50} y={54} textAnchor="middle" fontSize={22} fontWeight="bold" fill={color}>{score}</text>
    </svg>
  );
}

function PronunciationTab() {
  const { data: progress } = useGetProgress();
  const { data: languages } = useListLanguages();
  const { data: vocab, isLoading: loadingVocab } = useListVocab(
    { languageId: progress?.selectedLanguageId ?? 0 },
    { query: { enabled: !!progress?.selectedLanguageId } }
  );
  const checkPronunciation = useCheckPronunciation();

  const [cardIndex, setCardIndex] = useState(0);
  const [customPhrase, setCustomPhrase] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [result, setResult] = useState<{ transcription: string; score: number; feedback: string; corrections: string[] } | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const languageName = languages?.find((l) => l.id === progress?.selectedLanguageId)?.name ?? "your language";

  const vocabPhrases = vocab?.map((v) => ({ phrase: v.word, hint: v.translation })) ?? [];
  const currentCard = vocabPhrases[cardIndex];
  const activePhrase = useCustom ? customPhrase : (currentCard?.phrase ?? "");

  const startRecording = useCallback(async () => {
    setResult(null);
    setAudioBlob(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream, { mimeType: "audio/webm" });
      chunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      mediaRecorderRef.current = mr;
      setRecording(true);
      // Auto-stop after 15s
      timerRef.current = setTimeout(() => stopRecording(), 15000);
    } catch {
      alert("Microphone access is required for pronunciation practice.");
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }, []);

  useEffect(() => {
    if (!audioBlob || !activePhrase.trim()) return;
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      checkPronunciation.mutate(
        { data: { targetPhrase: activePhrase, languageName, audioBase64: base64 } },
        { onSuccess: (data) => setResult(data) }
      );
    };
    reader.readAsDataURL(audioBlob);
  }, [audioBlob]);

  const playPhrase = () => {
    if (!activePhrase) return;
    const utterance = new SpeechSynthesisUtterance(activePhrase);
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-semibold">Pronunciation Checker</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Record yourself saying a phrase and get instant AI feedback.
        </p>
      </div>

      {/* Phrase selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              onClick={() => { setUseCustom(false); setResult(null); }}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${!useCustom ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border"}`}
            >
              From vocab
            </button>
            <button
              onClick={() => { setUseCustom(true); setResult(null); }}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${useCustom ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border"}`}
            >
              Custom phrase
            </button>
          </div>

          {useCustom ? (
            <div className="space-y-2">
              <Input
                placeholder={`Type a phrase in ${languageName}...`}
                value={customPhrase}
                onChange={(e) => { setCustomPhrase(e.target.value); setResult(null); }}
              />
            </div>
          ) : (
            <Card className="bg-card">
              <CardContent className="p-6 space-y-4">
                {loadingVocab ? (
                  <Skeleton className="h-16 w-full" />
                ) : !currentCard ? (
                  <p className="text-muted-foreground text-sm text-center py-4">
                    No vocab loaded. Select a language and complete some lessons first, or switch to custom phrase.
                  </p>
                ) : (
                  <>
                    <div className="text-center space-y-1">
                      <p className="text-3xl font-serif font-bold text-foreground">{currentCard.phrase}</p>
                      <p className="text-sm text-muted-foreground">{currentCard.hint}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => { setCardIndex((i) => Math.max(0, i - 1)); setResult(null); }}
                        disabled={cardIndex === 0}
                        className="p-2 rounded-lg hover:bg-muted disabled:opacity-30 transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <span className="text-xs text-muted-foreground">{cardIndex + 1} / {vocabPhrases.length}</span>
                      <button
                        onClick={() => { setCardIndex((i) => Math.min(vocabPhrases.length - 1, i + 1)); setResult(null); }}
                        disabled={cardIndex === vocabPhrases.length - 1}
                        className="p-2 rounded-lg hover:bg-muted disabled:opacity-30 transition-colors"
                      >
                        <ChevronRightIcon size={18} />
                      </button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          )}

          {/* Hear it button */}
          {activePhrase && (
            <button
              onClick={playPhrase}
              className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
            >
              <Volume2 size={16} /> Hear how it sounds
            </button>
          )}
        </div>

        {/* Recording + result */}
        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center bg-muted/30 rounded-2xl border-2 border-dashed border-border p-8 space-y-4 min-h-[200px]">
            {!activePhrase.trim() ? (
              <p className="text-sm text-muted-foreground text-center">Select or type a phrase to practice first</p>
            ) : (
              <>
                <p className="text-sm text-muted-foreground text-center">
                  {recording ? "Recording… speak now!" : "Press the mic to start recording"}
                </p>
                <button
                  onClick={recording ? stopRecording : startRecording}
                  disabled={checkPronunciation.isPending}
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
                    recording
                      ? "bg-destructive scale-110 animate-pulse"
                      : "bg-primary hover:bg-primary/90 hover:scale-105"
                  }`}
                >
                  {recording ? <MicOff size={32} /> : <Mic size={32} />}
                </button>
                {recording && (
                  <p className="text-xs text-muted-foreground">Auto-stops after 15 seconds</p>
                )}
                {checkPronunciation.isPending && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    Analyzing pronunciation…
                  </div>
                )}
                {checkPronunciation.isError && (
                  <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2 text-center max-w-xs">
                    ⚠️ Could not analyze audio. Check your OpenAI API key has sufficient credits.
                  </p>
                )}
              </>
            )}
          </div>

          {/* Result */}
          {result && (
            <Card className="border-2 border-border">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center gap-5">
                  <ScoreRing score={result.score} />
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-foreground">{result.feedback}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      <span className="font-medium">You said:</span>{" "}
                      <span className="italic">"{result.transcription}"</span>
                    </p>
                  </div>
                </div>

                {result.corrections.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tips</p>
                    {result.corrections.map((c, i) => (
                      <p key={i} className="text-sm text-foreground bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                        💡 {c}
                      </p>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => { setResult(null); setAudioBlob(null); }}
                  className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                >
                  <RotateCcw size={14} /> Try again
                </button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Practice() {
  const queryClient = useQueryClient();
  const { data: languages } = useListLanguages();
  const { data: progress } = useGetProgress();
  const { data: convList, isLoading: loadingConvs } = useListPracticeConversations();
  const createConv = useCreatePracticeConversation();
  const deleteConv = useDeletePracticeConversation();

  const [tab, setTab] = useState<Tab>("conversation");
  const [activeConvId, setActiveConvId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [selectedLang, setSelectedLang] = useState("");
  const [selectedScenario, setSelectedScenario] = useState("");
  const [customScenario, setCustomScenario] = useState("");
  const [scenarioLevel, setScenarioLevel] = useState<keyof typeof SCENARIOS>("beginner");
  const bottomRef = useRef<HTMLDivElement>(null);

  const currentLanguageName = languages?.find(
    (l) => l.id === progress?.selectedLanguageId
  )?.name ?? "";

  useEffect(() => {
    if (currentLanguageName) setSelectedLang(currentLanguageName);
  }, [currentLanguageName]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function loadConversation(id: number) {
    setActiveConvId(id);
    setMessages([]);
    const res = await fetch(`/api/practice/conversations/${id}`);
    const data = await res.json();
    setMessages(
      (data.messages ?? []).map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }))
    );
  }

  async function startNewConversation() {
    if (!selectedLang) return;
    const scenario = customScenario.trim() || selectedScenario || "Free conversation practice";
    const conv = await createConv.mutateAsync({ data: { languageName: selectedLang, scenario } });
    await queryClient.invalidateQueries({ queryKey: getListPracticeConversationsQueryKey() });
    setActiveConvId(conv.id);
    setMessages([]);
    setShowNew(false);
    setCustomScenario("");
    setSelectedScenario("");
    await streamMessage(conv.id, selectedLang, scenario, "__init__");
  }

  async function streamMessage(convId: number, lang: string, scenario: string, userMsg: string) {
    const isInit = userMsg === "__init__";
    const actualMsg = isInit
      ? `Please greet me and set the scene for our conversation practice. Start the scenario: "${scenario}". Speak primarily in ${lang}.`
      : userMsg;

    if (!isInit) {
      setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    }

    setStreaming(true);
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    const res = await fetch(`/api/practice/conversations/${convId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: actualMsg }),
    });

    if (!res.body) { setStreaming(false); return; }

    if (!res.ok) {
      setMessages((prev) => {
        const updated = [...prev];
        const last = updated[updated.length - 1];
        if (last?.role === "assistant") {
          updated[updated.length - 1] = { ...last, content: "⚠️ Could not reach the AI. Please try again." };
        }
        return updated;
      });
      setStreaming(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        try {
          const parsed = JSON.parse(line.slice(6));
          if (parsed.done) break;
          if (parsed.error) {
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last?.role === "assistant") {
                updated[updated.length - 1] = { ...last, content: `⚠️ ${parsed.error}` };
              }
              return updated;
            });
          } else if (parsed.content) {
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last?.role === "assistant") {
                updated[updated.length - 1] = { ...last, content: last.content + parsed.content };
              }
              return updated;
            });
          }
        } catch {}
      }
    }
    setStreaming(false);
  }

  async function handleSend() {
    if (!input.trim() || streaming || !activeConvId) return;
    const conv = convList?.find((c) => c.id === activeConvId);
    const msg = input.trim();
    setInput("");
    await streamMessage(activeConvId, conv?.languageName ?? selectedLang, conv?.scenario ?? "", msg);
  }

  async function handleDelete(id: number, e: React.MouseEvent) {
    e.stopPropagation();
    await deleteConv.mutateAsync({ id });
    await queryClient.invalidateQueries({ queryKey: getListPracticeConversationsQueryKey() });
    if (activeConvId === id) { setActiveConvId(null); setMessages([]); }
  }

  const activeConv = convList?.find((c) => c.id === activeConvId);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">Practice</h1>
            <p className="text-muted-foreground mt-1">Speak freely and perfect your accent.</p>
          </div>
          {tab === "conversation" && (
            <Button onClick={() => setShowNew(true)} className="gap-2">
              <Plus size={16} /> New Chat
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-muted/50 p-1 rounded-xl w-fit">
          <button
            onClick={() => setTab("conversation")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === "conversation" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <MessageCircle size={16} /> Conversation
          </button>
          <button
            onClick={() => setTab("pronunciation")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === "pronunciation" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Mic size={16} /> Pronunciation
          </button>
        </div>

        {/* Pronunciation tab */}
        {tab === "pronunciation" && <PronunciationTab />}

        {/* Conversation tab */}
        {tab === "conversation" && (
          <>
            {/* New conversation setup */}
            {showNew && (
              <Card className="border-primary/30 bg-primary/5">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif font-semibold text-lg">Start a new practice session</h2>
                    <button onClick={() => setShowNew(false)} className="text-muted-foreground hover:text-foreground">
                      <X size={18} />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Language</label>
                    <div className="flex flex-wrap gap-2">
                      {languages?.map((lang) => (
                        <button
                          key={lang.id}
                          onClick={() => setSelectedLang(lang.name)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                            selectedLang === lang.name
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background border-border hover:border-primary/50"
                          }`}
                        >
                          <span>{lang.flag}</span> {lang.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Scenario level</label>
                    <div className="flex gap-2">
                      {(["beginner", "intermediate", "advanced"] as const).map((level) => (
                        <button
                          key={level}
                          onClick={() => { setScenarioLevel(level); setSelectedScenario(""); }}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium border capitalize transition-all ${
                            scenarioLevel === level
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background border-border hover:border-primary/50"
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Choose a scenario</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SCENARIOS[scenarioLevel].map((s) => (
                        <button
                          key={s}
                          onClick={() => { setSelectedScenario(s); setCustomScenario(""); }}
                          className={`text-left px-3 py-2.5 rounded-lg text-sm border transition-all ${
                            selectedScenario === s
                              ? "bg-primary/10 border-primary text-primary"
                              : "bg-background border-border hover:border-primary/40"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Or describe your own</label>
                    <Input
                      placeholder="e.g. Visiting a traditional market in Morocco..."
                      value={customScenario}
                      onChange={(e) => { setCustomScenario(e.target.value); setSelectedScenario(""); }}
                    />
                  </div>

                  <Button
                    onClick={startNewConversation}
                    disabled={!selectedLang || createConv.isPending}
                    className="w-full gap-2"
                  >
                    {createConv.isPending ? "Starting..." : <>Start Practice <ChevronRight size={16} /></>}
                  </Button>
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Session list */}
              <div className="md:col-span-1 space-y-2">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground px-1">Sessions</h2>
                {loadingConvs ? (
                  [1, 2, 3].map((i) => <Skeleton key={i} className="h-16 w-full rounded-xl" />)
                ) : convList?.length === 0 ? (
                  <div className="text-sm text-muted-foreground bg-muted/40 rounded-xl p-4 text-center">
                    <MessageCircle size={24} className="mx-auto mb-2 opacity-40" />
                    No sessions yet. Start one!
                  </div>
                ) : (
                  convList?.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => loadConversation(conv.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all group ${
                        activeConvId === conv.id
                          ? "bg-primary/10 border-primary"
                          : "bg-card border-border hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Globe size={13} className="text-primary shrink-0" />
                            <span className="text-xs font-semibold text-primary truncate">{conv.languageName}</span>
                          </div>
                          <p className="text-sm text-foreground truncate">{conv.scenario}</p>
                        </div>
                        <button
                          onClick={(e) => handleDelete(conv.id, e)}
                          className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all shrink-0"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </button>
                  ))
                )}
              </div>

              {/* Chat panel */}
              <div className="md:col-span-2">
                {!activeConvId ? (
                  <div className="h-96 flex flex-col items-center justify-center text-center bg-muted/20 rounded-2xl border-2 border-dashed border-border">
                    <MessageCircle size={40} className="text-muted-foreground/40 mb-3" />
                    <p className="text-muted-foreground font-medium">Select a session or start a new one</p>
                    <p className="text-sm text-muted-foreground/60 mt-1">Practice speaking any language with an AI native speaker</p>
                    <Button variant="outline" className="mt-4 gap-2" onClick={() => setShowNew(true)}>
                      <Plus size={16} /> Start practicing
                    </Button>
                  </div>
                ) : (
                  <Card className="flex flex-col h-[600px]">
                    <div className="flex items-center gap-3 px-5 py-4 border-b border-border shrink-0">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Globe size={16} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{activeConv?.languageName}</p>
                        <p className="text-xs text-muted-foreground">{activeConv?.scenario}</p>
                      </div>
                      <Badge variant="outline" className="ml-auto text-xs">AI Native Speaker</Badge>
                    </div>

                    <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                      {messages.length === 0 && (
                        <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                          Loading conversation…
                        </div>
                      )}
                      {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                          <div
                            className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                              msg.role === "user"
                                ? "bg-primary text-primary-foreground rounded-br-sm"
                                : "bg-muted text-foreground rounded-bl-sm"
                            }`}
                          >
                            {msg.content || (
                              <span className="flex gap-1 items-center">
                                <span className="animate-bounce inline-block w-1.5 h-1.5 rounded-full bg-current" style={{ animationDelay: "0ms" }} />
                                <span className="animate-bounce inline-block w-1.5 h-1.5 rounded-full bg-current" style={{ animationDelay: "150ms" }} />
                                <span className="animate-bounce inline-block w-1.5 h-1.5 rounded-full bg-current" style={{ animationDelay: "300ms" }} />
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                      <div ref={bottomRef} />
                    </div>

                    <div className="px-5 py-4 border-t border-border shrink-0">
                      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-3">
                        <Input
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          placeholder="Type in any language…"
                          disabled={streaming}
                          className="flex-1"
                          autoFocus
                        />
                        <Button type="submit" disabled={!input.trim() || streaming} size="icon">
                          <Send size={16} />
                        </Button>
                      </form>
                      <p className="text-xs text-muted-foreground mt-2 text-center">
                        The AI responds in {activeConv?.languageName ?? "your target language"} and gently corrects mistakes.
                      </p>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
