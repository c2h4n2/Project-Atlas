import type { Metadata } from "next";
import BestCategoryPage from "@/components/BestCategoryPage";

export const metadata: Metadata = {
  title: "Best Phones",
  description:
    "Project Atlas rankings for flagship phones and foldables from Apple, Samsung, Google, and other leading brands.",
};

export default function BestPhonesPage() {
  return <BestCategoryPage categoryId="phones" />;
}
