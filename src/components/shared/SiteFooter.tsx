import { LogoMark } from "@/components/shared/LogoMark";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs space-y-4">
          <LogoMark />
          <p className="text-sm leading-relaxed text-zinc-500">
            One beautiful page for every link you share. Built for creators who
            care about craft.
          </p>
        </div>
        <div className="flex flex-wrap gap-12 text-sm">
          <div className="space-y-3">
            <p className="font-medium text-white">Product</p>
            <ul className="space-y-2 text-zinc-500">
              <li>
                <Link href="/#features" className="hover:text-mint">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-mint">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="font-medium text-white">Account</p>
            <ul className="space-y-2 text-zinc-500">
              <li>
                <Link href="/login" className="hover:text-mint">
                  Log in
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-mint">
                  Sign up
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/[0.04] py-6 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} BioHub. Crafted with intention.
      </div>
    </footer>
  );
}
