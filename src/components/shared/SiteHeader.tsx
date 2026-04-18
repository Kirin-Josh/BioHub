import { LogoMark } from "@/components/shared/LogoMark";
import { Button } from "@/components/shared/Button";
import Link from "next/link";

const nav = [
  { href: "/#features", label: "Features" },
  { href: "/#how", label: "How it works" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink-900/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <LogoMark />
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-400 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" href="/login" className="hidden px-4 sm:inline-flex">
            Log in
          </Button>
          <Button href="/register" className="px-4 sm:px-6">
            Get started
          </Button>
        </div>
      </div>
    </header>
  );
}
