import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "თბილისის დადასტურებული ბიზნესები",
  description:
    "საცხობები, კაფეები, რესტორნები და მაღაზიები, რომლებიც „არ გადააგდო“-ზე ლანჩ ბოქსებს აქვეყნებენ.",
  openGraph: {
    title: "თბილისის დადასტურებული ბიზნესები | არ გადააგდო",
    description:
      "იპოვე თბილისის დადასტურებული ბიზნესები, რომლებიც ლანჩ ბოქსებს ადგილზე წასაღებად ყიდიან.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "თბილისის დადასტურებული ბიზნესები | არ გადააგდო",
    description:
      "იპოვე თბილისის დადასტურებული ბიზნესები, რომლებიც ლანჩ ბოქსებს ადგილზე წასაღებად ყიდიან.",
  },
};

export default function BusinessesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
