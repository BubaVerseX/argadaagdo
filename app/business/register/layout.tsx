import type { Metadata } from "next";
import { BusinessHostGuard } from "@/components/business/BusinessHostGuard";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "ბიზნესის რეგისტრაცია",
  description:
    "დაარეგისტრირე შენი საცხობი, კაფე, რესტორანი ან მაღაზია „არ გადააგდო“-ზე.",
  path: "/business/register",
});

export default function BusinessRegisterLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <BusinessHostGuard />
      {children}
    </>
  );
}
