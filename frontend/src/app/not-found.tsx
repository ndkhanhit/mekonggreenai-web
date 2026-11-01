import Link from "next/link";
import { ArrowLeft, Compass, Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[75vh] items-center justify-center px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-3xl border border-white/60 bg-white/75 p-8 text-center shadow-glass backdrop-blur-xl sm:p-12">
        <div className="mx-auto inline-flex size-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-600 shadow-sm">
          <Compass className="size-8" aria-hidden="true" />
        </div>

        <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-brand-600">
          Lỗi 404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
          Không tìm thấy trang
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">
          Trang hoặc dự án bạn đang tìm kiếm không tồn tại, đã được di chuyển hoặc đường dẫn không chính xác.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            <Home className="size-4" aria-hidden="true" />
            <span>Về trang chủ</span>
          </Link>
          <Link href="/portfolio" className="btn-ghost">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Xem danh sách dự án</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

