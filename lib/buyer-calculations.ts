export function monitorMetrics(diagonal: number, width: number, height: number, scaling: number) {
  if (![diagonal, width, height, scaling].every((n) => Number.isFinite(n) && n > 0)) return null;
  const pixels = Math.hypot(width, height);
  return {
    ppi: pixels / diagonal,
    widthInches: diagonal * width / pixels,
    heightInches: diagonal * height / pixels,
    logicalWidth: Math.round(width * 100 / scaling),
    logicalHeight: Math.round(height * 100 / scaling)
  };
}

export function printerCost(pagesPerMonth: number, months: number, price: number, supplies: number, yieldPages: number) {
  if (![pagesPerMonth, months, price, supplies, yieldPages].every((n) => Number.isFinite(n) && n >= 0) || yieldPages === 0 || months === 0) return null;
  const perPage = supplies / yieldPages;
  return { perPage, total: price + pagesPerMonth * months * perPage };
}

export function printerBreakEven(priceA: number, priceB: number, perPageA: number, perPageB: number) {
  if (perPageA === perPageB) return null;
  const pages = (priceB - priceA) / (perPageA - perPageB);
  return Number.isFinite(pages) && pages > 0 ? pages : null;
}

export function storagePlan(system: number, games: number, projects: number, growth: number, reserve: number) {
  if (![system, games, projects, growth, reserve].every((n) => Number.isFinite(n) && n >= 0) || reserve >= 100) return null;
  const used = system + games + projects + growth;
  const required = used / (1 - reserve / 100);
  const recommended = [250, 500, 1000, 2000, 4000, 8000].find((n) => n >= required) ?? null;
  return { used, required, recommended, gib: recommended === null ? null : recommended * 1e9 / 2 ** 30 };
}
