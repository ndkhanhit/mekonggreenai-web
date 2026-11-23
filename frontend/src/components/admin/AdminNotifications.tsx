"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, BellRing, CalendarDays, Check, CheckCheck, ClipboardCheck, Eye, RefreshCw } from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import { useAdminAuth } from "./AdminAuthContext";
import { formatContactDate } from "./AdminContactStatus";
import { getReadNotificationIds, markNotificationRead, markNotificationsRead } from "./adminNotificationReadState";
import { cn } from "@/utils/cn";

const NOTIFICATIONS_API = `${API_BASE_URL}/api/v1/admin/notifications`;
type NotificationType = "OVERDUE" | "EMPLOYEE_UPDATE";
type AdminNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  contact_id: number;
  customer_name: string;
  employee_username: string;
  work_date: string | null;
  created_at: string;
};
type NotificationFilter = "ALL" | "UNREAD" | NotificationType;

const FILTERS: { value: NotificationFilter; label: string }[] = [
  { value: "ALL", label: "Tất cả" },
  { value: "UNREAD", label: "Chưa xem" },
  { value: "OVERDUE", label: "Việc quá hạn" },
  { value: "EMPLOYEE_UPDATE", label: "Cập nhật từ nhân viên" },
];

function formatWorkDate(value: string) {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeZone: "Asia/Ho_Chi_Minh" })
    .format(new Date(`${value}T12:00:00+07:00`));
}

async function readApiError(response: Response) {
  try {
    const body = (await response.json()) as { message?: string };
    if (body.message) return body.message;
  } catch {
    // Use a short status-specific message below.
  }
  if (response.status === 401) return "Phiên đăng nhập đã hết hạn.";
  if (response.status === 403) return "Chỉ admin mới có thể xem trang thông báo.";
  return "Không thể tải thông báo.";
}

export function AdminNotifications() {
  const { authorization, role, signOut, username } = useAdminAuth();
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<NotificationFilter>("ALL");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const loadNotifications = useCallback(async (silent = false) => {
    if (!authorization) return;
    if (!silent) setBusy(true);
    try {
      const response = await fetch(NOTIFICATIONS_API, {
        headers: { Authorization: authorization },
        cache: "no-store",
      });
      if (response.status === 401) {
        signOut();
        return;
      }
      if (!response.ok) throw new Error(await readApiError(response));
      setNotifications((await response.json()) as AdminNotification[]);
      setLastUpdated(new Intl.DateTimeFormat("vi-VN", { timeStyle: "short" }).format(new Date()));
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể kết nối backend.");
    } finally {
      if (!silent) setBusy(false);
    }
  }, [authorization, signOut]);

  // Load the protected employee updates and overdue tasks when this page opens.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void loadNotifications(); }, [loadNotifications]);
  useEffect(() => {
    const refreshReadState = () => setReadIds(getReadNotificationIds(username));
    // Hydrate the per-admin read state after mount to keep server and client output aligned.
    refreshReadState();
    window.addEventListener("storage", refreshReadState);
    return () => window.removeEventListener("storage", refreshReadState);
  }, [username]);
  useEffect(() => {
    const timer = window.setInterval(() => { void loadNotifications(true); }, 30_000);
    return () => window.clearInterval(timer);
  }, [loadNotifications]);

  const readIdSet = useMemo(() => new Set(readIds), [readIds]);
  const unreadCount = notifications.filter((item) => !readIdSet.has(item.id)).length;
  const filteredNotifications = useMemo(() => {
    if (filter === "ALL") return notifications;
    if (filter === "UNREAD") return notifications.filter((item) => !readIdSet.has(item.id));
    return notifications.filter((item) => item.type === filter);
  }, [filter, notifications, readIdSet]);
  const overdueCount = notifications.filter((item) => item.type === "OVERDUE").length;
  const updateCount = notifications.filter((item) => item.type === "EMPLOYEE_UPDATE").length;

  const markAsRead = (id: string) => {
    if (username && !readIdSet.has(id)) setReadIds(markNotificationRead(username, id));
  };
  const markAllAsRead = () => {
    if (username && unreadCount > 0) setReadIds(markNotificationsRead(username, notifications.map((item) => item.id)));
  };

  if (role !== "ADMIN") {
    return <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">Trang thông báo chỉ dành cho admin.</p>;
  }

  return (
    <div className="space-y-6 py-5 sm:py-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Theo dõi nhân viên</span>
          <h1 className="mt-3 flex items-center gap-3 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
            <span className="grid size-12 place-items-center rounded-2xl bg-orange-100 text-orange-800"><BellRing className="size-6" aria-hidden="true" /></span>
            Thông báo
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-6 text-ink-600">Theo dõi việc chưa bắt đầu sau một ngày quá hạn và các cập nhật nhân viên gửi từ hồ sơ khách hàng.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {unreadCount > 0 && <button type="button" onClick={markAllAsRead} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-900 transition hover:border-emerald-300 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"><CheckCheck className="size-4" aria-hidden="true" />Đánh dấu tất cả đã xem</button>}
          <button type="button" disabled={busy} onClick={() => void loadNotifications()} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-bold text-ink-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50 disabled:cursor-wait disabled:opacity-60">
            <RefreshCw className={cn("size-4", busy && "animate-spin")} aria-hidden="true" />Làm mới thông báo
          </button>
        </div>
      </header>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">{error}</p>}
      {lastUpdated && !error && <p role="status" className="text-sm text-ink-600">Cập nhật gần nhất lúc {lastUpdated} · tự làm mới mỗi 30 giây</p>}

      <section aria-label="Tổng hợp thông báo" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 sm:p-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-100 text-red-800"><AlertTriangle className="size-5" aria-hidden="true" /></span>
          <div><p className="text-sm font-bold text-red-900">Chưa bắt đầu sau hạn 1 ngày</p><p className="mt-1 text-2xl font-extrabold leading-none text-red-950">{overdueCount}</p></div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-sky-200 bg-sky-50 p-4 sm:p-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-800"><ClipboardCheck className="size-5" aria-hidden="true" /></span>
          <div><p className="text-sm font-bold text-sky-950">Cập nhật từ nhân viên</p><p className="mt-1 text-2xl font-extrabold leading-none text-sky-950">{updateCount}</p></div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-900"><Eye className="size-5" aria-hidden="true" /></span>
          <div><p className="text-sm font-bold text-amber-950">Chưa xem</p><p className="mt-1 text-2xl font-extrabold leading-none text-amber-950">{unreadCount}</p></div>
        </div>
      </section>

      <section aria-labelledby="notification-list-title" className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-ink-200 bg-ink-50/70 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 id="notification-list-title" className="text-xl font-extrabold text-ink-950">Hộp thông báo</h2><p className="mt-1 text-sm text-ink-600">{filteredNotifications.length} mục cần theo dõi</p></div>
          <div className="flex flex-wrap gap-2" aria-label="Lọc thông báo">
            {FILTERS.map((item) => {
              const active = filter === item.value;
              const count = item.value === "ALL" ? notifications.length : item.value === "UNREAD" ? unreadCount : notifications.filter((notice) => notice.type === item.value).length;
              return <button key={item.value} type="button" aria-pressed={active} onClick={() => setFilter(item.value)} className={cn("inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-bold transition", active ? "border-brand-800 bg-brand-800 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50")}><span>{item.label}</span><span className={cn("rounded-full px-2 py-0.5 text-xs", active ? "bg-white/15 text-white" : "bg-ink-100 text-ink-700")}>{count}</span></button>;
            })}
          </div>
        </div>

        {busy && notifications.length === 0 ? (
          <div className="space-y-3 p-4" aria-label="Đang tải thông báo"><div className="skeleton h-32 rounded-2xl" /><div className="skeleton h-32 rounded-2xl" /></div>
        ) : filteredNotifications.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-800">{filter === "UNREAD" ? <CheckCheck className="size-6" aria-hidden="true" /> : <BellRing className="size-6" aria-hidden="true" />}</span>
            <h3 className="mt-4 text-lg font-extrabold text-ink-900">{filter === "UNREAD" && notifications.length > 0 ? "Bạn đã xem hết thông báo" : notifications.length === 0 ? "Chưa có thông báo mới" : "Không có mục phù hợp"}</h3>
            <p className="mx-auto mt-1 max-w-lg text-sm leading-6 text-ink-600">{notifications.length === 0 ? "Cảnh báo quá hạn và cập nhật do nhân viên gửi sẽ tự xuất hiện tại đây." : filter === "UNREAD" ? "Các thông báo mới sẽ được đánh dấu tại đây để bạn dễ theo dõi." : "Hãy chọn loại thông báo khác để xem."}</p>
          </div>
        ) : (
          <ul className="space-y-3 bg-ink-50/70 p-3 sm:p-4">
            {filteredNotifications.map((notification) => {
              const overdue = notification.type === "OVERDUE";
              const isRead = readIdSet.has(notification.id);
              return (
                <li key={notification.id}>
                  <article className={cn("grid gap-4 rounded-2xl border-l-4 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-center", overdue ? "border-y-red-200 border-r-red-200 border-l-red-600" : "border-y-sky-200 border-r-sky-200 border-l-sky-600", !isRead && "ring-1 ring-inset ring-amber-200")}>
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", overdue ? "bg-red-100 text-red-800" : "bg-sky-100 text-sky-800")}>
                        {overdue ? <AlertTriangle className="size-5" aria-hidden="true" /> : <ClipboardCheck className="size-5" aria-hidden="true" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2"><h3 className="text-base font-extrabold text-ink-950">{notification.title}</h3><span className={cn("rounded-full px-2.5 py-1 text-xs font-extrabold", overdue ? "bg-red-100 text-red-900" : "bg-sky-100 text-sky-900")}>{overdue ? "Cần kiểm tra" : notification.title.includes("trạng thái") ? "Đã đổi trạng thái" : "Báo cáo nhân viên"}</span><span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold", isRead ? "bg-ink-100 text-ink-700" : "bg-amber-100 text-amber-950")}>{isRead ? <><Check className="size-3.5" aria-hidden="true" />Đã xem</> : "Chưa xem"}</span></div>
                        <p className="mt-1.5 text-sm font-semibold text-ink-800">{notification.customer_name} <span className="mx-1 text-ink-400">·</span> {notification.employee_username}</p>
                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-ink-700">{notification.message}</p>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-ink-600">
                          {notification.work_date && <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden="true" />Ngày xử lý: {formatWorkDate(notification.work_date)}</span>}
                          <span>{overdue ? "Cảnh báo từ ngày hôm sau" : "Nhân viên gửi"} · {formatContactDate(notification.created_at)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {!isRead && <button type="button" onClick={() => markAsRead(notification.id)} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"><Check className="size-4" aria-hidden="true" />Đánh dấu đã xem</button>}
                      <Link href={`/admin/contacts/${notification.contact_id}`} onClick={() => markAsRead(notification.id)} className={cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2", overdue ? "bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-500" : "bg-sky-700 text-white hover:bg-sky-800 focus-visible:ring-sky-500")}>
                        Mở yêu cầu
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
