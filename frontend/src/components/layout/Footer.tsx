import Link from "next/link";
import { cacheLife } from "next/cache";
import { Globe, Mail, MapPin, Phone, FileCheck2 } from "lucide-react";
import { Logo } from "./Logo";

const FOOTER_LINKS = [
  {
    title: "Doanh nghiệp",
    links: [
      { href: "/", label: "Trang chủ" },
      { href: "/about", label: "Hồ sơ năng lực & Về chúng tôi" },
      { href: "/portfolio", label: "Sản phẩm & Giải pháp (MGA)" },
      { href: "/contact", label: "Liên hệ & Hợp tác" },
    ],
  },
  {
    title: "Lĩnh vực hoạt động",
    links: [
      { href: "/#services", label: "Phát triển phần mềm theo yêu cầu" },
      { href: "/#services", label: "Website & Giải pháp kinh doanh" },
      { href: "/#services", label: "Trí tuệ nhân tạo & Phân tích dữ liệu" },
      { href: "/#services", label: "Tư vấn chuyển đổi số & Tích hợp" },
      { href: "/#services", label: "Đào tạo, Tập huấn & Chuyển giao" },
      { href: "/#services", label: "Hạ tầng thiết bị & Dịch vụ kỹ thuật" },
    ],
  },
];

/** Năm hiện tại được cache (Cache Components yêu cầu xử lý rõ ràng các giá trị thời gian). */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink-950 text-ink-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.45fr_0.9fr_1.1fr_1.35fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-300">
            CÔNG TY TNHH CÔNG NGHỆ MEKONG GREEN AI
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-400">
            &ldquo;Công nghệ xanh vì một tương lai bền vững&rdquo; — Phát triển phần mềm, ứng dụng trí tuệ nhân tạo, chuyển đổi số, nghiên cứu và chuyển giao công nghệ.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-ink-300">
            <FileCheck2 className="size-3.5 text-brand-400" aria-hidden="true" />
            <span>MSDN: 1602238040</span>
          </div>
        </div>

        {FOOTER_LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-semibold text-white">{group.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-brand-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className="not-italic">
          <h2 className="text-sm font-semibold text-white">Thông tin liên hệ</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <span>183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang, Việt Nam</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <span>
                <a href="tel:0367533230" className="hover:text-brand-300">
                  0367.533.230
                </a>{" "}
                /{" "}
                <a href="tel:0858300789" className="hover:text-brand-300">
                  0858.300.789
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a
                href="https://www.megatechaiag.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-300"
              >
                www.megatechaiag.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href="mailto:contact@megatechaiag.com" className="hover:text-brand-300">
                contact@megatechaiag.com
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-ink-500 sm:flex-row">
          <p>
            © <CurrentYear /> CÔNG TY TNHH CÔNG NGHỆ MEKONG GREEN AI (MEGATECH AI). Bảo lưu mọi quyền.
          </p>
          <p>Long Xuyên, An Giang, Việt Nam 🇻🇳</p>
        </div>
      </div>
    </footer>
  );
}
