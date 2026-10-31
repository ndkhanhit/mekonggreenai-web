import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

const FOOTER_LINKS = [
  {
    title: "Công ty",
    links: [
      { href: "/", label: "Trang chủ" },
      { href: "/portfolio", label: "Dự án tiêu biểu" },
      { href: "/contact", label: "Liên hệ" },
    ],
  },
  {
    title: "Dịch vụ",
    links: [
      { href: "/#services", label: "Phát triển Web" },
      { href: "/#services", label: "Ứng dụng Di động" },
      { href: "/#services", label: "AI & Dữ liệu" },
      { href: "/#services", label: "Cloud & DevOps" },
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
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
            Đối tác công nghệ giúp doanh nghiệp Việt chuyển đổi số với phần mềm hiện đại, bền vững và thông minh.
          </p>
        </div>

        {FOOTER_LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-semibold text-white">{group.title}</h2>
            <ul className="mt-4 space-y-3 text-sm">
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
          <h2 className="text-sm font-semibold text-white">Liên hệ</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
              Ninh Kiều, TP. Cần Thơ, Việt Nam
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href="mailto:hello@mekonggreen.ai" className="hover:text-brand-300">
                hello@mekonggreen.ai
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href="tel:+842923888999" className="hover:text-brand-300">
                0292 3888 999
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-ink-500 sm:flex-row">
          <p>
            © <CurrentYear /> Mekong Green AI. Bảo lưu mọi quyền.
          </p>
          <p>Thiết kế & phát triển tại Việt Nam 🇻🇳</p>
        </div>
      </div>
    </footer>
  );
}
