"use client";

import { LogoMark } from "@/components/shared/LogoMark";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Overview", icon: "⌂" },
  { href: "/dashboard/links", label: "Links", icon: "∞" },
  { href: "/dashboard/appearance", label: "Appearance", icon: "◐" },
  { href: "/dashboard/analytics", label: "Analytics", icon: "≋" },
  { href: "/dashboard/billing", label: "Billing", icon: "◇" },
  { href: "/dashboard/settings", label: "Settings", icon: "⚙" },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-ink-900">
      <div className="flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/[0.06] bg-ink-950/95 backdrop-blur-xl lg:flex">
          <div className="flex h-16 items-center border-b border-white/[0.06] px-5">
            <LogoMark />
          </div>
          <nav className="flex flex-1 flex-col gap-0.5 p-3">
            {nav.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                    active
                      ? "bg-white/[0.08] text-white shadow-sm"
                      : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300",
                  )}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] text-base">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-white/[0.06] p-4">
            <Link
              href="/janedoe"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-900/80 px-3 py-2.5 text-xs text-zinc-400 transition hover:border-mint/30 hover:text-mint"
            >
              <span className="truncate">View public page</span>
              <span aria-hidden>↗</span>
            </Link>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col lg:pl-64">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-ink-900/90 px-4 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-3 lg:hidden">
              <LogoMark />
            </div>
            <p className="hidden text-sm text-zinc-500 lg:block">
              Dashboard
            </p>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400 sm:inline">
                Pro trial
              </span>
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-mint/40 to-iris/40 ring-2 ring-white/10" />
            </div>
          </header>
          <div className="flex-1 px-4 py-8 pb-28 sm:px-6 lg:pb-8">{children}</div>
        </div>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-white/[0.08] bg-ink-950/95 px-2 py-2 backdrop-blur-xl lg:hidden">
        {nav.slice(0, 4).map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-lg py-2 text-[10px] font-medium",
                active ? "text-mint" : "text-zinc-500",
              )}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
