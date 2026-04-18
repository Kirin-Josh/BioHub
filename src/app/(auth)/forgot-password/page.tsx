import { Button } from "@/components/shared/Button";
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-3xl border border-white/10 bg-ink-800/60 p-8 shadow-card backdrop-blur-md sm:p-10">
        <h1 className="font-display text-center text-2xl font-bold text-white sm:text-3xl">
          Reset password
        </h1>
        <p className="mt-2 text-center text-sm text-zinc-500">
          We will email you a link to choose a new password.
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
          <Button type="submit" className="w-full py-3 text-base">
            Send reset link
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">
          <Link href="/login" className="text-mint hover:text-mint/90">
            ← Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
