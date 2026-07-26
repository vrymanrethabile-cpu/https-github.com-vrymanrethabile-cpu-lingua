export default function Slide16Extensible() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-body">
      {/* Large decorative ring */}
      <div
        className="absolute top-[-20vh] right-[-12vw] rounded-full"
        style={{
          width: "70vw",
          height: "70vw",
          border: "1px solid rgba(99,102,241,0.12)",
        }}
      />
      <div
        className="absolute top-[-10vh] right-[-6vw] rounded-full"
        style={{
          width: "55vw",
          height: "55vw",
          border: "1px solid rgba(99,102,241,0.08)",
        }}
      />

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
        16
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[30vw]">
        <p
          className="font-body font-medium tracking-[0.3em] text-primary uppercase mb-[3vh]"
          style={{ fontSize: "1.8vw" }}
        >
          Architecture
        </p>
        <h2
          className="font-display font-extrabold text-text leading-[0.9] tracking-tight mb-[5vh]"
          style={{ fontSize: "7vw" }}
        >
          Open.
          <br />
          Extensible.
          <br />
          <span className="text-primary">Type-safe.</span>
        </h2>
        <p
          className="font-body text-muted leading-relaxed"
          style={{ fontSize: "2.2vw", maxWidth: "36vw" }}
        >
          Every layer speaks the same OpenAPI contract. Add a new language, a new lesson type, or a new AI model — the system adapts without breaking.
        </p>
      </div>
    </div>
  );
}
