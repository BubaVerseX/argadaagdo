import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "ბიზნესისთვის",
  description:
    "დღის ბოლოს დარჩენილი საკვები ლანჩ ბოქსების სახით მიჰყიდე ადგილობრივ მომხმარებლებს. განაცხადის შევსებას რამდენიმე წუთი სჭირდება.",
  path: "/for-businesses",
});

export default function ForBusinessesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
