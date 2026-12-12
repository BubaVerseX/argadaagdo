import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "რჩეულები",
  description:
    "შენი შენახული შეთავაზებები.",
  path: "/favorites",
  index: false,
});

export default function FavoritesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
