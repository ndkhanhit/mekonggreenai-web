"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Boxes,
  CalendarDays,
  CheckCircle2,
  CircleDot,
  Clock3,
  Inbox,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import { useAdminAuth } from "./AdminAuthContext";
import { cn } from "@/utils/cn";

type ContactSummary = {
  id: number;
  customer_name: string;
  requirements: string;
  status: "UNCONTACTED" | "NEW" | "IN_PROGRESS" | "CONTACTED" | "CLOSED";
  created_at: string;
};
type Counts = { contacts: number; newContacts: number; products: number; services: number; drafts: number };
type StatsPeriod = "day" | "month" | "year";
type DateRange = { from: string; to: string };
type ChartPoint = { key: string; label: string; title: string; count: number };

const TIME_ZONE = "Asia/Ho_Chi_Minh";
const PERIOD_OPTIONS: { value: StatsPeriod; label: string }[] = [
  { value: "day", label: "Theo ngày" },
  { value: "month", label: "Theo tháng" },
  { value: "year", label: "Theo năm" },
];

const STATUS_LABELS: Record<ContactSummary["status"], string> = {
  UNCONTACTED: "Chưa liên hệ",
  NEW: "Cần liên hệ",
  IN_PROGRESS: "Đang tư vấn",
  CONTACTED: "Chờ khách phản hồi",
  CLOSED: "Đã kết thúc",
};
const STATUS_ORDER: ContactSummary["status"][] = ["UNCONTACTED", "NEW", "IN_PROGRESS", "CONTACTED", "CLOSED"];
const STATUS_BAR_COLORS: Record<ContactSummary["status"], string> = {
  UNCONTACTED: "bg-orange-600",
  NEW: "bg-amber-500",
  IN_PROGRESS: "bg-brand-600",
  CONTACTED: "bg-emerald-500",
  CLOSED: "bg-gray-400",
};

function dateKeyInVietnam(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function shiftDateKey(value: string, days: number) {
  const date = new Date(`${value}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function defaultDateRange(period: StatsPeriod): DateRange {
  const today = dateKeyInVietnam(new Date());
  const [year, month] = today.split("-").map(Number);
  if (period === "day") return { from: shiftDateKey(today, -13), to: today };
  if (period === "month") {
    const firstMonth = new Date(Date.UTC(year, month - 1 - 11, 1)).toISOString().slice(0, 7);
    return { from: `${firstMonth}-01`, to: today };
  }
  return { from: `${year - 4}-01-01`, to: today };
}

function datePartsInVietnam(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  return Object.fromEntries(parts.map((part) => [part.type, part.value]));
}

function makeBuckets(from: string, to: string, period: StatsPeriod): ChartPoint[] {
  const buckets: ChartPoint[] = [];
  if (period === "day") {
    for (let date = from; date <= to; date = shiftDateKey(date, 1)) {
      const [year, month, day] = date.split("-");
      buckets.push({ key: date, label: `${day}/${month}`, title: `${day}/${month}/${year}`, count: 0 });
    }
    return buckets;
  }

  if (period === "month") {
    let cursor = new Date(`${from.slice(0, 7)}-01T00:00:00.000Z`);
    const last = to.slice(0, 7);
    while (cursor.toISOString().slice(0, 7) <= last) {
      const key = cursor.toISOString().slice(0, 7);
      const [year, month] = key.split("-");
      buckets.push({ key, label: `${month}/${year.slice(2)}`, title: `Tháng ${Number(month)}/${year}`, count: 0 });
      cursor = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 1));
    }
    return buckets;
  }

  for (let year = Number(from.slice(0, 4)); year <= Number(to.slice(0, 4)); year += 1) {
    const key = String(year);
    buckets.push({ key, label: key, title: `Năm ${key}`, count: 0 });
  }
  return buckets;
}

function getBucketKey(date: Date, period: StatsPeriod) {
  const parts = datePartsInVietnam(date);
  if (period === "year") return parts.year;
  if (period === "month") return `${parts.year}-${parts.month}`;
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: TIME_ZONE,
  }).format(date);
}

function dateRangeError(range: DateRange, period: StatsPeriod) {
  if (!range.from || !range.to) return "Hãy chọn đủ ngày bắt đầu và ngày kết thúc.";
  if (range.from > range.to) return "Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.";
  if (period === "day") {
    const days = (Date.parse(`${range.to}T00:00:00Z`) - Date.parse(`${range.from}T00:00:00Z`)) / 86_400_000 + 1;
    if (days > 366) return "Khoảng theo ngày tối đa 366 ngày. Chuyển sang xem theo tháng hoặc năm để chọn khoảng dài hơn.";
  }
  if (period === "month") {
    const months = (Number(range.to.slice(0, 4)) - Number(range.from.slice(0, 4))) * 12
      + Number(range.to.slice(5, 7)) - Number(range.from.slice(5, 7)) + 1;
    if (months > 120) return "Khoảng theo tháng tối đa 120 tháng. Chuyển sang xem theo năm để chọn khoảng dài hơn.";
  }
  if (period === "year") {
    const years = Number(range.to.slice(0, 4)) - Number(range.from.slice(0, 4)) + 1;
    if (years > 100) return "Khoảng theo năm tối đa 100 năm.";
  }
  return "";
}

function TrendChart({ points, period }: { points: ChartPoint[]; period: StatsPeriod }) {
  const chartWidth = Math.max(680, points.length * 54 + 68);
  const chartHeight = 270;
  const left = 46;
  const right = 16;
  const top = 18;
  const bottom = 220;
  const plotHeight = bottom - top;
  const plotWidth = chartWidth - left - right;
  const slotWidth = points.length ? plotWidth / points.length : plotWidth;
  const barWidth = Math.min(32, Math.max(12, slotWidth * 0.58));
  const maxValue = Math.max(1, ...points.map((point) => point.count));
  const axisMax = Math.max(4, Math.ceil(maxValue / 4) * 4);
  const labelEvery = period === "day" ? Math.max(1, Math.ceil(points.length / 8)) : period === "month" ? Math.max(1, Math.ceil(points.length / 8)) : 1;

  return (
    <div className="overflow-x-auto rounded-2xl bg-white px-2 py-3 sm:px-4" aria-label="Biểu đồ số yêu cầu theo thời gian">
      {points.length === 0 ? (
        <p className="py-12 text-center text-sm text-ink-500">Không có dữ liệu trong khoảng thời gian này.</p>
      ) : (
        <svg
          role="img"
          aria-label={`Biểu đồ yêu cầu tư vấn theo ${period === "day" ? "ngày" : period === "month" ? "tháng" : "năm"}`}
          width={chartWidth}
          height={chartHeight}
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="mx-auto max-w-none font-sans"
        >
          {[0, 1, 2, 3, 4].map((index) => {
            const y = bottom - (plotHeight * index) / 4;
            const value = Math.round((axisMax * index) / 4);
            return (
              <g key={index}>
                <line x1={left} x2={chartWidth - right} y1={y} y2={y} stroke="#e2e8f0" strokeDasharray={index === 0 ? undefined : "4 5"} />
                <text x={left - 10} y={y + 4} textAnchor="end" fill="#475569" fontSize="12">{value}</text>
              </g>
            );
          })}
          {points.map((point, index) => {
            const x = left + index * slotWidth + (slotWidth - barWidth) / 2;
            const barHeight = point.count === 0 ? 2 : Math.max(5, (point.count / axisMax) * plotHeight);
            const y = bottom - barHeight;
            const showLabel = index === 0 || index === points.length - 1 || index % labelEvery === 0;
            return (
              <g key={point.key}>
                <rect x={x} y={y} width={barWidth} height={barHeight} rx="7" fill={point.count ? "#059669" : "#dbeafe"}>
                  <title>{point.title}: {point.count} yêu cầu</title>
                </rect>
                {showLabel && <text x={x + barWidth / 2} y={bottom + 22} textAnchor="middle" fill="#475569" fontSize="12">{point.label}</text>}
              </g>
            );
          })}
          <text x={left} y={chartHeight - 8} fill="#475569" fontSize="12">Mốc thời gian</text>
        </svg>
      )}
    </div>
  );
}

function StatusDistributionChart({ contacts, loading }: { contacts: ContactSummary[]; loading: boolean }) {
  const total = contacts.length;
  const values = STATUS_ORDER.map((status) => ({
    status,
    label: STATUS_LABELS[status],
    count: contacts.filter((contact) => contact.status === status).length,
  }));

  return (
    <section aria-labelledby="status-distribution-title" className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 id="status-distribution-title" className="text-lg font-extrabold text-ink-900">Phân bổ theo bước tư vấn</h3>
          <p className="mt-1 text-sm text-ink-600">Trạng thái hiện tại của toàn bộ yêu cầu.</p>
        </div>
        <span className="rounded-full bg-white px-3 py-1.5 text-sm font-bold text-ink-700 ring-1 ring-ink-200">{total} yêu cầu</span>
      </div>

      {loading && total === 0 ? (
        <div className="mt-5 grid h-44 place-items-center rounded-xl bg-white text-sm font-medium text-ink-500">Đang tải thống kê trạng thái…</div>
      ) : total === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-ink-300 bg-white px-4 py-8 text-center">
          <Inbox className="mx-auto size-7 text-ink-400" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-ink-700">Chưa có yêu cầu để thống kê</p>
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {values.map(({ status, label, count }) => {
            const percentage = Math.round((count / total) * 100);
            return (
              <div key={status}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-ink-800">{label}</span>
                  <span className="shrink-0 text-sm font-bold tabular-nums text-ink-700">{count} <span className="font-medium text-ink-500">({percentage}%)</span></span>
                </div>
                <div role="progressbar" aria-label={`${label}: ${count} yêu cầu`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} aria-valuetext={`${count} trên ${total} yêu cầu`} className="h-3 overflow-hidden rounded-full bg-white ring-1 ring-inset ring-ink-200">
                  <div className={cn("h-full rounded-full transition-[width] duration-500", STATUS_BAR_COLORS[status])} style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-5 border-t border-ink-200 pt-3 text-sm leading-relaxed text-ink-600">Các bước: Chưa liên hệ → Cần liên hệ → Đang tư vấn → Chờ khách phản hồi → Đã kết thúc.</p>
    </section>
  );
}

export function AdminDashboard() {
  const { authorization, signOut } = useAdminAuth();
  const [counts, setCounts] = useState<Counts | null>(null);
  const [contacts, setContacts] = useState<ContactSummary[]>([]);
  const [latestContacts, setLatestContacts] = useState<ContactSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [period, setPeriod] = useState<StatsPeriod>("day");
  const [range, setRange] = useState<DateRange>(() => defaultDateRange("day"));

  const loadDashboard = useCallback(async () => {
    if (!authorization) return;
    setLoading(true);
    setError("");
    try {
      const routes = ["contacts", "projects", "services"];
      const responses = await Promise.all(routes.map((route) => fetch(`${API_BASE_URL}/api/v1/admin/${route}`, {
        headers: { Authorization: authorization },
        cache: "no-store",
      })));
      if (responses.some((response) => response.status === 401)) {
        signOut();
        return;
      }
      const failedIndex = responses.findIndex((response) => !response.ok);
      if (failedIndex !== -1) {
        const failedResponse = responses[failedIndex];
        const routeLabels: Record<string, string> = {
          contacts: "yêu cầu tư vấn",
          projects: "sản phẩm",
          services: "dịch vụ",
        };
        let backendMessage = "";
        try {
          const body = await failedResponse.json() as { message?: string };
          backendMessage = body.message ?? "";
        } catch {
          // Fall back to the HTTP status when the API did not return JSON.
        }
        const routeLabel = routeLabels[routes[failedIndex]] ?? "số liệu quản trị";
        throw new Error(backendMessage
          ? `Không thể tải ${routeLabel}: ${backendMessage}`
          : `Không thể tải ${routeLabel} (HTTP ${failedResponse.status}). Hãy kiểm tra backend.`);
      }

      const [contactRecords, projects, services] = await Promise.all(responses.map((response) => response.json())) as [
        ContactSummary[],
        { published: boolean }[],
        { published: boolean }[],
      ];
      setContacts(contactRecords);
      setCounts({
        contacts: contactRecords.length,
        newContacts: contactRecords.filter((contact) => contact.status === "UNCONTACTED").length,
        products: projects.length,
        services: services.length,
        drafts: projects.filter((project) => !project.published).length + services.filter((service) => !service.published).length,
      });
      setLatestContacts(contactRecords.slice(0, 5));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể kết nối backend.");
    } finally {
      setLoading(false);
    }
  }, [authorization, signOut]);

  // Fetch protected dashboard data when this page becomes active.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void loadDashboard(); }, [loadDashboard]);

  const analytics = useMemo(() => {
    const validationMessage = dateRangeError(range, period);
    if (validationMessage) return { points: [] as ChartPoint[], total: 0, peak: 0, validationMessage };

    const fromInstant = new Date(`${range.from}T00:00:00+07:00`).getTime();
    const untilInstant = new Date(`${shiftDateKey(range.to, 1)}T00:00:00+07:00`).getTime();
    const points = makeBuckets(range.from, range.to, period);
    const countByKey = new Map<string, ChartPoint>(points.map((point): [string, ChartPoint] => [point.key, point]));
    let total = 0;

    contacts.forEach((contact) => {
      const createdAt = new Date(contact.created_at);
      const timestamp = createdAt.getTime();
      if (!Number.isFinite(timestamp) || timestamp < fromInstant || timestamp >= untilInstant) return;
      const point = countByKey.get(getBucketKey(createdAt, period));
      if (point) {
        point.count += 1;
        total += 1;
      }
    });

    return {
      points,
      total,
      peak: Math.max(0, ...points.map((point) => point.count)),
      validationMessage: "",
    };
  }, [contacts, period, range]);

  const cards = [
    { label: "Yêu cầu tư vấn", value: counts?.contacts, note: `${counts?.newContacts ?? 0} yêu cầu chưa liên hệ`, href: "/admin/contacts", icon: Inbox, color: "bg-orange-100 text-orange-800" },
    { label: "Sản phẩm & Case study", value: counts?.products, note: `${counts?.drafts ?? 0} nội dung đang ẩn`, href: "/admin/products", icon: BriefcaseBusiness, color: "bg-brand-100 text-brand-700" },
    { label: "Dịch vụ", value: counts?.services, note: "Danh mục dịch vụ công ty", href: "/admin/services", icon: Boxes, color: "bg-sky-100 text-sky-700" },
  ];

  const changePeriod = (nextPeriod: StatsPeriod) => {
    setPeriod(nextPeriod);
    setRange(defaultDateRange(nextPeriod));
  };

  const resetRange = () => setRange(defaultDateRange(period));
  const today = dateKeyInVietnam(new Date());

  return (
    <div className="py-3 sm:py-5">
      <header className="enter-up flex flex-wrap items-end justify-between gap-4 border-b border-ink-200 pb-5">
        <div>
          <span className="eyebrow"><Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />Không gian làm việc</span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">Tổng quan quản trị</h1>
          <p className="mt-1 text-sm text-ink-500">Cập nhật nội dung website và theo dõi khách hàng quan tâm.</p>
        </div>
        <button type="button" onClick={() => void loadDashboard()} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-700 shadow-sm transition hover:bg-ink-50 disabled:cursor-wait disabled:opacity-60">
          <RefreshCw className={cn("size-4", loading && "animate-spin")} aria-hidden="true" />Làm mới dữ liệu
        </button>
      </header>

      {error && <div role="alert" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"><span>{error}</span><button type="button" onClick={() => void loadDashboard()} className="font-bold underline underline-offset-2">Thử lại</button></div>}

      <section aria-labelledby="overview-title" className="mt-7">
        <div className="mb-3 flex items-center gap-2"><span className="grid size-9 place-items-center rounded-lg bg-brand-100 text-brand-700"><Inbox className="size-4" aria-hidden="true" /></span><div><h2 id="overview-title" className="text-xl font-extrabold text-ink-900">Tình hình nội dung</h2><p className="text-sm text-ink-600">Số liệu hiện tại trên toàn bộ hệ thống.</p></div></div>
        <div className="grid gap-4 xl:grid-cols-3">
          {cards.map(({ label, value, note, href, icon: Icon, color }, index) => (
            <div key={href} className="enter-up" style={{ animationDelay: `${index * 55}ms` }}>
              <Link href={href} className="group block rounded-2xl border border-ink-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md sm:p-6">
                <div className="flex items-start justify-between gap-3"><span className={cn("grid size-11 place-items-center rounded-xl", color)}><Icon className="size-5" aria-hidden="true" /></span><ArrowRight className="size-4 text-ink-300 transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden="true" /></div>
                <p className="mt-4 text-sm font-semibold text-ink-500">{label}</p>
                <p className="mt-1 text-3xl font-extrabold text-ink-950">{loading && value === undefined ? <span className="inline-block h-9 w-12 rounded-lg bg-ink-100" /> : value ?? 0}</p>
                <p className="mt-1 text-sm text-ink-600">{note}</p>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="analytics-title" className="mt-8 overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-sm">
        <div className="border-b border-ink-200 bg-ink-50/80 px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3"><span className="grid size-10 place-items-center rounded-xl bg-brand-100 text-brand-700"><BarChart3 className="size-5" aria-hidden="true" /></span><div><h2 id="analytics-title" className="text-xl font-extrabold text-ink-900">Thống kê yêu cầu tư vấn</h2><p className="mt-1 text-sm text-ink-600">Xem biến động theo thời gian và lượng yêu cầu ở từng bước tư vấn.</p></div></div>
            <button type="button" onClick={resetRange} className="inline-flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-bold text-ink-600 transition hover:border-brand-200 hover:text-brand-800"><RotateCcw className="size-3.5" aria-hidden="true" />Đặt lại khoảng</button>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end">
            <fieldset>
              <legend className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-700">Nhóm thống kê</legend>
              <div className="inline-flex rounded-xl border border-ink-200 bg-white p-1" aria-label="Nhóm thống kê">
                {PERIOD_OPTIONS.map((option) => <button key={option.value} type="button" aria-pressed={period === option.value} onClick={() => changePeriod(option.value)} className={cn("rounded-lg px-3 py-2.5 text-sm font-bold transition", period === option.value ? "bg-brand-700 text-white shadow-sm" : "text-ink-700 hover:bg-ink-50 hover:text-ink-900")}>{option.label}</button>)}
              </div>
            </fieldset>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block"><span className="mb-1.5 block text-sm font-bold text-ink-800">Từ ngày</span><span className="relative block"><CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-500" aria-hidden="true" /><input aria-label="Ngày bắt đầu thống kê" type="date" value={range.from} max={range.to || today} onChange={(event) => setRange((current) => ({ ...current, from: event.target.value }))} className="w-full rounded-xl border border-ink-300 bg-white py-3 pl-10 pr-3 text-base font-semibold text-ink-800 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100" /></span></label>
              <label className="block"><span className="mb-1.5 block text-sm font-bold text-ink-800">Đến ngày</span><span className="relative block"><CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-500" aria-hidden="true" /><input aria-label="Ngày kết thúc thống kê" type="date" value={range.to} min={range.from} max={today} onChange={(event) => setRange((current) => ({ ...current, to: event.target.value }))} className="w-full rounded-xl border border-ink-300 bg-white py-3 pl-10 pr-3 text-base font-semibold text-ink-800 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100" /></span></label>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-4 sm:p-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
          <div className="min-w-0">
            <div className="mb-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4"><p className="text-sm font-bold text-brand-900">Tổng yêu cầu trong khoảng chọn</p><p className="mt-1 text-2xl font-extrabold text-brand-950">{analytics.total}</p></div>
              <div className="rounded-2xl border border-ink-200 bg-ink-50/70 p-4"><p className="text-sm font-bold text-ink-700">Mốc có nhiều yêu cầu nhất</p><p className="mt-1 text-2xl font-extrabold text-ink-900">{analytics.peak}</p></div>
            </div>
            {analytics.validationMessage ? <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">{analytics.validationMessage}</p> : loading && contacts.length === 0 ? <div className="grid h-64 place-items-center rounded-2xl bg-ink-50 text-sm font-medium text-ink-500">Đang tải dữ liệu thống kê…</div> : <TrendChart points={analytics.points} period={period} />}
            <p className="mt-3 text-sm leading-relaxed text-ink-600">Xu hướng theo khoảng đã chọn; thời gian tính theo UTC+7. Di chuột lên cột để xem số yêu cầu của từng mốc.</p>
          </div>
          <StatusDistributionChart contacts={contacts} loading={loading} />
        </div>
      </section>

      <section aria-labelledby="recent-title" className="mt-8 border-t border-ink-200 pt-6">
        <div className="mb-4 flex items-center gap-2"><span className="grid size-9 place-items-center rounded-lg bg-amber-100 text-amber-700"><Clock3 className="size-4" aria-hidden="true" /></span><div><h2 id="recent-title" className="text-xl font-extrabold text-ink-900">Theo dõi và thao tác</h2><p className="text-sm text-ink-600">Xem liên hệ mới và đi nhanh tới khu vực nội dung.</p></div></div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
          <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 pb-4"><div><h3 className="text-lg font-bold text-ink-900">Yêu cầu mới nhất</h3><p className="mt-1 text-sm text-ink-600">Các liên hệ gần đây từ biểu mẫu website.</p></div><Link href="/admin/contacts" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900">Mở danh sách <ArrowRight className="size-3.5" aria-hidden="true" /></Link></div>
            {loading && latestContacts.length === 0 ? (
              <div className="mt-5 space-y-3" aria-label="Đang tải yêu cầu"><div className="h-14 rounded-xl bg-ink-50" /><div className="h-14 rounded-xl bg-ink-50" /><div className="h-14 rounded-xl bg-ink-50" /></div>
            ) : latestContacts.length === 0 ? (
              <div className="mt-5 rounded-xl border border-dashed border-ink-300 bg-ink-50/60 px-4 py-8 text-center"><Inbox className="mx-auto size-7 text-brand-400" aria-hidden="true" /><p className="mt-2 text-base font-semibold text-ink-700">Chưa có yêu cầu tư vấn</p><p className="mt-1 text-sm text-ink-600">Liên hệ mới sẽ xuất hiện ở đây.</p></div>
            ) : (
              <div className="divide-y divide-ink-100">
                {latestContacts.map((contact) => (
                  <div key={contact.id}>
                    <Link href="/admin/contacts" className="flex items-center gap-3 rounded-xl px-2 py-3.5 transition hover:bg-ink-50">
                      <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", contact.status === "UNCONTACTED" ? "bg-orange-100 text-orange-800" : contact.status === "NEW" ? "bg-amber-100 text-amber-700" : contact.status === "CONTACTED" ? "bg-emerald-100 text-emerald-700" : contact.status === "CLOSED" ? "bg-gray-100 text-gray-600" : "bg-brand-100 text-brand-700")}>
                        {contact.status === "UNCONTACTED" ? <Inbox className="size-4" aria-hidden="true" /> : contact.status === "NEW" ? <CircleDot className="size-4" aria-hidden="true" /> : contact.status === "CLOSED" ? <CheckCircle2 className="size-4" aria-hidden="true" /> : <Clock3 className="size-4" aria-hidden="true" />}
                      </span>
                      <span className="min-w-0 flex-1"><span className="block truncate text-base font-semibold text-ink-900">{contact.customer_name}</span><span className="mt-0.5 block truncate text-sm text-ink-600">{contact.requirements}</span></span>
                      <span className="hidden shrink-0 text-right sm:block"><span className="block text-sm font-semibold text-ink-700">{STATUS_LABELS[contact.status]}</span><span className="mt-0.5 block text-sm text-ink-600">{formatDate(contact.created_at)}</span></span>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-brand-200 bg-gradient-to-br from-white via-brand-50 to-white p-5 shadow-sm sm:p-6">
            <span className="grid size-10 place-items-center rounded-xl bg-white text-brand-700 shadow-sm"><Sparkles className="size-5" aria-hidden="true" /></span>
            <h3 className="mt-4 text-base font-bold text-ink-900">Portfolio có câu chuyện</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">Thêm bối cảnh, bài toán và cách giải quyết cho từng sản phẩm. Chỉ công bố kết quả đo lường khi đã có dữ liệu xác nhận; nội dung chưa sẵn sàng có thể lưu nháp.</p>
            <Link href="/admin/products" className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-800">Quản lý sản phẩm <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
