const STYLES: Record<string, string> = {
  Active: "bg-green-50 text-green-700 border border-green-100",
  "On-call": "bg-amber-50 text-amber-700 border border-amber-100",
  Inactive: "bg-slate-100 text-slate-500",
};

const DOTS: Record<string, string> = {
  Active: "bg-green-500",
  "On-call": "bg-amber-500",
  Inactive: "bg-slate-400",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${STYLES[status] ?? STYLES.Inactive}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${DOTS[status] ?? DOTS.Inactive}`}
      />
      {status}
    </span>
  );
}
