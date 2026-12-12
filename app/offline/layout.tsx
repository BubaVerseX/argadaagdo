import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "ხაზგარეშე",
  description:
    "ინტერნეტთან კავშირი არ არის. ხელახლა დაუკავშირდი ინტერნეტს, რომ შეთავაზებები ნახო და დაჯავშნო.",
  path: "/offline",
  index: false,
});

export default function OfflineLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
