import { LoadingState } from "@/components/LoadingState";

export default function OrdersLoading() {
  return (
    <main data-route-loading className="app-shell px-4 py-8 sm:px-6 md:px-12">
      <LoadingState
        title={{
          en: "Loading orders...",
          ka: "შეკვეთები იტვირთება...",
        }}
        description={{
          en: "Preparing your reservations, pickup codes and order history.",
          ka: "მზადდება შენი ჯავშნები, წაღების კოდები და შეკვეთების ისტორია.",
        }}
      />
    </main>
  );
}
