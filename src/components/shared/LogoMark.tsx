import { cn } from "@/lib/utils";
import Link from "next/link";

export function LogoMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-mint/25 to-iris/20 ring-1 ring-white/10 transition group-hover:shadow-glow">
        <span className="absolute inset-0 rounded-xl bg-mesh-hero opacity-50" />
        <svg
          viewBox="0 0 24 24"
          className="relative h-5 w-5 text-mint"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M12 3v18M8 8l4-4 4 4M8 16l4 4 4-4" />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-white">
        BioHub
      </span>
    </Link>
  );
}
