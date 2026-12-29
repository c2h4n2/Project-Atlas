import assert from "node:assert/strict";
import { products } from "@/data/products";
import { buyerGuides } from "@/data/buyer-guides";
import { hasSource, productAnalysis } from "@/data/product-analysis";
import { monitorMetrics, printerCost, printerBreakEven, storagePlan } from "@/lib/buyer-calculations";

const m = monitorMetrics(27, 2560, 1440, 100);
assert(m && Math.abs(m.ppi - 108.8) < 0.2);
assert.equal(monitorMetrics(32, 3840, 2160, 150)?.logicalWidth, 2560);
assert.equal(monitorMetrics(0, 2560, 1440, 100), null);
assert.equal(printerCost(100, 36, 100, 30, 300)?.total, 460);
assert.equal(printerCost(100, 36, 300, 40, 2000)?.total, 372);
assert.equal(printerBreakEven(100, 300, 0.1, 0.02), 2500);
assert.equal(printerBreakEven(100, 300, 0.02, 0.02), null);
assert.equal(printerCost(100, 36, 300, 40, 0), null);
assert.equal(storagePlan(100, 500, 250, 200, 20)?.recommended, 2000);
assert.equal(storagePlan(100, 500, 250, 200, 100), null);
assert.equal(storagePlan(10000, 0, 0, 0, 10)?.recommended, null);

for (const guide of buyerGuides) {
  assert(products.some(p => p.slug === guide.example.slug), "Missing guide example: " + guide.slug);
  assert(productAnalysis[guide.example.slug]?.guideSlug === guide.slug, "Missing analysis backlink");
}
assert(products.every(p => !p.customerRating || p.sources.some(s => s.rating > 0 && s.reviewCount > 0 && s.url)), "Unsupported customer rating");
console.log("Calculator, guide and catalog quality checks passed.");
console.log({
  catalogEntries: products.length,
  guides: buyerGuides.length,
  detailedAnalyses: Object.keys(productAnalysis).length,
  entriesPendingSources: products.filter(p => !hasSource(p)).length,
  entriesWithLinkedRatings: products.filter(p => p.customerRating > 0).length
});
