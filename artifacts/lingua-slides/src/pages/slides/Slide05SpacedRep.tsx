export default function Slide05SpacedRep() {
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
        05
      </div>

      <div className="absolute inset-0 flex items-center pl-[10vw] pr-[8vw]">
        {/* Left: big stat */}
        <div className="flex flex-col gap-[2vh] w-[40vw] shrink-0">
          <p
            className="font-body font-medium tracking-[0.25em] text-amber uppercase"
            style={{ fontSize: "1.6vw" }}
          >
            Vocabulary System
          </p>
          <p
            className="font-display font-extrabold text-primary leading-none"
            style={{ fontSize: "14vw" }}
          >
            5
          </p>
          <p
            className="font-display font-bold text-text leading-tight"
            style={{ fontSize: "2.8vw" }}
          >
            review levels
          </p>
          <p
            className="font-body text-muted"
            style={{ fontSize: "2vw" }}
          >
            per vocabulary card
          </p>
        </div>

        {/* Right: explanation */}
        <div className="flex flex-col gap-[2.5vh] pl-[5vw]" style={{ borderLeft: "1px solid rgba(99,102,241,0.25)" }}>
          <p
            className="font-display font-bold text-text leading-tight"
            style={{ fontSize: "2.6vw" }}
          >
            Words you see right when you need them.
          </p>

          <div className="flex flex-col gap-[2vh]">
            <div className="flex items-center gap-[2vw]">
              <div className="shrink-0 rounded-[0.4vw] px-[1.2vw] py-[0.6vh] bg-surface border border-text/10">
                <p className="font-body font-medium text-text" style={{ fontSize: "1.8vw" }}>Again</p>
              </div>
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Review tomorrow — card resets to level 0</p>
            </div>
            <div className="flex items-center gap-[2vw]">
              <div className="shrink-0 rounded-[0.4vw] px-[1.2vw] py-[0.6vh]" style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}>
                <p className="font-body font-medium text-amber" style={{ fontSize: "1.8vw" }}>Hard</p>
              </div>
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>1–30 days depending on level</p>
            </div>
            <div className="flex items-center gap-[2vw]">
              <div className="shrink-0 rounded-[0.4vw] px-[1.2vw] py-[0.6vh]" style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)" }}>
                <p className="font-body font-medium text-primary" style={{ fontSize: "1.8vw" }}>Good</p>
              </div>
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>3–60 days — the core interval</p>
            </div>
            <div className="flex items-center gap-[2vw]">
              <div className="shrink-0 rounded-[0.4vw] px-[1.2vw] py-[0.6vh]" style={{ background: "rgba(129,140,248,0.15)", border: "1px solid rgba(129,140,248,0.3)" }}>
                <p className="font-body font-medium text-accent" style={{ fontSize: "1.8vw" }}>Easy</p>
              </div>
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>7–120 days — mastery path</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
