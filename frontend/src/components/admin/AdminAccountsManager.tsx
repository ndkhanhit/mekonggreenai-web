"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { KeyRound, RefreshCw, ShieldCheck, ShieldOff, Trash2, UserRoundPlus, Users } from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import { useAdminAuth } from "./AdminAuthContext";
import { cn } from "@/utils/cn";

type AdminAccount = {
  id: number;
  username: string;
  role: "ADMIN" | "EMPLOYEE";
  enabled: boolean;
  createdAt: string;
  lastLoginAt: string | null;
};

const ACCOUNTS_API = `${API_BASE_URL}/api/v1/admin/accounts`;

async function readError(response: Response) {
  try {
    const body = (await response.json()) as { message?: string; errors?: Record<string, string> };
    if (body.message) return body.message;
    const validationMessage = body.errors ? Object.values(body.errors)[0] : null;
    if (validationMessage) return validationMessage;
  } catch {
    // Use a short status-specific message below.
  }
  if (response.status === 401) return "Phiên đăng nhập đã hết hạn.";
  return "Không thể xử lý yêu cầu quản lý tài khoản.";
}

function formatDate(value: string | null) {
  if (!value) return "Chưa đăng nhập";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

export function AdminAccountsManager() {
  const { authorization, username: currentUsername, signOut } = useAdminAuth();
  const [accounts, setAccounts] = useState<AdminAccount[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminAccount["role"]>("EMPLOYEE");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(true);
  const [creating, setCreating] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadAccounts = useCallback(async () => {
    if (!authorization) return;
    try {
      const response = await fetch(ACCOUNTS_API, { headers: { Authorization: authorization }, cache: "no-store" });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response));
      setAccounts((await response.json()) as AdminAccount[]);
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể kết nối backend.");
    } finally {
      setBusy(false);
    }
  }, [authorization, signOut]);

  useEffect(() => {
    // Fetch account records when the protected admin session becomes available.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadAccounts();
  }, [loadAccounts]);

  const createAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorization) return;
    setCreating(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(ACCOUNTS_API, {
        method: "POST",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response));
      const created = (await response.json()) as AdminAccount;
      setUsername("");
      setPassword("");
      setRole("EMPLOYEE");
      setNotice(`Đã tạo tài khoản “${created.username}”. Hãy chia sẻ mật khẩu với người dùng qua kênh an toàn.`);
      await loadAccounts();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể tạo tài khoản.");
    } finally {
      setCreating(false);
    }
  };

  const updateEnabled = async (account: AdminAccount) => {
    if (!authorization) return;
    setUpdatingId(account.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`${ACCOUNTS_API}/${account.id}/enabled`, {
        method: "PATCH",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: !account.enabled }),
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response));
      const updated = (await response.json()) as AdminAccount;
      setAccounts((current) => current.map((item) => item.id === updated.id ? updated : item));
      setNotice(`Đã ${updated.enabled ? "kích hoạt" : "vô hiệu hóa"} tài khoản “${updated.username}”.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể cập nhật tài khoản.");
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteAccount = async (account: AdminAccount) => {
    if (!authorization || !window.confirm(`Xóa vĩnh viễn tài khoản “${account.username}”? Người dùng này sẽ không thể đăng nhập nữa.`)) return;
    setDeletingId(account.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`${ACCOUNTS_API}/${account.id}`, { method: "DELETE", headers: { Authorization: authorization } });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response));
      setAccounts((current) => current.filter((item) => item.id !== account.id));
      setNotice(`Đã xóa tài khoản “${account.username}”.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể xóa tài khoản.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="py-3 sm:py-5">
      <header className="enter-up flex flex-wrap items-end justify-between gap-4">
        <div><span className="eyebrow">Bảo mật</span><h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">Quản lý tài khoản</h1><p className="mt-1 text-sm text-ink-500">Tạo tài khoản quản trị cố định và kiểm soát quyền đăng nhập.</p></div>
        <button type="button" disabled={busy} onClick={() => { setBusy(true); void loadAccounts(); }} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-700 shadow-sm hover:bg-gray-50 disabled:opacity-60"><RefreshCw className={cn("size-4", busy && "animate-spin")} aria-hidden="true" />Làm mới</button>
      </header>

      {error && <p role="alert" className="enter-fade mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
      {notice && <p role="status" className="enter-fade mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{notice}</p>}

      <div className="mt-6 grid items-start gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.8fr)]">
        <section aria-labelledby="admin-accounts-title" className="glass min-w-0 rounded-3xl border border-white/70 bg-white/65 p-5 shadow-glass sm:p-6">
          <div className="flex items-start justify-between gap-3"><div><h2 id="admin-accounts-title" className="text-lg font-extrabold text-ink-950">Danh sách tài khoản</h2><p className="mt-1 text-sm text-ink-500">{accounts.length} tài khoản · đang đăng nhập bằng <strong className="text-ink-700">{currentUsername ?? "—"}</strong></p></div><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700"><Users className="size-5" aria-hidden="true" /></span></div>

          {busy && accounts.length === 0 ? <div className="mt-5 space-y-3" aria-label="Đang tải tài khoản"><div className="skeleton h-24 rounded-2xl" /><div className="skeleton h-24 rounded-2xl" /></div> : accounts.length === 0 ? <div className="mt-5 rounded-2xl border border-dashed border-ink-200 bg-white p-8 text-center"><Users className="mx-auto size-8 text-ink-300" aria-hidden="true" /><p className="mt-3 text-sm font-semibold text-ink-700">Chưa có tài khoản nào</p></div> : <ul className="mt-5 divide-y divide-ink-100">
            {accounts.map((account) => {
              const isCurrent = account.username === currentUsername;
              const rowBusy = updatingId === account.id || deletingId === account.id;
              return <li key={account.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-start gap-3">
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", account.enabled ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500")}><KeyRound className="size-4" aria-hidden="true" /></span>
                  <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-ink-900">{account.username}</h3><span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", account.role === "ADMIN" ? "bg-brand-50 text-brand-800" : "bg-sky-50 text-sky-800")}>{account.role === "ADMIN" ? "Quản trị viên" : "Nhân viên"}</span>{isCurrent && <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-800">Tài khoản hiện tại</span>}<span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", account.enabled ? "bg-emerald-50 text-emerald-800" : "bg-gray-100 text-gray-600")}>{account.enabled ? "Đang hoạt động" : "Đã vô hiệu hóa"}</span></div><p className="mt-1 text-sm text-ink-500">Tạo {formatDate(account.createdAt)} · đăng nhập gần nhất: {formatDate(account.lastLoginAt)}</p></div>
                  {!isCurrent && <div className="flex shrink-0 gap-2">
                    <button type="button" disabled={rowBusy} onClick={() => void updateEnabled(account)} className={cn("inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-semibold transition disabled:opacity-50", account.enabled ? "border-amber-200 text-amber-800 hover:bg-amber-50" : "border-emerald-200 text-emerald-800 hover:bg-emerald-50")}>{account.enabled ? <ShieldOff className="size-4" aria-hidden="true" /> : <ShieldCheck className="size-4" aria-hidden="true" />}{account.enabled ? "Vô hiệu hóa" : "Kích hoạt"}</button>
                    <button type="button" disabled={rowBusy} onClick={() => void deleteAccount(account)} aria-label={`Xóa tài khoản ${account.username}`} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"><Trash2 className="size-4" aria-hidden="true" /><span>Xóa</span></button>
                  </div>}
                </div>
              </li>;
            })}
          </ul>}
        </section>

        <section aria-labelledby="create-admin-account-title" className="glass rounded-3xl border border-white/70 bg-white/65 p-5 shadow-glass sm:p-6">
          <div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700"><UserRoundPlus className="size-5" aria-hidden="true" /></span><div><h2 id="create-admin-account-title" className="text-lg font-extrabold text-ink-950">Tạo tài khoản mới</h2><p className="mt-1 text-sm leading-relaxed text-ink-500">Tài khoản và quyền đăng nhập được lưu trong PostgreSQL.</p></div></div>
          <form onSubmit={createAccount} className="mt-5 space-y-4">
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-ink-700">Loại tài khoản</span><select value={role} onChange={(event) => setRole(event.target.value as AdminAccount["role"])} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"><option value="EMPLOYEE">Nhân viên · chỉ xem việc được giao</option><option value="ADMIN">Quản trị viên · quản lý toàn bộ</option></select><span className="mt-1 block text-xs text-ink-500">Nhân viên không thể mở các trang quản trị nội dung hoặc tài khoản.</span></label>
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-ink-700">Tên đăng nhập</span><input autoComplete="off" required minLength={3} maxLength={40} pattern="[A-Za-z0-9._-]+" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="vd: nguyen.an" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200" /><span className="mt-1 block text-xs text-ink-500">3–40 ký tự; dùng chữ không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang.</span></label>
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-ink-700">Mật khẩu</span><input type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200" /><span className="mt-1 block text-xs text-ink-500">Ít nhất 12 ký tự. Mật khẩu được băm trước khi lưu.</span></label>
            <button type="submit" disabled={creating} className="btn-primary w-full py-3 disabled:cursor-wait disabled:opacity-60"><UserRoundPlus className="size-4" aria-hidden="true" />{creating ? "Đang tạo..." : "Tạo tài khoản"}</button>
          </form>
        </section>
      </div>
    </div>
  );
}
