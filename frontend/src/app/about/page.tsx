import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  Handshake,
  Layers,
  Lightbulb,
  Microscope,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Hồ sơ năng lực & Về chúng tôi",
  description:
    "Hồ sơ năng lực Công ty TNHH Công nghệ Mekong Green AI (MEGATECH AI) — Mã số doanh nghiệp 1602238040, trụ sở tại 183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang.",
};

const COMPANY_LEGAL_INFO = [
  { label: "Tên tiếng Việt", value: "CÔNG TY TNHH CÔNG NGHỆ MEKONG GREEN AI" },
  { label: "Tên tiếng Anh", value: "MEKONG GREEN AI TECHNOLOGY COMPANY LIMITED" },
  { label: "Tên viết tắt", value: "MEGATECH AI" },
  { label: "Loại hình doanh nghiệp", value: "Công ty trách nhiệm hữu hạn hai thành viên trở lên" },
  { label: "Mã số doanh nghiệp", value: "1602238040" },
  { label: "Đăng ký lần đầu", value: "28/10/2026" },
  { label: "Vốn điều lệ", value: "1.000.000.000 đồng (Một tỷ đồng)" },
  { label: "Số thành viên góp vốn", value: "06 thành viên" },
  { label: "Trụ sở chính", value: "183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang, Việt Nam" },
  { label: "Đại diện theo pháp luật", value: "Bà Nguyễn Thị Ngọc Bích – Giám đốc" },
  { label: "Chủ tịch Hội đồng thành viên", value: "Ông Đoàn Quân Bảo (theo Điều lệ công ty)" },
  { label: "Cơ quan cấp đăng ký", value: "Phòng Doanh nghiệp – Hợp tác đầu tư, Sở Tài chính tỉnh An Giang" },
  { label: "Cơ quan quản lý thuế", value: "Thuế cơ sở 7 tỉnh An Giang" },
  { label: "Điện thoại liên hệ", value: "0367.533.230 / 0858.300.789" },
  { label: "Website", value: "www.megatechaiag.com" },
  { label: "Ngành nghề chính", value: "Mã 6211 — Lập trình máy tính (cùng danh mục 33 ngành nghề đăng ký)" },
];

const CORE_VALUES = [
  {
    icon: Target,
    title: "Lấy nhu cầu sử dụng làm trọng tâm",
    description:
      "Khảo sát kỹ quy trình thực tế, làm rõ yêu cầu của người dùng và xác định lợi ích cần đạt trước khi thiết kế, phát triển giải pháp.",
  },
  {
    icon: FileCheck2,
    title: "Chất lượng có thể kiểm chứng",
    description:
      "Mô tả rõ ràng đầu ra, tiêu chí kiểm thử và điều kiện nghiệm thu ngay từ khi thống nhất phạm vi công việc với khách hàng.",
  },
  {
    icon: Lightbulb,
    title: "Đổi mới có chọn lọc",
    description:
      "Lựa chọn công nghệ phần mềm, AI và IoT phù hợp với bài toán nghiệp vụ, nguồn lực đầu tư và khả năng duy trì vận hành của đơn vị.",
  },
  {
    icon: Scale,
    title: "Minh bạch và trách nhiệm",
    description:
      "Thông tin rõ ràng, kịp thời về tiến độ, phương án xử lý khi có thay đổi yêu cầu, chi phí và trách nhiệm phối hợp giữa các bên.",
  },
  {
    icon: Handshake,
    title: "Đồng hành lâu dài",
    description:
      "Chú trọng công tác đào tạo hướng dẫn, bàn giao tài liệu, bảo trì vận hành và khả năng tiếp tục nâng cấp, mở rộng sản phẩm.",
  },
];

const COUNCIL_MEMBERS = [
  {
    name: "Ông Đoàn Quân Bảo",
    role: "Chủ tịch Hội đồng thành viên",
    badge: "Chủ tịch HĐTV",
    desc: "Tổ chức và định hướng hoạt động của Hội đồng thành viên theo Điều lệ Công ty TNHH Công nghệ Mekong Green AI.",
  },
  {
    name: "Bà Nguyễn Thị Ngọc Bích",
    role: "Giám đốc & Đại diện theo pháp luật",
    badge: "Giám đốc",
    desc: "Trực tiếp điều hành hoạt động kinh doanh hằng ngày và là người đại diện theo pháp luật của công ty.",
  },
  {
    name: "Ông Lê Văn Bằng",
    role: "Thành viên Hội đồng thành viên",
    badge: "Thành viên HĐTV",
    desc: "Tham gia quản trị chiến lược, phát triển công nghệ, giải pháp phần mềm và định hướng chuyển đổi số của công ty.",
  },
  {
    name: "Ông Lê Minh Trung",
    role: "Thành viên Hội đồng thành viên",
    badge: "Thành viên HĐTV",
    desc: "Tham gia Hội đồng thành viên, đóng góp định hướng phát triển sản phẩm, nghiên cứu ứng dụng và hợp tác triển khai.",
  },
  {
    name: "Ông Tôn Thiện Tâm",
    role: "Thành viên Hội đồng thành viên",
    badge: "Thành viên HĐTV",
    desc: "Tham gia Hội đồng thành viên, phối hợp hoạch định nguồn lực, dự án công nghệ và mở rộng hệ sinh thái giải pháp.",
  },
  {
    name: "Bà Dương Thị Minh Thư",
    role: "Thành viên Hội đồng thành viên",
    badge: "Thành viên HĐTV",
    desc: "Tham gia Hội đồng thành viên, giám sát vận hành, quản trị chất lượng dịch vụ và phát triển bền vững của doanh nghiệp.",
  },
];

const DEPARTMENTS = [
  {
    name: "Phân tích nghiệp vụ & Quản lý dự án",
    responsibility: "Khảo sát hiện trạng, xác định phạm vi, lập kế hoạch, điều phối tiến độ và tổ chức nghiệm thu bàn giao.",
  },
  {
    name: "Phát triển phần mềm & Dữ liệu",
    responsibility: "Thiết kế giao diện, kiến trúc cơ sở dữ liệu, lập trình ứng dụng Web/Mobile, tích hợp API và quản lý phiên bản.",
  },
  {
    name: "AI & Nghiên cứu phát triển (R&D)",
    responsibility: "Xây dựng tập dữ liệu, huấn luyện mô hình AI/Computer Vision/Chatbot, đánh giá chỉ tiêu kỹ thuật và thử nghiệm.",
  },
  {
    name: "Kiểm thử & Triển khai",
    responsibility: "Kiểm thử chức năng, hiệu năng, cài đặt hạ tầng, đào tạo người dùng và hỗ trợ kỹ thuật trong quá trình vận hành.",
  },
  {
    name: "Kinh doanh & Hành chính",
    responsibility: "Tư vấn khách hàng, quản lý hợp đồng, hồ sơ pháp lý, tài chính kế toán và công tác hành chính nội bộ.",
  },
];

const COOPERATION_MODES = [
  {
    title: "Phát triển phần mềm theo yêu cầu",
    desc: "Xác định phạm vi, mốc bàn giao, tiêu chí nghiệm thu và quyền đối với sản phẩm theo từng hợp đồng cụ thể.",
  },
  {
    title: "Cung cấp quyền sử dụng / Cho thuê phần mềm",
    desc: "Thống nhất gói chức năng, số người dùng, thời hạn, phương án lưu trữ dữ liệu và chi phí duy trì linh hoạt.",
  },
  {
    title: "Tư vấn, triển khai & tích hợp hệ thống",
    desc: "Khảo sát hệ thống hiện có, xác định điểm kết nối API/CSDL/thiết bị, kế hoạch chuyển đổi và trách nhiệm vận hành.",
  },
  {
    title: "Nghiên cứu, thử nghiệm & chuyển giao",
    desc: "Thống nhất mục tiêu bài toán, dữ liệu thử nghiệm, quyền sở hữu kết quả, tiêu chí đánh giá và điều kiện nhân rộng.",
  },
  {
    title: "Đào tạo tập huấn & hỗ trợ vận hành",
    desc: "Xây dựng chương trình theo nhóm người học, cung cấp tài liệu sử dụng, tài liệu quản trị và hướng dẫn thực hành trực tiếp.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative pt-28 pb-20">
      {/* I. Giới thiệu tổng quan */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-3">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            Hồ sơ năng lực • MEGATECH AI
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
            CÔNG TY TNHH CÔNG NGHỆ{" "}
            <span className="text-gradient">MEKONG GREEN AI</span>
          </h1>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            Công nghệ xanh vì một tương lai bền vững
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-ink-600 sm:text-lg">
            <strong>Công ty TNHH Công nghệ Mekong Green AI</strong> (tên viết tắt <strong>MEGATECH AI</strong>) được thành lập ngày <strong>28/10/2026</strong>, đặt trụ sở tại <strong>183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang</strong>. Công ty định hướng phát triển phần mềm, ứng dụng trí tuệ nhân tạo và cung cấp giải pháp chuyển đổi số gắn với nhu cầu quản trị, sản xuất và cung cấp dịch vụ của khách hàng.
          </p>
        </div>
      </section>

      {/* II. Thông tin pháp lý doanh nghiệp */}
      <section className="container mx-auto mt-16 px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/75 p-6 shadow-glass backdrop-blur-xl sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="eyebrow mb-2">
                <Building2 className="size-3.5 text-brand-500" aria-hidden="true" />
                Mục II — Thông tin doanh nghiệp
              </span>
              <h2 className="text-2xl font-bold text-ink-950 sm:text-3xl">
                Hồ sơ pháp lý & Đăng ký doanh nghiệp
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-brand-200 bg-brand-50/80 px-4 py-2 text-xs font-bold text-brand-800">
              <FileCheck2 className="size-4 text-brand-600" aria-hidden="true" />
              <span>Mã số DN: 1602238040</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            {COMPANY_LEGAL_INFO.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white/85 px-5 py-3.5 shadow-sm sm:flex-row sm:items-center sm:gap-4"
              >
                <span className="text-xs font-semibold text-ink-500">{item.label}</span>
                <span className="mt-1 text-xs font-bold text-ink-950 sm:mt-0 sm:text-right sm:text-sm">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* III. Tầm nhìn, Sứ mệnh & Định hướng phát triển */}
      <section className="container mx-auto mt-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/75 p-8 shadow-glass backdrop-blur-xl sm:p-10">
            <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <Compass className="size-6" aria-hidden="true" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-ink-950">Tầm nhìn</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600 sm:text-base">
              Trở thành doanh nghiệp công nghệ có khả năng đồng hành cùng tổ chức, doanh nghiệp và hợp tác xã trong ứng dụng phần mềm, dữ liệu và trí tuệ nhân tạo; phát triển các giải pháp phù hợp với điều kiện vận hành tại địa phương và có khả năng mở rộng.
            </p>
            <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-xs leading-relaxed text-ink-700">
              <strong>Phương châm hoạt động:</strong> &ldquo;Công nghệ xanh vì một tương lai bền vững&rdquo; — sử dụng công nghệ hiệu quả, có trách nhiệm và phục vụ giá trị lâu dài.
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-brand-50/90 via-white/80 to-teal-50/70 p-8 shadow-glass backdrop-blur-xl sm:p-10">
            <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
              <Target className="size-6" aria-hidden="true" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-ink-950">Sứ mệnh & Định hướng</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600 sm:text-base">
              Chuyển nhu cầu thực tế thành sản phẩm và dịch vụ số hữu ích; giúp khách hàng quản lý thông tin nhất quán, cải thiện quy trình làm việc và khai thác dữ liệu để nâng cao chất lượng hoạt động.
            </p>
            <ul className="mt-6 space-y-2.5 text-xs font-medium text-ink-700 sm:text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-600" aria-hidden="true" />
                <span>Ưu tiên các giải pháp quản trị và số hóa có phạm vi xác định, xây dựng mô-đun dùng chung về người dùng, dữ liệu, báo cáo và tích hợp.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-600" aria-hidden="true" />
                <span>Phát triển giải pháp AI & IoT theo từng bài toán thực tế, có dữ liệu thử nghiệm và tiêu chí đánh giá trước khi mở rộng.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5 Giá trị cốt lõi (Mục III.3) */}
      <section className="container mx-auto mt-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-3">
            <Award className="size-3.5 text-brand-500" aria-hidden="true" />
            Giá trị cốt lõi
          </span>
          <h2 className="section-title">5 nguyên tắc cam kết của MEGATECH AI</h2>
          <p className="section-subtitle mx-auto">
            Kim chỉ nam trong toàn bộ quá trình khảo sát, thiết kế, phát triển, kiểm thử và bàn giao sản phẩm.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="group rounded-3xl border border-white/60 bg-white/75 p-6 shadow-glass backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/95 hover:shadow-xl"
              >
                <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-brand-100/80 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink-950">{val.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-500">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* VII. Tổ chức và Đội ngũ (Hội đồng thành viên & Ban Giám đốc) */}
      <section className="container mx-auto mt-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-3">
            <Users className="size-3.5 text-brand-500" aria-hidden="true" />
            Mục VII — Tổ chức & Đội ngũ
          </span>
          <h2 className="section-title">Cơ cấu quản trị & Hội đồng thành viên</h2>
          <p className="section-subtitle mx-auto">
            Theo Điều lệ công ty, cơ cấu quản lý gồm Hội đồng thành viên (06 thành viên góp vốn), Chủ tịch Hội đồng thành viên và Giám đốc.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COUNCIL_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="flex flex-col justify-between rounded-3xl border border-white/60 bg-white/75 p-6 shadow-glass backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-800">
                    {member.badge}
                  </span>
                  <ShieldCheck className="size-4 text-brand-500" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-ink-950">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-brand-700">
                  {member.role}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink-500">
                  {member.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Các bộ phận chuyên môn */}
        <div className="mt-12 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-glass backdrop-blur-xl sm:p-8">
          <h3 className="flex items-center gap-2 text-lg font-bold text-ink-950">
            <Layers className="size-5 text-brand-600" aria-hidden="true" />
            Các bộ phận chuyên môn
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {DEPARTMENTS.map((dept, idx) => (
              <div
                key={dept.name}
                className="rounded-2xl border border-gray-100 bg-white/85 p-4 shadow-sm"
              >
                <span className="text-xs font-extrabold text-brand-600">0{idx + 1}</span>
                <h4 className="mt-1 text-sm font-bold text-ink-900">{dept.name}</h4>
                <p className="mt-2 text-xs leading-relaxed text-ink-500">
                  {dept.responsibility}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIII. Nghiên cứu phát triển và chuyển giao */}
      <section className="container mx-auto mt-24 px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/60 bg-gradient-to-br from-white/85 via-white/70 to-brand-50/50 p-8 shadow-glass backdrop-blur-xl sm:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1.4fr] lg:items-center">
            <div>
              <span className="eyebrow mb-3">
                <Microscope className="size-3.5 text-brand-500" aria-hidden="true" />
                Mục VIII — Nghiên cứu & Chuyển giao
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
                Từ nghiên cứu ứng dụng đến sản phẩm thực tiễn
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                MEGATECH AI định hướng nghiên cứu ứng dụng AI, dữ liệu và IoT trong quản lý tổ chức, sản xuất nông nghiệp, du lịch và y tế. Mỗi nhiệm vụ gắn với bài toán cụ thể, dữ liệu được phép sử dụng, thử nghiệm có kiểm soát và đầu ra có thể đánh giá.
              </p>
              <div className="mt-6 rounded-2xl border border-brand-200/70 bg-white/80 p-4 text-xs leading-relaxed text-ink-600">
                <strong className="text-ink-900">Định hướng hợp tác học thuật & chuyên môn:</strong> Tham chiếu chuyên môn từ các đề tài nghiên cứu do <strong>Trường Đại học An Giang</strong> chủ trì và <strong>PGS.TS. Đoàn Thanh Nghị</strong> làm chủ nhiệm, kết hợp chuyển giao và hoàn thiện sản phẩm theo quy định sở hữu trí tuệ.
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-gray-100 bg-white/90 p-5 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700">
                  <BookOpen className="size-4 text-brand-600" aria-hidden="true" />
                  <span>Hướng chuyên ngành 01</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-ink-950">
                  Chuyển đổi số Hợp tác xã nông nghiệp (Trồng trọt, Chăn nuôi, Dịch vụ)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                  Khảo sát hiện trạng, thiết kế nền tảng quản trị <strong>MGA Coop360</strong> với 3 mô hình chuyên biệt: trồng trọt (<strong>CROP-COOP</strong>), chăn nuôi (<strong>DLP-COOP</strong>) và dịch vụ nông nghiệp (<strong>SERV-COOP</strong>), tích hợp nhật ký điện tử và mã QR truy xuất nguồn gốc.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white/90 p-5 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700">
                  <BookOpen className="size-4 text-brand-600" aria-hidden="true" />
                  <span>Hướng chuyên ngành 02</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-ink-950">
                  Ứng dụng AI hỗ trợ quản lý bệnh mạn tính (MGA ChronicCare AI)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                  Chuẩn hóa dữ liệu hồ sơ tăng huyết áp, đái tháo đường, hen, COPD; phát triển chức năng theo dõi, nhắc lịch tái khám, tổng hợp báo cáo và chatbot hỗ trợ tương tác giữa cán bộ y tế với người bệnh.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* XIII. Phương thức hợp tác và hỗ trợ */}
      <section className="container mx-auto mt-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-3">
            <Handshake className="size-3.5 text-brand-500" aria-hidden="true" />
            Mục XIII — Phương thức hợp tác
          </span>
          <h2 className="section-title">Mô hình hợp tác linh hoạt & minh bạch</h2>
          <p className="section-subtitle mx-auto">
            Đáp ứng đa dạng nhu cầu từ phát triển phần mềm trọn gói, cho thuê dịch vụ đến nghiên cứu chuyển giao và đào tạo vận hành.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {COOPERATION_MODES.map((mode, idx) => (
            <div
              key={mode.title}
              className="rounded-2xl border border-white/60 bg-white/75 p-5 shadow-glass backdrop-blur-xl"
            >
              <span className="inline-flex size-7 items-center justify-center rounded-lg bg-brand-100 text-xs font-extrabold text-brand-700">
                {idx + 1}
              </span>
              <h3 className="mt-3 text-sm font-bold text-ink-950">{mode.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">{mode.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container mx-auto mt-20 px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-ink-950 via-ink-900 to-brand-950 px-6 py-14 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-brand-500/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300 backdrop-blur-md">
              <BrainCircuit className="size-6" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Kết nối hợp tác cùng MEGATECH AI
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-300 sm:text-base">
              Trụ sở: 183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang &bull; Điện thoại: 0367.533.230 / 0858.300.789
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary px-8 py-3.5 text-base">
                <span>Gửi yêu cầu hợp tác & tư vấn</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/portfolio"
                className="btn inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Xem 10 sản phẩm & giải pháp MGA
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
