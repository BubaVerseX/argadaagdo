import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "ადმინი",
  description:
    "„არ გადააგდოს“ მართვის პანელი.",
  path: "/admin",
  index: false,
});

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
