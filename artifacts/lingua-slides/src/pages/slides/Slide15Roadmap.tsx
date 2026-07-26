export default function Slide15Roadmap() {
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
        15
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          What's Next
        </p>
        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[5vh]"
          style={{ fontSize: "4.5vw" }}
        >
          The roadmap ahead.
        </h2>

        <div className="grid grid-cols-3 gap-[2.5vw]">
          {/* Near term */}
          <div className="flex flex-col gap-[1.5vh]">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[2vw] h-[2vw] rounded-full bg-primary shrink-0" />
              <p className="font-display font-bold text-primary" style={{ fontSize: "2vw" }}>Now</p>
            </div>
            <div className="flex flex-col gap-[1.2vh] pl-[3.5vw]">
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>67 languages, full curriculum</p>
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>AI conversation practice</p>
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Pronunciation coaching</p>
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Spaced repetition SRS</p>
            </div>
          </div>

          {/* Mid term */}
          <div className="flex flex-col gap-[1.5vh]">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[2vw] h-[2vw] rounded-full bg-amber shrink-0" />
              <p className="font-display font-bold text-amber" style={{ fontSize: "2vw" }}>Coming soon</p>
            </div>
            <div className="flex flex-col gap-[1.2vh] pl-[3.5vw]">
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>User authentication</p>
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Multi-user progress tracking</p>
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Native vocab per language</p>
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Audio playback for words</p>
            </div>
          </div>

          {/* Future */}
          <div className="flex flex-col gap-[1.5vh]">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[2vw] h-[2vw] rounded-full bg-surface border border-muted/30 shrink-0" />
              <p className="font-display font-bold text-muted" style={{ fontSize: "2vw" }}>Future</p>
            </div>
            <div className="flex flex-col gap-[1.2vh] pl-[3.5vw]">
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Community word lists</p>
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Video lesson integration</p>
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Social streaks &amp; leaderboards</p>
              <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Mobile app (Expo)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
