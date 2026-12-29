import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buyerGuides, getBuyerGuide } from "@/data/buyer-guides";
import BuyerCalculator from "@/components/BuyerCalculator";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return buyerGuides.map(({slug}) => ({slug})); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getBuyerGuide((await params).slug);
  if (!guide) return {};
  return { title: guide.title, description: guide.description, alternates: { canonical: "/guides/" + guide.slug } };
}

export default async function GuidePage({ params }: Props) {
  const guide = getBuyerGuide((await params).slug);
  if (!guide) notFound();
  return <main className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
    <Link href="/guides" className="font-semibold text-cyan-300">← All buying guides</Link>
    <header className="mb-9 mt-6">
      <h1 className="text-4xl font-black leading-tight sm:text-5xl">{guide.title}</h1>
      <p className="mt-4 text-lg leading-8 text-slate-300">{guide.description}</p>
      <p className="mt-3 text-sm text-slate-400">Project C2H4N3 · Published December 29, 2026 · Research and calculations, not hands-on testing</p>
    </header>
    {guide.tool && <BuyerCalculator tool={guide.tool} />}
    <article className="mt-10 space-y-9">
      {guide.sections.map(section => <section key={section.title}>
        <h2 className="text-2xl font-bold">{section.title}</h2>
        {section.paragraphs.map(paragraph => <p className="mt-4 leading-8 text-slate-300" key={paragraph}>{paragraph}</p>)}
        {section.checklist && <ul className="mt-5 list-disc space-y-2 rounded-2xl border border-white/10 bg-slate-900 py-5 pl-10 pr-5 text-slate-200">{section.checklist.map(item => <li key={item}>{item}</li>)}</ul>}
      </section>)}
    </article>
    <section className="mt-10 rounded-2xl border border-white/10 bg-slate-900 p-6">
      <h2 className="text-xl font-bold">Sources and next steps</h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">Manufacturer specifications were checked December 29, 2026. Verify current configuration, pricing and compatibility before purchase.</p>
      <ul className="mt-4 space-y-3">{guide.sources.map(source => <li key={source.url}><a className="text-cyan-300 underline" href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link href={"/products/" + guide.example.slug} className="font-semibold text-cyan-300">Read {guide.example.label} analysis →</Link>
        <Link href={guide.categoryHref} className="font-semibold text-cyan-300">Browse alternatives →</Link>
        {guide.slug === "laptop-configuration-checklist" && <Link href="/guides/ssd-storage-planning" className="font-semibold text-cyan-300">SSD capacity planner →</Link>}
      </div>
    </section>
  </main>;
}
