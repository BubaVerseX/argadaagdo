import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "თანამშრომლის გვერდი",
  description:
    "განყოფილების თანამშრომლების გვერდი: ლანჩ ბოქსის გაცემა მომხმარებლის კოდით.",
  path: "/staff",
  index: false,
});

export default function StaffLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
