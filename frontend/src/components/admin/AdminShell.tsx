"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Boxes,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  Inbox,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Settings2,
} from "lucide-react";
import { AdminAuthProvider, useAdminAuth } from "./AdminAuthContext";
import { cn } from "@/utils/cn";

const NAVIGATION = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/admin/contacts", label: "Yêu cầu tư vấn", icon: Inbox },
  { href: "/admin/products", label: "Sản phẩm & Case study", icon: BriefcaseBusiness },
  { href: "/admin/services", label: "Dịch vụ", icon: Boxes },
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
          <p className="mt-2 text-sm leading-relaxed text-ink-500">Quản lý sản phẩm, dịch vụ và yêu cầu tư vấn trên website.</p>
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
            {busy ? "Đang xác thực..." : "Đăng nhập quản trị"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-ink-600">Tài khoản được cấu hình trong môi trường backend.</p>
      </section>
    </div>
  );
}

function AdminWorkspace({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { signOut } = useAdminAuth();

  return (
    <div className="admin-root relative min-h-screen overflow-hidden bg-white/20 pt-5 text-ink-900">
      <div className="mx-auto grid max-w-[1500px] gap-5 px-3 pb-10 sm:px-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-8">
        <aside className="glass h-fit rounded-3xl border border-white/70 bg-white/65 p-4 shadow-glass  lg:sticky lg:top-5">
          <Link href="/admin" className="flex items-center gap-3 rounded-2xl px-2 py-2">
            <span className="grid size-11 place-items-center rounded-2xl bg-brand-100 text-brand-700"><Building2 className="size-5" aria-hidden="true" /></span>
            <span><span className="block text-base font-extrabold tracking-tight text-ink-950">MEGATECH AI</span><span className="block text-sm text-ink-500">Bảng quản trị</span></span>
          </Link>
          <nav aria-label="Điều hướng quản trị" className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {NAVIGATION.map(({ href, label, icon: Icon }) => {
              const active = href === "/admin" ? pathname === href : pathname === href || pathname?.startsWith(`${href}/`);
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-sm font-semibold transition-colors duration-200", active ? "bg-brand-700 text-white shadow-sm" : "text-ink-700 hover:bg-brand-50 hover:text-brand-900")}>
                  <Icon className={cn("relative z-10 size-4 shrink-0", active ? "text-white" : "text-brand-600")} aria-hidden="true" />
                  <span className="relative z-10">{label}</span>
                  {active && <ChevronRight className="relative z-10 ml-auto size-4" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5 hidden rounded-2xl bg-brand-50/80 p-4 lg:block">
            <p className="flex items-center gap-2 text-sm font-bold text-brand-900"><Settings2 className="size-4" aria-hidden="true" />Quản lý nội dung</p>
            <p className="mt-2 text-sm leading-relaxed text-brand-800">Nội dung đã xuất bản sẽ hiển thị trên website công khai.</p>
          </div>
          <button type="button" onClick={signOut} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 py-3 text-sm font-semibold text-ink-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 lg:justify-start">
            <LogOut className="size-4" aria-hidden="true" />Đăng xuất
          </button>
          <Link href="/" className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-ink-600 transition hover:bg-brand-50 hover:text-brand-800 lg:justify-start">
            <ArrowUpRight className="size-4" aria-hidden="true" />Xem website
          </Link>
        </aside>
        <div className="min-w-0">
          <div key={pathname} className="enter-fade min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

function AdminShellContent({ children }: { children: ReactNode }) {
  const { authorization, ready } = useAdminAuth();
  if (!ready) {
    return <div className="admin-root grid min-h-screen place-items-center text-sm font-medium text-ink-500">Đang kiểm tra phiên quản trị...</div>;
  }
  if (!authorization) return <AdminLogin />;
  return <AdminWorkspace>{children}</AdminWorkspace>;
}

export function AdminShell({ children }: { children: ReactNode }) {
  return <AdminAuthProvider><AdminShellContent>{children}</AdminShellContent></AdminAuthProvider>;
}
