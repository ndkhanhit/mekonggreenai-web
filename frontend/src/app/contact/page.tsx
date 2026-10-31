import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm/ContactForm";

export const metadata: Metadata = {
  title: "Liên hệ & Báo giá giải pháp phần mềm",
  description:
    "Gửi yêu cầu tư vấn phát triển phần mềm, ứng dụng di động hoặc giải pháp AI. Mekong Green AI cam kết phản hồi và tư vấn kỹ thuật trong vòng 24 giờ.",
};

const TRUST_POINTS = [
  {
    icon: Zap,
    title: "Phản hồi nhanh trong 24h",
    desc: "Đội ngũ kỹ sư sẽ nghiên cứu yêu cầu và sắp xếp buổi trao đổi kỹ thuật sơ bộ ngay trong ngày.",
  },
  {
    icon: ShieldCheck,
    title: "Cam kết bảo mật & NDA",
    desc: "Chúng tôi sẵn sàng ký thỏa thuận bảo mật thông tin trước khi tiếp nhận tài liệu chi tiết của bạn.",
  },
  {
    icon: Sparkles,
    title: "Tư vấn kiến trúc miễn phí",
    desc: "Gợi ý stack công nghệ, mô hình triển khai và ước lượng ngân sách tối ưu mà không phát sinh chi phí.",
  },
];

export default function ContactPage() {
  return (
    <div className="relative pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-3">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            Khởi đầu cùng chúng tôi
          </span>
          <h1 className="section-title">
            Liên hệ & Nhận tư vấn giải pháp
          </h1>
          <p className="section-subtitle mx-auto">
            Hãy chia sẻ về dự án hoặc bài toán bạn đang tìm kiếm lời giải. Đội ngũ chuyên gia Mekong Green AI luôn sẵn sàng lắng nghe và đồng hành.
          </p>
        </div>

        {/* Form and Contact Info Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1.3fr] lg:items-start">
          {/* Left Column: Direct Info & Trust points */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/60 bg-white/70 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
              <h2 className="text-xl font-bold text-ink-950">Thông tin văn phòng</h2>
              <p className="mt-2 text-xs text-ink-500">
                Bạn có thể liên hệ trực tiếp qua các kênh sau hoặc để lại thông tin tại biểu mẫu.
              </p>

              <div className="mt-6 space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/80 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <MapPin className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Trụ sở chính</div>
                    <div className="text-ink-600">Đường 30/4, Quận Ninh Kiều, TP. Cần Thơ, Việt Nam</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/80 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Mail className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Email tư vấn</div>
                    <a href="mailto:hello@mekonggreen.ai" className="text-brand-600 hover:underline">
                      hello@mekonggreen.ai
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/80 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Phone className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Đường dây nóng</div>
                    <a href="tel:+842923888999" className="text-brand-600 hover:underline">
                      0292 3888 999
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/80 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Clock className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Giờ làm việc</div>
                    <div className="text-ink-600">Thứ Hai - Thứ Sáu: 08:00 - 17:30</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust points */}
            <div className="rounded-3xl border border-white/60 bg-white/50 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
              <h3 className="text-base font-bold text-ink-950">Cam kết dịch vụ</h3>
              <div className="mt-4 space-y-4">
                {TRUST_POINTS.map((pt) => {
                  const Icon = pt.icon;
                  return (
                    <div key={pt.title} className="flex gap-3">
                      <Icon className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
                      <div>
                        <h4 className="text-xs font-bold text-ink-900">{pt.title}</h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-500">{pt.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: ContactForm (UC-4.1.1.9) */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
