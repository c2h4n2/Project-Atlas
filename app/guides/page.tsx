import type { Metadata } from "next";
import Link from "next/link";
import { buyerGuides } from "@/data/buyer-guides";

export const metadata: Metadata = {
  title: "Buying Guides & Free Calculators",
  description: "Practical tech buying guides, monitor sizing, printer ownership cost, SSD capacity and laptop configuration planning.",
  alternates: { canonical: "/guides" }
};

export default function GuidesPage() {
  return <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
    <p className="text-sm font-semibold text-cyan-300">Buying guides</p>
    <h1 className="mt-3 text-4xl font-black sm:text-5xl">Make the numbers work for you.</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">Start with your own desk, workload, budget or storage needs. These practical guides and calculators help you decide what to look for before comparing products.</p>
    <div className="mt-9 grid gap-5 sm:grid-cols-2">
      {buyerGuides.map(guide => <article key={guide.slug} className="flex flex-col rounded-3xl border border-white/10 bg-slate-900 p-6">
        <h2 className="text-2xl font-bold">{guide.title}</h2>
        <p className="mt-3 flex-1 leading-7 text-slate-300">{guide.description}</p>
        <Link className="mt-6 font-semibold text-cyan-300 hover:text-white" href={"/guides/" + guide.slug}>{guide.tool ? "Read guide and use calculator" : "Read buyer checklist"} →</Link>
      </article>)}
    </div>
    <p className="mt-8 text-sm text-slate-400">Calculations use your inputs and illustrative defaults, not live retailer prices. The guides are specifications-based research, not claims of hands-on testing. <Link href="/editorial-policy" className="text-cyan-300">Read our editorial approach.</Link></p>
  </main>;
}
