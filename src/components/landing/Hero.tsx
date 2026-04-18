import { Button } from "@/components/shared/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-hero" />
      <div className="pointer-events-none absolute inset-0 noise opacity-70" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(9, 11, 16, 0.2), transparent), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-zinc-400 opacity-0">
          <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_12px_#34d399]" />
          Link in bio, elevated
        </p>
        <h1 className="font-display max-w-4xl animate-fade-up text-4xl font-bold leading-[1.08] tracking-tight text-white opacity-0 delay-100 sm:text-6xl sm:leading-[1.05] md:text-7xl">
          Your story,{" "}
          <span className="text-gradient">one luminous page.</span>
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-zinc-400 opacity-0 delay-200 sm:text-xl">
          BioHub turns scattered links into a curated experience—themes,
          analytics, and domains that feel as considered as your work.
        </p>
        <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-4 opacity-0 delay-300">
          <Button href="/register" className="px-8 py-3 text-base">
            Start for free
          </Button>
          <Button variant="secondary" href="/janedoe" className="px-8 py-3 text-base">
            View live demo
          </Button>
        </div>
        <div className="mt-16 animate-fade-up opacity-0 delay-400">
          <div className="relative mx-auto max-w-3xl rounded-2xl border border-white/10 bg-ink-800/60 p-1 shadow-card backdrop-blur-sm">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/10 to-transparent opacity-50" />
            <div className="relative overflow-hidden rounded-xl bg-ink-950">
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-coral/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint/80" />
                <span className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-center text-xs text-zinc-500">
                  biohub.app/yourname
                </span>
              </div>
              <div className="grid gap-6 p-8 sm:grid-cols-[1fr,1.1fr] sm:items-center">
                <div className="space-y-4">
                  <div className="mx-auto h-20 w-20 animate-float rounded-2xl bg-gradient-to-br from-mint/40 to-iris/30 ring-1 ring-white/10" />
                  <div className="space-y-2 text-center sm:text-left">
                    <p className="font-display text-xl font-semibold text-white">
                      Alex Rivera
                    </p>
                    <p className="text-sm text-zinc-500">
                      Designer · Photographer · Berlin
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {["Portfolio", "Newsletter", "Print shop", "Contact"].map(
                    (label, i) => (
                      <div
                        key={label}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 transition hover:border-mint/20 hover:bg-white/[0.06]"
                        style={{ animationDelay: `${500 + i * 80}ms` }}
                      >
                        <span>{label}</span>
                        <span className="text-zinc-600">→</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
