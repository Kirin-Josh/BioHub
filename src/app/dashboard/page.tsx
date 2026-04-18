import Link from "next/link";

const stats = [
  { label: "Page views", value: "12.4k", delta: "+18%", tone: "mint" as const },
  { label: "Link clicks", value: "3.02k", delta: "+6%", tone: "iris" as const },
  { label: "Top link", value: "Portfolio", delta: "42%", tone: "coral" as const },
];

const toneClass = {
  mint: "from-mint/20 to-mint/5 text-mint",
  iris: "from-iris/20 to-iris/5 text-iris",
  coral: "from-coral/20 to-coral/5 text-coral",
};

export default function DashboardHomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">
          Good evening
        </h1>
        <p className="mt-1 text-zinc-500">
          Here is how your BioHub is performing this week.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-800/50 p-6"
          >
            <div
              className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${toneClass[s.tone]} opacity-40 blur-2xl`}
            />
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              {s.label}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-white">
              {s.value}
            </p>
            <p
              className={`mt-1 text-sm ${
                s.tone === "mint"
                  ? "text-mint"
                  : s.tone === "iris"
                    ? "text-iris"
                    : "text-coral"
              }`}
            >
              {s.delta} vs last week
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="rounded-2xl border border-white/[0.07] bg-ink-800/40 p-6">
          <h2 className="font-display text-lg font-semibold text-white">
            Quick actions
          </h2>
          <ul className="mt-4 space-y-2">
            {[
              { href: "/dashboard/links", t: "Add or reorder links" },
              { href: "/dashboard/appearance", t: "Refresh your theme" },
              { href: "/dashboard/analytics", t: "Review traffic sources" },
            ].map((a) => (
              <li key={a.href}>
                <Link
                  href={a.href}
                  className="flex items-center justify-between rounded-xl border border-transparent px-3 py-3 text-sm text-zinc-400 transition hover:border-white/10 hover:bg-white/[0.03] hover:text-white"
                >
                  {a.t}
                  <span className="text-zinc-600">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-dashed border-white/15 bg-mint/[0.03] p-6">
          <p className="text-sm font-medium text-mint">Tip</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Short bios outperform long ones. Try one line about what you do and
            one about what you are building next.
          </p>
        </div>
      </div>
    </div>
  );
}
