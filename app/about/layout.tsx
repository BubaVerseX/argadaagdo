import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "ჩვენ შესახებ",
  description:
    "როგორ ეხმარება „არ გადააგდო“ ადგილობრივ ბიზნესებს, დარჩენილი საკვები გადაყრის ნაცვლად ლანჩ ბოქსების სახით, ფასდაკლებით გაყიდონ.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
