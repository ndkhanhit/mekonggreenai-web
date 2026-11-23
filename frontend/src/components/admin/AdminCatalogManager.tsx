"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  Image as ImageIcon,
  ImagePlus,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import type { IProject } from "@/types/project.types";
import type { IService } from "@/types/service.types";
import { useAdminAuth } from "./AdminAuthContext";
import { cn } from "@/utils/cn";
import { resolveProjectImageUrl } from "@/utils/projectImage";

type Kind = "products" | "services";
type VisibilityFilter = "ALL" | "PUBLISHED" | "DRAFT";
type ProductForm = {
  name: string;
  client: string;
  description: string;
  image_url: string;
  category: string;
  challenge: string;
  solution: string;
  technologies: string;
  results: string;
  featured: boolean;
  published: boolean;
};
type ServiceForm = { title: string; description: string; icon: string; published: boolean };
type DeleteTarget = { id: number; label: string };

const PRODUCT_API = `${API_BASE_URL}/api/v1/admin/projects`;
const SERVICE_API = `${API_BASE_URL}/api/v1/admin/services`;
const UPLOAD_API = `${API_BASE_URL}/api/v1/admin/uploads`;
const fieldClass = "mt-1.5 w-full rounded-xl border border-ink-300 bg-white px-3.5 py-3 text-base text-ink-950 shadow-sm outline-none transition placeholder:text-ink-500 focus:border-brand-600 focus:ring-2 focus:ring-brand-200";
const emptyProduct: ProductForm = {
  name: "", client: "", description: "", image_url: "", category: "Nông nghiệp & HTX",
  challenge: "", solution: "", technologies: "", results: "", featured: false, published: false,
};
const emptyService: ServiceForm = { title: "", description: "", icon: "globe", published: false };

async function readError(response: Response, upload = false) {
  try {
    const body = (await response.json()) as { message?: string; errors?: Record<string, string> };
    if (body.errors) return Object.values(body.errors).join(" · ");
    if (body.message && !(response.status >= 500 && body.message.startsWith("Đã có lỗi xảy ra"))) return body.message;
  } catch {
    // Use the short status fallback below.
  }
  if (response.status === 401) return "Phiên đăng nhập đã hết hạn.";
  if (response.status === 404 && upload) return "Không tìm thấy API tải ảnh. Hãy khởi động lại backend rồi thử lại.";
  if (response.status === 413) return upload ? "Ảnh vượt giới hạn máy chủ. Hãy chọn ảnh nhỏ hơn 8 MB." : "Dữ liệu gửi lên vượt giới hạn cho phép.";
  if (response.status === 415 && upload) return "Máy chủ không nhận định dạng này. Hãy dùng JPG, PNG, WebP hoặc GIF.";
  if (response.status >= 500) return upload ? "Máy chủ gặp lỗi khi xử lý ảnh. Kiểm tra log backend và quyền ghi thư mục uploads." : "Máy chủ gặp lỗi. Vui lòng thử lại.";
  return "Không thể lưu dữ liệu. Vui lòng thử lại.";
}

function productToForm(project: IProject): ProductForm {
  return {
    name: project.name,
    client: project.client,
    description: project.description,
    image_url: project.image_url ?? "",
    category: project.category || "Giải pháp số",
    challenge: project.challenge || "",
    solution: project.solution || "",
    technologies: project.technologies.join(", "),
    results: project.results.join("\n"),
    featured: project.featured,
    published: project.published,
  };
}

function serviceToForm(service: IService): ServiceForm {
  return { title: service.title, description: service.description, icon: service.icon, published: service.published };
}

function matchesVisibility(published: boolean, filter: VisibilityFilter) {
  return filter === "ALL" || (filter === "PUBLISHED" ? published : !published);
}

function Toggle({
  checked,
  onChange,
  label,
  description,
  enabledLabel,
  disabledLabel,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description: string;
  enabledLabel: string;
  disabledLabel: string;
}) {
  return (
    <label className={cn(
      "flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 shadow-sm transition",
      checked ? "border-emerald-300 bg-white" : "border-ink-200 bg-white/75 hover:border-ink-300"
    )}>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-0.5 size-5 shrink-0 accent-emerald-700" />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-base font-bold text-ink-900">{label}</span>
          <span className={cn(
            "rounded-full px-2.5 py-1 text-xs font-bold",
            checked ? "bg-emerald-100 text-emerald-900" : "bg-ink-100 text-ink-700"
          )}>{checked ? enabledLabel : disabledLabel}</span>
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-600">{description}</span>
      </span>
    </label>
  );
}

function VisibilityBadge({ published }: { published: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold", published ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200" : "bg-gray-100 text-gray-700 ring-1 ring-gray-200")}>
      {published ? <Eye className="size-3" aria-hidden="true" /> : <EyeOff className="size-3" aria-hidden="true" />}
      {published ? "Đang công khai" : "Bản nháp"}
    </span>
  );
}

export function AdminCatalogManager({ kind }: { kind: Kind }) {
  const { authorization, signOut } = useAdminAuth();
  const [products, setProducts] = useState<IProject[]>([]);
  const [services, setServices] = useState<IService[]>([]);
  const [productForm, setProductForm] = useState<ProductForm | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceForm | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState<VisibilityFilter>("ALL");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [uploadFeedback, setUploadFeedback] = useState<{ type: "error" | "success"; message: string } | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const isProducts = kind === "products";
  const api = isProducts ? PRODUCT_API : SERVICE_API;

  const load = useCallback(async () => {
    if (!authorization) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(api, { headers: { Authorization: authorization }, cache: "no-store" });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response));
      if (isProducts) setProducts(await response.json() as IProject[]);
      else setServices(await response.json() as IService[]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể kết nối backend.");
    } finally {
      setLoading(false);
    }
  }, [api, authorization, isProducts, signOut]);

  // Load the catalog as soon as this protected manager is mounted.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    if (!deleteTarget) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !deleting) setDeleteTarget(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [deleteTarget, deleting]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("vi");
    return products.filter((item) => {
      const searchable = `${item.name} ${item.client} ${item.category} ${item.description} ${item.challenge ?? ""} ${item.solution ?? ""} ${item.technologies.join(" ")}`.toLocaleLowerCase("vi");
      return matchesVisibility(item.published, visibilityFilter) && (!query || searchable.includes(query));
    });
  }, [products, search, visibilityFilter]);
  const filteredServices = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("vi");
    return services.filter((item) => {
      const searchable = `${item.title} ${item.description}`.toLocaleLowerCase("vi");
      return matchesVisibility(item.published, visibilityFilter) && (!query || searchable.includes(query));
    });
  }, [services, search, visibilityFilter]);

  const allCount = isProducts ? products.length : services.length;
  const publishedCount = isProducts ? products.filter((item) => item.published).length : services.filter((item) => item.published).length;
  const draftCount = allCount - publishedCount;
  const visibleCount = isProducts ? filteredProducts.length : filteredServices.length;

  const beginCreate = () => {
    setEditingId(null);
    setError("");
    setNotice("");
    setUploadFeedback(null);
    setVisibilityFilter("ALL");
    if (isProducts) setProductForm({ ...emptyProduct });
    else setServiceForm({ ...emptyService });
  };

  const cancel = () => { setProductForm(null); setServiceForm(null); setEditingId(null); setUploadFeedback(null); };

  const uploadImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file || !authorization || !productForm) return;
    if (file.size > 8 * 1024 * 1024) {
      setUploadFeedback({ type: "error", message: "Ảnh không được lớn hơn 8 MB." });
      return;
    }

    setUploading(true);
    setError("");
    setNotice("");
    setUploadFeedback(null);
    const data = new FormData();
    data.append("file", file);
    try {
      const response = await fetch(UPLOAD_API, {
        method: "POST",
        headers: { Authorization: authorization },
        body: data,
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response, true));
      const result = await response.json() as { path?: string };
      const uploadedPath = result.path?.trim();
      if (!uploadedPath?.startsWith("/uploads/")) throw new Error("Máy chủ chưa trả về đường dẫn ảnh hợp lệ.");
      setProductForm((current) => current ? { ...current, image_url: uploadedPath } : current);
      setUploadFeedback({ type: "success", message: "Ảnh đã tải lên. Nhấn “Lưu nội dung” để gắn ảnh vào sản phẩm." });
    } catch (requestError) {
      const message = requestError instanceof TypeError
        ? "Không kết nối được API tải ảnh. Kiểm tra NEXT_PUBLIC_API_BASE_URL, CORS và backend đang chạy."
        : requestError instanceof Error ? requestError.message : "Không thể tải ảnh lên.";
      setUploadFeedback({ type: "error", message });
    } finally {
      setUploading(false);
    }
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorization) return;
    setSaving(true);
    setError("");
    const body = isProducts && productForm ? {
      name: productForm.name.trim(),
      client: productForm.client.trim(),
      description: productForm.description.trim(),
      image_url: productForm.image_url.trim() || null,
      category: productForm.category.trim(),
      challenge: productForm.challenge.trim(),
      solution: productForm.solution.trim(),
      technologies: productForm.technologies.split(",").map((value) => value.trim()).filter(Boolean),
      results: productForm.results.split("\n").map((value) => value.trim()).filter(Boolean),
      featured: productForm.featured,
      published: productForm.published,
    } : serviceForm;
    try {
      const response = await fetch(editingId ? `${api}/${editingId}` : api, {
        method: editingId ? "PUT" : "POST",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response));
      setNotice(editingId ? "Đã cập nhật nội dung." : "Đã tạo nội dung mới.");
      cancel();
      await load();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể lưu dữ liệu.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!authorization || !deleteTarget) return;
    setDeleting(true);
    setError("");
    try {
      const response = await fetch(`${api}/${deleteTarget.id}`, { method: "DELETE", headers: { Authorization: authorization } });
      if (response.status === 401) { signOut(); return; }
      if (!response.ok) throw new Error(await readError(response));
      setNotice(`Đã xóa “${deleteTarget.label}”.`);
      setDeleteTarget(null);
      await load();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể xóa nội dung.");
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const editProduct = (item: IProject) => { setEditingId(item.id); setProductForm(productToForm(item)); setServiceForm(null); setError(""); setNotice(""); setUploadFeedback(null); };
  const editService = (item: IService) => { setEditingId(item.id); setServiceForm(serviceToForm(item)); setProductForm(null); setError(""); setNotice(""); setUploadFeedback(null); };
  const title = isProducts ? "Sản phẩm & Case study" : "Dịch vụ";

  return (
    <div className="py-3 sm:py-5">
      <header className="enter-up flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow"><Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />{editingId ? "Đang chỉnh sửa" : "Nội dung công khai"}</span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">{editingId ? `Chỉnh sửa ${isProducts ? "sản phẩm / case study" : "dịch vụ"}` : title}</h1>
          <p className="mt-1 text-sm text-ink-500">{editingId ? "Lưu thay đổi để cập nhật nội dung và trạng thái hiển thị." : isProducts ? "Quản lý sản phẩm, dự án tiêu biểu và nội dung case study." : "Cập nhật các lĩnh vực hoạt động đang hiển thị trên website."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {editingId ? (
            <button type="button" onClick={cancel} disabled={saving || uploading} className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-700 shadow-sm transition hover:border-brand-300 hover:text-brand-800 disabled:opacity-60"><ArrowLeft className="size-4" aria-hidden="true" />Quay lại danh mục</button>
          ) : <>
            <button type="button" disabled={loading} onClick={() => void load()} className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50 disabled:opacity-60"><RefreshCw className={cn("size-4", loading && "animate-spin")} aria-hidden="true" />Làm mới</button>
            <button type="button" onClick={beginCreate} className="btn-primary px-4 py-2.5 text-sm"><Plus className="size-4" aria-hidden="true" />{isProducts ? "Thêm sản phẩm" : "Thêm dịch vụ"}</button>
          </>}
        </div>
      </header>

      {error ? <p role="alert" className="enter-fade mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p> : notice && <p role="status" className="enter-fade mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{notice}</p>}

      {(productForm || serviceForm) && <form key={editingId ?? "new"} onSubmit={save} className="enter-up glass mt-6 overflow-hidden rounded-3xl border border-ink-300 bg-white p-5 shadow-glass sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div><span className="eyebrow">{editingId ? "Chỉnh sửa" : "Tạo mới"}</span><h2 className="mt-2 text-2xl font-extrabold text-brand-900">{editingId ? "Cập nhật nội dung" : isProducts ? "Tạo sản phẩm / case study" : "Tạo dịch vụ"}</h2><p className="mt-1 text-base leading-relaxed text-ink-600">{editingId ? "Trạng thái mới sẽ có hiệu lực sau khi lưu." : "Chọn trạng thái ở cuối biểu mẫu; bản nháp chưa xuất hiện trên website."}</p></div>
            <button type="button" onClick={cancel} disabled={saving || uploading} aria-label="Đóng biểu mẫu" className="grid size-9 place-items-center rounded-xl text-ink-400 transition hover:bg-white hover:text-ink-700 disabled:opacity-50"><X className="size-5" aria-hidden="true" /></button>
          </div>

          {isProducts && productForm ? <div className="mt-5 space-y-4">
            <fieldset className="rounded-2xl border border-brand-200 bg-brand-50/30 p-4 sm:p-5">
              <legend className="px-2 text-base font-extrabold text-brand-900">1. Thông tin sản phẩm / dự án</legend>
              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                <label className="block"><span className="text-base font-bold text-ink-800">Tên sản phẩm / dự án *</span><input required maxLength={200} value={productForm.name} onChange={(event) => setProductForm({ ...productForm, name: event.target.value })} className={fieldClass} /></label>
                <label className="block"><span className="text-base font-bold text-ink-800">Nhóm khách hàng *</span><input required maxLength={200} value={productForm.client} onChange={(event) => setProductForm({ ...productForm, client: event.target.value })} className={fieldClass} placeholder="Ví dụ: Hợp tác xã nông nghiệp" /></label>
                <label className="block"><span className="text-base font-bold text-ink-800">Lĩnh vực *</span><input required maxLength={120} value={productForm.category} onChange={(event) => setProductForm({ ...productForm, category: event.target.value })} className={fieldClass} placeholder="Ví dụ: Nông nghiệp & HTX" /></label>
                <div className="block rounded-xl border border-ink-200 bg-white p-4">
                  <span className="flex items-center gap-1.5 text-base font-bold text-ink-800"><ImagePlus className="size-4 text-brand-600" aria-hidden="true" />Ảnh sản phẩm / dự án</span>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <input ref={imageInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif" onChange={(event) => void uploadImage(event)} className="sr-only" aria-label="Chọn ảnh từ máy tính" />
                    <button type="button" disabled={uploading || saving} onClick={() => imageInputRef.current?.click()} className="inline-flex items-center gap-2 rounded-xl border border-brand-300 bg-white px-4 py-2.5 text-sm font-bold text-brand-900 shadow-sm transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 disabled:cursor-wait disabled:opacity-60">
                      {uploading ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Upload className="size-4" aria-hidden="true" />}
                      {uploading ? "Đang tải ảnh..." : productForm.image_url ? "Chọn ảnh khác" : "Tải ảnh từ máy"}
                    </button>
                    <span className="text-sm font-medium text-ink-600">JPG, PNG, WebP hoặc GIF · tối đa 8 MB</span>
                  </div>
                  {uploadFeedback && <p role={uploadFeedback.type === "error" ? "alert" : "status"} className={cn("mt-3 rounded-lg px-3 py-2.5 text-sm font-semibold leading-relaxed", uploadFeedback.type === "error" ? "border border-red-200 bg-red-50 text-red-800" : "border border-emerald-200 bg-emerald-50 text-emerald-800")}>{uploadFeedback.message}</p>}
                  {productForm.image_url ? (
                    <div className="relative mt-3 h-44 w-full overflow-hidden rounded-xl border border-ink-200 bg-ink-100">
                      <Image src={resolveProjectImageUrl(productForm.image_url)} alt={`Ảnh xem trước ${productForm.name || "sản phẩm"}`} fill unoptimized sizes="(max-width: 640px) 100vw, 576px" className="object-cover" />
                    </div>
                  ) : (
                    <div className="mt-3 flex h-36 w-full flex-col items-center justify-center rounded-xl border border-dashed border-ink-300 bg-ink-50 text-ink-600">
                      <ImageIcon className="size-6 text-ink-500" aria-hidden="true" />
                      <span className="mt-2 text-sm font-semibold">Chưa chọn ảnh</span>
                    </div>
                  )}
                </div>
                <label className="block md:col-span-2"><span className="text-base font-bold text-ink-800">Giới thiệu giải pháp *</span><textarea required rows={3} value={productForm.description} onChange={(event) => setProductForm({ ...productForm, description: event.target.value })} className={fieldClass} /></label>
              </div>
            </fieldset>

            <fieldset className="rounded-2xl border border-ink-200 bg-ink-50/70 p-4 sm:p-5">
              <legend className="px-2 text-base font-extrabold text-ink-800">2. Nội dung case study</legend>
              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                <label className="block"><span className="text-base font-bold text-ink-800">Bối cảnh / bài toán</span><textarea rows={4} value={productForm.challenge} onChange={(event) => setProductForm({ ...productForm, challenge: event.target.value })} className={fieldClass} placeholder="Để trống nếu chưa có nội dung được xác nhận." /></label>
                <label className="block"><span className="text-base font-bold text-ink-800">Cách giải quyết</span><textarea rows={4} value={productForm.solution} onChange={(event) => setProductForm({ ...productForm, solution: event.target.value })} className={fieldClass} placeholder="Mô tả cách giải quyết đã thống nhất hoặc triển khai." /></label>
                <label className="block"><span className="text-base font-bold text-ink-800">Công nghệ (phân cách bằng dấu phẩy)</span><input value={productForm.technologies} onChange={(event) => setProductForm({ ...productForm, technologies: event.target.value })} className={fieldClass} placeholder="Next.js, Spring Boot, PostgreSQL" /></label>
                <label className="block"><span className="text-base font-bold text-ink-800">Phạm vi / kết quả đã xác nhận (mỗi dòng một ý)</span><textarea rows={4} value={productForm.results} onChange={(event) => setProductForm({ ...productForm, results: event.target.value })} className={fieldClass} placeholder="Chỉ ghi kết quả đo lường nếu có dữ liệu xác nhận." /></label>
              </div>
            </fieldset>

            <fieldset className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 sm:p-5">
              <legend className="px-2 text-base font-extrabold text-emerald-900">3. Trạng thái hiển thị</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <Toggle checked={productForm.featured} onChange={(value) => setProductForm({ ...productForm, featured: value })} label="Ưu tiên trang chủ" description="Đưa sản phẩm vào nhóm ưu tiên trên trang chủ. Cần bật công khai để khách truy cập nhìn thấy." enabledLabel="Được ưu tiên" disabledLabel="Không ưu tiên" />
                <Toggle checked={productForm.published} onChange={(value) => setProductForm({ ...productForm, published: value })} label="Đăng công khai" description="Cho phép khách truy cập xem sản phẩm trong danh mục Sản phẩm & Giải pháp." enabledLabel="Đang công khai" disabledLabel="Bản nháp" />
              </div>
              <p role="status" className="mt-3 rounded-xl border border-emerald-200 bg-white/80 px-4 py-3 text-sm font-medium leading-relaxed text-emerald-950">
                {productForm.published
                  ? productForm.featured
                    ? "Sau khi lưu, sản phẩm sẽ được đăng công khai và ưu tiên hiển thị trên trang chủ."
                    : "Sau khi lưu, sản phẩm sẽ được công khai trong danh mục nhưng không được ưu tiên trên trang chủ."
                  : productForm.featured
                    ? "Sản phẩm vẫn là bản nháp. Ưu tiên trang chủ chỉ có hiệu lực sau khi bật Đăng công khai."
                    : "Sản phẩm đang là bản nháp và chưa xuất hiện trên website."}
              </p>
            </fieldset>
          </div> : serviceForm && <div className="mt-5 space-y-4">
            <fieldset className="rounded-2xl border border-brand-200 bg-brand-50/30 p-4 sm:p-5">
              <legend className="px-2 text-base font-extrabold text-brand-900">1. Thông tin dịch vụ</legend>
              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                <label className="block"><span className="text-base font-bold text-ink-800">Tên dịch vụ *</span><input required maxLength={150} value={serviceForm.title} onChange={(event) => setServiceForm({ ...serviceForm, title: event.target.value })} className={fieldClass} /></label>
                <label className="block"><span className="text-base font-bold text-ink-800">Icon *</span><select required value={serviceForm.icon} onChange={(event) => setServiceForm({ ...serviceForm, icon: event.target.value })} className={fieldClass}><option value="globe">Globe — Phần mềm</option><option value="smartphone">Smartphone — Kinh doanh</option><option value="brain">Brain — AI</option><option value="cloud">Cloud — Tích hợp</option><option value="palette">Palette — Đào tạo</option><option value="shield">Shield — Hạ tầng</option></select></label>
                <label className="block md:col-span-2"><span className="text-base font-bold text-ink-800">Mô tả dịch vụ *</span><textarea required rows={4} value={serviceForm.description} onChange={(event) => setServiceForm({ ...serviceForm, description: event.target.value })} className={fieldClass} /></label>
              </div>
            </fieldset>
            <fieldset className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 sm:p-5">
              <legend className="px-2 text-base font-extrabold text-emerald-900">2. Trạng thái hiển thị</legend>
              <Toggle checked={serviceForm.published} onChange={(value) => setServiceForm({ ...serviceForm, published: value })} label="Đăng công khai" description="Hiển thị dịch vụ trên khu vực Dịch vụ của website. Tắt để giữ nội dung trong trang quản trị." enabledLabel="Đang công khai" disabledLabel="Bản nháp" />
              <p role="status" className="mt-3 rounded-xl border border-emerald-200 bg-white/80 px-4 py-3 text-sm font-medium leading-relaxed text-emerald-950">
                {serviceForm.published ? "Sau khi lưu, dịch vụ sẽ xuất hiện trên website công khai." : "Dịch vụ đang là bản nháp và chưa xuất hiện trên website."}
              </p>
            </fieldset>
          </div>}

          <div className="mt-5 flex flex-wrap justify-end gap-3 border-t border-white/80 pt-4"><button type="button" onClick={cancel} disabled={saving || uploading} className="rounded-xl border border-white/80 bg-white/60 px-4 py-2.5 text-sm font-semibold text-ink-600 transition hover:bg-white disabled:opacity-50">Hủy</button><button type="submit" disabled={saving || uploading} className="btn-primary px-4 py-2.5 text-sm disabled:cursor-wait disabled:opacity-60">{saving ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}{saving ? "Đang lưu..." : "Lưu nội dung"}</button></div>
      </form>}

      {!editingId && <>
      <section className="glass mt-6 rounded-2xl border border-white/70 bg-white/65 p-4 shadow-glass sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <label className="block"><span className="mb-1.5 block text-base font-bold text-ink-800">Tìm trong danh mục</span><span className="relative block"><Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={isProducts ? "Tên, nhóm khách hàng, lĩnh vực, công nghệ..." : "Tên hoặc mô tả dịch vụ..."} className={cn(fieldClass, "pl-10")} /></span></label>
          <div className="flex flex-wrap gap-2" aria-label="Lọc trạng thái công khai">
            {([
              ["ALL", `Tất cả · ${allCount}`],
              ["PUBLISHED", `Đang công khai · ${publishedCount}`],
              ["DRAFT", `Bản nháp · ${draftCount}`],
            ] as [VisibilityFilter, string][]).map(([value, label]) => <button key={value} type="button" aria-pressed={visibilityFilter === value} onClick={() => setVisibilityFilter(value)} className={cn("rounded-full px-3 py-2.5 text-sm font-semibold transition", visibilityFilter === value ? "bg-brand-700 text-white shadow-sm" : "bg-white text-ink-700 hover:bg-brand-50 hover:text-brand-900")}>{label}</button>)}
          </div>
        </div>
      </section>

      <section className="mt-5">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-extrabold text-ink-900">Danh mục {isProducts ? "sản phẩm" : "dịch vụ"}</h2><span className="text-sm font-medium text-ink-600">{loading ? "Đang tải…" : `${visibleCount} nội dung`}</span></div>
        {loading ? <div className="grid gap-3" aria-label="Đang tải danh mục"><div className="h-28 rounded-2xl border border-white bg-white/60" /><div className="h-28 rounded-2xl border border-white bg-white/60" /><div className="h-28 rounded-2xl border border-white bg-white/60" /></div>
          : visibleCount === 0 ? <div className="glass rounded-3xl border border-white/70 bg-white/60 px-6 py-14 text-center shadow-glass"><span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand-100 text-brand-700"><Search className="size-5" aria-hidden="true" /></span><h3 className="mt-3 text-base font-bold text-ink-800">{allCount === 0 ? `Chưa có ${isProducts ? "sản phẩm" : "dịch vụ"}` : "Không tìm thấy nội dung phù hợp"}</h3><p className="mt-1 text-sm text-ink-500">{allCount === 0 ? "Thêm nội dung đầu tiên để hiển thị trên website." : "Thử từ khóa khác hoặc đổi bộ lọc trạng thái."}</p></div>
          : <div className="grid gap-3">
              {isProducts ? filteredProducts.map((item) => <article key={`project-${item.id}`} className="enter-up glass flex flex-wrap items-start gap-4 rounded-2xl border border-ink-200 bg-white p-4 shadow-glass transition-colors duration-200 hover:border-brand-200 sm:p-5">
                <div className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand-50 text-brand-300">
                  {item.image_url ? <Image src={resolveProjectImageUrl(item.image_url)} alt="" fill unoptimized sizes="80px" className="object-cover" /> : <ImageIcon className="size-6" aria-hidden="true" />}
                </div>
                <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="text-base font-bold text-ink-950">{item.name}</h3><span className="rounded-full bg-ink-100 px-3 py-1 text-sm font-semibold text-ink-700">{item.category}</span>{item.featured && <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800 ring-1 ring-amber-100"><Sparkles className="mr-1 inline size-3" aria-hidden="true" />Ưu tiên trang chủ</span>}</div><p className="mt-1 text-sm text-ink-600">{item.client}</p><p className="mt-2 line-clamp-3 text-base leading-relaxed text-ink-700">{item.description}</p><p className="mt-2 text-sm font-semibold text-ink-600">{item.challenge || item.solution ? "Đã có nội dung case study" : "Có thể bổ sung bối cảnh và cách giải quyết"}</p></div>
                <div className="flex w-full flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-3 sm:w-auto sm:flex-col sm:items-end sm:border-0 sm:pt-0"><VisibilityBadge published={item.published} /><div className="flex flex-wrap items-center gap-2">{item.published && <Link href={`/portfolio/${item.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Xem ${item.name} trên website`} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 text-sm font-semibold text-ink-700 transition hover:bg-ink-50"><ArrowUpRight className="size-4" aria-hidden="true" />Xem</Link>}<button type="button" onClick={() => editProduct(item)} aria-label={`Sửa ${item.name}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-brand-200 px-2.5 text-sm font-bold text-brand-800 transition hover:bg-brand-50"><Pencil className="size-4" aria-hidden="true" />Sửa</button><button type="button" onClick={() => setDeleteTarget({ id: item.id, label: item.name })} aria-label={`Xóa ${item.name}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 px-2.5 text-sm font-bold text-red-700 transition hover:bg-red-50"><Trash2 className="size-4" aria-hidden="true" />Xóa</button></div></div>
              </article>) : filteredServices.map((item) => <article key={`service-${item.id}`} className="enter-up glass flex flex-wrap items-start gap-4 rounded-2xl border border-ink-200 bg-white p-4 shadow-glass transition-colors duration-200 hover:border-brand-200 sm:p-5">
                <div className="min-w-0 flex-1"><h3 className="text-base font-bold text-ink-950">{item.title}</h3><p className="mt-1 line-clamp-3 text-base leading-relaxed text-ink-700">{item.description}</p><p className="mt-2 text-sm text-ink-600">Biểu tượng: {item.icon}</p></div>
                <div className="flex w-full flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-3 sm:w-auto sm:flex-col sm:items-end sm:border-0 sm:pt-0"><VisibilityBadge published={item.published} /><div className="flex flex-wrap items-center gap-2">{item.published && <Link href="/#services" target="_blank" rel="noopener noreferrer" aria-label={`Xem ${item.title} trên website`} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 text-sm font-semibold text-ink-700 transition hover:bg-ink-50"><ArrowUpRight className="size-4" aria-hidden="true" />Xem</Link>}<button type="button" onClick={() => editService(item)} aria-label={`Sửa ${item.title}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-brand-200 px-2.5 text-sm font-bold text-brand-800 transition hover:bg-brand-50"><Pencil className="size-4" aria-hidden="true" />Sửa</button><button type="button" onClick={() => setDeleteTarget({ id: item.id, label: item.title })} aria-label={`Xóa ${item.title}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 px-2.5 text-sm font-bold text-red-700 transition hover:bg-red-50"><Trash2 className="size-4" aria-hidden="true" />Xóa</button></div></div>
              </article>)}
          </div>}
      </section>
      </>}

      {deleteTarget && <div className="enter-fade fixed inset-0 z-[80] grid place-items-center bg-ink-950/35 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !deleting) setDeleteTarget(null); }}>
          <section role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-description" className="enter-up glass w-full max-w-md rounded-3xl border border-ink-200 bg-white p-6 shadow-2xl sm:p-7">
            <span className="grid size-12 place-items-center rounded-2xl bg-red-50 text-red-600"><AlertTriangle className="size-5" aria-hidden="true" /></span>
            <h2 id="delete-title" className="mt-4 text-lg font-bold text-ink-950">Xóa nội dung này?</h2>
            <p id="delete-description" className="mt-2 text-sm leading-relaxed text-ink-600">Bạn sắp xóa <strong>{deleteTarget.label}</strong>. Thao tác này không thể hoàn tác.</p>
            <div className="mt-6 flex justify-end gap-3"><button type="button" disabled={deleting} onClick={() => setDeleteTarget(null)} className="rounded-xl border border-gray-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-ink-600 hover:bg-white disabled:opacity-50">Hủy</button><button type="button" disabled={deleting} onClick={() => void confirmDelete()} className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-red-600/20 transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-60">{deleting ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Trash2 className="size-4" aria-hidden="true" />}{deleting ? "Đang xóa..." : "Xóa nội dung"}</button></div>
          </section>
      </div>}
    </div>
  );
}
