export default function Slide07Pronunciation() {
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
        07
      </div>

      <div className="absolute inset-0 flex items-center pl-[10vw] pr-[8vw]">
        {/* Left */}
        <div className="flex flex-col gap-[2.5vh] w-[42vw] shrink-0">
          <p
            className="font-body font-medium tracking-[0.25em] text-amber uppercase"
            style={{ fontSize: "1.6vw" }}
          >
            Pronunciation Coaching
          </p>
          <h2
            className="font-display font-extrabold text-text leading-tight"
            style={{ fontSize: "4.5vw" }}
          >
            Hear the gap. Close it.
          </h2>
          <p
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "2vw" }}
          >
            Whisper transcribes the learner's spoken attempt. GPT-4o compares it against the target phrase and returns a score with precise feedback on what to improve.
          </p>
          <div className="flex flex-col gap-[1.2vh] mt-[1vh]">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-amber" />
              <p className="font-body text-text" style={{ fontSize: "1.9vw" }}>Whisper speech-to-text transcription</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-amber" />
              <p className="font-body text-text" style={{ fontSize: "1.9vw" }}>GPT-4o scoring on accuracy &amp; fluency</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-amber" />
              <p className="font-body text-text" style={{ fontSize: "1.9vw" }}>Specific improvement suggestions</p>
            </div>
          </div>
        </div>

        {/* Right: score card */}
        <div className="flex flex-col gap-[2.5vh] pl-[5vw] flex-1">
          <div
            className="rounded-[1vw] p-[2.5vw]"
            style={{ background: "rgba(17,24,39,0.9)", border: "1px solid rgba(99,102,241,0.25)" }}
          >
            <p className="font-body text-muted uppercase tracking-widest mb-[2vh]" style={{ fontSize: "1.5vw" }}>
              Pronunciation Result
            </p>
            <p className="font-body text-text mb-[1vh]" style={{ fontSize: "1.8vw" }}>
              Target phrase:
            </p>
            <p className="font-display font-bold text-text mb-[2.5vh]" style={{ fontSize: "2.4vw" }}>
              "Buenos días, ¿cómo estás?"
            </p>

            {/* Score bar */}
            <div className="flex items-center gap-[2vw] mb-[2.5vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.7vw" }}>Score</p>
              <div className="flex-1 h-[1.2vh] rounded-full bg-surface overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: "78%" }} />
              </div>
              <p className="font-display font-bold text-primary" style={{ fontSize: "2.4vw" }}>78</p>
            </div>

            <div
              className="rounded-[0.6vw] px-[1.5vw] py-[1.2vh]"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)" }}
            >
              <p className="font-body text-amber" style={{ fontSize: "1.7vw" }}>
                Good effort — soften the 'd' in 'días' and lengthen the final 's'.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
