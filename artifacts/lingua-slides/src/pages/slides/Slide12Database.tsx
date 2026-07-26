export default function Slide12Database() {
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
        12
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          Data Architecture
        </p>
        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[4.5vh]"
          style={{ fontSize: "4vw" }}
        >
          PostgreSQL + Drizzle ORM
        </h2>

        {/* Tables grid */}
        <div className="grid grid-cols-4 gap-[2vw]">
          {/* languages */}
          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(99,102,241,0.25)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-primary/20">
              <p className="font-display font-bold text-primary" style={{ fontSize: "1.6vw" }}>languages</p>
            </div>
            <div className="px-[1.4vw] py-[1vh] flex flex-col gap-[0.5vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>id · name</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>flag · difficulty</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>speakerCount</p>
            </div>
          </div>

          {/* modules */}
          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(99,102,241,0.25)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-primary/20">
              <p className="font-display font-bold text-primary" style={{ fontSize: "1.6vw" }}>modules</p>
            </div>
            <div className="px-[1.4vw] py-[1vh] flex flex-col gap-[0.5vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>id · languageId</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>title · monthNumber</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>weekNumber · order</p>
            </div>
          </div>

          {/* lessons */}
          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(245,158,11,0.3)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-amber/20">
              <p className="font-display font-bold text-amber" style={{ fontSize: "1.6vw" }}>lessons</p>
            </div>
            <div className="px-[1.4vw] py-[1vh] flex flex-col gap-[0.5vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>id · moduleId</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>title · type</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>orderIndex · xpReward</p>
            </div>
          </div>

          {/* vocab_cards */}
          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(129,140,248,0.3)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-accent/20">
              <p className="font-display font-bold text-accent" style={{ fontSize: "1.6vw" }}>vocab_cards</p>
            </div>
            <div className="px-[1.4vw] py-[1vh] flex flex-col gap-[0.5vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>id · lessonId</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>word · translation</p>
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>reviewLevel · nextReviewAt</p>
            </div>
          </div>
        </div>

        {/* Second row */}
        <div className="grid grid-cols-4 gap-[2vw] mt-[2vh]">
          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(99,102,241,0.2)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-primary/10">
              <p className="font-display font-bold text-primary/70" style={{ fontSize: "1.6vw" }}>exercises</p>
            </div>
            <div className="px-[1.4vw] py-[1vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>5 exercise types</p>
            </div>
          </div>

          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(99,102,241,0.2)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-primary/10">
              <p className="font-display font-bold text-primary/70" style={{ fontSize: "1.6vw" }}>progress</p>
            </div>
            <div className="px-[1.4vw] py-[1vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>XP · streak · level</p>
            </div>
          </div>

          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(99,102,241,0.2)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-primary/10">
              <p className="font-display font-bold text-primary/70" style={{ fontSize: "1.6vw" }}>conversations</p>
            </div>
            <div className="px-[1.4vw] py-[1vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>AI chat history</p>
            </div>
          </div>

          <div className="rounded-[0.6vw] overflow-hidden" style={{ border: "1px solid rgba(99,102,241,0.2)" }}>
            <div className="px-[1.4vw] py-[0.9vh] bg-primary/10">
              <p className="font-display font-bold text-primary/70" style={{ fontSize: "1.6vw" }}>daily_activity</p>
            </div>
            <div className="px-[1.4vw] py-[1vh]">
              <p className="font-body text-muted" style={{ fontSize: "1.5vw" }}>YYYY-MM-DD keyed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
