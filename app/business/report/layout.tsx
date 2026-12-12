import type { Metadata } from "next";
import { BusinessHostGuard } from "@/components/business/BusinessHostGuard";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "თვიური ანგარიში",
  description:
    "ბიზნესის თვიური ანგარიში ლანჩ ბოქსებზე, დასაბეჭდად.",
  path: "/business/report",
  index: false,
});

export default function BusinessReportLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <BusinessHostGuard />
      {children}
    </>
  );
}
