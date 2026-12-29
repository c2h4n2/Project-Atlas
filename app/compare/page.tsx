import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CompareClient from "./CompareClient";

export const metadata: Metadata = {
  title: "Compare Technology Products",
  description: "Compare product specifications, source-linked ratings and provisional catalog scores.",
  alternates: { canonical: "/compare" }
};

function CompareLoading() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
          <div
            aria-hidden="true"
            className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-cyan-400"
          />

          <h1 className="mt-5 text-3xl font-bold">Compare technology products</h1>
          <p className="mt-4 leading-7 text-slate-300">Select products in the same category to compare their catalog specifications, intended use and reported ratings where sources are available. Scores are preliminary estimates, not hands-on testing.</p>
          <p role="status" className="mt-5 font-semibold text-slate-300">Loading comparison tool…</p>
          <Link href="/guides" className="mt-5 inline-block text-cyan-300">Read buying guides and use calculators</Link>
        </div>
      </section>
    </main>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<CompareLoading />}>
      <CompareClient />
    </Suspense>
  );
}
