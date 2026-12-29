import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CustomerRating from "@/components/CustomerRating";
import ProductCard from "@/components/ProductCard";
import AtlasTrackedLink from "@/components/AtlasTrackedLink";
import ProductImage from "@/components/ProductImage";
import ProductVerdict from "@/components/ProductVerdict";
import RetailerButtons from "@/components/RetailerButtons";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { hasLocalProductImage } from "@/data/local-product-images";
import { buyerGuides } from "@/data/buyer-guides";
import { hasSource, productAnalysis } from "@/data/product-analysis";
import { seoComparisons } from "@/data/seo-comparisons";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://project-c2h4n3.vercel.app"
  ).replace(/\/$/, "");
}

function absolute(path: string) {
  return path.startsWith("http")
    ? path
    : `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

function getScoreBarClass(score: number) {
  if (score >= 9) return "bg-emerald-400";
  if (score >= 8) return "bg-cyan-400";
  if (score >= 7) return "bg-amber-400";
  return "bg-orange-400";
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) return {};

  const productUrl = absolute(`/products/${product.slug}`);
  const imageUrl = product.image.src ? absolute(product.image.src) : null;

  const analysis = productAnalysis[product.slug];
  const pageTitle = analysis ? `${product.name}: Buying Analysis and Trade-offs` : `${product.name}: Product Details and Specifications`;

  return {
    title: pageTitle,
    description: analysis?.summary ?? product.shortDescription,
    alternates: { canonical: productUrl },
    ...(!hasSource(product) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "article",
      title: pageTitle,
      description: analysis?.summary ?? product.shortDescription,
      url: productUrl,
      siteName: "Project C2H4N3",
      ...(imageUrl
        ? { images: [{ url: imageUrl, alt: product.image.alt }] }
        : {}),
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: pageTitle,
      description: analysis?.summary ?? product.shortDescription,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) notFound();

  const categoryId = product.categoryId ?? "ai-glasses";
  const category = getCategory(categoryId);
  const analysis = productAnalysis[product.slug];
  const guide = buyerGuides.find((item) => item.categoryId === categoryId);

  const rankingCategory = (
    product.categoryId
      ? getCategory(product.categoryId)?.label ?? product.category
      : product.category
  )
    .trim()
    .toLowerCase();

  const categoryProducts = [...products].filter((candidate) => {
    const candidateCategory = candidate.categoryId
      ? getCategory(candidate.categoryId)?.label ?? candidate.category
      : candidate.category;

    return (
      candidateCategory.trim().toLowerCase() === rankingCategory
    );
  });

  const categoryRank =
    [...categoryProducts]
      .filter((candidate) => {
        const candidateCategory = candidate.categoryId
          ? getCategory(candidate.categoryId)?.label ?? candidate.category
          : candidate.category;

        return (
          candidateCategory.trim().toLowerCase() === rankingCategory
        );
      })
      .sort(
        (a, b) =>
          b.editorialScore - a.editorialScore ||
          a.name.localeCompare(b.name),
      )
      .findIndex(
        (candidate) => candidate.slug === product.slug,
      ) + 1;

  const medalRank =
    categoryRank >= 1 && categoryRank <= 3
      ? categoryRank
      : undefined;
  const reviewScores = Object.entries(product.reviewScores);
  const specifications = Object.entries(product.specs);

  const relatedProducts = products
    .filter((item) => {
      if (item.slug === product.slug) return false;

      const itemCategory = item.categoryId
        ? getCategory(item.categoryId)?.label ?? item.category
        : item.category;

      return (
        itemCategory.trim().toLowerCase() === rankingCategory
      );
    })
    .sort(
      (a, b) =>
        b.editorialScore - a.editorialScore ||
        a.name.localeCompare(b.name),
    )
    .slice(0, 3);

  const curatedComparisons = seoComparisons
    .filter((comparison) =>
      comparison.productSlugs.includes(product.slug),
    )
    .map((comparison) => {
      const otherSlug = comparison.productSlugs.find(
        (item) => item !== product.slug,
      );

      if (!otherSlug) return null;

      const otherProduct = products.find(
        (item) => item.slug === otherSlug,
      );

      if (!otherProduct) return null;

      return {
        comparison,
        otherProduct,
      };
    })
    .filter(
      (
        item,
      ): item is {
        comparison: (typeof seoComparisons)[number];
        otherProduct: (typeof products)[number];
      } => item !== null,
    )
    .slice(0, 3);


  const productUrl = absolute(`/products/${product.slug}`);

  const structuredImageSrc = hasLocalProductImage(product.slug)
    ? `/products/${product.slug}.webp`
    : product.image.src;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    url: productUrl,
    ...(structuredImageSrc
      ? { image: [absolute(structuredImageSrc)] }
      : {}),
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.category,

  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absolute("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category?.label ?? product.category,
        item: absolute(category?.href ?? "/all-products"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <Link
          href={category?.href ?? "/all-products"}
          className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200"
        >
          ← Back to {category?.label ?? product.category}
        </Link>

        <section className="mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative border-b border-white/10 bg-slate-800/50 p-5 sm:p-8 lg:border-b-0 lg:border-r">
              {typeof medalRank === "number" && (
                <span
                  className="absolute left-9 top-9 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/90 text-2xl shadow-lg"
                  aria-label={
                    medalRank === 1
                      ? "Gold medal"
                      : medalRank === 2
                        ? "Silver medal"
                        : "Bronze medal"
                  }
                >
                  {medalRank === 1
                    ? "🥇"
                    : medalRank === 2
                      ? "🥈"
                      : "🥉"}
                </span>
              )}

              <ProductImage
                src={product.image.src}
                slug={product.slug}
                alt={product.image.alt}
                priority
                aspectRatio="square"
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="rounded-3xl border-white/10 bg-slate-950"
                imageClassName="p-8 sm:p-10"
              />
            </div>

            <div className="p-7 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                {product.category} · {analysis ? "Buying analysis" : "Catalog overview"}
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-3 text-lg font-semibold text-slate-400">
                {product.brand}
              </p>

              <p className="mt-6 text-lg leading-8 text-slate-300">
                {analysis?.summary ?? product.shortDescription}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-400">{analysis ? "Specifications checked December 29, 2026. Research-based analysis; no hands-on test claimed." : hasSource(product) ? "Preliminary catalog information. Specifications and scores have not been independently tested." : "Research pending: this entry does not yet have a supporting source link. Verify the model and specifications before relying on it."}</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                  <p className="text-xs uppercase tracking-widest text-cyan-300">
                    Provisional catalog score
                  </p>

                  <p className="mt-2 flex items-baseline gap-2 text-4xl font-black">
                    <span className="text-amber-400">★</span>
                    <span>{product.editorialScore.toFixed(1)}</span>
                    <span className="text-base font-bold text-slate-400">/ 10</span>
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-widest text-cyan-300">
                    Reported customer rating
                  </p>

                  <div className="mt-2">
                    <CustomerRating product={product} />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
                  <p className="text-xs uppercase tracking-widest text-cyan-300">
                    Catalog classification
                  </p>

                  <div className="mt-2">
                    <ProductVerdict product={product} />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#editors-verdict"
                  className="rounded-full bg-cyan-400 px-6 py-3.5 text-center font-bold text-slate-950"
                >
                  Read buying notes
                </a>

                {category && (
                  <>
                    <Link
                      href={category.bestHref}
                      className="rounded-full border border-cyan-400/30 bg-cyan-400/5 px-6 py-3.5 text-center font-bold text-cyan-300 transition hover:bg-cyan-400/10"
                    >
                      View {category.label} rankings
                    </Link>

                    <Link
                      href={category.compareHref}
                      className="rounded-full border border-white/20 px-6 py-3.5 text-center font-bold transition hover:border-cyan-400/50 hover:bg-white/5"
                    >
                      Compare products
                    </Link>
                  </>
                )}
              </div>

              {categoryRank > 0 && (
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Provisional category ranking
                  </p>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-semibold text-slate-200">
                      #{categoryRank} of {categoryProducts.length} in{" "}
                      {category?.label ?? product.category}
                    </p>

                    {medalRank && (
                      <span className="text-2xl" aria-label={
                        medalRank === 1
                          ? "Gold medal"
                          : medalRank === 2
                            ? "Silver medal"
                            : "Bronze medal"
                      }>
                        {medalRank === 1 ? "🥇" : medalRank === 2 ? "🥈" : "🥉"}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-cyan-300">
                  Check retailer availability
                </p>

                <div className="mt-4">
                  <RetailerButtons
                    links={product.affiliateLinks}
                    productSlug={product.slug}
                    productName={product.name}
                    sourceSurface="product_review"
                  />
                </div>

              </div>
            </div>
          </div>
        </section>

        {analysis && (
          <section className="mt-12 rounded-3xl border border-cyan-400/25 bg-slate-900 p-7 sm:p-9">
            <h2 className="text-3xl font-bold">Is it right for your setup?</h2>
            <h3 className="mt-6 text-lg font-bold text-cyan-300">When it makes sense</h3>
            <p className="mt-2 leading-8 text-slate-300">{analysis.fit}</p>
            <h3 className="mt-6 text-lg font-bold text-cyan-300">When to choose something else</h3>
            <p className="mt-2 leading-8 text-slate-300">{analysis.tradeoff}</p>
            <h3 className="mt-6 text-lg font-bold">Before placing an order</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">{analysis.verify.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="mt-6 text-sm text-slate-400">Source: <a href={analysis.sourceUrl} rel="noopener noreferrer" target="_blank" className="text-cyan-300 underline">{analysis.sourceLabel}</a> (checked December 29, 2026).</p>
            <Link href={`/guides/${analysis.guideSlug}`} className="mt-5 inline-block font-bold text-cyan-300">Use our buying guide →</Link>
          </section>
        )}
        {!analysis && guide && <aside className="mt-10 rounded-2xl border border-cyan-400/20 bg-slate-900 p-5">
          <h2 className="text-xl font-bold">{guide.title}</h2>
          <p className="mt-2 leading-7 text-slate-300">{guide.description}</p>
          <Link className="mt-3 inline-block font-bold text-cyan-300" href={`/guides/${guide.slug}`}>Open buying guide →</Link>
        </aside>}

        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Decision snapshot
              </p>
              <h2 className="mt-3 text-3xl font-bold">Who should buy it?</h2>
            </div>
            {category && (
              <Link
                href={category.compareHref}
                className="text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
              >
                Compare against alternatives →
              </Link>
            )}
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                Best fit
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                {product.bestFor.slice(0, 3).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-cyan-400">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                Strongest reason to buy
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-200">
                {product.pros[0] ?? product.editorVerdict}
              </p>
            </div>

            <div className="rounded-2xl border border-rose-400/20 bg-rose-400/5 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-300">
                Biggest trade-off
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-200">
                {product.cons[0] ?? "No drawback has been documented in the catalog yet."}
              </p>
            </div>
          </div>
        </section>

        <section
          id="editors-verdict"
          className="mt-12 rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-7 sm:p-9"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Catalog notes
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Product summary: {product.name}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            {product.editorVerdict}
          </p>
        </section>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-white/10 bg-slate-900 p-7">
            <h2 className="text-3xl font-bold">
              Provisional catalog scoring
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">These existing catalog estimates are not measurements or lab-test results. Use the actual specifications, evidence and your requirements when deciding.</p>
            <div className="mt-7 space-y-5">
              {reviewScores.map(([key, score]) => (
                <div key={key}>
                  <div className="flex justify-between gap-4">
                    <p className="font-semibold">
                      {category?.scoreLabels[key] ?? key}
                    </p>

                    <p className="font-bold text-cyan-400">
                      {score.toFixed(1)}/10
                    </p>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${getScoreBarClass(
                        score,
                      )}`}
                      style={{
                        width: `${Math.min(score * 10, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-slate-900 p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Before you buy
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              What to consider about {product.name}
            </h2>

            <div className="mt-7 space-y-4">
              {product.cons.slice(0, 2).map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                    Trade-off
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {item}
                  </p>
                </div>
              ))}

              {category?.cardFields.slice(0, 2).map((field) => (
                <div
                  key={field.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Check {field.label.toLowerCase()}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    <span className="font-semibold text-white">
                      {field.getValue(product)}
                    </span>
                    {" "}— compare this with the other products you are considering
                    before deciding.
                  </p>
                </div>
              ))}

              {category && (
                <AtlasTrackedLink
                  href={category.compareHref}
                  eventName="compare_click"
                  eventParams={{
                    action: "consider_before_buying",
                    product_slug: product.slug,
                    product_name: product.name,
                    category_id: category.id,
                    category_rank: categoryRank,
                    source_surface: "product_before_buy",
                  }}
                  className="block rounded-full border border-cyan-400/30 bg-cyan-400/5 px-5 py-3.5 text-center text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/10"
                >
                  Compare before you decide
                </AtlasTrackedLink>
              )}
            </div>
          </section>
        </div>

        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-9">
          <h2 className="text-3xl font-bold">
            Quick specifications
          </h2>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specifications.map(([key, value]) => (
              <div
                key={key}
                className="rounded-2xl border border-white/10 bg-slate-900 p-5"
              >
                <p className="text-sm font-semibold capitalize text-cyan-400">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>

                <p className="mt-2 leading-7 text-slate-300">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-7">
            <h2 className="text-2xl font-bold">Pros</h2>

            <ul className="mt-5 space-y-3 text-slate-300">
              {product.pros.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-rose-400/20 bg-rose-400/5 p-7">
            <h2 className="text-2xl font-bold">Cons</h2>

            <ul className="mt-5 space-y-3 text-slate-300">
              {product.cons.map((item) => (
                <li key={item}>– {item}</li>
              ))}
            </ul>
          </section>
        </div>

        {curatedComparisons.length > 0 && (
          <section className="mt-12 rounded-[2rem] border border-cyan-400/20 bg-cyan-400/5 p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Head-to-head comparisons
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                  Compare {product.name}
                </h2>

                <p className="mt-4 max-w-3xl leading-7 text-slate-300">
                  See how this product compares with other strong options
                  before you decide which one to buy.
                </p>
              </div>

              {category && (
                <AtlasTrackedLink
                  href={category.compareHref}
                  eventName="compare_click"
                  eventParams={{
                    action: "open_comparison_tool",
                    product_slug: product.slug,
                    product_name: product.name,
                    category_id: category.id,
                    source_surface: "product_review_comparisons",
                  }}
                  className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition hover:border-cyan-400/50 hover:bg-white/5"
                >
                  Build your own comparison
                </AtlasTrackedLink>
              )}
            </div>

            <div className="mt-7 grid gap-4 lg:grid-cols-3">
              {curatedComparisons.map(
                ({ comparison, otherProduct }) => (
                  <AtlasTrackedLink
                    key={comparison.slug}
                    href={`/compare/${comparison.slug}`}
                    eventName="compare_click"
                    eventParams={{
                      action: "open_seo_comparison",
                      product_slug: product.slug,
                      product_name: product.name,
                      compared_with_slug: otherProduct.slug,
                      compared_with_name: otherProduct.name,
                      comparison_slug: comparison.slug,
                      category_id:
                        category?.id ??
                        product.categoryId ??
                        "",
                      source_surface:
                        "product_review_comparisons",
                    }}
                    className="rounded-2xl border border-white/10 bg-slate-900 p-5 transition hover:border-cyan-400/40 hover:bg-slate-800"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
                      Head-to-head
                    </p>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                      {product.name}
                      <span className="text-slate-500"> vs </span>
                      {otherProduct.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between gap-4 text-sm">
                      <span className="text-slate-400">
                        Provisional catalog scores
                      </span>

                      <span className="font-bold text-cyan-300">
                        {product.editorialScore.toFixed(1)}
                        <span className="text-slate-500"> vs </span>
                        {otherProduct.editorialScore.toFixed(1)}
                      </span>
                    </div>

                    <p className="mt-4 text-sm font-semibold text-cyan-300">
                      View comparison →
                    </p>
                  </AtlasTrackedLink>
                ),
              )}
            </div>
          </section>
        )}

        {relatedProducts.length > 0 && (
          <section className="mt-12 rounded-[2rem] border border-white/10 bg-white/5 p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Alternatives
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                  Compare {product.name} with other top{" "}
                  {(category?.label ?? product.category).toLowerCase()}
                </h2>

                <p className="mt-4 max-w-3xl leading-7 text-slate-400">
                  If this product is not the right fit, these are other
                  highly rated options from the same category. Open a full
                  review, check the complete ranking, or compare products
                  side by side before you buy.
                </p>
              </div>

              {category && (
                <div className="flex flex-wrap gap-3">
                  <AtlasTrackedLink
                    href={category.bestHref}
                    eventName="ranking_click"
                    eventParams={{
                      category_id: category.id,
                      category_name: category.label,
                      product_slug: product.slug,
                      source_surface: "product_alternatives",
                    }}
                    className="rounded-full border border-cyan-400/30 bg-cyan-400/5 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/10"
                  >
                    View full ranking
                  </AtlasTrackedLink>

                  <AtlasTrackedLink
                    href={category.compareHref}
                    eventName="compare_click"
                    eventParams={{
                      action: "open_comparison",
                      category_id: category.id,
                      category_name: category.label,
                      product_slug: product.slug,
                      product_name: product.name,
                      source_surface: "product_alternatives",
                    }}
                    className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition hover:border-cyan-400/50 hover:bg-white/5"
                  >
                    Compare alternatives
                  </AtlasTrackedLink>

                  <AtlasTrackedLink
                    href={category.href}
                    eventName="category_click"
                    eventParams={{
                      category_id: category.id,
                      category_name: category.label,
                      product_slug: product.slug,
                      source_surface: "product_alternatives",
                    }}
                    className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition hover:border-cyan-400/50 hover:bg-white/5"
                  >
                    Browse all
                  </AtlasTrackedLink>
                </div>
              )}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                />
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Our review process
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            How we evaluated {product.name}
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-300">
            This page contains catalog specifications and preliminary buyer notes.
            {analysis ? " The buying analysis above is based on the linked manufacturer documentation and original decision guidance. " : " It has not received a detailed evidence-based buying analysis yet. "}
            Catalog scores are provisional opinions, not results of hands-on testing. The source list identifies available supporting material; missing evidence is not a positive review.
          </p>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Scores and recommendations can change as products, pricing,
            availability, and supporting information change.
          </p>

          <Link
            href="/editorial-policy"
            className="mt-5 inline-flex font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            Read our full editorial policy →
          </Link>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-2xl font-bold">Product sources</h2>

          <div className="mt-6 space-y-4">
            {product.sources.length === 0 && !analysis && <p className="text-slate-300">No supporting sources are recorded. This product is retained for catalog browsing while research is pending.</p>}
            {product.sources.map((source) => (
              <div
                key={`${source.platform}-${source.url}`}
                className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row"
              >
                <div>
                  <p className="font-semibold">
                    {source.platform}
                  </p>

                  <p className="text-sm text-slate-400">
                    Checked {source.checkedAt}
                  </p>
                </div>

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-cyan-400"
                >
                  View source
                </a>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}