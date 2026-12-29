import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { buyerGuides } from "@/data/buyer-guides";
import { hasSource } from "@/data/product-analysis";
import { seoComparisons } from "@/data/seo-comparisons";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://project-c2h4n3.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/affiliate-disclosure",
    "/all-products",
    "/compare",
    "/contact",
    "/guides",
    ...buyerGuides.map(guide => `/guides/${guide.slug}`),
    "/editorial-policy",
    "/privacy-policy",
    "/terms",
    "/top-picks",
  ];

  const categoryRoutes = categories.flatMap((category) => [
    category.href,
    category.bestHref,
  ]);

  const productRoutes = products.filter(hasSource).map(
    (product) => `/products/${product.slug}`,
  );

  const comparisonRoutes = seoComparisons.filter(comparison => comparison.productSlugs.every(slug => products.some(product => product.slug === slug && hasSource(product)))).map(
    (comparison) => `/compare/${comparison.slug}`,
  );

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...comparisonRoutes,
    ...productRoutes,
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path.startsWith("/products/")
      ? ("monthly" as const)
      : ("weekly" as const),
    priority:
      path === ""
        ? 1
        : path.startsWith("/compare/")
          ? 0.9
          : path.startsWith("/products/")
            ? 0.8
            : path.startsWith("/best-")
              ? 0.9
              : 0.7,
  }));
}
