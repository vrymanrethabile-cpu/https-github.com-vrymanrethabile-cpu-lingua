export default function Slide14Numbers() {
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
        14
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[3vh]"
          style={{ fontSize: "1.6vw" }}
        >
          By the Numbers
        </p>

        {/* Two rows of big stats */}
        <div className="grid grid-cols-4 gap-[3vw]">
          <div className="flex flex-col">
            <p className="font-display font-extrabold text-primary leading-none" style={{ fontSize: "9vw" }}>67</p>
            <p className="font-body text-text mt-[1vh]" style={{ fontSize: "2vw" }}>languages</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>full 3-month curriculum each</p>
          </div>
          <div className="flex flex-col">
            <p className="font-display font-extrabold text-amber leading-none" style={{ fontSize: "9vw" }}>12</p>
            <p className="font-body text-text mt-[1vh]" style={{ fontSize: "2vw" }}>modules</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>per language</p>
          </div>
          <div className="flex flex-col">
            <p className="font-display font-extrabold text-accent leading-none" style={{ fontSize: "9vw" }}>60</p>
            <p className="font-body text-text mt-[1vh]" style={{ fontSize: "2vw" }}>lessons</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>per language</p>
          </div>
          <div className="flex flex-col">
            <p className="font-display font-extrabold text-text leading-none" style={{ fontSize: "9vw" }}>5</p>
            <p className="font-body text-text mt-[1vh]" style={{ fontSize: "2vw" }}>lesson types</p>
            <p className="font-body text-muted" style={{ fontSize: "1.6vw" }}>vocab · grammar · conversation · listening · review</p>
          </div>
        </div>
      </div>
    </div>
  );
}
