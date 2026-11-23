"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, ClipboardList, Mail, Phone, UserRound } from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import { useAdminAuth } from "./AdminAuthContext";
import { formatContactDate, getContactInitials, StatusBadge } from "./AdminContactStatus";
import { STATUS_OPTIONS, type ContactNote, type ContactRecord, type EmployeeAccount, type LeadStatus } from "./adminContactTypes";

const CONTACTS_API = `${API_BASE_URL}/api/v1/admin/contacts`;
const EMPLOYEES_API = `${API_BASE_URL}/api/v1/admin/accounts/employees`;

function todayInVietnam() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
}

function formatWorkDate(value: string) {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeZone: "Asia/Ho_Chi_Minh" })
    .format(new Date(`${value}T12:00:00+07:00`));
}

async function readApiError(response: Response) {
  try {
    const body = (await response.json()) as { message?: string };
    if (body.message) return body.message;
  } catch {
    // Use the status-specific fallback below.
  }
  if (response.status === 401) return "Phiên đăng nhập đã hết hạn.";
  if (response.status === 403) return "Tài khoản này không có quyền thực hiện thao tác đó.";
  return "Không thể tải hoặc cập nhật yêu cầu.";
}

export function AdminContactDetail({ contactId }: { contactId: number }) {
  const { authorization, role, signOut } = useAdminAuth();
  const [contact, setContact] = useState<ContactRecord | null>(null);
  const [employees, setEmployees] = useState<EmployeeAccount[]>([]);
  const [notes, setNotes] = useState<ContactNote[]>([]);
  const [notesForContactId, setNotesForContactId] = useState<number | null>(null);
  const [statusDraft, setStatusDraft] = useState<LeadStatus>("NEW");
  const [assigneeDraft, setAssigneeDraft] = useState("");
  const [workDateDraft, setWorkDateDraft] = useState(todayInVietnam);
  const [noteDraft, setNoteDraft] = useState("");
  const [busy, setBusy] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const noteRequestId = useRef(0);

  const loadContact = useCallback(async () => {
    if (!authorization) return;
    setBusy(true);
    try {
      const response = await fetch(CONTACTS_API, { headers: { Authorization: authorization }, cache: "no-store" });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readApiError(response));
      const data = (await response.json()) as ContactRecord[];
      const found = data.find((item) => item.id === contactId) ?? null;
      setContact(found);
      if (found) {
        setStatusDraft(found.status);
        setAssigneeDraft(found.assigned_to_account_id?.toString() ?? "");
        setWorkDateDraft(found.work_date ?? todayInVietnam());
      }
      if (!found) setError("Không tìm thấy yêu cầu này hoặc yêu cầu không được phân công cho tài khoản hiện tại.");
      else setError("");

      if (role === "ADMIN") {
        const employeeResponse = await fetch(EMPLOYEES_API, { headers: { Authorization: authorization }, cache: "no-store" });
        if (employeeResponse.status === 401) { signOut(); return; }
        if (!employeeResponse.ok) throw new Error(await readApiError(employeeResponse));
        setEmployees((await employeeResponse.json()) as EmployeeAccount[]);
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể kết nối backend.");
    } finally {
      setBusy(false);
    }
  }, [authorization, contactId, role, signOut]);

  const loadNotes = useCallback(async () => {
    if (!authorization) return;
    const requestId = ++noteRequestId.current;
    try {
      const response = await fetch(`${CONTACTS_API}/${contactId}/notes`, { headers: { Authorization: authorization }, cache: "no-store" });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readApiError(response));
      const data = (await response.json()) as ContactNote[];
      if (requestId === noteRequestId.current) {
        setNotes(data);
        setNotesForContactId(contactId);
      }
    } catch (requestError) {
      if (requestId === noteRequestId.current) {
        setError(requestError instanceof Error ? requestError.message : "Không thể tải ghi chú.");
        setNotes([]);
        setNotesForContactId(contactId);
      }
    }
  }, [authorization, contactId, signOut]);

  // Load the selected inquiry and its permission-scoped supporting data.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void loadContact(); }, [loadContact]);
  useEffect(() => {
    // Fetch notes after the assigned inquiry has been loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (contact) void loadNotes();
  }, [contact, loadNotes]);

  const updateStatus = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorization || !contact) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`${CONTACTS_API}/${contact.id}/status`, {
        method: "PATCH",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ status: statusDraft }),
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readApiError(response));
      const updated = (await response.json()) as ContactRecord;
      setContact(updated);
      setStatusDraft(updated.status);
      setAssigneeDraft(updated.assigned_to_account_id?.toString() ?? "");
      setWorkDateDraft(updated.work_date ?? todayInVietnam());
      setNotice(role === "EMPLOYEE" ? "Đã cập nhật trạng thái; admin sẽ nhận được thông báo." : "Đã cập nhật trạng thái yêu cầu.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể cập nhật trạng thái.");
    } finally {
      setSaving(false);
    }
  };

  const updateAssignee = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorization || !contact || role !== "ADMIN") return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`${CONTACTS_API}/${contact.id}/assignee`, {
        method: "PATCH",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ assigneeId: assigneeDraft ? Number(assigneeDraft) : null, workDate: assigneeDraft ? workDateDraft : null }),
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readApiError(response));
      const updated = (await response.json()) as ContactRecord;
      setContact(updated);
      setStatusDraft(updated.status);
      setAssigneeDraft(updated.assigned_to_account_id?.toString() ?? "");
      setWorkDateDraft(updated.work_date ?? todayInVietnam());
      const updatedStatusLabel = STATUS_OPTIONS.find((option) => option.value === updated.status)?.label ?? updated.status;
      setNotice(updated.assigned_to_username
        ? `Đã giao cho ${updated.assigned_to_username} xử lý ngày ${updated.work_date ? formatWorkDate(updated.work_date) : "đã chọn"}. Trạng thái: ${updatedStatusLabel}.`
        : `Đã bỏ phân công. Trạng thái hiện tại: ${updatedStatusLabel}.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể phân công yêu cầu.");
    } finally {
      setSaving(false);
    }
  };

  const saveNote = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorization || !contact || !noteDraft.trim()) return;
    setSavingNote(true);
    setError("");
    try {
      const response = await fetch(`${CONTACTS_API}/${contact.id}/notes`, {
        method: "POST",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ content: noteDraft }),
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readApiError(response));
      const created = (await response.json()) as ContactNote;
      setNotes((current) => [created, ...current]);
      setNotesForContactId(contact.id);
      setNoteDraft("");
      setNotice(role === "EMPLOYEE" ? "Đã gửi cập nhật cho admin." : "Đã lưu ghi chú nội bộ.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể lưu ghi chú.");
    } finally {
      setSavingNote(false);
    }
  };

  if (busy) {
    return <div className="py-8"><div className="skeleton h-10 w-56 rounded-xl" /><div className="mt-5 skeleton h-64 rounded-2xl" /></div>;
  }

  const selectedNotes = notesForContactId === contactId ? notes : [];
  const availableStatusOptions = role === "EMPLOYEE"
    ? STATUS_OPTIONS.filter((option) => option.value !== "UNCONTACTED")
    : STATUS_OPTIONS;

  return (
    <div className="space-y-5 py-5 sm:py-7">
      <div>
        <Link href="/admin/contacts" className="inline-flex items-center gap-2 rounded-lg text-sm font-bold text-brand-800 hover:text-brand-950 focus-visible:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />Quay lại danh sách yêu cầu
        </Link>
      </div>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">{notice}</p>}

      {!contact ? (
        <section className="rounded-2xl border border-ink-200 bg-white px-6 py-14 text-center shadow-sm">
          <UserRound className="mx-auto size-8 text-ink-400" aria-hidden="true" />
          <h1 className="mt-3 text-xl font-extrabold text-ink-950">Không mở được yêu cầu</h1>
          <p className="mt-2 text-sm text-ink-600">Hãy quay lại danh sách hoặc liên hệ admin nếu bạn cần được phân công yêu cầu này.</p>
        </section>
      ) : (
        <>
          <header className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-lg font-extrabold text-brand-900">{getContactInitials(contact.customer_name)}</span>
              <div className="min-w-0">
                <span className="eyebrow">Yêu cầu YC-{String(contact.id).padStart(5, "0")}</span>
                <h1 className="mt-2 truncate text-2xl font-extrabold text-ink-950 sm:text-3xl">{contact.customer_name}</h1>
                <p className="mt-1 text-sm text-ink-600">Khách gửi yêu cầu tư vấn · {formatContactDate(contact.created_at)}</p>
              </div>
            </div>
            <StatusBadge status={contact.status} />
          </header>

          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.8fr)]">
            <div className="space-y-5">
              <section aria-labelledby="customer-details-title" className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3 border-b border-ink-100 pb-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-800"><UserRound className="size-5" aria-hidden="true" /></span>
                  <div><h2 id="customer-details-title" className="text-lg font-extrabold text-ink-950">Thông tin khách hàng</h2><p className="text-sm text-ink-600">Thông tin liên hệ và nội dung khách đã gửi.</p></div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a href={`mailto:${contact.email}`} className="flex min-w-0 items-center gap-3 rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm font-semibold text-ink-800 hover:border-brand-300 hover:text-brand-900"><Mail className="size-4 shrink-0 text-brand-700" aria-hidden="true" /><span className="truncate">{contact.email}</span></a>
                  <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3 rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm font-semibold text-ink-800 hover:border-brand-300 hover:text-brand-900"><Phone className="size-4 shrink-0 text-brand-700" aria-hidden="true" />{contact.phone}</a>
                </div>
                <div className="mt-5 rounded-xl border border-ink-200 bg-white p-4 sm:p-5">
                  <h3 className="text-sm font-extrabold text-ink-900">Nội dung yêu cầu</h3>
                  <p className="mt-2 whitespace-pre-wrap text-base leading-7 text-ink-800">{contact.requirements}</p>
                </div>
              </section>

              <section aria-labelledby="status-update-title" className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-800"><CalendarDays className="size-5" aria-hidden="true" /></span>
                  <div><h2 id="status-update-title" className="text-lg font-extrabold text-ink-950">Tiến độ xử lý</h2><p className="text-sm text-ink-600">{STATUS_OPTIONS.find((item) => item.value === statusDraft)?.nextStep}</p></div>
                </div>
                <form onSubmit={updateStatus} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                  <label className="block flex-1"><span className="mb-1.5 block text-sm font-bold text-ink-800">Trạng thái</span><select value={statusDraft} onChange={(event) => setStatusDraft(event.target.value as LeadStatus)} className="w-full rounded-xl border border-ink-300 bg-white px-3 py-3 text-sm font-semibold text-ink-900 outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200">{availableStatusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
                  <button type="submit" disabled={saving || statusDraft === contact.status} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-50">{saving ? "Đang cập nhật..." : "Cập nhật trạng thái"}</button>
                </form>
              </section>
            </div>

            <aside className="space-y-5">
              {role === "ADMIN" && <section aria-labelledby="assignment-title" className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 id="assignment-title" className="text-lg font-extrabold text-ink-950">Phân công nhân viên</h2>
                <p className="mt-1 text-sm leading-6 text-ink-600">Chọn người phụ trách. Nhân viên chỉ nhìn thấy các yêu cầu được giao cho họ.</p>
                <form onSubmit={updateAssignee} className="mt-4 space-y-3">
                  <label className="block"><span className="mb-1.5 block text-sm font-bold text-ink-800">Nhân viên phụ trách</span><select value={assigneeDraft} disabled={saving} onChange={(event) => setAssigneeDraft(event.target.value)} className="w-full rounded-xl border border-ink-300 bg-white px-3 py-3 text-sm font-semibold text-ink-900 outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200"><option value="">Chưa phân công</option>{employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.username}</option>)}</select></label>
                  {assigneeDraft && <label className="block"><span className="mb-1.5 block text-sm font-bold text-ink-800">Ngày cần xử lý</span><input required type="date" value={workDateDraft} disabled={saving} onChange={(event) => setWorkDateDraft(event.target.value)} className="w-full rounded-xl border border-ink-300 bg-white px-3 py-3 text-sm font-semibold text-ink-900 outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200" /></label>}
                  <button type="submit" disabled={saving || (assigneeDraft === (contact.assigned_to_account_id?.toString() ?? "") && (!assigneeDraft || workDateDraft === contact.work_date))} className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-brand-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-50">{saving ? "Đang lưu..." : "Lưu phân công và ngày xử lý"}</button>
                </form>
                {contact.assigned_to_username && contact.work_date && <p className="mt-3 rounded-xl bg-brand-50 px-3 py-2.5 text-sm font-semibold text-brand-900">{contact.assigned_to_username} · Xử lý ngày {formatWorkDate(contact.work_date)}</p>}
                {employees.length === 0 && <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm leading-5 text-amber-900">Chưa có nhân viên hoạt động. Tạo tài khoản nhân viên trong mục Tài khoản trước.</p>}
              </section>}

              <section aria-labelledby="contact-notes-title" className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3 border-b border-ink-100 pb-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-800"><ClipboardList className="size-5" aria-hidden="true" /></span>
                  <div><h2 id="contact-notes-title" className="text-lg font-extrabold text-ink-950">{role === "EMPLOYEE" ? "Cập nhật công việc cho admin" : "Ghi chú và cập nhật công việc"}</h2><p className="text-sm text-ink-600">{role === "EMPLOYEE" ? "Ghi lại kết quả liên hệ, lịch hẹn hoặc vấn đề cần admin hỗ trợ." : "Ghi chú của nhân viên sẽ xuất hiện trong mục Thông báo."}</p></div>
                </div>
                <form onSubmit={saveNote} className="mt-4 space-y-3">
                  <label className="block"><span className="mb-1.5 block text-sm font-bold text-ink-800">{role === "EMPLOYEE" ? "Nội dung cập nhật" : "Thêm ghi chú"}</span><textarea required maxLength={4000} rows={3} value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} placeholder={role === "EMPLOYEE" ? "Ví dụ: đã gọi khách, hẹn phản hồi ngày..., cần hỗ trợ báo giá..." : "Nội dung đã trao đổi hoặc việc cần theo dõi..."} className="w-full resize-y rounded-xl border border-ink-300 bg-white px-3 py-3 text-sm leading-6 text-ink-900 outline-none placeholder:text-ink-500 focus:border-brand-700 focus:ring-2 focus:ring-brand-200" /></label>
                  <button type="submit" disabled={savingNote || !noteDraft.trim()} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-50">{savingNote ? "Đang gửi..." : role === "EMPLOYEE" ? "Gửi cập nhật cho admin" : "Lưu ghi chú"}</button>
                </form>
                <div className="mt-5 space-y-3">
                  {selectedNotes.length === 0 ? <p className="rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-600">{role === "EMPLOYEE" ? "Chưa có cập nhật cho yêu cầu này." : "Chưa có ghi chú cho yêu cầu này."}</p> : selectedNotes.map((note) => (
                    <article key={note.id} className="rounded-xl border border-ink-200 bg-ink-50 p-4">
                      <div className="flex flex-wrap justify-between gap-2 text-xs text-ink-600"><strong className="text-ink-800">{note.author_username}</strong><time dateTime={note.created_at}>{formatContactDate(note.created_at)}</time></div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-ink-800">{note.content}</p>
                    </article>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
