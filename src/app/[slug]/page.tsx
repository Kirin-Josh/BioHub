import { Button } from "@/components/shared/Button";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const demoProfiles: Record<
  string,
  { name: string; tagline: string; avatar: string; links: { title: string; url: string }[] }
> = {
  janedoe: {
    name: "Jane Doe",
    tagline: "Product designer · NYC",
    avatar: "JD",
    links: [
      { title: "Portfolio", url: "#" },
      { title: "Writing", url: "#" },
      { title: "Newsletter", url: "#" },
      { title: "Twitter / X", url: "#" },
    ],
  },
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = demoProfiles[slug];
  return {
    title: p ? p.name : slug,
    description: p?.tagline ?? "BioHub public page",
  };
}

export default async function PublicBioPage({ params }: Props) {
  const { slug } = await params;
  const profile = demoProfiles[slug];

  if (!profile) {
    notFound();
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0c0e14]">
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% -30%, rgba(52, 211, 153, 0.15), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(165, 180, 252, 0.08), transparent)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 noise opacity-40" />

      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 self-center text-xs text-zinc-500 transition hover:text-mint"
        >
          <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 font-medium text-zinc-400">
            BioHub
          </span>
          <span>Discover</span>
        </Link>

        <div className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-mint/30 to-iris/25 text-2xl font-bold text-white ring-1 ring-white/10 shadow-glow">
            {profile.avatar}
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold text-white">
            {profile.name}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">{profile.tagline}</p>
        </div>

        <ul className="mt-12 space-y-3">
          {profile.links.map((link) => (
            <li key={link.title}>
              <a
                href={link.url}
                className="flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-medium text-white backdrop-blur-sm transition hover:border-mint/35 hover:bg-white/[0.08]"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col items-center gap-4 pt-16">
          <Button href="/register" variant="secondary" className="text-xs">
            Create your BioHub
          </Button>
        </div>
      </div>
    </div>
  );
}
