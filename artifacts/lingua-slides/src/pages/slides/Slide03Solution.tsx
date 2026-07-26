export default function Slide03Solution() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-body">
      {/* Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
          backgroundSize: "8vw 8vw",
        }}
      />
      {/* Left accent */}
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      {/* Slide number */}
      <div
        className="absolute top-[4vh] right-[5vw] font-display font-bold text-primary/20 tracking-widest"
        style={{ fontSize: "2.2vw" }}
      >
        03
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          The Solution
        </p>
        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[6vh]"
          style={{ fontSize: "5vw" }}
        >
          Structure beats motivation.
        </h2>

        {/* Three columns */}
        <div className="grid grid-cols-3 gap-[3vw]">
          {/* Pillar 1 */}
          <div className="flex flex-col gap-[1.5vh]">
            <div className="w-[3vw] h-[0.4vh] bg-primary mb-[1vh]" />
            <p
              className="font-display font-bold text-text leading-tight"
              style={{ fontSize: "2.4vw" }}
            >
              3-Month Curriculum
            </p>
            <p
              className="font-body text-muted leading-relaxed"
              style={{ fontSize: "1.9vw" }}
            >
              12 progressive modules — 60 lessons — built on pedagogical sequencing so each week builds on the last.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col gap-[1.5vh]">
            <div className="w-[3vw] h-[0.4vh] bg-amber mb-[1vh]" />
            <p
              className="font-display font-bold text-text leading-tight"
              style={{ fontSize: "2.4vw" }}
            >
              Spaced Repetition
            </p>
            <p
              className="font-body text-muted leading-relaxed"
              style={{ fontSize: "1.9vw" }}
            >
              Vocab cards reviewed at precisely the right intervals — Again, Hard, Good, Easy — so words stick long-term.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col gap-[1.5vh]">
            <div className="w-[3vw] h-[0.4vh] bg-accent mb-[1vh]" />
            <p
              className="font-display font-bold text-text leading-tight"
              style={{ fontSize: "2.4vw" }}
            >
              AI Practice
            </p>
            <p
              className="font-body text-muted leading-relaxed"
              style={{ fontSize: "1.9vw" }}
            >
              Real-time conversation with GPT-4o and pronunciation scoring via Whisper — feedback no human tutor could match for scale.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
