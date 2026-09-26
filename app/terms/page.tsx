import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | Project Atlas",
  description:
    "Terms governing the use of Project Atlas product reviews, comparisons, rankings, and buying information.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-slate-200">
      <h1 className="text-4xl font-bold tracking-tight text-white">
        Terms of Use
      </h1>

      <p className="mt-4 text-sm text-slate-400">
        Last updated: September 26, 2026
      </p>

      <div className="mt-10 space-y-8 leading-7 text-slate-300">
        <section>
          <h2 className="text-2xl font-semibold text-white">
            Using Project Atlas
          </h2>
          <p className="mt-3">
            Project Atlas provides product research, reviews, comparisons,
            rankings, and buying information for general informational
            purposes. By using the site, you agree to use it lawfully and not
            interfere with its operation or misuse its content.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Product information
          </h2>
          <p className="mt-3">
            We work to keep product specifications, availability, pricing, and
            other information useful and accurate, but this information can
            change. You should confirm important details with the manufacturer
            or retailer before making a purchase.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Editorial content
          </h2>
          <p className="mt-3">
            Reviews, scores, comparisons, rankings, and recommendations reflect
            Project Atlas editorial assessments based on the information and
            evaluation criteria described on the site. They are not guarantees
            that a particular product will be suitable for every person or use
            case.
          </p>
          <p className="mt-3">
            Learn more about our process in the{" "}
            <Link
              href="/editorial-policy"
              className="text-cyan-300 hover:text-cyan-200"
            >
              Editorial Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Affiliate relationships
          </h2>
          <p className="mt-3">
            Project Atlas may earn commissions from qualifying purchases made
            through affiliate links. These relationships help support the
            operation of the site.
          </p>
          <p className="mt-3">
            See our{" "}
            <Link
              href="/affiliate-disclosure"
              className="text-cyan-300 hover:text-cyan-200"
            >
              Affiliate Disclosure
            </Link>{" "}
            for details.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Third-party websites
          </h2>
          <p className="mt-3">
            Project Atlas contains links to third-party websites and retailers.
            We do not control those websites and are not responsible for their
            content, availability, pricing, policies, or transactions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            No warranties
          </h2>
          <p className="mt-3">
            Project Atlas is provided on an as-available basis. To the extent
            permitted by law, we make no warranties regarding uninterrupted
            access or the completeness or accuracy of information on the site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Changes
          </h2>
          <p className="mt-3">
            We may update these Terms as Project Atlas changes. Continued use
            of the site after an update constitutes acceptance of the revised
            Terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">Contact</h2>
          <p className="mt-3">
            Questions about these Terms can be sent through our{" "}
            <Link href="/contact" className="text-cyan-300 hover:text-cyan-200">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
