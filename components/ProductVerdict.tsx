import type { Product } from "@/data/products";

function getVerdict(product: Product) {
  if (
    product.qualification === "top-pick" ||
    product.editorialScore >= 9.2
  ) {
    return {
      label: "High catalog score",
      detail: "Preliminary score; confirm fit and evidence before choosing.",
    };
  }

  if (
    product.qualification === "strong-pick" ||
    product.editorialScore >= 8.7
  ) {
    return {
      label: "Strong catalog score",
      detail: "Preliminary estimate, not measured performance.",
    };
  }

  if (product.editorialScore >= 8.2) {
    return {
      label: "Catalog candidate",
      detail: "Compare the documented specifications and total cost.",
    };
  }

  return {
    label: "Consider",
    detail: "Compare with stronger alternatives before buying.",
  };
}

export default function ProductVerdict({
  product,
}: {
  product: Product;
}) {
  const verdict = getVerdict(product);

  return (
    <div className="flex h-full flex-col justify-between">
      <h3 className="text-base font-extrabold leading-tight tracking-tight text-white break-words">
        {verdict.label}
      </h3>

      <p className="mt-2 text-[11px] leading-5 text-slate-400">
        {verdict.detail}
      </p>
    </div>
  );
}