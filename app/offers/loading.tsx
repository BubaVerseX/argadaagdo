import { LoadingState } from "@/components/LoadingState";

export default function OffersLoading() {
  return (
    <main data-route-loading className="app-shell px-4 py-8 sm:px-6 md:px-12">
      <LoadingState
        title={{
          en: "Loading offers...",
          ka: "შეთავაზებები იტვირთება...",
        }}
        description={{
          en: "Checking the latest Lunch Boxes from local businesses.",
          ka: "მოწმდება ადგილობრივი ბიზნესების უახლესი ლანჩ ბოქსები.",
        }}
      />
    </main>
  );
}
