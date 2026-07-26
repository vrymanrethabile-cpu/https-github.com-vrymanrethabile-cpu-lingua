export default function Slide11APIDesign() {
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
        11
      </div>

      <div className="absolute inset-0 flex items-center pl-[10vw] pr-[8vw]">
        {/* Left */}
        <div className="flex flex-col gap-[2vh] w-[36vw] shrink-0">
          <p
            className="font-body font-medium tracking-[0.25em] text-amber uppercase"
            style={{ fontSize: "1.6vw" }}
          >
            API Design
          </p>
          <h2
            className="font-display font-extrabold text-text leading-tight"
            style={{ fontSize: "3.8vw" }}
          >
            OpenAPI-first, end to end.
          </h2>
          <p
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: "1.9vw" }}
          >
            A single source-of-truth YAML spec drives Zod validation on the server and React Query hooks on the client — both generated automatically by Orval.
          </p>
          <div className="flex flex-col gap-[1vh] mt-[1vh]">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-primary" />
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>lib/api-spec/openapi.yaml</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-primary" />
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>lib/api-zod → server validation</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[2.5vh] shrink-0 bg-primary" />
              <p className="font-body text-text" style={{ fontSize: "1.8vw" }}>lib/api-client-react → typed hooks</p>
            </div>
          </div>
        </div>

        {/* Right: endpoint list */}
        <div
          className="flex-1 ml-[4vw] rounded-[0.8vw] p-[2.5vw]"
          style={{ background: "rgba(17,24,39,0.95)", border: "1px solid rgba(99,102,241,0.2)", fontFamily: "monospace" }}
        >
          <p className="text-muted uppercase tracking-widest mb-[2vh]" style={{ fontSize: "1.4vw" }}>Endpoints</p>

          <div className="flex flex-col gap-[1.2vh]">
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-primary font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>GET</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/languages</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-primary font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>GET</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/languages/:id/modules</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-primary font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>GET</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/modules/:id/lessons</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-primary font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>GET</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/lessons/:id</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-amber font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>POST</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/lessons/:id/complete</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-amber font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>POST</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/vocab/:id/review</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-amber font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>POST</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/practice/conversations</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-accent font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>SSE</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/practice/:id/message</span>
            </div>
            <div className="flex gap-[2vw] items-baseline">
              <span className="text-amber font-bold" style={{ fontSize: "1.6vw", minWidth: "4vw" }}>POST</span>
              <span className="text-text" style={{ fontSize: "1.6vw" }}>/api/pronunciation/assess</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
