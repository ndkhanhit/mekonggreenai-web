"use client";

import { Suspense, useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BellRing,
  Boxes,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  ClipboardCheck,
  Inbox,
  LayoutDashboard,
  Layers3,
  LockKeyhole,
  LogOut,
  Menu,
  Settings2,
  X,
  Users,
} from "lucide-react";
import { AdminAuthProvider, useAdminAuth } from "./AdminAuthContext";
import { cn } from "@/utils/cn";
import { API_BASE_URL } from "@/services/api/httpClient";
import { getReadNotificationIds, NOTIFICATION_READ_STATE_CHANGED } from "./adminNotificationReadState";

const NOTIFICATIONS_API = `${API_BASE_URL}/api/v1/admin/notifications`;

const NAVIGATION = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard, iconTone: "bg-sky-100 text-sky-700" },
  { href: "/admin/contacts", label: "Yêu cầu tư vấn", icon: Inbox, iconTone: "bg-amber-100 text-amber-800" },
  { href: "/admin/notifications", label: "Thông báo", icon: BellRing, iconTone: "bg-orange-100 text-orange-800" },
  { href: "/admin/products", label: "Sản phẩm & Case study", icon: BriefcaseBusiness, iconTone: "bg-violet-100 text-violet-700" },
  { href: "/admin/services", label: "Dịch vụ", icon: Boxes, iconTone: "bg-cyan-100 text-cyan-800" },
  { href: "/admin/accounts", label: "Tài khoản", icon: Users, iconTone: "bg-rose-100 text-rose-700" },
];

function AdminLogin() {
  const { signIn } = useAdminAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    const message = await signIn(username, password);
    if (message) setError(message);
    else setPassword("");
    setBusy(false);
  };

  return (
    <div className="admin-root grid min-h-screen place-items-center px-4 py-12">
      <section className="enter-up w-full max-w-md rounded-3xl border border-ink-200 bg-white p-7 shadow-glass sm:p-9">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-100 text-brand-700">
          <LockKeyhole className="size-6" aria-hidden="true" />
        </div>
        <div className="mt-5 text-center">
          <span className="eyebrow">Khu vực quản trị</span>
          <h1 className="mt-3 text-2xl font-bold text-ink-950">Đăng nhập MEGATECH AI</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">Quản trị viên quản lý website; nhân viên xem yêu cầu được phân công.</p>
        </div>
        <form onSubmit={submit} className="mt-7 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink-700">Tài khoản</span>
            <input autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink-700">Mật khẩu</span>
            <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200" />
          </label>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full py-3.5 text-base disabled:cursor-wait disabled:opacity-60">
            <LockKeyhole className="size-4" aria-hidden="true" />
            {busy ? "Đang xác thực..." : "Đăng nhập"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm leading-relaxed text-ink-600">Tài khoản được lưu cố định trong hệ thống. Nhân viên đăng nhập bằng tài khoản do admin cấp.</p>
      </section>
    </div>
  );
}

function AdminWorkspace({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { authorization, username, role, signOut } = useAdminAuth();
  const [notificationCount, setNotificationCount] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const navigation = role === "EMPLOYEE"
    ? [{ href: "/admin/contacts", label: "Việc của tôi", icon: ClipboardCheck, iconTone: "bg-cyan-100 text-cyan-800" }]
    : NAVIGATION;
  const homeHref = role === "EMPLOYEE" ? "/admin/contacts" : "/admin";

  const loadNotificationCount = useCallback(async () => {
    if (!authorization || role !== "ADMIN") {
      setNotificationCount(0);
      return;
    }
    try {
      const response = await fetch(NOTIFICATIONS_API, { headers: { Authorization: authorization }, cache: "no-store" });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) return;
      const notifications = await response.json() as { id: string }[];
      const readIds = new Set(getReadNotificationIds(username));
      setNotificationCount(notifications.filter((item) => !readIds.has(item.id)).length);
    } catch {
      // The notification page will show a connection error if the API is unavailable.
    }
  }, [authorization, role, signOut, username]);

  // Refresh the admin's alert count while they work in other admin sections.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void loadNotificationCount(); }, [loadNotificationCount]);
  useEffect(() => {
    const timer = window.setInterval(() => { void loadNotificationCount(); }, 60_000);
    return () => window.clearInterval(timer);
  }, [loadNotificationCount]);
  useEffect(() => {
    const refreshCount = () => { void loadNotificationCount(); };
    window.addEventListener(NOTIFICATION_READ_STATE_CHANGED, refreshCount);
    window.addEventListener("storage", refreshCount);
    return () => {
      window.removeEventListener(NOTIFICATION_READ_STATE_CHANGED, refreshCount);
      window.removeEventListener("storage", refreshCount);
    };
  }, [loadNotificationCount]);

  return (
    <div className="admin-root relative min-h-screen overflow-hidden bg-white/20 pt-5 text-ink-900">
      <div className="mx-auto grid max-w-[1500px] gap-5 px-3 pb-10 sm:px-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-8">
        <aside className="glass h-fit rounded-3xl border border-white/70 bg-white/65 p-4 shadow-glass lg:sticky lg:top-5">
          <div className="flex items-center justify-between gap-3">
          <Link href={homeHref} onClick={() => setMobileNavOpen(false)} className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-2 py-2">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-700 text-white shadow-sm"><Building2 className="size-5" aria-hidden="true" /></span>
            <span><span className="block text-base font-extrabold tracking-tight text-ink-950">MEGATECH AI</span><span className="block text-sm text-ink-600">{role === "EMPLOYEE" ? "Khu vực làm việc" : "Bảng quản trị"}</span></span>
          </Link>
          <button type="button" aria-label={mobileNavOpen ? "Đóng menu" : "Mở menu"} aria-expanded={mobileNavOpen} aria-controls="admin-navigation-panel" onClick={() => setMobileNavOpen((open) => !open)} className="grid size-11 shrink-0 place-items-center rounded-xl border border-ink-200 bg-white text-ink-800 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 lg:hidden">
            {mobileNavOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
          </div>
          <div id="admin-navigation-panel" className={cn("lg:block", mobileNavOpen ? "block" : "hidden")}>
          <div className="mb-2 mt-5 flex items-center gap-2 px-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-500">
            <span className="grid size-7 place-items-center rounded-lg bg-ink-100 text-ink-700"><Settings2 className="size-3.5" aria-hidden="true" /></span>
            {role === "EMPLOYEE" ? "Khu vực làm việc" : "Chức năng quản trị"}
          </div>
          <nav aria-label={role === "EMPLOYEE" ? "Khu vực làm việc" : "Chức năng quản trị"} className="grid grid-cols-2 gap-2 rounded-2xl border border-ink-100 bg-ink-50/80 p-2 lg:grid-cols-1">
            {navigation.map(({ href, label, icon: Icon, iconTone }) => {
              const active = href === "/admin" ? pathname === href : pathname === href || pathname?.startsWith(`${href}/`);
              return (
                <Link key={href} href={href} onClick={() => setMobileNavOpen(false)} aria-current={active ? "page" : undefined} className={cn("relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-sm font-semibold transition-colors duration-200", active ? "bg-brand-700 text-white shadow-sm" : "text-ink-700 hover:bg-brand-50 hover:text-brand-900")}>
                  <span className={cn("relative z-10 grid size-9 shrink-0 place-items-center rounded-xl transition-colors", active ? "bg-white/15 text-white" : iconTone)}><Icon className="size-4" aria-hidden="true" /></span>
                  <span className="relative z-10">{label}</span>
                  {href === "/admin/notifications" && notificationCount > 0 && <span title={`${notificationCount} cảnh báo và cập nhật cần xem`} className={cn("relative z-10 ml-auto rounded-full px-2 py-0.5 text-xs font-extrabold", active ? "bg-white/15 text-white" : "bg-orange-100 text-orange-900")}>{notificationCount > 99 ? "99+" : notificationCount}</span>}
                  {active && <ChevronRight className="relative z-10 ml-auto size-4" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>
          {role === "ADMIN" && <div className="mt-5 hidden rounded-2xl border border-violet-200 bg-violet-50 p-4 lg:block">
            <p className="flex items-center gap-2 text-sm font-bold text-violet-950"><span className="grid size-9 place-items-center rounded-xl bg-violet-200 text-violet-800"><Layers3 className="size-4" aria-hidden="true" /></span>Quản lý nội dung</p>
            <p className="mt-2 text-sm leading-relaxed text-violet-900">Sản phẩm và dịch vụ được quản lý tại đây. Nội dung đã xuất bản sẽ hiển thị trên website công khai.</p>
          </div>}
          <button type="button" onClick={signOut} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/60 px-3 py-3 text-sm font-bold text-rose-800 transition hover:border-rose-300 hover:bg-rose-100 lg:justify-start">
            <LogOut className="size-4" aria-hidden="true" />Đăng xuất
          </button>
          <Link href="/" className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50/60 px-3 py-3 text-sm font-bold text-sky-900 transition hover:bg-sky-100 lg:justify-start">
            <ArrowUpRight className="size-4" aria-hidden="true" />Xem website
          </Link>
          </div>
        </aside>
        <div className="min-w-0">
          <div key={pathname} className="enter-fade min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

function AdminShellContent({ children }: { children: ReactNode }) {
  const { authorization, role, ready } = useAdminAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const employeeContactsPath = pathname === "/admin/contacts" || Boolean(pathname?.startsWith("/admin/contacts/"));

  // Keep the server snapshot on the loading view until this Suspense subtree has hydrated.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (ready && authorization && role === "EMPLOYEE" && !employeeContactsPath) {
      router.replace("/admin/contacts");
    }
  }, [authorization, employeeContactsPath, ready, role, router]);

  if (!mounted || !ready) {
    return <div className="admin-root grid min-h-screen place-items-center text-sm font-medium text-ink-500">Đang kiểm tra phiên quản trị...</div>;
  }
  if (!authorization) return <AdminLogin />;
  if (role === "EMPLOYEE" && !employeeContactsPath) {
    return <div className="admin-root grid min-h-screen place-items-center text-sm font-medium text-ink-500">Đang mở danh sách công việc được phân công...</div>;
  }
  return <AdminWorkspace>{children}</AdminWorkspace>;
}

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <AdminAuthProvider>
      <Suspense fallback={<div className="admin-root grid min-h-screen place-items-center px-4 text-sm font-semibold text-ink-600">Đang mở khu vực quản trị...</div>}>
        <AdminShellContent>{children}</AdminShellContent>
      </Suspense>
    </AdminAuthProvider>
  );
}
