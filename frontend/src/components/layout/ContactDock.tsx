"use client";

import { ArrowUp, Globe2, MessageCircle, Phone } from "lucide-react";

const CONTACT_LINKS = [
  { href: "https://zalo.me/0858300789", label: "Nhắn tin qua Zalo", icon: MessageCircle, external: true },
  { href: "tel:+84858300789", label: "Gọi 0858 300 789", icon: Phone, external: false },
  { href: "https://www.megatechaiag.com", label: "Website công ty", icon: Globe2, external: true },
];

export function ContactDock() {
  return (
    <>
      <aside aria-label="Liên hệ nhanh" className="contact-dock fixed right-0 top-[42%] z-40 hidden flex-col gap-1.5 md:flex">
        {CONTACT_LINKS.map(({ href, label, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="contact-dock-item group relative grid size-12 place-items-center rounded-l-xl bg-brand-800 text-white shadow-lg transition-all duration-300 hover:-translate-x-1 hover:rounded-l-2xl hover:bg-brand-900 hover:shadow-xl"
          >
            <Icon className="size-5" aria-hidden="true" />
            <span className="pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap rounded-md bg-ink-950 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100">
              {label}
            </span>
          </a>
        ))}
        <button
          type="button"
          aria-label="Về đầu trang"
          title="Về đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="grid size-12 place-items-center rounded-l-xl border border-brand-200 bg-white/95 text-brand-800 shadow-lg transition hover:-translate-x-1 hover:bg-brand-50"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
      </aside>

      <nav aria-label="Liên hệ nhanh" className="contact-dock-mobile fixed inset-x-3 bottom-3 z-40 flex items-center justify-end gap-2 md:hidden">
        {CONTACT_LINKS.slice(0, 2).map(({ href, label, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="grid size-11 place-items-center rounded-full border border-white/80 bg-brand-800 text-white shadow-lg"
          >
            <Icon className="size-4" aria-hidden="true" />
          </a>
        ))}
        <button
          type="button"
          aria-label="Về đầu trang"
          title="Về đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="grid size-11 place-items-center rounded-full border border-brand-100 bg-white text-brand-800 shadow-lg"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      </nav>
    </>
  );
}
