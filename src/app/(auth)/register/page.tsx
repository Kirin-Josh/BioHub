import { Button } from "@/components/shared/Button";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-3xl border border-white/10 bg-ink-800/60 p-8 shadow-card backdrop-blur-md sm:p-10">
        <h1 className="font-display text-center text-2xl font-bold text-white sm:text-3xl">
          Create your BioHub
        </h1>
        <p className="mt-2 text-center text-sm text-zinc-500">
          Pick a username—your page goes live at biohub.app/you
        </p>
        <form className="mt-8 space-y-4" action="#" method="post">
          <div>
            <label
              htmlFor="username"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500"
            >
              Username
            </label>
            <div className="flex rounded-xl border border-white/10 bg-ink-950/80 focus-within:border-mint/40 focus-within:ring-2 focus-within:ring-mint/30">
              <span className="flex items-center border-r border-white/5 px-3 text-sm text-zinc-500">
                biohub.app/
              </span>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="yourname"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-zinc-600"
              />
            </div>
          </div>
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
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-white/10 bg-ink-950/80 px-4 py-3 text-sm text-white outline-none ring-mint/40 placeholder:text-zinc-600 focus:border-mint/40 focus:ring-2"
            />
          </div>
          <Button type="submit" className="mt-2 w-full py-3 text-base">
            Create account
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-mint hover:text-mint/90">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
