import { Button } from "@/components/shared/Button";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-3xl border border-white/10 bg-ink-800/60 p-8 shadow-card backdrop-blur-md sm:p-10">
        <h1 className="font-display text-center text-2xl font-bold text-white sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-2 text-center text-sm text-zinc-500">
          Sign in to edit your BioHub page
        </p>
        <form className="mt-8 space-y-4" action="#" method="post">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/10 bg-ink-950/80 px-4 py-3 text-sm text-white outline-none ring-mint/40 placeholder:text-zinc-600 focus:border-mint/40 focus:ring-2"
            />
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-xs font-medium uppercase tracking-wider text-zinc-500"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-mint hover:text-mint/90"
              >
                Forgot?
              </Link>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-ink-950/80 px-4 py-3 text-sm text-white outline-none ring-mint/40 placeholder:text-zinc-600 focus:border-mint/40 focus:ring-2"
            />
          </div>
          <Button type="submit" className="mt-2 w-full py-3 text-base">
            Sign in
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">
          No account?{" "}
          <Link
            href="/register"
            className="font-medium text-mint hover:text-mint/90"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
