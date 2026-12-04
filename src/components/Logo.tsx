export function Logo({ light = false, size = 36 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <span className={light ? "rounded-lg bg-white p-1" : ""}><img src="/logo-mark.png" alt="" style={{ height: size, width: "auto" }} /></span>
      <span className={`text-2xl font-bold tracking-tight ${light ? "text-white" : "text-forest"}`}>
        Txn<span className={light ? "text-lime" : "text-brand"}>Sentinel</span>
      </span>
    </span>
  );
}
