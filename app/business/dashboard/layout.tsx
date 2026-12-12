import type { Metadata } from "next";
import { BusinessHostGuard } from "@/components/business/BusinessHostGuard";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "ბიზნეს პანელი",
  description:
    "მართე შეთავაზებები, ჯავშნები და წაღებები.",
  path: "/business/dashboard",
  index: false,
});

export default function BusinessDashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <BusinessHostGuard />
      {children}
    </>
  );
}
