import Link from "next/link";

export default function VerifyEmailPage() {
  return (
    <div className="w-full max-w-md text-center">
      <div className="rounded-3xl border border-white/10 bg-ink-800/60 p-8 shadow-card backdrop-blur-md sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint/15 text-2xl text-mint ring-1 ring-mint/30">
          ✉
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
          Check your inbox
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-500">
          We sent a verification link to your email. Open it on this device to
          activate your BioHub.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition hover:border-mint/30 hover:bg-white/10"
        >
          Go to dashboard
        </Link>
      </div>
    </div>
  );
}
