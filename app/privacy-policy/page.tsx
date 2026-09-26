import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Project Atlas",
  description:
    "Learn how Project Atlas handles information, cookies, advertising, analytics, and affiliate links.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-slate-200">
      <h1 className="text-4xl font-bold tracking-tight text-white">
        Privacy Policy
      </h1>

      <p className="mt-4 text-sm text-slate-400">
        Last updated: September 26, 2026
      </p>

      <div className="mt-10 space-y-8 leading-7 text-slate-300">
        <section>
          <h2 className="text-2xl font-semibold text-white">
            Information we collect
          </h2>
          <p className="mt-3">
            Project Atlas may receive limited technical information when you
            visit the site, such as browser and device information, pages
            viewed, referral information, and general usage data. If you
            contact us directly, we may also receive the information you
            choose to provide in your message.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Cookies and similar technologies
          </h2>
          <p className="mt-3">
            Project Atlas and third-party services used by the site may use
            cookies or similar technologies for functionality, analytics,
            advertising, measurement, and fraud prevention.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">Advertising</h2>
          <p className="mt-3">
            Project Atlas may display advertising provided by third-party
            advertising services, including Google. Advertising providers may
            use cookies or similar technologies to serve, personalize, and
            measure ads in accordance with their own policies and applicable
            consent requirements.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Affiliate links
          </h2>
          <p className="mt-3">
            Some links on Project Atlas are affiliate links. If you follow one
            of these links and make a qualifying purchase, Project Atlas may
            receive a commission at no additional cost to you. Affiliate
            relationships do not determine the editorial scores or rankings
            presented on the site.
          </p>
          <p className="mt-3">
            See our{" "}
            <Link
              href="/affiliate-disclosure"
              className="text-cyan-300 hover:text-cyan-200"
            >
              Affiliate Disclosure
            </Link>{" "}
            for more information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Third-party services
          </h2>
          <p className="mt-3">
            Project Atlas may link to or use services operated by third
            parties. Their collection and use of information is governed by
            their own privacy policies. Project Atlas is not responsible for
            the privacy practices of third-party websites.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Your privacy choices
          </h2>
          <p className="mt-3">
            Depending on your location, you may have rights or choices
            concerning cookies, advertising, and personal information.
            Available consent or privacy controls should be used where
            presented on the site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">
            Changes to this policy
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy as Project Atlas and the services
            it uses change. The date above indicates when this policy was last
            updated.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">Contact</h2>
          <p className="mt-3">
            Questions about this Privacy Policy can be sent through our{" "}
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
