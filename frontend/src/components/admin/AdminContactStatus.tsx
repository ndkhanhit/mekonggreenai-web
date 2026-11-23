import { cn } from "@/utils/cn";
import { STATUS_OPTIONS, type LeadStatus } from "./adminContactTypes";

export function formatContactDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

export function getContactInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts.length > 1
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toLocaleUpperCase("vi")
    : (parts[0]?.slice(0, 2) ?? "KH").toLocaleUpperCase("vi");
}

export function StatusBadge({ status }: { status: LeadStatus }) {
  const option = STATUS_OPTIONS.find((item) => item.value === status) ?? STATUS_OPTIONS[0];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ring-1 ring-inset", option.className)}>
      <span className={cn("size-2 rounded-full", option.dotClassName)} aria-hidden="true" />
      {option.label}
    </span>
  );
}
