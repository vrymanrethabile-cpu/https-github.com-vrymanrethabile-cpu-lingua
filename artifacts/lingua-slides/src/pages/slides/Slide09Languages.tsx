export default function Slide09Languages() {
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
        09
      </div>

      <div className="absolute inset-0 flex items-center pl-[10vw] pr-[8vw]">
        {/* Left: big number */}
        <div className="flex flex-col gap-[1vh] w-[35vw] shrink-0">
          <p
            className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[1vh]"
            style={{ fontSize: "1.6vw" }}
          >
            Language Coverage
          </p>
          <p
            className="font-display font-extrabold text-primary leading-none"
            style={{ fontSize: "18vw" }}
          >
            67
          </p>
          <p
            className="font-display font-bold text-text"
            style={{ fontSize: "3vw" }}
          >
            languages
          </p>
          <p
            className="font-body text-muted"
            style={{ fontSize: "1.9vw" }}
          >
            Every language gets the same 12-module, 60-lesson 3-month curriculum.
          </p>
        </div>

        {/* Right: language name cloud */}
        <div className="flex-1 pl-[4vw] grid grid-cols-3 gap-x-[2vw] gap-y-[1.2vh]">
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Spanish</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>French</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Japanese</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Mandarin</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>German</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Italian</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Portuguese</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Korean</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Arabic</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Russian</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Hindi</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Bengali</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Turkish</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Vietnamese</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Polish</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Dutch</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Greek</p>
          <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>Swedish</p>
          <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Ukrainian</p>
          <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Hebrew</p>
          <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Indonesian</p>
          <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Thai</p>
          <p className="font-body text-muted" style={{ fontSize: "1.8vw" }}>Swahili</p>
          <p className="font-body text-muted/60" style={{ fontSize: "1.7vw" }}>+ 44 more</p>
        </div>
      </div>
    </div>
  );
}
