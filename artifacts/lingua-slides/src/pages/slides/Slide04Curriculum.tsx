export default function Slide04Curriculum() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-body">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px)",
          backgroundSize: "8vw 8vw",
        }}
      />
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div
        className="absolute top-[4vh] right-[5vw] font-display font-bold text-primary/20 tracking-widest"
        style={{ fontSize: "2.2vw" }}
      >
        04
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          Curriculum
        </p>
        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[5vh]"
          style={{ fontSize: "4.5vw" }}
        >
          12 weeks. 60 lessons. One goal.
        </h2>

        {/* Three month columns */}
        <div className="grid grid-cols-3 gap-[2.5vw]">
          {/* Month 1 */}
          <div className="rounded-[0.6vw] overflow-hidden" style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
            <div className="bg-primary px-[1.5vw] py-[1.2vh]">
              <p className="font-display font-bold text-white" style={{ fontSize: "1.7vw" }}>Month 1 — Foundations</p>
            </div>
            <div className="px-[1.5vw] py-[1.5vh] flex flex-col gap-[0.8vh]">
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 1 — Absolute Basics</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 2 — Numbers &amp; Time</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 3 — Family &amp; People</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 4 — Food &amp; Drink</p>
              <p className="font-body text-muted/60 mt-[0.5vh]" style={{ fontSize: "1.5vw" }}>5 lessons per week</p>
            </div>
          </div>

          {/* Month 2 */}
          <div className="rounded-[0.6vw] overflow-hidden" style={{ background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.2)" }}>
            <div className="bg-amber px-[1.5vw] py-[1.2vh]">
              <p className="font-display font-bold text-bg" style={{ fontSize: "1.7vw" }}>Month 2 — Daily Life</p>
            </div>
            <div className="px-[1.5vw] py-[1.5vh] flex flex-col gap-[0.8vh]">
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 5 — Getting Around</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 6 — Home &amp; Daily Life</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 7 — Shopping &amp; Money</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 8 — Health &amp; Body</p>
              <p className="font-body text-muted/60 mt-[0.5vh]" style={{ fontSize: "1.5vw" }}>5 lessons per week</p>
            </div>
          </div>

          {/* Month 3 */}
          <div className="rounded-[0.6vw] overflow-hidden" style={{ background: "rgba(129,140,248,0.07)", border: "1px solid rgba(129,140,248,0.2)" }}>
            <div className="bg-accent px-[1.5vw] py-[1.2vh]">
              <p className="font-display font-bold text-bg" style={{ fontSize: "1.7vw" }}>Month 3 — Fluency</p>
            </div>
            <div className="px-[1.5vw] py-[1.5vh] flex flex-col gap-[0.8vh]">
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 9 — Work &amp; Study</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 10 — Travel &amp; Culture</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 11 — Emotions &amp; Opinions</p>
              <p className="font-body text-text" style={{ fontSize: "1.7vw" }}>Week 12 — Advanced Conversation</p>
              <p className="font-body text-muted/60 mt-[0.5vh]" style={{ fontSize: "1.5vw" }}>5 lessons per week</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
