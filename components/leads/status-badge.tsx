import { cn } from "@/lib/utils";
import type { LeadStatus } from "@prisma/client";

const STATUS_STYLES: Record<LeadStatus, string> = {
  NEW: "bg-blue-100 text-blue-700 border-blue-200",
  CONTACTED: "bg-purple-100 text-purple-700 border-purple-200",
  QUALIFIED: "bg-indigo-100 text-indigo-700 border-indigo-200",
  PROPOSAL: "bg-amber-100 text-amber-700 border-amber-200",
  NEGOTIATION: "bg-orange-100 text-orange-700 border-orange-200",
  WON: "bg-emerald-100 text-emerald-700 border-emerald-200",
  LOST: "bg-red-100 text-red-700 border-red-200",
};

interface StatusBadgeProps {
  status: LeadStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const style = STATUS_STYLES[status] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border transition-colors",
        style,
        className
      )}
    >
      {status}
    </span>
  );
}
