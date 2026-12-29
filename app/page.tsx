import type { Metadata } from "next";
import { buyerGuides } from "@/data/buyer-guides";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import AtlasTrackedLink from "@/components/AtlasTrackedLink";
import ProductImage from "@/components/ProductImage";
import HeroActions from "@/components/HeroActions";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const rankedProducts = [...products].sort(
  (a, b) => b.editorialScore - a.editorialScore,
);

const topProductsByCategory = categories.flatMap((category) => {
  const categoryProducts = products
    .filter(
      (product) =>
        product.categoryId === category.id ||
        product.category === category.label,
    )
    .sort((a, b) => b.editorialScore - a.editorialScore);

  const product = categoryProducts[0];

  return product ? [{ category, product }] : [];
});

const trustPoints = [
  {
    title: "Independent editorial scores",
    description:
      "Catalog scores are shown separately from customer ratings and retailer data.",
  },
  {
    title: "Customer feedback considered",
    description:
      "Where recorded, source-linked rating averages and review counts are provided separately.",
  },
  {
    title: "Side-by-side comparisons",
    description:
      "Products are evaluated using consistent categories so their strengths are easier to compare.",
  },
  {
    title: "Clear affiliate disclosure",
    description:
      "Project Atlas may earn a commission, but affiliate relationships do not determine rankings.",
  },
  {
    title: "No sponsored rankings",
    description:
      "Products do not receive a higher Catalog score because of advertising or retailer relationships.",
  },
  {
    title: "Built for practical decisions",
    description:
      "Our buying guides focus on real-world usefulness, limitations, comfort, features, and overall value.",
  },
];

const evaluationCriteria = [
  {
    title: "Design and comfort",
    description:
      "Build quality, comfort, controls, fit, and suitability for everyday use.",
  },
  {
    title: "Performance and features",
    description:
      "Category-specific performance, software, connectivity, and practical features.",
  },
  {
    title: "Customer experience",
    description:
      "Reported customer ratings and linked review counts when available.",
  },
  {
    title: "Battery and value",
    description:
      "Battery life, charging, included features, practical limitations, and overall value.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Research before you buy
            </p>

            <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Find better products without the hype.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
               Use free buying calculators, practical technology guides and a comparison catalog of {products.length} products across {categories.length} categories.
            </p>

            <HeroActions />
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-500">
              <Link href="/editorial-policy" className="transition hover:text-cyan-300">Editorial approach</Link>
              <Link href="/affiliate-disclosure" className="transition hover:text-cyan-300">Clear affiliate disclosure</Link>
              <span>{products.length} catalog entries</span>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-2xl shadow-black/20 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Research and comparison
            </p>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Understand the evidence before you buy.
            </h2>

            <div className="mt-7 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                <p className="font-bold text-white">Linked customer-rating sources</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Customer ratings are displayed only when a recorded source includes a rating and review count.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                <p className="font-bold text-white">Catalog coverage</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Some entries are preliminary product information. Check the source and research status on each product page.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                <p className="font-bold text-white">Practical buying decisions</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Our buying guides use your own requirements and published specifications; catalog scores are not lab measurements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <h2 className="text-3xl font-black sm:text-4xl">Free buying guides and calculators</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">Calculate the right monitor size, estimate printer costs, plan SSD space or build a laptop checklist before choosing a model.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {buyerGuides.map(guide => <Link key={guide.slug} href={`/guides/${guide.slug}`} className="rounded-2xl border border-white/10 bg-slate-900 p-5 transition hover:border-cyan-400/50">
            <h3 className="text-lg font-bold text-cyan-300">{guide.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{guide.description}</p>
            <span className="mt-3 inline-block text-sm font-semibold text-white">{guide.tool ? "Guide and calculator" : "Buying checklist"} →</span>
          </Link>)}
        </div>
        <Link href="/guides" className="mt-5 inline-block font-semibold text-cyan-300">All buying guides →</Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              #1 C2H4N3 picks
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Top pick from every category
            </h2>
            <p className="mt-3 max-w-2xl text-slate-400">
              The highest provisional catalog score in each category. These are starting points, not tested rankings.
            </p>
          </div>

          <Link
            href="/top-picks"
            className="text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
          >
            View all top picks →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topProductsByCategory.map(({ category, product }) => (
            <article
              key={category.id}
              className="flex overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="flex w-full flex-col">
                <div className="relative border-b border-white/10 bg-slate-900 p-4">
                  <ProductImage
                    src={product.image.src}
                    slug={product.slug}
                    alt={product.image.alt}
                    aspectRatio="square"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="border-white/10 bg-slate-950"
                  />

                  <span
                    className="absolute left-7 top-7 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/90 text-2xl shadow-lg"
                    aria-label="Gold medal"
                  >
                    🥇
                  </span>

                  <span className="absolute right-7 top-7 rounded-full bg-cyan-400 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-slate-950 shadow-lg">
                    {category.label}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-cyan-400">
                    {product.brand}
                  </p>

                  <h3 className="mt-2 text-xl font-bold tracking-tight">
                    {product.name}
                  </h3>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-3">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
                        Catalog score
                      </p>
                      <div className="mt-2 flex items-end gap-1">
                        <span className="text-2xl font-black">
                          <span className="mr-1 text-amber-400">★</span>
                          {product.editorialScore.toFixed(1)}
                        </span>
                        <span className="pb-0.5 text-[10px] text-slate-400">
                          /10
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
                        Reported rating
                      </p>
                      <div className="mt-2 flex items-end gap-1">
                        {product.customerRating > 0 ? (
                          <>
                            <span className="text-2xl font-black">
                              <span className="mr-1 text-amber-400">★</span>
                              {(product.customerRating * 2).toFixed(1)}
                            </span>
                            <span className="pb-0.5 text-[10px] text-slate-400">
                              /10
                            </span>
                          </>
                        ) : (
                          <span className="text-2xl font-black">—</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-400">
                    {product.editorVerdict}
                  </p>

                  <div className="mt-auto pt-5">
                    <AtlasTrackedLink
                      href={`/products/${product.slug}`}
                      eventName="review_click"
                      eventParams={{
                        product_slug: product.slug,
                        product_name: product.name,
                        category_id: product.categoryId ?? "",
                        source_surface: "homepage_top_pick",
                      }}
                      className="block rounded-full bg-cyan-400 px-5 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                    >
                      View product details
                    </AtlasTrackedLink>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Browse by category
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Start with the kind of tech you need
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                Each category uses its own scoring criteria, comparison fields, and buying context.
              </p>
            </div>
            <Link href="/all-products" className="text-sm font-semibold text-cyan-400 transition hover:text-cyan-300">
              Search the full catalog →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const count = products.filter((product) => product.categoryId === category.id).length;
              return (
                <Link
                  key={category.id}
                  href={category.href}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold group-hover:text-cyan-300">{category.label}</h3>
                    <span className="rounded-full border border-white/10 bg-slate-950 px-2.5 py-1 text-xs font-bold text-slate-300">
                      {count}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{category.description}</p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-cyan-400">Explore category →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Featured products
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Products that meet our standards
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                Products are sorted by provisional catalog score. These are not measured performance rankings.
              </p>
            </div>

            <Link
              href="/all-products"
              className="rounded-full border border-white/20 px-5 py-3 text-center text-sm font-semibold transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              Browse all products
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rankedProducts.slice(0, 12).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                rank={1}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Why trust Project Atlas
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Clear research without sponsored rankings
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Our goal is to make product research easier to understand while
            keeping customer ratings, editorial judgment, and retailer
            relationships clearly separated.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((point) => (
            <article
              key={point.title}
              className="rounded-3xl border border-white/10 bg-slate-900 p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/10 font-black text-cyan-400">
                ✓
              </div>
              <h3 className="mt-5 text-lg font-bold">{point.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="method"
        className="border-y border-white/10 bg-slate-900/60"
      >
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Our method
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Useful research, clearly explained
              </h2>

              <p className="mt-5 leading-7 text-slate-400">
                We evaluate products using consistent criteria and display the
                Atlas editorial score separately from retailer customer
                ratings.
              </p>

              <Link
                href="/about"
                className="mt-7 inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:border-cyan-400/50 hover:bg-white/10"
              >
                Learn about Project Atlas
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {evaluationCriteria.map((criterion) => (
                <article
                  key={criterion.title}
                  className="rounded-3xl border border-white/10 bg-slate-950 p-6"
                >
                  <h3 className="text-lg font-bold">{criterion.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {criterion.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Find your best match
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Ready to find your next product?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Browse all products, see our top picks, or compare products side by
          side.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/top-picks"
            className="rounded-full bg-cyan-400 px-7 py-4 text-center font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Top Picks
          </Link>

          <Link
            href="/all-products"
            className="rounded-full border border-white/20 bg-white/5 px-7 py-4 text-center font-bold transition hover:border-cyan-400/50 hover:bg-white/10"
          >
            All Products
          </Link>

          <Link
            href="/compare"
            className="rounded-full border border-white/20 bg-white/5 px-7 py-4 text-center font-bold transition hover:border-cyan-400/50 hover:bg-white/10"
          >
            Compare Products
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <p className="text-sm leading-6 text-slate-500">
          Affiliate disclosure: Project C2H4N3 may earn a commission from qualifying
          purchases made through eligible retailer links, at no additional cost to you.
          Project C2H4N3 does not display product prices. Current price and availability
          are provided by the retailer.
  </p>
      </section>
    </main>
  );
}
