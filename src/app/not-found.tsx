import { Button } from "@/components/shared/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink-900 px-4">
      <div className="pointer-events-none absolute inset-0 bg-mesh-hero opacity-50" />
      <div className="relative text-center">
        <p className="font-display text-8xl font-bold text-white/10">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">
          This page drifts in the void
        </h1>
        <p className="mt-2 max-w-sm text-sm text-zinc-500">
          The link may be wrong, or this BioHub page does not exist yet.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button variant="secondary" href="/register">
            Claim your name
          </Button>
        </div>
        <p className="mt-10 text-xs text-zinc-600">
          <Link href="/dashboard" className="hover:text-mint">
            Dashboard
          </Link>
        </p>
      </div>
    </div>
  );
}
