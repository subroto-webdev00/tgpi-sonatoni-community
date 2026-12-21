import type { ReactNode } from "react";

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-primary-200 bg-primary-50/50 px-6 py-12 text-center">
      <div className="mb-4 grid size-14 place-items-center rounded-full bg-surface text-primary-600 shadow-soft ring-1 ring-gold-300/60">
        {icon}
      </div>
      <h3 className="text-base font-bold text-primary-900">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
