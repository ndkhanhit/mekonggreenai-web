"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  CircleDot,
  Clock3,
  Inbox,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  UserRound,
} from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import { useAdminAuth } from "./AdminAuthContext";
import { cn } from "@/utils/cn";

type LeadStatus = "NEW" | "IN_PROGRESS" | "CONTACTED" | "CLOSED";
type StatusFilter = "ALL" | LeadStatus;
type ContactRecord = {
  id: number;
  customer_name: string;
  email: string;
  phone: string;
  requirements: string;
  status: LeadStatus;
  created_at: string;
};

const CONTACTS_API = `${API_BASE_URL}/api/v1/admin/contacts`;
const STATUS_OPTIONS: { value: LeadStatus; label: string; description: string; nextStep: string; className: string; dotClassName: string }[] = [
  { value: "NEW", label: "Cần liên hệ", description: "Yêu cầu mới, khách chưa được phản hồi.", nextStep: "Gọi hoặc gửi email lần đầu, rồi chuyển sang Đang tư vấn.", className: "bg-amber-50 text-amber-800 ring-amber-200", dotClassName: "bg-amber-500" },
  { value: "IN_PROGRESS", label: "Đang tư vấn", description: "Đang trao đổi về nhu cầu, giải pháp hoặc báo giá.", nextStep: "Sau khi gửi thông tin cho khách và chờ trả lời, chuyển sang Chờ khách phản hồi.", className: "bg-brand-50 text-brand-800 ring-brand-200", dotClassName: "bg-brand-500" },
  { value: "CONTACTED", label: "Chờ khách phản hồi", description: "Đã gọi hoặc gửi email, hiện đang đợi khách trả lời.", nextStep: "Nhắc lại nếu quá hạn; khi khách trả lời, chuyển về Đang tư vấn.", className: "bg-emerald-50 text-emerald-800 ring-emerald-200", dotClassName: "bg-emerald-500" },
  { value: "CLOSED", label: "Đã kết thúc", description: "Đã hoàn tất tư vấn hoặc dừng theo dõi yêu cầu.", nextStep: "Không cần theo dõi tiếp; đổi trạng thái nếu khách quay lại.", className: "bg-gray-100 text-gray-700 ring-gray-200", dotClassName: "bg-gray-400" },
];
const QUICK_STATUS_TRANSITIONS: Partial<Record<LeadStatus, { status: LeadStatus; label: string }>> = {
  NEW: { status: "IN_PROGRESS", label: "Bắt đầu tư vấn" },
  IN_PROGRESS: { status: "CONTACTED", label: "Đánh dấu chờ khách phản hồi" },
  CONTACTED: { status: "IN_PROGRESS", label: "Khách phản hồi · tiếp tục tư vấn" },
};

async function readApiError(response: Response) {
  try {
    const body = (await response.json()) as { message?: string };
    if (body.message) return body.message;
  } catch {
    // Use the status fallback below.
  }
  if (response.status === 401) return "Phiên đăng nhập đã hết hạn.";
  return "Không thể tải yêu cầu tư vấn.";
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toLocaleUpperCase("vi") : (parts[0]?.slice(0, 2) ?? "KH").toLocaleUpperCase("vi");
}

function StatusBadge({ status }: { status: LeadStatus }) {
  const option = STATUS_OPTIONS.find((item) => item.value === status) ?? STATUS_OPTIONS[0];
  return <span title={option.description} className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ring-inset", option.className)}><span className={cn("size-1.5 rounded-full", option.dotClassName)} aria-hidden="true" />{option.label}</span>;
}

export function AdminContacts() {
  const { authorization, signOut } = useAdminAuth();
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState("");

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
      const data = (await response.json()) as ContactRecord[];
      setContacts(data);
      setSelectedId((current) => current && data.some((contact) => contact.id === current) ? current : data[0]?.id ?? null);
      setLastUpdated(new Intl.DateTimeFormat("vi-VN", { timeStyle: "short" }).format(new Date()));
      setError("");
      if (!silent) setNotice(`Đã tải ${data.length} yêu cầu.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể kết nối backend.");
    } finally {
      if (!silent) setBusy(false);
    }
  }, [authorization, signOut]);

  useEffect(() => { void loadContacts(); }, [loadContacts]);
  useEffect(() => {
    const timer = window.setInterval(() => { void loadContacts(true); }, 30_000);
    return () => window.clearInterval(timer);
  }, [loadContacts]);

  const updateStatus = async (contactId: number, status: LeadStatus) => {
    if (!authorization) return;
    setUpdatingId(contactId);
    setError("");
    try {
      const response = await fetch(`${CONTACTS_API}/${contactId}/status`, {
        method: "PATCH",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readApiError(response));
      const updated = (await response.json()) as ContactRecord;
      setContacts((current) => current.map((contact) => contact.id === updated.id ? updated : contact));
      setSelectedId(updated.id);
      if (statusFilter !== "ALL" && statusFilter !== updated.status) setStatusFilter("ALL");
      const updatedStatus = STATUS_OPTIONS.find((option) => option.value === updated.status)?.label ?? "trạng thái mới";
      setNotice(`Đã chuyển yêu cầu của ${updated.customer_name} sang “${updatedStatus}”.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể cập nhật yêu cầu.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredContacts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("vi");
    return contacts.filter((contact) => {
      const matchesStatus = statusFilter === "ALL" || contact.status === statusFilter;
      const searchable = `${contact.customer_name} ${contact.email} ${contact.phone} ${contact.requirements}`.toLocaleLowerCase("vi");
      return matchesStatus && (!query || searchable.includes(query));
    });
  }, [contacts, search, statusFilter]);

  const selected = filteredContacts.find((contact) => contact.id === selectedId) ?? filteredContacts[0] ?? null;
  const selectedStatus = selected ? STATUS_OPTIONS.find((option) => option.value === selected.status) : null;
  const quickTransition = selected ? QUICK_STATUS_TRANSITIONS[selected.status] : undefined;
  const counts = {
    total: contacts.length,
    needsContact: contacts.filter((contact) => contact.status === "NEW").length,
    consulting: contacts.filter((contact) => contact.status === "IN_PROGRESS").length,
    waitingForCustomer: contacts.filter((contact) => contact.status === "CONTACTED").length,
    closed: contacts.filter((contact) => contact.status === "CLOSED").length,
  };
  const cards = [
    { label: "Tổng yêu cầu", value: counts.total, description: "Chọn để xem toàn bộ yêu cầu.", filter: "ALL" as StatusFilter, icon: Inbox, color: "bg-brand-100 text-brand-700" },
    { label: "Cần liên hệ", value: counts.needsContact, description: "Chưa có lần phản hồi đầu tiên.", filter: "NEW" as StatusFilter, icon: CircleDot, color: "bg-amber-100 text-amber-700" },
    { label: "Đang tư vấn", value: counts.consulting, description: "Đang trao đổi nhu cầu hoặc giải pháp.", filter: "IN_PROGRESS" as StatusFilter, icon: Clock3, color: "bg-brand-100 text-brand-700" },
    { label: "Chờ khách phản hồi", value: counts.waitingForCustomer, description: "Đã liên hệ, đang đợi khách trả lời.", filter: "CONTACTED" as StatusFilter, icon: MessageCircle, color: "bg-emerald-100 text-emerald-700" },
    { label: "Đã kết thúc", value: counts.closed, description: "Đã hoàn tất hoặc dừng theo dõi.", filter: "CLOSED" as StatusFilter, icon: CheckCircle2, color: "bg-gray-100 text-gray-700" },
  ];

  return (
    <div className="py-3 sm:py-5">
      <header className="enter-up flex flex-wrap items-end justify-between gap-4">
        <div><span className="eyebrow">Kinh doanh</span><h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">Yêu cầu tư vấn</h1><p className="mt-1 text-sm text-ink-500">Theo dõi bước tiếp theo cần làm với từng khách hàng.</p></div>
        <button type="button" disabled={busy} onClick={() => void loadContacts()} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-700 shadow-sm hover:bg-gray-50 disabled:opacity-60"><RefreshCw className={cn("size-4", busy && "animate-spin")} aria-hidden="true" />Làm mới</button>
      </header>

      {error ? <p role="alert" className="enter-fade mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p> : notice && <p role="status" className="enter-fade mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{notice}{lastUpdated && <span className="ml-2 font-normal text-emerald-700">Cập nhật lúc {lastUpdated}</span>}</p>}

      <section aria-labelledby="contact-status-title" className="mt-6">
        <div className="mb-3 flex items-center justify-between"><div><h2 id="contact-status-title" className="text-lg font-extrabold text-ink-900">Các bước tư vấn</h2><p className="text-sm text-ink-500">Chọn một ô để lọc danh sách theo việc cần làm tiếp theo.</p></div></div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
          {cards.map(({ label, value, description, filter, icon: Icon, color }, index) => <button key={label} type="button" aria-pressed={statusFilter === filter} onClick={() => setStatusFilter(filter)} style={{ animationDelay: `${index * 45}ms` }} className={cn("enter-up glass h-full rounded-2xl border bg-white p-4 text-left shadow-glass transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:p-5", statusFilter === filter ? "border-brand-300 ring-2 ring-brand-100" : "border-ink-200 hover:border-brand-200")}><div className="flex items-center justify-between gap-2"><div><p className="text-sm font-semibold text-ink-600">{label}</p><p className="mt-2 text-3xl font-extrabold text-ink-950">{value}</p></div><span className={cn("grid size-10 place-items-center rounded-xl", color)}><Icon className="size-5" aria-hidden="true" /></span></div><p className="mt-3 text-sm leading-relaxed text-ink-600">{description}</p></button>)}
        </div>
      </section>

      <section className="glass mt-6 grid gap-4 rounded-2xl border border-white/70 bg-white/65 p-4 shadow-glass  sm:grid-cols-[minmax(0,1fr)_220px] sm:items-end">
        <div className="sm:col-span-2"><h2 className="text-base font-bold text-ink-900">Tìm kiếm và lọc</h2><p className="mt-0.5 text-sm text-ink-500">Quy trình: Cần liên hệ → Đang tư vấn → Chờ khách phản hồi → Đã kết thúc.</p></div>
        <label className="block"><span className="mb-1.5 block text-sm font-semibold text-ink-700">Tìm khách hàng</span><span className="relative block"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tên, email, số điện thoại hoặc nội dung..." className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200" /></span></label>
        <label className="block"><span className="mb-1.5 block text-sm font-semibold text-ink-700">Bước tư vấn</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as StatusFilter)} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"><option value="ALL">Tất cả các bước</option>{STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
      </section>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)] xl:items-start">
        <section aria-label="Danh sách yêu cầu" className="min-w-0">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-extrabold text-ink-900">Danh sách yêu cầu <span className="ml-1 text-ink-500">({filteredContacts.length})</span></h2><span className="text-sm text-ink-500">Tự làm mới mỗi 30 giây</span></div>
          {busy && contacts.length === 0 ? <div className="space-y-3" aria-label="Đang tải yêu cầu"><div className="skeleton h-28 rounded-2xl" /><div className="skeleton h-28 rounded-2xl" /><div className="skeleton h-28 rounded-2xl" /></div> : filteredContacts.length === 0 ? <div className="glass rounded-3xl border border-ink-200 bg-white px-6 py-14 text-center shadow-glass"><Inbox className="mx-auto size-8 text-brand-300" aria-hidden="true" /><h2 className="mt-3 text-base font-bold text-ink-800">{contacts.length ? "Không có yêu cầu phù hợp" : "Chưa có yêu cầu nào"}</h2><p className="mt-1 text-sm text-ink-500">{contacts.length ? "Thử từ khóa khác hoặc đổi bộ lọc." : "Yêu cầu mới sẽ xuất hiện tại đây sau khi khách gửi biểu mẫu."}</p></div> : <div className="space-y-3">{filteredContacts.map((contact) => <article key={contact.id} onClick={() => setSelectedId(contact.id)} className={cn("enter-fade cursor-pointer rounded-2xl border bg-white p-4 shadow-glass transition-colors duration-200", selected?.id === contact.id ? "border-brand-300 ring-2 ring-brand-100" : "border-ink-200 hover:border-brand-200")}>
            <div className="flex flex-wrap items-start gap-3"><button type="button" onClick={() => setSelectedId(contact.id)} aria-label={`Xem yêu cầu của ${contact.customer_name}`} className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-sm font-bold text-brand-800">{getInitials(contact.customer_name)}</button><div className="min-w-0 flex-1"><button type="button" onClick={() => setSelectedId(contact.id)} className="max-w-full truncate text-left text-base font-bold text-ink-900 hover:text-brand-700">{contact.customer_name}</button><p className="mt-1 truncate text-sm text-ink-600">{contact.email} · {contact.phone}</p></div><StatusBadge status={contact.status} /></div>
            <p className="mt-3 line-clamp-3 text-base leading-relaxed text-ink-700">{contact.requirements}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3"><span className="inline-flex items-center gap-1.5 text-sm text-ink-600"><CalendarDays className="size-4" aria-hidden="true" />{formatDate(contact.created_at)}</span><select aria-label={`Chọn bước tư vấn cho ${contact.customer_name}`} value={contact.status} disabled={updatingId === contact.id} onChange={(event) => void updateStatus(contact.id, event.target.value as LeadStatus)} className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-semibold text-ink-700 outline-none focus:border-brand-500 disabled:opacity-60">{STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></div>
          </article>)}</div>}
        </section>

        <aside aria-label="Chi tiết yêu cầu đang chọn" className="glass min-w-0 rounded-3xl border border-white/70 bg-white/65 p-5 shadow-glass  sm:p-6">
          {selected ? <><div className="flex items-start justify-between gap-3 border-b border-ink-200 pb-4"><div><p className="text-sm font-bold uppercase tracking-[0.1em] text-brand-800">Chi tiết yêu cầu</p><p className="mt-1 text-sm text-ink-500">Mã YC-{String(selected.id).padStart(5, "0")}</p></div><StatusBadge status={selected.status} /></div>
            <div className="mt-5 flex items-center gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-sm font-bold text-brand-800">{getInitials(selected.customer_name)}</span><div className="min-w-0"><h2 className="truncate text-lg font-bold text-ink-950">{selected.customer_name}</h2><p className="mt-1 truncate text-sm text-ink-600">Khách hàng gửi yêu cầu tư vấn</p></div></div>
            <div className="mt-5 space-y-3 rounded-2xl bg-gray-50/80 p-4"><div className="flex min-w-0 items-start gap-3 text-sm"><Mail className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" /><a href={`mailto:${selected.email}`} className="break-all text-ink-700 underline decoration-brand-200 underline-offset-2 transition hover:text-brand-700">{selected.email}</a></div><div className="flex items-start gap-3 text-sm"><Phone className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" /><a href={`tel:${selected.phone.replace(/[^+\d]/g, "")}`} className="text-ink-700 underline decoration-brand-200 underline-offset-2 transition hover:text-brand-700">{selected.phone}</a></div><div className="flex items-start gap-3 text-sm"><CalendarDays className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" /><span className="text-ink-700">{formatDate(selected.created_at)}</span></div></div>
            <div className="mt-4 rounded-2xl border border-ink-200 bg-white p-4"><p className="flex items-center gap-2 text-sm font-bold text-brand-800"><UserRound className="size-4 text-brand-600" aria-hidden="true" />Nội dung yêu cầu</p><p className="mt-2 whitespace-pre-wrap text-base leading-relaxed text-ink-800">{selected.requirements}</p></div>
            <div className="mt-4 rounded-2xl border border-brand-200 bg-brand-50/60 p-4"><p className="text-sm font-semibold leading-relaxed text-ink-800">{selectedStatus?.description}</p><p className="mt-2 text-sm leading-relaxed text-ink-700"><strong>Bước tiếp theo:</strong> {selectedStatus?.nextStep}</p></div>
            {quickTransition ? <button type="button" disabled={updatingId === selected.id} onClick={() => void updateStatus(selected.id, quickTransition.status)} className="btn-primary mt-4 w-full disabled:cursor-wait disabled:opacity-50"><CheckCircle2 className="size-4" aria-hidden="true" />{updatingId === selected.id ? "Đang cập nhật..." : quickTransition.label}</button> : <p className="mt-4 rounded-xl bg-gray-100 px-4 py-3 text-sm font-medium text-gray-700">Yêu cầu đã kết thúc. Có thể chọn bước khác trong danh sách nếu cần mở lại.</p>}
          </> : <div className="py-10 text-center"><UserRound className="mx-auto size-8 text-ink-300" aria-hidden="true" /><p className="mt-3 text-sm font-semibold text-ink-600">Chọn một yêu cầu để xem chi tiết</p></div>}
        </aside>
      </div>
    </div>
  );
}
