import { LogoMark } from "@/components/shared/LogoMark";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-900">
      <div className="pointer-events-none absolute inset-0 bg-mesh-hero opacity-60" />
      <div className="pointer-events-none absolute inset-0 noise opacity-50" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6">
        <header className="mb-8 flex justify-center sm:justify-start">
          <LogoMark />
        </header>
        <div className="flex flex-1 flex-col items-center justify-center pb-12">
          {children}
        </div>
        <p className="text-center text-xs text-zinc-600">
          By continuing you agree to our{" "}
          <Link href="/" className="text-zinc-500 underline-offset-2 hover:text-mint hover:underline">
            terms
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
