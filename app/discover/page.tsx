import type { Metadata } from "next";
import DiscoverClient from "./DiscoverClient";

export const metadata: Metadata = {
  title: "ლანჩ ბოქსების აღმოჩენა",
  description:
    "პოპულარული, ახალი, საუკეთესოდ შეფასებული და მალე დასრულებადი შეთავაზებები დადასტურებული ადგილობრივი ბიზნესებისგან.",
  openGraph: {
    title: "ლანჩ ბოქსების აღმოჩენა | არ გადააგდო",
    description:
      "პოპულარული შეთავაზებები, საუკეთესოდ შეფასებული ბიზნესები და ლანჩ ბოქსები მთელ საქართველოში, ადგილზე წასაღებად.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ლანჩ ბოქსების აღმოჩენა | არ გადააგდო",
    description:
      "პოპულარული შეთავაზებები, საუკეთესოდ შეფასებული ბიზნესები და ლანჩ ბოქსები მთელ საქართველოში, ადგილზე წასაღებად.",
  },
};

export default function DiscoverPage() {
  return <DiscoverClient />;
}
