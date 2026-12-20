import { TriangleAlert } from "lucide-react";

export function AvailabilityNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="notice text-sm">
      <TriangleAlert className="mt-0.5 shrink-0 text-amber" size={18} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
