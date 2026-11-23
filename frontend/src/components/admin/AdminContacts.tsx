"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CalendarDays, ClipboardList, Inbox, RefreshCw, Search, Send, UserRound } from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import { useAdminAuth } from "./AdminAuthContext";
import { formatContactDate, getContactInitials, StatusBadge } from "./AdminContactStatus";
import { STATUS_OPTIONS, type ContactRecord, type LeadStatus, type StatusFilter } from "./adminContactTypes";
import { cn } from "@/utils/cn";

const CONTACTS_API = `${API_BASE_URL}/api/v1/admin/contacts`;
type WorkdayFilter = "PRIORITY" | "TODAY" | "OVERDUE" | "UPCOMING" | "UNSCHEDULED" | "ALL";

const EMPLOYEE_DAY_FILTERS: { value: WorkdayFilter; label: string }[] = [
  { value: "PRIORITY", label: "Ưu tiên" },
  { value: "TODAY", label: "Hôm nay" },
  { value: "OVERDUE", label: "Quá hạn" },
  { value: "UPCOMING", label: "Sắp tới" },
  { value: "UNSCHEDULED", label: "Chưa xếp ngày" },
  { value: "ALL", label: "Tất cả việc" },
];

function getContactPriority(contact: ContactRecord, today: string) {
  const overdue = Boolean(contact.work_date && contact.work_date < today && contact.status !== "CLOSED");
  if (overdue) return { rank: 0, label: "Quá hạn", border: "border-l-red-600", panel: "border-red-200 bg-red-50/90", badge: "bg-red-100 text-red-900" };
  if (contact.status === "UNCONTACTED") return { rank: 1, label: "Cần phân công", border: "border-l-orange-500", panel: "border-orange-200 bg-orange-50/80", badge: "bg-orange-100 text-orange-900" };
  if (contact.work_date === today && contact.status !== "CLOSED") return { rank: 2, label: "Xử lý hôm nay", border: "border-l-brand-600", panel: "border-brand-200 bg-brand-50/80", badge: "bg-brand-100 text-brand-900" };
  if (contact.status === "NEW") return { rank: 3, label: "Cần liên hệ", border: "border-l-amber-500", panel: "border-amber-200 bg-amber-50/80", badge: "bg-amber-100 text-amber-900" };
  if (contact.status === "IN_PROGRESS") return { rank: 4, label: "Đang tư vấn", border: "border-l-sky-600", panel: "border-sky-200 bg-sky-50/80", badge: "bg-sky-100 text-sky-900" };
  if (contact.status === "CONTACTED") return { rank: 5, label: "Chờ phản hồi", border: "border-l-emerald-600", panel: "border-emerald-200 bg-emerald-50/80", badge: "bg-emerald-100 text-emerald-900" };
  return { rank: 6, label: "Đã kết thúc", border: "border-l-ink-400", panel: "border-ink-200 bg-ink-50/80", badge: "bg-ink-100 text-ink-700" };
}

function todayInVietnam() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
}

function formatWorkDate(value: string) {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeZone: "Asia/Ho_Chi_Minh" })
    .format(new Date(`${value}T12:00:00+07:00`));
}

async function readApiError(response: Response, fallback = "Không thể tải yêu cầu tư vấn.") {
  try {
    const body = (await response.json()) as { message?: string };
    if (body.message) return body.message;
  } catch {
    // Use a short status-specific message below.
  }
  if (response.status === 401) return "Phiên đăng nhập đã hết hạn.";
  if (response.status === 403) return "Tài khoản này không có quyền xem danh sách yêu cầu.";
  return fallback;
}

const STATUS_CARDS: { value: StatusFilter; label: string; status?: LeadStatus; tone: string }[] = [
  { value: "ALL", label: "Tất cả yêu cầu", tone: "border-brand-200 bg-white text-brand-950 hover:bg-brand-50" },
  { value: "UNCONTACTED", label: "Chưa liên hệ", status: "UNCONTACTED", tone: "border-orange-200 bg-orange-50 text-orange-950 hover:bg-orange-100" },
  { value: "NEW", label: "Cần liên hệ", status: "NEW", tone: "border-amber-200 bg-amber-50 text-amber-950 hover:bg-amber-100" },
  { value: "IN_PROGRESS", label: "Đang tư vấn", status: "IN_PROGRESS", tone: "border-sky-200 bg-sky-50 text-sky-950 hover:bg-sky-100" },
  { value: "CONTACTED", label: "Chờ phản hồi", status: "CONTACTED", tone: "border-emerald-200 bg-emerald-50 text-emerald-950 hover:bg-emerald-100" },
  { value: "CLOSED", label: "Đã kết thúc", status: "CLOSED", tone: "border-ink-200 bg-ink-50 text-ink-900 hover:bg-ink-100" },
];

export function AdminContacts() {
  const { authorization, role, signOut } = useAdminAuth();
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [workdayFilter, setWorkdayFilter] = useState<WorkdayFilter>("PRIORITY");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");
  const [workLogDraft, setWorkLogDraft] = useState("");
  const [workLogContactId, setWorkLogContactId] = useState("");
  const [savingWorkLog, setSavingWorkLog] = useState(false);
  const [workLogError, setWorkLogError] = useState("");
  const [workLogNotice, setWorkLogNotice] = useState("");

  const loadContacts = useCallback(async (silent = false) => {
    if (!authorization) return;
    if (!silent) setBusy(true);
    try {
      const response = await fetch(CONTACTS_API, { headers: { Authorization: authorization }, cache: "no-store" });
      if (response.status === 401) {
        signOut();
        return;
      }
      if (!response.ok) throw new Error(await readApiError(response));
      setContacts((await response.json()) as ContactRecord[]);
      setLastUpdated(new Intl.DateTimeFormat("vi-VN", { timeStyle: "short" }).format(new Date()));
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể kết nối backend.");
    } finally {
      if (!silent) setBusy(false);
    }
  }, [authorization, signOut]);

  // Load protected inquiry data when this page becomes active.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void loadContacts(); }, [loadContacts]);
  useEffect(() => {
    const timer = window.setInterval(() => { void loadContacts(true); }, 30_000);
    return () => window.clearInterval(timer);
  }, [loadContacts]);

  const today = todayInVietnam();

  const workLogContacts = useMemo(() => [...contacts].sort((left, right) => {
    const priorityDifference = getContactPriority(left, today).rank - getContactPriority(right, today).rank;
    if (priorityDifference !== 0) return priorityDifference;
    return new Date(left.created_at).getTime() - new Date(right.created_at).getTime();
  }), [contacts, today]);
  const defaultWorkLogContact = workLogContacts.find((contact) => contact.status !== "CLOSED") ?? workLogContacts[0] ?? null;
  const selectedWorkLogContact = workLogContacts.find((contact) => contact.id.toString() === workLogContactId) ?? defaultWorkLogContact;

  const submitWorkLog = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorization || role !== "EMPLOYEE" || !selectedWorkLogContact || !workLogDraft.trim()) return;
    setSavingWorkLog(true);
    setWorkLogError("");
    setWorkLogNotice("");
    try {
      const response = await fetch(`${CONTACTS_API}/${selectedWorkLogContact.id}/notes`, {
        method: "POST",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ content: `Công việc ngày ${formatWorkDate(today)}\n${workLogDraft.trim()}` }),
      });
      if (response.status === 401) {
        signOut();
        return;
      }
      if (!response.ok) throw new Error(await readApiError(response, "Không thể gửi cập nhật công việc."));
      setWorkLogDraft("");
      setWorkLogNotice(`Đã gửi báo cáo công việc ngày ${formatWorkDate(today)} cho ${selectedWorkLogContact.customer_name}. Admin sẽ thấy cập nhật trong mục Thông báo.`);
    } catch (requestError) {
      setWorkLogError(requestError instanceof Error ? requestError.message : "Không thể gửi báo cáo công việc.");
    } finally {
      setSavingWorkLog(false);
    }
  };

  const filteredContacts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("vi");
    return contacts.filter((contact) => {
      const matchesStatus = statusFilter === "ALL" || contact.status === statusFilter;
      const searchable = `${contact.customer_name} ${contact.email} ${contact.phone} ${contact.requirements} ${contact.assigned_to_username ?? ""}`.toLocaleLowerCase("vi");
      const workDate = contact.work_date;
      const matchesWorkday = role !== "EMPLOYEE" || workdayFilter === "ALL"
        || (workdayFilter === "PRIORITY" && contact.status !== "CLOSED" && (!workDate || workDate <= today))
        || (workdayFilter === "TODAY" && workDate === today)
        || (workdayFilter === "OVERDUE" && Boolean(workDate && workDate < today && contact.status !== "CLOSED"))
        || (workdayFilter === "UPCOMING" && Boolean(workDate && workDate > today))
        || (workdayFilter === "UNSCHEDULED" && !workDate);
      return matchesStatus && matchesWorkday && (!query || searchable.includes(query));
    });
  }, [contacts, role, search, statusFilter, today, workdayFilter]);

  const groups = useMemo(() => {
    if (role !== "EMPLOYEE" && role !== "ADMIN") return [{ key: "all", label: "", contacts: filteredContacts, overdue: false, needsAssignment: false, priority: 5 }];
    const byDate = new Map<string, ContactRecord[]>();
    filteredContacts.forEach((contact) => {
      const key = contact.work_date ?? "UNSCHEDULED";
      byDate.set(key, [...(byDate.get(key) ?? []), contact]);
    });
    return [...byDate.entries()]
      .map(([key, rows]) => {
        const overdue = key !== "UNSCHEDULED" && key < today && rows.some((contact) => contact.status !== "CLOSED");
        const needsAssignment = key === "UNSCHEDULED" && rows.some((contact) => contact.status === "UNCONTACTED");
        const contactsByPriority = [...rows].sort((left, right) => {
          const priorityDifference = getContactPriority(left, today).rank - getContactPriority(right, today).rank;
          if (priorityDifference !== 0) return priorityDifference;
          return new Date(left.created_at).getTime() - new Date(right.created_at).getTime();
        });
        const priority = needsAssignment ? 0 : overdue ? 1 : key === today ? 2 : key === "UNSCHEDULED" ? 4 : 3;
        const label = key === "UNSCHEDULED" ? "Chưa xếp ngày" : key === today ? `Hôm nay · ${formatWorkDate(key)}` : overdue ? `Quá hạn · ${formatWorkDate(key)}` : formatWorkDate(key);
        return { key, label, contacts: contactsByPriority, overdue, needsAssignment, priority };
      })
      .sort((left, right) => left.priority - right.priority || left.key.localeCompare(right.key));
  }, [filteredContacts, role, today]);

  return (
    <div className="space-y-6 py-5 sm:py-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">{role === "EMPLOYEE" ? "Khu vực nhân viên" : "Kinh doanh"}</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">{role === "EMPLOYEE" ? "Việc của tôi" : "Yêu cầu tư vấn"}</h1>
          <p className="mt-2 max-w-2xl text-base leading-6 text-ink-600">
            {role === "EMPLOYEE" ? "Chọn một yêu cầu được giao để xem thông tin và cập nhật tiến độ." : "Yêu cầu được nhóm theo ngày xử lý để bạn dễ phân công và theo dõi từng ngày."}
          </p>
        </div>
        <button type="button" disabled={busy} onClick={() => void loadContacts()} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-bold text-ink-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50 disabled:cursor-wait disabled:opacity-60">
          <RefreshCw className={cn("size-4", busy && "animate-spin")} aria-hidden="true" />
          Làm mới danh sách
        </button>
      </header>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">{error}</p>}
      {lastUpdated && !error && <p role="status" className="text-sm text-ink-600">Cập nhật gần nhất lúc {lastUpdated} · tự làm mới mỗi 30 giây</p>}

      {role === "ADMIN" && <section aria-label="Lọc nhanh theo trạng thái" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {STATUS_CARDS.map((card) => {
          const count = card.value === "ALL" ? contacts.length : contacts.filter((contact) => contact.status === card.value).length;
          const active = statusFilter === card.value;
            return (
            <button key={card.value} type="button" aria-pressed={active} onClick={() => setStatusFilter(card.value)} className={cn("min-h-24 rounded-2xl border p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md", active ? "border-brand-800 bg-brand-900 text-white" : card.tone)}>
              <span className={cn("block text-sm font-semibold", active ? "text-emerald-100" : "opacity-80")}>{card.label}</span>
              <span className="mt-2 block text-3xl font-extrabold leading-none">{count}</span>
            </button>
          );
        })}
      </section>}

      {role === "EMPLOYEE" && <section aria-labelledby="daily-work-title" className="rounded-2xl border border-ink-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-3"><h2 id="daily-work-title" className="text-lg font-extrabold text-ink-950">Công việc theo ngày</h2><p className="mt-1 text-sm text-ink-600">Ưu tiên việc quá hạn và việc cần xử lý hôm nay để tránh bỏ sót.</p></div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {EMPLOYEE_DAY_FILTERS.map((filter) => {
            const count = contacts.filter((contact) => {
              if (filter.value === "ALL") return true;
              if (filter.value === "PRIORITY") return contact.status !== "CLOSED" && (!contact.work_date || contact.work_date <= today);
              if (filter.value === "UNSCHEDULED") return !contact.work_date;
              if (filter.value === "TODAY") return contact.work_date === today;
              if (filter.value === "UPCOMING") return Boolean(contact.work_date && contact.work_date > today);
              return Boolean(contact.work_date && contact.work_date < today && contact.status !== "CLOSED");
            }).length;
            const active = workdayFilter === filter.value;
            return <button key={filter.value} type="button" aria-pressed={active} onClick={() => setWorkdayFilter(filter.value)} className={cn("min-h-20 rounded-xl border px-3 py-3 text-left transition", active ? filter.value === "OVERDUE" ? "border-red-800 bg-red-800 text-white" : "border-brand-800 bg-brand-900 text-white" : filter.value === "OVERDUE" && count > 0 ? "border-red-200 bg-red-50 text-red-900 hover:border-red-300" : "border-ink-200 bg-white text-ink-900 hover:border-brand-300 hover:bg-brand-50")}><span className={cn("block text-xs font-bold sm:text-sm", active ? "text-white/90" : "text-ink-600")}>{filter.label}</span><span className="mt-1 block text-2xl font-extrabold leading-none">{count}</span></button>;
          })}
        </div>
      </section>}

      {role === "EMPLOYEE" && <section aria-labelledby="work-log-title" className="overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sky-100 px-4 py-4 sm:px-5 sm:py-5">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-800"><ClipboardList className="size-5" aria-hidden="true" /></span>
            <div>
              <span className="eyebrow">Nhật ký trong ngày</span>
              <h2 id="work-log-title" className="mt-1 text-lg font-extrabold text-ink-950">Ghi nhận công việc hôm nay</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-ink-600">Chọn yêu cầu đã được giao, ghi kết quả liên hệ, lịch hẹn hoặc việc cần admin hỗ trợ.</p>
            </div>
          </div>
          <span className="inline-flex min-h-9 items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3 py-1.5 text-sm font-bold text-sky-900"><CalendarCheck className="size-4" aria-hidden="true" />Hôm nay · {formatWorkDate(today)}</span>
        </div>

        {workLogError && <p role="alert" className="mx-4 mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 sm:mx-5">{workLogError}</p>}
        {workLogNotice && <p role="status" className="mx-4 mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 sm:mx-5">{workLogNotice}</p>}

        {workLogContacts.length === 0 ? (
          <p className="px-4 py-5 text-sm font-medium text-ink-700 sm:px-5">{busy ? "Đang tải danh sách việc được giao..." : "Bạn chưa có yêu cầu được giao để ghi nhận công việc."}</p>
        ) : (
          <form onSubmit={submitWorkLog} className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.5fr)_auto] lg:items-end">
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold text-ink-800">Yêu cầu liên quan</span>
              <select value={selectedWorkLogContact?.id.toString() ?? ""} onChange={(event) => setWorkLogContactId(event.target.value)} className="min-h-12 w-full rounded-xl border border-ink-300 bg-white px-3 py-3 text-sm font-semibold text-ink-900 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-200">
                {workLogContacts.map((contact) => {
                  const statusLabel = STATUS_OPTIONS.find((option) => option.value === contact.status)?.label ?? contact.status;
                  return <option key={contact.id} value={contact.id}>{contact.customer_name} · YC-{String(contact.id).padStart(5, "0")} · {statusLabel}</option>;
                })}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold text-ink-800">Nội dung công việc</span>
              <textarea required maxLength={3900} rows={3} value={workLogDraft} onChange={(event) => setWorkLogDraft(event.target.value)} placeholder="Ví dụ: Đã gọi cho khách, trao đổi nhu cầu; khách hẹn gửi thêm thông tin vào ngày mai..." className="min-h-12 w-full resize-y rounded-xl border border-ink-300 bg-white px-3 py-3 text-sm leading-6 text-ink-900 placeholder:text-ink-500 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-200" />
              <span className="mt-1 block text-right text-xs font-medium text-ink-500">{workLogDraft.length}/3900 ký tự</span>
            </label>
            <button type="submit" disabled={!workLogDraft.trim() || !selectedWorkLogContact || savingWorkLog} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-800 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-sky-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55">
              <Send className={cn("size-4", savingWorkLog && "animate-pulse")} aria-hidden="true" />{savingWorkLog ? "Đang gửi..." : "Gửi cập nhật hôm nay"}
            </button>
          </form>
        )}
      </section>}

      <section aria-labelledby="inquiry-list-title" className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm">
        <div className="grid gap-4 border-b border-ink-200 bg-white p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-end">
          <div>
            <h2 id="inquiry-list-title" className="text-xl font-extrabold text-ink-950">Danh sách yêu cầu</h2>
          <p className="mt-1 text-sm text-ink-600">{filteredContacts.length} kết quả · Nhóm theo ngày xử lý; chọn một yêu cầu để mở hồ sơ riêng.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-ink-800">Tìm khách hàng</span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-500" aria-hidden="true" />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tên, email, số điện thoại..." className="w-full rounded-xl border border-ink-300 bg-white py-3 pl-10 pr-3 text-sm text-ink-900 placeholder:text-ink-500 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-200" />
            </span>
          </label>
          {role === "EMPLOYEE" && <label className="block"><span className="mb-1.5 block text-sm font-bold text-ink-800">Trạng thái công việc</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as StatusFilter)} className="w-full rounded-xl border border-ink-300 bg-white px-3 py-3 text-sm font-semibold text-ink-900 outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200"><option value="ALL">Tất cả trạng thái</option>{STATUS_OPTIONS.filter((option) => option.value !== "UNCONTACTED").map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>}
          </div>
        </div>

        {busy && contacts.length === 0 ? (
          <div className="space-y-3 p-5" aria-label="Đang tải yêu cầu"><div className="skeleton h-28 rounded-xl" /><div className="skeleton h-28 rounded-xl" /><div className="skeleton h-28 rounded-xl" /></div>
        ) : filteredContacts.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-800"><Inbox className="size-6" aria-hidden="true" /></span>
            <h3 className="mt-4 text-lg font-bold text-ink-900">{contacts.length ? "Không có yêu cầu phù hợp" : role === "EMPLOYEE" ? "Chưa có việc được giao" : "Chưa có yêu cầu nào"}</h3>
            <p className="mx-auto mt-1 max-w-lg text-sm leading-6 text-ink-600">{contacts.length ? "Thử từ khóa khác hoặc đổi bộ lọc trạng thái/ngày." : role === "EMPLOYEE" ? "Khi admin giao việc và chọn ngày xử lý, yêu cầu sẽ xuất hiện theo lịch của bạn." : "Yêu cầu mới sẽ xuất hiện ở mục Chưa liên hệ sau khi khách gửi biểu mẫu trên website."}</p>
          </div>
        ) : (
          <div>
          {groups.map((group) => <section key={group.key} aria-label={group.label || "Danh sách yêu cầu"}>
          {group.label && <h3 className={cn("border-y px-5 py-3 text-sm font-extrabold sm:px-6", group.overdue ? "border-red-200 bg-red-50 text-red-900" : group.needsAssignment ? "border-orange-200 bg-orange-50 text-orange-950" : group.key === "UNSCHEDULED" ? "border-amber-200 bg-amber-50 text-amber-900" : group.key === today ? "border-brand-100 bg-brand-50 text-brand-900" : "border-ink-100 bg-ink-50 text-ink-800")}>{group.label} <span className="ml-1 font-semibold">· {group.contacts.length} việc</span></h3>}
          <ul className="space-y-3 bg-ink-50/70 p-3 sm:space-y-4 sm:p-4">
            {group.contacts.map((contact) => {
              const priority = getContactPriority(contact, today);
              return (
              <li key={contact.id}>
                <article className={cn("grid overflow-hidden rounded-2xl border border-ink-200 border-l-4 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md lg:grid-cols-[minmax(0,1fr)_300px]", priority.border)}>
                  <div className="min-w-0 p-4 sm:p-5 lg:p-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-sm font-extrabold text-brand-900 ring-1 ring-brand-200">{getContactInitials(contact.customer_name)}</span>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-extrabold text-ink-950">{contact.customer_name}</h3>
                        <p className="mt-0.5 truncate text-sm text-ink-600">{contact.email} <span className="mx-1 text-ink-400">·</span> {contact.phone}</p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-xl border border-ink-200 bg-ink-50/80 p-3.5 sm:p-4">
                      <span className="text-xs font-extrabold uppercase tracking-wide text-ink-600">Nội dung yêu cầu</span>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-ink-800">{contact.requirements}</p>
                    </div>
                  </div>

                  <aside aria-label="Trạng thái và thao tác" className={cn("flex flex-col gap-3 border-t p-4 sm:p-5 lg:border-l lg:border-t-0", priority.panel)}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-extrabold uppercase tracking-wide text-ink-700">Mức ưu tiên</span>
                      <span className={cn("rounded-full px-2.5 py-1 text-xs font-extrabold", priority.badge)}>{priority.label}</span>
                    </div>
                    <div className="flex justify-end">
                      <StatusBadge status={contact.status} />
                    </div>
                    <div className="grid gap-2">
                      {role === "ADMIN" && <div className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white px-3.5 py-3">
                        <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", contact.assigned_to_username ? "bg-brand-100 text-brand-800" : "bg-amber-100 text-amber-800")}><UserRound className="size-4" aria-hidden="true" /></span>
                        <span className="min-w-0"><span className="block text-[11px] font-extrabold uppercase tracking-wide text-ink-500">Nhân viên phụ trách</span><span className={cn("mt-0.5 block truncate text-sm font-bold", contact.assigned_to_username ? "text-ink-900" : "text-amber-800")}>{contact.assigned_to_username ?? "Chưa phân công"}</span></span>
                      </div>}
                      <div className={cn("flex items-center gap-3 rounded-xl border px-3.5 py-3", contact.work_date && contact.work_date < today && contact.status !== "CLOSED" ? "border-red-200 bg-red-50" : contact.work_date === today ? "border-brand-200 bg-white" : "border-brand-100 bg-white")}>
                        <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", contact.work_date && contact.work_date < today && contact.status !== "CLOSED" ? "bg-red-100 text-red-800" : "bg-brand-100 text-brand-800")}><CalendarDays className="size-4" aria-hidden="true" /></span>
                        <span className="min-w-0"><span className="block text-[11px] font-extrabold uppercase tracking-wide text-ink-500">Ngày xử lý</span><span className={cn("mt-0.5 block truncate text-sm font-bold", contact.work_date && contact.work_date < today && contact.status !== "CLOSED" ? "text-red-800" : contact.work_date === today ? "text-brand-900" : "text-ink-800")}>{contact.work_date ? formatWorkDate(contact.work_date) : "Chưa xếp ngày"}</span></span>
                      </div>
                      <div className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white/70 px-3.5 py-2.5">
                        <CalendarDays className="ml-1 size-4 shrink-0 text-ink-500" aria-hidden="true" />
                        <span className="min-w-0"><span className="block text-[11px] font-bold uppercase tracking-wide text-ink-500">Ngày tiếp nhận</span><span className="mt-0.5 block truncate text-xs font-semibold text-ink-700">{formatContactDate(contact.created_at)}</span></span>
                      </div>
                    </div>
                    <Link href={`/admin/contacts/${contact.id}`} className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
                      Xem và xử lý yêu cầu<ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </aside>
                </article>
              </li>
              );
            })}
          </ul>
          </section>)}
          </div>
        )}
      </section>
    </div>
  );
}
