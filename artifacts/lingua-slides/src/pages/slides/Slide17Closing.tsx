export default function Slide17Closing() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-body">
      {/* Background grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)",
          backgroundSize: "8vw 8vw",
        }}
      />
      {/* Left accent bar — amber for the close */}
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-amber" />

      {/* Top-right decorative circles */}
      <div
        className="absolute top-[-12vh] right-[-10vw] rounded-full"
        style={{ width: "50vw", height: "50vw", border: "1px solid rgba(99,102,241,0.15)" }}
      />
      <div
        className="absolute top-[-7vh] right-[-5vw] rounded-full"
        style={{ width: "38vw", height: "38vw", border: "1px solid rgba(99,102,241,0.09)" }}
      />
      <div
        className="absolute top-[-2vh] right-[0vw] rounded-full"
        style={{ width: "27vw", height: "27vw", border: "1px solid rgba(99,102,241,0.06)" }}
      />

      {/* Slide number */}
      <div
        className="absolute top-[4vh] right-[5vw] font-display font-bold text-primary/20 tracking-widest"
        style={{ fontSize: "2.2vw" }}
      >
        17
      </div>

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[22vw]">
        <p
          className="font-body font-medium tracking-[0.3em] text-amber uppercase mb-[3vh]"
          style={{ fontSize: "1.8vw" }}
        >
          Language Learning Platform
        </p>

        <h1
          className="font-display font-extrabold text-text leading-[0.95] tracking-tight mb-[4vh]"
          style={{ fontSize: "12vw" }}
        >
          Lingua
        </h1>

        <div className="flex items-center gap-[2vw] mb-[5vh]">
          <div className="h-[0.35vh] w-[6vw] bg-primary" />
          <p
            className="font-body font-medium text-muted"
            style={{ fontSize: "2.4vw" }}
          >
            67 languages. 3 months. No excuses.
          </p>
        </div>

        <div className="flex flex-col gap-[1.5vh]">
          <p
            className="font-body text-muted/60"
            style={{ fontSize: "1.9vw" }}
          >
            Structured curriculum — Spaced repetition — AI conversation — Pronunciation coaching
          </p>
        </div>
      </div>
    </div>
  );
}
