export default function Slide02Problem() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg font-body">
      {/* Subtle grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
          backgroundSize: "8vw 8vw",
        }}
      />
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />

      {/* Slide number top-right */}
      <div
        className="absolute top-[4vh] right-[5vw] font-display font-bold text-primary/20 tracking-widest"
        style={{ fontSize: "2.2vw" }}
      >
        02
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[10vw]">
        {/* Label */}
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          The Problem
        </p>

        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[6vh]"
          style={{ fontSize: "5.5vw" }}
        >
          Why learners quit
        </h2>

        {/* Four points in two columns */}
        <div className="grid grid-cols-2 gap-x-[6vw] gap-y-[4vh]">
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.5vh] shrink-0 w-[0.5vw] h-[4vh] bg-primary" />
            <p
              className="font-body text-text/90 leading-snug"
              style={{ fontSize: "2.6vw", textWrap: "pretty" }}
            >
              Most people quit language apps within 2 weeks
            </p>
          </div>
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.5vh] shrink-0 w-[0.5vw] h-[4vh] bg-primary" />
            <p
              className="font-body text-text/90 leading-snug"
              style={{ fontSize: "2.6vw", textWrap: "pretty" }}
            >
              No structure — random vocab with no progression
            </p>
          </div>
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.5vh] shrink-0 w-[0.5vw] h-[4vh] bg-primary" />
            <p
              className="font-body text-text/90 leading-snug"
              style={{ fontSize: "2.6vw", textWrap: "pretty" }}
            >
              Zero real conversation practice
            </p>
          </div>
          <div className="flex items-start gap-[2vw]">
            <div className="mt-[0.5vh] shrink-0 w-[0.5vw] h-[4vh] bg-primary" />
            <p
              className="font-body text-text/90 leading-snug"
              style={{ fontSize: "2.6vw", textWrap: "pretty" }}
            >
              No feedback on pronunciation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
