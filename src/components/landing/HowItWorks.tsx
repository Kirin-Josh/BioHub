const steps = [
  { n: "01", title: "Claim your URL", desc: "Pick a handle. We reserve your slug on biohub.app instantly." },
  { n: "02", title: "Add links & blocks", desc: "Drop in socials, embeds, and copy—drag to reorder anytime." },
  { n: "03", title: "Publish & share", desc: "One link for bios, decks, and campaigns. Update without redeploying." },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 border-t border-white/[0.06] bg-ink-950/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-center text-3xl font-bold text-white sm:text-4xl">
          How it works
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-zinc-400">
          Three calm steps from blank canvas to a page you are proud to put in
          your bio.
        </p>
        <ol className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li
              key={s.n}
              className="relative rounded-2xl border border-white/[0.06] bg-ink-900/80 p-8 pt-12"
            >
              <span className="font-display absolute left-8 top-6 text-4xl font-bold text-white/[0.06]">
                {s.n}
              </span>
              <div className="h-px w-12 bg-gradient-to-r from-mint to-transparent" />
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
