const items = [
  {
    title: "Themes that feel bespoke",
    body: "Free and premium looks with typography and color tuned for readability—not generic templates.",
    icon: "◆",
  },
  {
    title: "Analytics you can act on",
    body: "Clicks, page views, devices, and referrers. Know what resonates without drowning in dashboards.",
    icon: "◇",
  },
  {
    title: "Custom domains",
    body: "Point your own domain with guided DNS. SSL-ready flows when you connect your provider.",
    icon: "○",
  },
  {
    title: "Blocks & links",
    body: "From simple buttons to rich embeds—reorder, style, and publish when you are ready.",
    icon: "▫",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you need to{" "}
            <span className="text-gradient">own your presence.</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Built around creators and small teams who want polish without a
            week-long setup.
          </p>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-800/40 p-6 transition hover:border-mint/25 hover:bg-ink-800/70"
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.04] text-lg text-mint transition group-hover:bg-mint/10">
                {item.icon}
              </span>
              <h3 className="font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {item.body}
              </p>
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-mint/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
