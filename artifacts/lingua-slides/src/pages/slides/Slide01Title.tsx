export default function Slide01Title() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-body">
      {/* Background grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)",
          backgroundSize: "8vw 8vw",
        }}
      />
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      {/* Top-right decorative circle */}
      <div
        className="absolute top-[-10vh] right-[-8vw] rounded-full border border-primary/20"
        style={{ width: "45vw", height: "45vw" }}
      />
      <div
        className="absolute top-[-6vh] right-[-4vw] rounded-full border border-primary/10"
        style={{ width: "35vw", height: "35vw" }}
      />

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[20vw]">
        {/* Label */}
        <p
          className="font-body font-medium tracking-[0.3em] text-primary uppercase mb-[3vh]"
          style={{ fontSize: "1.8vw" }}
        >
          Language Learning Platform
        </p>

        {/* Hero headline */}
        <h1
          className="font-display font-extrabold text-text leading-[0.95] tracking-tight mb-[4vh]"
          style={{ fontSize: "11vw", textWrap: "balance" }}
        >
          Lingua
        </h1>

        {/* Amber rule */}
        <div className="flex items-center gap-[2vw] mb-[4vh]">
          <div className="h-[0.35vh] w-[6vw] bg-amber" />
          <p
            className="font-body font-medium text-muted"
            style={{ fontSize: "2.4vw" }}
          >
            Learn any language in 3 months
          </p>
        </div>

        {/* Subtitle */}
        <p
          className="font-body text-muted/70"
          style={{ fontSize: "2vw", maxWidth: "40vw", textWrap: "pretty" }}
        >
          A full-stack platform with structured curriculum, spaced repetition, and AI-powered practice.
        </p>
      </div>

      {/* Bottom slide number */}
      <div
        className="absolute bottom-[4vh] right-[5vw] font-display font-bold text-primary/30 tracking-widest"
        style={{ fontSize: "2.2vw" }}
      >
        01
      </div>
    </div>
  );
}
