import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "კონტაქტი",
  description:
    "დაგვიკავშირდი შეკვეთების, თანხის დაბრუნების ან ბიზნეს თანამშრომლობის შესახებ.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
