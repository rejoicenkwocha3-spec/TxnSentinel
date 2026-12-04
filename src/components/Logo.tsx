export function Logo({ light = false, size = 36 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="" width={size} height={size} style={{ height: size, width: "auto" }} />
      <span className={`text-2xl font-bold tracking-tight ${light ? "text-white" : "text-forest"}`}>
        Txn<span className={light ? "text-lime" : "text-brand"}>Sentinel</span>
      </span>
    </span>
  );
}
