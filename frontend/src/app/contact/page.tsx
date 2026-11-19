import type { Metadata } from "next";
import {
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  Phone,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm/ContactForm";

export const metadata: Metadata = {
  title: "Liên hệ & Hợp tác chuyển đổi số",
  description:
    "Liên hệ Công ty TNHH Công nghệ Mekong Green AI (MEGATECH AI) tại 183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang. Điện thoại: 0367.533.230 / 0858.300.789.",
};

const COMMITMENTS = [
  "Lắng nghe, khảo sát và làm rõ nhu cầu trước khi đề xuất giải pháp.",
  "Thống nhất phạm vi, đầu ra, tiến độ, trách nhiệm và tiêu chí nghiệm thu bằng văn bản.",
  "Thông tin kịp thời về tiến độ, rủi ro và các thay đổi ảnh hưởng đến dự án.",
  "Bảo vệ thông tin khách hàng trong phạm vi công việc và thỏa thuận đã ký.",
  "Bàn giao tài liệu, hướng dẫn sử dụng và hỗ trợ theo nội dung hợp đồng.",
  "Tiếp nhận phản hồi để hoàn thiện sản phẩm và duy trì quan hệ hợp tác.",
];

export default function ContactPage() {
  return (
    <div className="relative pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-3">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            Mục XIV — Cam kết & Thông tin liên hệ
          </span>
          <h1 className="section-title">
            Liên hệ khảo sát & Tư vấn giải pháp
          </h1>
          <p className="section-subtitle mx-auto">
            Chia sẻ bài toán quản trị, sản xuất hoặc chuyển đổi số của đơn vị bạn. Đội ngũ <strong>MEGATECH AI</strong> sẽ khảo sát yêu cầu thực tế và thống nhất phương án triển khai phù hợp.
          </p>
        </div>

        {/* Form and Contact Info Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_1.25fr] lg:items-start">
          {/* Left Column: Direct Info & Commitments */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/60 bg-white/75 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
              <h2 className="text-xl font-bold text-ink-950">
                Thông tin doanh nghiệp
              </h2>
              <p className="mt-1.5 text-xs font-semibold text-brand-700">
                CÔNG TY TNHH CÔNG NGHỆ MEKONG GREEN AI (MEGATECH AI)
              </p>

              <div className="mt-6 space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/85 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Building2 className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Mã số doanh nghiệp & Pháp lý</div>
                    <div className="text-ink-600">
                      MSDN: <strong>1602238040</strong> &bull; Đăng ký lần đầu: 28/10/2026
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/85 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <UserCheck className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Đại diện pháp luật & Quản trị</div>
                    <div className="text-ink-600">
                      Giám đốc: <strong>Bà Nguyễn Thị Ngọc Bích</strong> &bull; Chủ tịch HĐTV: <strong>Ông Đoàn Quân Bảo</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/85 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <MapPin className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Trụ sở chính</div>
                    <div className="text-ink-600">
                      183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang, Việt Nam
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/85 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Phone className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Điện thoại liên hệ</div>
                    <div className="text-ink-600">
                      Điện thoại đăng ký:{" "}
                      <a href="tel:0367533230" className="font-semibold text-brand-600 hover:underline">
                        0367.533.230
                      </a>{" "}
                      &bull; Hotline giới thiệu:{" "}
                      <a href="tel:0858300789" className="font-semibold text-brand-600 hover:underline">
                        0858.300.789
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/85 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Globe className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Website & Email</div>
                    <div className="text-ink-600">
                      <a
                        href="https://www.megatechaiag.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-600 hover:underline"
                      >
                        www.megatechaiag.com
                      </a>{" "}
                      &bull;{" "}
                      <a href="mailto:contact@megatechaiag.com" className="text-brand-600 hover:underline">
                        contact@megatechaiag.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Cam kết đồng hành (Mục XIV.1) */}
            <div className="rounded-3xl border border-white/60 bg-white/60 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
              <h3 className="text-base font-bold text-ink-950">
                Cam kết đồng hành cùng khách hàng
              </h3>
              <ul className="mt-4 space-y-3">
                {COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-600 sm:text-sm">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: ContactForm (UC-4.1.1.9) */}
          <div className="min-w-0">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
