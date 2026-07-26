export default function Slide08Dashboard() {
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
        08
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          Progress &amp; Dashboard
        </p>
        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[5vh]"
          style={{ fontSize: "4.5vw" }}
        >
          Progress you can see every day.
        </h2>

        {/* Stats grid 2x2 */}
        <div className="grid grid-cols-4 gap-[2vw]">
          {/* Streak */}
          <div
            className="rounded-[0.8vw] p-[2vw] flex flex-col gap-[1vh]"
            style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}
          >
            <p className="font-body text-amber uppercase tracking-widest" style={{ fontSize: "1.4vw" }}>Streak</p>
            <p className="font-display font-extrabold text-amber leading-none" style={{ fontSize: "6vw" }}>14</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>days in a row</p>
          </div>

          {/* XP */}
          <div
            className="rounded-[0.8vw] p-[2vw] flex flex-col gap-[1vh]"
            style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}
          >
            <p className="font-body text-primary uppercase tracking-widest" style={{ fontSize: "1.4vw" }}>XP Earned</p>
            <p className="font-display font-extrabold text-primary leading-none" style={{ fontSize: "6vw" }}>480</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>experience points</p>
          </div>

          {/* Lessons */}
          <div
            className="rounded-[0.8vw] p-[2vw] flex flex-col gap-[1vh]"
            style={{ background: "rgba(129,140,248,0.08)", border: "1px solid rgba(129,140,248,0.2)" }}
          >
            <p className="font-body text-accent uppercase tracking-widest" style={{ fontSize: "1.4vw" }}>Lessons</p>
            <p className="font-display font-extrabold text-accent leading-none" style={{ fontSize: "6vw" }}>12</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>completed</p>
          </div>

          {/* Vocab due */}
          <div
            className="rounded-[0.8vw] p-[2vw] flex flex-col gap-[1vh]"
            style={{ background: "rgba(148,163,184,0.06)", border: "1px solid rgba(148,163,184,0.15)" }}
          >
            <p className="font-body text-muted uppercase tracking-widest" style={{ fontSize: "1.4vw" }}>Due Today</p>
            <p className="font-display font-extrabold text-text leading-none" style={{ fontSize: "6vw" }}>7</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>vocab cards</p>
          </div>
        </div>

        <p
          className="font-body text-muted mt-[3vh]"
          style={{ fontSize: "1.8vw" }}
        >
          Daily activity heatmap, weekly XP bar, and module-level progress — all computed live from the database.
        </p>
      </div>
    </div>
  );
}
