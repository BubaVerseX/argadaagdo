import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "გაუქმება და თანხის დაბრუნება · Refunds and cancellations",
  description:
    "გააუქმე წაღებამდე 2 საათით ადრე და თანხა სრულად დაგიბრუნდება. გამოტოვებული წაღებისთვის თანხა არ ბრუნდება. Cancel up to 2 hours before pickup for a full refund. A missed pickup isn't refunded.",
  path: "/refund-policy",
});

export default function RefundPolicyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
