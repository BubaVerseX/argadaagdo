import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "შეთავაზებები",
  description:
    "ლანჩ ბოქსები ფასდაკლებით დადასტურებული ადგილობრივი ბიზნესებისგან. დაჯავშნე ონლაინ და წაიღე ადგილზე.",
  openGraph: {
    title: "შეთავაზებები | არ გადააგდო",
    description:
      "ლანჩ ბოქსები ფასდაკლებით დადასტურებული ადგილობრივი ბიზნესებისგან, ადგილზე წასაღებად.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "შეთავაზებები | არ გადააგდო",
    description:
      "ლანჩ ბოქსები ფასდაკლებით დადასტურებული ადგილობრივი ბიზნესებისგან, ადგილზე წასაღებად.",
  },
};

export default function OffersLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
