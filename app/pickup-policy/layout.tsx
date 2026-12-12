import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "წაღების წესები · Pickup rules",
  description:
    "ლანჩ ბოქსი თავად წაიღე წაღების დროს. გამოტოვებული წაღებისთვის თანხა არ ბრუნდება. Collect your Lunch Box in person during the pickup window. A missed pickup isn't refunded.",
  path: "/pickup-policy",
});

export default function PickupPolicyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
