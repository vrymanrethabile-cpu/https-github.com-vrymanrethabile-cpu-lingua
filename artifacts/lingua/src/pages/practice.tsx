import { useState, useRef, useEffect } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useListLanguages, useGetProgress, useListPracticeConversations, useCreatePracticeConversation, useDeletePracticeConversation } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListPracticeConversationsQueryKey } from "@workspace/api-client-react";
import { Send, Plus, Trash2, MessageCircle, Globe, ChevronRight, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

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

export default function Practice() {
  const queryClient = useQueryClient();
  const { data: languages } = useListLanguages();
  const { data: progress } = useGetProgress();
  const { data: convList, isLoading: loadingConvs } = useListPracticeConversations();
  const createConv = useCreatePracticeConversation();
  const deleteConv = useDeletePracticeConversation();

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

  async function loadConversation(id: number, lang: string, scenario: string) {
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

    // Kick off an opening message from the AI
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
    const assistantMsg: Message = { role: "assistant", content: "" };
    setMessages((prev) => [...prev, assistantMsg]);

    const res = await fetch(`/api/practice/conversations/${convId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: actualMsg }),
    });

    if (!res.body) { setStreaming(false); return; }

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
          if (parsed.content) {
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
    if (activeConvId === id) {
      setActiveConvId(null);
      setMessages([]);
    }
  }

  const activeConv = convList?.find((c) => c.id === activeConvId);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold">Conversation Practice</h1>
            <p className="text-muted-foreground mt-1">
              Chat with an AI native speaker in any language, any scenario.
            </p>
          </div>
          <Button onClick={() => setShowNew(true)} className="gap-2">
            <Plus size={16} /> New Chat
          </Button>
        </div>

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

              {/* Language picker */}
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

              {/* Scenario level */}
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

              {/* Scenario picker */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Choose a scenario (or type your own below)</label>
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
                <label className="text-sm font-medium text-muted-foreground">Or describe your own scenario</label>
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
          {/* Conversation list */}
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
                  onClick={() => loadConversation(conv.id, conv.languageName, conv.scenario)}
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
                {/* Header */}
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

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                  {messages.length === 0 && (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                      Loading conversation...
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
                          <span className="flex gap-1 items-center text-muted-foreground">
                            <span className="animate-bounce delay-0 inline-block w-1.5 h-1.5 rounded-full bg-current" />
                            <span className="animate-bounce delay-150 inline-block w-1.5 h-1.5 rounded-full bg-current" />
                            <span className="animate-bounce delay-300 inline-block w-1.5 h-1.5 rounded-full bg-current" />
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="px-5 py-4 border-t border-border shrink-0">
                  <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex gap-3"
                  >
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Type in any language..."
                      disabled={streaming}
                      className="flex-1"
                      autoFocus
                    />
                    <Button type="submit" disabled={!input.trim() || streaming} size="icon">
                      <Send size={16} />
                    </Button>
                  </form>
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    The AI will respond in {activeConv?.languageName ?? "your target language"} and gently correct mistakes.
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
