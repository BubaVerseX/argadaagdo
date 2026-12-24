/** The outline of an offer card while the offers load: photo, two lines, price and button, with one slow light passing. */
export function BagSkeleton({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`skeleton h-80 rounded-[22px] bg-well p-4 ${className}`}>
      <div className="h-36 rounded-2xl bg-card/70" />
      <div className="mt-4 h-4 w-2/3 rounded-full bg-card/70" />
      <div className="mt-2.5 h-3 w-1/2 rounded-full bg-card/70" />
      <div className="mt-5 flex items-center justify-between">
        <div className="h-6 w-20 rounded-full bg-card/70" />
        <div className="h-10 w-28 rounded-[10px] bg-card/70" />
      </div>
    </div>
  );
}
