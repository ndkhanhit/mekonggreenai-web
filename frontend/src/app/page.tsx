import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Landmark,
  Layers,
  Sparkles,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { ServiceSection } from "@/components/ServiceSection/ServiceSection";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { API_BASE_URL } from "@/services/api/httpClient";
import type { IProject } from "@/types/project.types";

const TARGET_SECTORS = [
  {
    icon: Building2,
    title: "Doanh nghiệp nhỏ & Cơ sở sản xuất",
    desc: "Số hóa quản trị, bán hàng, kho, thu chi, công nợ, hợp đồng và chăm sóc khách hàng trên một nền tảng tập trung.",
  },
  {
    icon: Sprout,
    title: "Hợp tác xã & Kinh tế hợp tác",
    desc: "Quản lý thành viên, mùa vụ trồng trọt, đàn vật nuôi, dịch vụ nông nghiệp, nhật ký điện tử, truy xuất QR và tiêu thụ sản phẩm.",
  },
  {
    icon: GraduationCap,
    title: "Cơ quan, Đơn vị & Cơ sở giáo dục",
    desc: "Xây dựng cơ sở dữ liệu, ứng dụng nghiệp vụ, cổng thông tin, chương trình đào tạo kỹ năng số và trợ lý tra cứu tài liệu AI.",
  },
  {
    icon: Landmark,
    title: "Nông nghiệp, Du lịch & Y tế",
    desc: "Triển khai các giải pháp chuyên ngành có khảo sát thực tế, dữ liệu thử nghiệm và đánh giá hiệu quả phù hợp với điều kiện vận hành địa phương.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Khảo sát",
    desc: "Làm rõ quy trình nghiệp vụ, vấn đề, người dùng, dữ liệu và hạ tầng hiện có.",
    output: "Biên bản khảo sát & danh mục yêu cầu",
  },
  {
    step: "02",
    title: "Thống nhất giải pháp",
    desc: "Xác định chức năng, phạm vi, cấu hình, tiến độ và trách nhiệm phối hợp.",
    output: "Đề xuất kỹ thuật & tiêu chí nghiệm thu",
  },
  {
    step: "03",
    title: "Thiết kế",
    desc: "Thiết kế giao diện, cơ sở dữ liệu, ma trận phân quyền và phương án tích hợp.",
    output: "Mẫu giao diện & tài liệu thiết kế",
  },
  {
    step: "04",
    title: "Phát triển",
    desc: "Xây dựng chức năng, quản lý mã nguồn và kiểm tra chất lượng theo từng phân hệ.",
    output: "Phiên bản chạy thử & danh mục chức năng",
  },
  {
    step: "05",
    title: "Kiểm thử",
    desc: "Kiểm thử nội bộ và kiểm thử chấp nhận (UAT) cùng người sử dụng thực tế.",
    output: "Kịch bản, kết quả kiểm thử & xử lý lỗi",
  },
  {
    step: "06",
    title: "Bàn giao & Đào tạo",
    desc: "Cài đặt, chuyển đổi dữ liệu, hướng dẫn vận hành và nghiệm thu bàn giao.",
    output: "Sản phẩm, tài liệu & biên bản bàn giao",
  },
  {
    step: "07",
    title: "Hỗ trợ & Đồng hành",
    desc: "Theo dõi vận hành, tiếp nhận xử lý sự cố, bảo trì định kỳ và nâng cấp mở rộng.",
    output: "Phiếu hỗ trợ, nhật ký & bản cập nhật",
  },
];

async function getProjects(): Promise<IProject[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/projects`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data: IProject[] = await res.json();
    return data.slice(0, 6);
  } catch {
    return [];
  }
}

async function getServiceCount(): Promise<number> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/services`, { next: { revalidate: 60 } });
    if (!res.ok) return 0;
    const services: unknown[] = await res.json();
    return services.length;
  } catch {
    return 0;
  }
}

export default async function HomePage() {
  const [projects, serviceCount] = await Promise.all([getProjects(), getServiceCount()]);
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 6);
  const homepageProjects = featuredProjects;
  const metrics = [
    { value: String(serviceCount).padStart(2, "0"), label: "Lĩnh vực dịch vụ cốt lõi" },
    { value: String(projects.length).padStart(2, "0"), label: "Sản phẩm & giải pháp MGA" },
    { value: "07", label: "Bước quy trình triển khai" },
    { value: "33", label: "Ngành nghề đăng ký" },
  ];

  return (
    <div className="relative pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-10 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/75 px-4 py-1.5 text-xs font-bold text-brand-700 shadow-sm backdrop-blur-md">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            <span>CÔNG TY TNHH CÔNG NGHỆ MEKONG GREEN AI (MEGATECH AI)</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink-950 sm:text-6xl lg:text-7xl">
            Công nghệ xanh vì một{" "}
            <span className="text-gradient">tương lai bền vững</span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            Phần mềm &bull; Trí tuệ nhân tạo &bull; Chuyển đổi số &bull; Nghiên cứu và Chuyển giao
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-ink-500 sm:text-lg">
            Đặt trụ sở tại phường Long Xuyên, tỉnh An Giang, <strong>MEGATECH AI</strong> định hướng phát triển phần mềm, ứng dụng trí tuệ nhân tạo và cung cấp giải pháp chuyển đổi số gắn với nhu cầu quản trị, sản xuất và cung cấp dịch vụ thực tế của doanh nghiệp, hợp tác xã và tổ chức.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
              <span>Gửi yêu cầu khảo sát & tư vấn</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/portfolio" className="btn-ghost text-base px-8 py-3.5">
              <span>Khám phá {projects.length} giải pháp MGA</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Metrics bar */}
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/60 bg-white/65 p-6 shadow-glass backdrop-blur-xl sm:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="text-2xl font-extrabold text-ink-950 sm:text-4xl text-gradient">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium text-ink-500 sm:text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UC-2.1.1.10: ServiceSection (6 Lĩnh vực hoạt động và dịch vụ từ Mục IV) */}
      <ServiceSection />

      {/* Khách hàng và lĩnh vực phục vụ (Mục I.1) */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/60 bg-gradient-to-br from-white/85 via-white/60 to-brand-50/40 p-8 shadow-glass backdrop-blur-xl sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mb-3">Khách hàng & Lĩnh vực phục vụ</span>
            <h2 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
              Giải pháp thiết kế sát với quy mô và khả năng vận hành
            </h2>
            <p className="mt-2 text-sm text-ink-500">
              MEGATECH AI bắt đầu từ yêu cầu sử dụng và dữ liệu thực tế, chia giai đoạn hợp lý để đơn vị sử dụng sớm các chức năng ưu tiên và mở rộng khi có nhu cầu.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.title}
                  className="rounded-2xl border border-gray-100 bg-white/75 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink-900">{sector.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-500">{sector.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products & Solutions Section (Mục V) */}
      {homepageProjects.length > 0 && <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow mb-3">
              <TrendingUp className="size-3.5 text-brand-500" aria-hidden="true" />
              Hệ sinh thái MGA
            </span>
            <h2 className="section-title">Sản phẩm & Giải pháp chiến lược</h2>
            <p className="section-subtitle">
              Danh mục các giải pháp trọng tâm phục vụ quản trị doanh nghiệp nhỏ, hợp tác xã, nông nghiệp công nghệ cao, truy xuất nguồn gốc, du lịch và y tế.
            </p>
          </div>
          <Link href="/portfolio" className="btn-ghost group">
            <span>Xem toàn bộ {projects.length} giải pháp</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homepageProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} priority={idx === 0} />
          ))}
        </div>
      </section>}

      {/* Quy trình phát triển và triển khai 7 giai đoạn (Mục IX) */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-3">
            <Layers className="size-3.5 text-brand-500" aria-hidden="true" />
            Quy trình chuẩn hóa
          </span>
          <h2 className="section-title">Quy trình phát triển & triển khai 7 giai đoạn</h2>
          <p className="section-subtitle mx-auto">
            Với từng hợp đồng, MEGATECH AI và khách hàng thống nhất phạm vi, đầu ra, người phụ trách, mốc kiểm tra và tiêu chí nghiệm thu rõ ràng trước khi thực hiện.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-white/60 bg-white/70 p-6 shadow-glass backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/90"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-600 text-xs font-extrabold text-white">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                    Giai đoạn {Number(item.step)}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-ink-950">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-500">{item.desc}</p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 border-t border-gray-100 pt-3 text-[11px] font-semibold text-ink-700">
                <CheckCircle2 className="size-3.5 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{item.output}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pt-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-ink-950 via-ink-900 to-brand-950 px-6 py-14 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-12 size-64 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Đồng hành chuyển đổi số cùng MEGATECH AI
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-300 sm:text-base">
              Chúng tôi lắng nghe, khảo sát kỹ hiện trạng dữ liệu và đề xuất lộ trình triển khai phù hợp nhất với quy mô, ngân sách và điều kiện vận hành của đơn vị bạn.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
                Liên hệ khảo sát & tư vấn
              </Link>
              <Link
                href="/about"
                className="btn inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Xem Hồ sơ năng lực công ty
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
