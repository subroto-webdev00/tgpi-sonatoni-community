export interface BarDatum {
  label: string;
  value: number;
}

/** Simple, dependency-free bar chart. Renders only the data it is given. */
export default function BarChart({ data, ariaLabel }: { data: BarDatum[]; ariaLabel: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="flex h-56 items-end gap-2 sm:gap-4" role="img" aria-label={ariaLabel}>
      {data.map((d) => (
        <div key={d.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
          <span className="text-xs font-semibold text-primary-700">{d.value}</span>
          <div
            className="w-full rounded-t-md bg-linear-to-t from-primary-700 to-primary-400 transition-opacity hover:opacity-80"
            style={{ height: `${(d.value / max) * 100}%` }}
          />
          <span className="w-full truncate text-center text-[11px] text-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
