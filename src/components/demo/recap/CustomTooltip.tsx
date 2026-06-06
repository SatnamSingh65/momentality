interface CustomTooltipProps {
  active?: boolean;
  payload?: { payload: { completed: number; total: number } }[];
  label?: string;
}

export default function CustomTooltip({
  active,
  payload,
  label,
}: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  const { completed, total } = payload[0].payload;

  return (
    <div className="rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-momentality-navy mb-1">{label}</p>
      <p className="text-momentality-primary">{completed} completed</p>
      <p className="text-slate-400">{total} total</p>
    </div>
  );
}
