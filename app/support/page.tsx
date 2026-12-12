import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";
import SupportContent from "./SupportContent";

export const metadata: Metadata = buildPageMetadata({
  title: "დახმარება",
  description:
    "დახმარება ჯავშნებთან, წაღების კოდებთან, გაუქმებასთან, თანხის დაბრუნებასა და ბიზნეს ანგარიშებთან დაკავშირებით.",
  path: "/support",
});

export default function SupportPage() {
  return <SupportContent />;
}
