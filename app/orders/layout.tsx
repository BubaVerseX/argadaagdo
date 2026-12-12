import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "შეკვეთები",
  description:
    "შენი ჯავშნები, წაღების კოდები და შეკვეთების ისტორია.",
  path: "/orders",
  index: false,
});

export default function OrdersLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
