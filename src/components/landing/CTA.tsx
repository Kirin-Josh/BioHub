import { Button } from "@/components/shared/Button";

export function CTA() {
  return (
    <section className="border-t border-white/[0.06] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 px-8 py-16 text-center sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-mint/20 blur-[100px]" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-iris/20 blur-[100px]" />
          <h2 className="relative font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready for a bio link that matches your craft?
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-zinc-400">
            Join early users shaping BioHub. No credit card to explore the
            dashboard.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/register" className="px-10 py-3 text-base">
              Create your page
            </Button>
            <Button variant="secondary" href="/login" className="px-10 py-3 text-base">
              I already have an account
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
