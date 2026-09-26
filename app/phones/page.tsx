import type { Metadata } from "next";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Phones",
  description:
    "Compare Project Atlas phone reviews across flagship iPhones, Android phones, foldables, cameras, battery life, and AI features.",
};

export default function PhonesPage() {
  return <CategoryLanding categoryId="phones" />;
}
