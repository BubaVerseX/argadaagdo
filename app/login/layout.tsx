import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "შესვლა",
  description:
    "შედი ან შექმენი ანგარიში ლანჩ ბოქსების დასაჯავშნად.",
  path: "/login",
  index: false,
});

export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
