import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "დაჯავშნა და გადახდა",
  description:
    "დაჯავშნე და გადაიხადე ლანჩ ბოქსი.",
  path: "/checkout",
  index: false,
});

export default function CheckoutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
