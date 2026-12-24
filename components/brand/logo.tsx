import Link from "next/link";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 3.5 42.5 14v20L24 44.5 5.5 34V14L24 3.5Z"
        stroke="#D9FA56"
        strokeWidth="1.6"
      />
      <circle cx="24" cy="24" r="9.5" stroke="#F2F0E9" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="3.2" fill="#7296FF" />
      <path d="M24 8.5v5.2M24 34.3v5.2M8.8 24H14M34 24h5.2" stroke="#A8ABB1" strokeWidth="1.4" />
      <path d="M31.8 16.2 35.6 12M12.4 36l3.8-3.8" stroke="#F4B76A" strokeWidth="1.4" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 no-underline">
      <LogoMark />
      <span className="display text-[1.15rem] tracking-[-0.04em] text-paper">
        PartSignals
      </span>
      {compact ? null : (
        <span className="sr-only">Home</span>
      )}
    </Link>
  );
}
