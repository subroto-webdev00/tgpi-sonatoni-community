import Link from "next/link";

/**
 * A deliberately tiny, low-contrast link to the admin login, for the Footer
 * (dark purple background). No background, border or badge — it must not draw
 * attention. Hover uses a lighter primary purple so it stays readable on dark.
 */
export default function AdminPanelLink({
  label = "Admin Panel",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href="/admin/login"
      className={`inline-flex items-center gap-1 rounded-sm px-1 py-1.5 text-[11px] leading-none text-white/40 transition-colors hover:text-primary-400 focus-visible:text-primary-400 sm:text-xs ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="11"
        height="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
      <span>{label}</span>
    </Link>
  );
}
