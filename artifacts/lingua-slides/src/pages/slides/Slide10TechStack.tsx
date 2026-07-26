export default function Slide10TechStack() {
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
        10
      </div>

      <div className="absolute inset-0 flex flex-col justify-center pl-[10vw] pr-[8vw]">
        <p
          className="font-body font-medium tracking-[0.25em] text-amber uppercase mb-[2vh]"
          style={{ fontSize: "1.6vw" }}
        >
          Tech Stack
        </p>
        <h2
          className="font-display font-extrabold text-text tracking-tight leading-none mb-[5vh]"
          style={{ fontSize: "4.5vw" }}
        >
          Modern. Contract-first. Type-safe.
        </h2>

        <div className="grid grid-cols-2 gap-[3vw]">
          {/* Frontend */}
          <div className="flex flex-col gap-[1.5vh]">
            <p
              className="font-display font-bold text-primary uppercase tracking-wider"
              style={{ fontSize: "1.7vw" }}
            >
              Frontend
            </p>
            <div className="h-[0.3vh] w-full bg-primary/30 mb-[0.5vh]" />
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>React 19 + Vite 6</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>Tailwind CSS v4 + shadcn/ui</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>TanStack Query (React Query)</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>Wouter (client routing)</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>Orval codegen (OpenAPI → hooks)</p>
          </div>

          {/* Backend */}
          <div className="flex flex-col gap-[1.5vh]">
            <p
              className="font-display font-bold text-amber uppercase tracking-wider"
              style={{ fontSize: "1.7vw" }}
            >
              Backend &amp; Infra
            </p>
            <div className="h-[0.3vh] w-full bg-amber/30 mb-[0.5vh]" />
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>Node.js 24 + Express 5</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>PostgreSQL + Drizzle ORM</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>Zod v4 validation (drizzle-zod)</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>OpenAI GPT-4o + Whisper</p>
            <p className="font-body text-text" style={{ fontSize: "2vw" }}>pnpm monorepo (TypeScript 5.9)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
