import Link from "next/link";

export default function EditorialPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            Project C2H4N3
          </Link>

          <Link
            href="/"
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
          >
            Back home
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Our standards
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Editorial Policy
        </h1>

        <p className="mt-4 text-sm text-slate-400">
          Last updated: December 29, 2026
        </p>

        <div className="mt-10 space-y-8 leading-8 text-slate-300">
          <section>
            <h2 className="text-2xl font-bold text-white">
              Our purpose
            </h2>

            <p className="mt-3">
              Project C2H4N3 publishes product research, comparisons, rankings,
              and buying guidance intended to help readers make informed
              purchase decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">
              Product qualification
            </h2>

            <p className="mt-3">
              Catalog inclusion is not an endorsement. Some products are listed to make general comparison easier while research is pending. Entries without a recorded supporting source are kept accessible for browsing but excluded from the search sitemap and marked not to be indexed. More detailed buying analysis is clearly labeled and linked to the evidence used.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">
              Sources we consider
            </h2>

            <p className="mt-3">
              Our buying analysis uses manufacturer documentation and original reasoning about fit, costs, and trade-offs. Product pages may also include linked retailer rating snapshots. We do not claim first-hand testing unless a page documents that testing. Manufacturer claims are not independent measurements, and a source link alone does not establish that every claim has been validated.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">
              Customer ratings and C2H4N3 scores
            </h2>

            <p className="mt-3">
              Customer ratings require a recorded source containing a rating and review count. They reflect historical source snapshots and may differ from current ratings. Existing C2H4N3 catalog scores are preliminary editorial estimates, not measured performance or verified customer opinions. Precise score differences should not be treated as proof of superiority.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">
              Rankings
            </h2>

            <p className="mt-3">
              Category rankings currently sort the catalog&apos;s provisional scores. They are starting points for researching alternatives, not test-based rankings. Buyers should compare actual specifications, compatibility, documented limitations and total costs. Equal or near-equal scores do not establish which product is better.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">
              Editorial independence
            </h2>

            <p className="mt-3">
              Affiliate relationships, advertising, sponsorships, and retailer
              partnerships do not determine whether a product qualifies or
              guarantee a positive score, ranking, or recommendation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">
              Corrections and updates
            </h2>

            <p className="mt-3">
              We welcome corrections through our <Link href="/contact" className="text-cyan-300 underline">contact page</Link>. Include the exact model, page URL and supporting source. Research dates identify when linked material was checked; they are not proof of ongoing live monitoring. Our <Link href="/guides" className="text-cyan-300 underline">calculators and guides</Link> state their assumptions and limitations.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}