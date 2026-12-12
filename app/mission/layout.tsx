import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "ჩვენი მისია",
  description:
    "რატომ არის საკვების ნარჩენი მნიშვნელოვანი საქართველოსა და მსოფლიოში და როგორ ეხმარება ლანჩ ბოქსი მის შემცირებას.",
  path: "/mission",
});

export default function MissionLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
