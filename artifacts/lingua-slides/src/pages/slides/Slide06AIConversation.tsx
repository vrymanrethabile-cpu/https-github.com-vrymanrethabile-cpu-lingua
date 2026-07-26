export default function Slide06AIConversation() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-body">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
          backgroundSize: "8vw 8vw",
        }}
      />
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div
        className="absolute top-[4vh] right-[5vw] font-display font-bold text-primary/20 tracking-widest"
        style={{ fontSize: "2.2vw" }}
      >
        06
      </div>

      <div className="absolute inset-0 flex items-center pl-[10vw] pr-[8vw]">
        {/* Left */}
        <div className="flex flex-col gap-[2.5vh] w-[40vw] shrink-0">
          <p
            className="font-body font-medium tracking-[0.25em] text-amber uppercase"
            style={{ fontSize: "1.6vw" }}
          >
            AI Conversation
          </p>
          <h2
            className="font-display font-extrabold text-text leading-tight"
            style={{ fontSize: "4.5vw" }}
          >
            Real conversations. Real feedback.
          </h2>
          <p
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Powered by GPT-4o — users choose a scenario, topic, or free-form chat. The AI responds naturally in the target language and adapts to the learner's level.
          </p>
          <div className="flex flex-col gap-[1.2vh] mt-[1vh]">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-primary" />
              <p className="font-body text-text" style={{ fontSize: "1.9vw" }}>Scenario-based conversations</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-primary" />
              <p className="font-body text-text" style={{ fontSize: "1.9vw" }}>Streaming replies via SSE</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-primary" />
              <p className="font-body text-text" style={{ fontSize: "1.9vw" }}>Full conversation history</p>
            </div>
          </div>
        </div>

        {/* Right: mock conversation */}
        <div className="flex flex-col gap-[1.8vh] pl-[5vw] flex-1">
          {/* AI message */}
          <div className="flex gap-[1.5vw] items-start">
            <div
              className="shrink-0 w-[3.5vw] h-[3.5vw] rounded-full bg-primary flex items-center justify-center"
            >
              <p className="font-display font-bold text-white" style={{ fontSize: "1.5vw" }}>AI</p>
            </div>
            <div
              className="rounded-[0.8vw] px-[2vw] py-[1.5vh] max-w-[25vw]"
              style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)" }}
            >
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>
                Hola! ¿Cómo puedo ayudarte hoy?
              </p>
              <p className="font-body text-muted mt-[0.5vh]" style={{ fontSize: "1.5vw" }}>
                Hello! How can I help you today?
              </p>
            </div>
          </div>

          {/* User message */}
          <div className="flex gap-[1.5vw] items-start justify-end">
            <div
              className="rounded-[0.8vw] px-[2vw] py-[1.5vh] max-w-[25vw]"
              style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.25)" }}
            >
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>
                Quiero practicar pedir comida.
              </p>
              <p className="font-body text-muted mt-[0.5vh]" style={{ fontSize: "1.5vw" }}>
                I want to practise ordering food.
              </p>
            </div>
            <div
              className="shrink-0 w-[3.5vw] h-[3.5vw] rounded-full bg-surface flex items-center justify-center"
              style={{ border: "1px solid rgba(245,158,11,0.4)" }}
            >
              <p className="font-display font-bold text-amber" style={{ fontSize: "1.5vw" }}>U</p>
            </div>
          </div>

          {/* AI reply */}
          <div className="flex gap-[1.5vw] items-start">
            <div className="shrink-0 w-[3.5vw] h-[3.5vw] rounded-full bg-primary flex items-center justify-center">
              <p className="font-display font-bold text-white" style={{ fontSize: "1.5vw" }}>AI</p>
            </div>
            <div
              className="rounded-[0.8vw] px-[2vw] py-[1.5vh] max-w-[25vw]"
              style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)" }}
            >
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>
                ¡Perfecto! Imagina que estás en un restaurante...
              </p>
              <p className="font-body text-muted mt-[0.5vh]" style={{ fontSize: "1.5vw" }}>
                Perfect! Imagine you are in a restaurant...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
