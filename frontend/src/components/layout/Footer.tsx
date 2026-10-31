import Link from "next/link";
import { cacheLife } from "next/cache";
import { Globe2, MapPin, MessageCircle, Phone } from "lucide-react";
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
    { href: "/#services", label: "Thiết kế website" },
    { href: "/#services", label: "Phần mềm quản lý" },
    { href: "/#services", label: "Tư vấn chuyển đổi số" },
    { href: "/#services", label: "Nghiên cứu và ứng dụng AI" },
    { href: "/#services", label: "Giải pháp số theo yêu cầu" },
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
    <footer className="relative mt-24 overflow-hidden border-t border-brand-100 bg-white/80 text-ink-600">
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-xs font-semibold leading-relaxed text-brand-800">
            Công ty TNHH Công nghệ Mekong Green AI
          </p>
          <p className="mt-1 max-w-xs text-sm leading-relaxed text-ink-600">
            Công nghệ xanh, kiến tạo tương lai.
          </p>
        </div>

        {FOOTER_LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-bold text-brand-900">{group.title}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-brand-700">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className="not-italic">
          <h2 className="text-sm font-bold text-brand-900">Liên hệ</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
              183 Hà Huy Tập, Long Xuyên, An Giang
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <a href="tel:+84858300789" className="hover:text-brand-700">
                0858 300 789
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <a href="https://zalo.me/0858300789" target="_blank" rel="noreferrer" className="hover:text-brand-700">
                Nhắn tin qua Zalo
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe2 className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <a href="https://www.megatechaiag.com" target="_blank" rel="noreferrer" className="hover:text-brand-700">
                megatechaiag.com
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="relative border-t border-brand-100">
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
