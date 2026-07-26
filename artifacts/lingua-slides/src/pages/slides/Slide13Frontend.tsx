export default function Slide13Frontend() {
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
        13
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          Frontend
        </p>
        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[5vh]"
          style={{ fontSize: "4.5vw" }}
        >
          React + Vite. Seven screens.
        </h2>

        <div className="grid grid-cols-2 gap-x-[5vw] gap-y-[2.5vh]">
          {/* Language Selection */}
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.4vh] shrink-0 w-[0.4vw] h-[4vh] bg-amber" />
            <div>
              <p className="font-display font-bold text-text" style={{ fontSize: "2vw" }}>Language Selection</p>
              <p className="font-body text-muted" style={{ fontSize: "1.7vw" }}>Search all 67 languages, see curriculum badge</p>
            </div>
          </div>

          {/* Dashboard */}
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.4vh] shrink-0 w-[0.4vw] h-[4vh] bg-primary" />
            <div>
              <p className="font-display font-bold text-text" style={{ fontSize: "2vw" }}>Dashboard</p>
              <p className="font-body text-muted" style={{ fontSize: "1.7vw" }}>Streak, XP, weekly heatmap, module progress</p>
            </div>
          </div>

          {/* Curriculum */}
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.4vh] shrink-0 w-[0.4vw] h-[4vh] bg-accent" />
            <div>
              <p className="font-display font-bold text-text" style={{ fontSize: "2vw" }}>Curriculum</p>
              <p className="font-body text-muted" style={{ fontSize: "1.7vw" }}>Month-by-month module map with unlock logic</p>
            </div>
          </div>

          {/* Lesson Player */}
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.4vh] shrink-0 w-[0.4vw] h-[4vh] bg-amber" />
            <div>
              <p className="font-display font-bold text-text" style={{ fontSize: "2vw" }}>Lesson Player</p>
              <p className="font-body text-muted" style={{ fontSize: "1.7vw" }}>Intro → vocab cards → exercises → XP award</p>
            </div>
          </div>

          {/* Vocab Review */}
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.4vh] shrink-0 w-[0.4vw] h-[4vh] bg-primary" />
            <div>
              <p className="font-display font-bold text-text" style={{ fontSize: "2vw" }}>Vocab Review</p>
              <p className="font-body text-muted" style={{ fontSize: "1.7vw" }}>Flip-card SRS — Again / Hard / Good / Easy</p>
            </div>
          </div>

          {/* Practice */}
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.4vh] shrink-0 w-[0.4vw] h-[4vh] bg-accent" />
            <div>
              <p className="font-display font-bold text-text" style={{ fontSize: "2vw" }}>Practice</p>
              <p className="font-body text-muted" style={{ fontSize: "1.7vw" }}>AI conversation + pronunciation coaching tabs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
