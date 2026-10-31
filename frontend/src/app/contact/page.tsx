import type { Metadata } from "next";
import {
  Globe2,
  MapPin,
  MessageCircle,
  MonitorCog,
  Phone,
  Cpu,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm/ContactForm";
import { ScrollReveal } from "@/components/layout/ScrollReveal";

export const metadata: Metadata = {
  title: "Liên hệ & Báo giá giải pháp phần mềm",
  description:
    "Liên hệ Mekong Green AI tại 183 Hà Huy Tập, Long Xuyên, An Giang qua Zalo 0858 300 789 để trao đổi về website, phần mềm quản lý, chuyển đổi số và AI.",
};

const TRUST_POINTS = [
  {
    icon: MonitorCog,
    title: "Website và phần mềm quản lý",
    desc: "Thiết kế website chuyên nghiệp và xây dựng phần mềm quản lý nghiệp vụ theo yêu cầu.",
  },
  {
    icon: UsersRound,
    title: "Doanh nghiệp và hợp tác xã",
    desc: "Tư vấn lộ trình chuyển đổi số phù hợp với mục tiêu và nhu cầu thực tế.",
  },
  {
    icon: Cpu,
    title: "Nghiên cứu và ứng dụng AI",
    desc: "Phát triển và ứng dụng trí tuệ nhân tạo vào các bài toán công nghệ thực tiễn.",
  },
];

export default function ContactPage() {
  return (
    <div className="relative pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="mx-auto max-w-3xl text-center">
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
        </ScrollReveal>

        {/* Form and Contact Info Grid */}
        <ScrollReveal delay={0.08} className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1.3fr] lg:items-start">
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
                    <div className="font-semibold text-ink-900">Địa chỉ</div>
                    <div className="text-ink-600">183 Hà Huy Tập, Long Xuyên, An Giang</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/80 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Phone className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Điện thoại</div>
                    <a href="tel:+84858300789" className="text-brand-700 hover:underline">
                      0858 300 789
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-brand-200 bg-brand-50/80 p-4 shadow-sm transition hover:bg-brand-100">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-brand-700">
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Zalo</div>
                    <a href="https://zalo.me/0858300789" target="_blank" rel="noreferrer" className="text-brand-700 hover:underline">
                      Nhắn tin đến 0858 300 789
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white/80 p-4 shadow-sm">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <Globe2 className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900">Website</div>
                    <a href="https://www.megatechaiag.com" target="_blank" rel="noreferrer" className="text-brand-700 hover:underline">
                      www.megatechaiag.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust points */}
            <div className="rounded-3xl border border-white/60 bg-white/50 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
              <h3 className="text-base font-bold text-ink-950">Lĩnh vực đồng hành</h3>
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
        </ScrollReveal>
      </div>
    </div>
  );
}
