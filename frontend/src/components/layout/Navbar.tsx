"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/#capabilities", label: "Năng lực" },
  { href: "/#services", label: "Dịch vụ" },
  { href: "/portfolio", label: "Dự án" },
  { href: "/contact", label: "Liên hệ" },
] as const;

function NavbarShell() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const useLightSurface = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <header className={cn("navbar-header fixed inset-x-0 top-0 z-50", useLightSurface && "navbar-header-light")}>
      <nav
        aria-label="Điều hướng chính"
        className={cn(
          "navbar-surface flex h-[76px] w-full items-center justify-between gap-5 px-5 transition-all duration-300 sm:px-8 lg:px-10",
          useLightSurface && "navbar-surface-scrolled",
        )}
      >
        <Logo inverted={!useLightSurface} />

        <ul className="hidden items-center gap-3 lg:flex xl:gap-5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={cn("nav-link whitespace-nowrap px-1 py-3 text-xs font-extrabold uppercase xl:text-sm", useLightSurface ? "text-ink-800" : "text-white")}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-primary navbar-consultation px-5 py-2.5">
            Nhận tư vấn
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            id="mobile-menu-toggle"
            className={cn("navbar-menu-button inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold tracking-wide transition lg:hidden", useLightSurface ? "navbar-menu-button-light" : "border-white/45 text-white")}
            aria-label={isOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="hidden sm:inline">{isOpen ? "ĐÓNG" : "MENU"}</span>
          </button>
        </div>
      </nav>

      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="navbar-mobile-menu fixed inset-0 z-[60] overflow-y-auto bg-[#073f36] text-white"
          >
            <div className="absolute inset-x-6 top-5 z-10 flex items-center justify-between sm:inset-x-10 lg:inset-x-16">
              <Logo inverted />
              <button
                type="button"
                aria-label="Đóng menu"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
              >
                <X className="size-4" aria-hidden="true" />
                ĐÓNG
              </button>
            </div>
            <div className="mx-auto grid min-h-full max-w-7xl grid-cols-1 gap-10 px-6 pb-12 pt-28 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-16 lg:pt-24">
              <nav aria-label="Điều hướng toàn màn hình">
                <p className="mb-6 text-xs font-bold uppercase text-green-200">Mekong Green AI · Điều hướng</p>
                <ul className="divide-y divide-white/15 border-y border-white/15">
                  {NAV_LINKS.map((link, index) => (
                    <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={undefined}
                    className="group flex items-center gap-5 py-5 text-2xl font-bold transition-colors hover:text-lime-200 sm:py-6 sm:text-4xl"
                  >
                    <span className="w-10 text-xs font-semibold text-green-200 sm:text-sm">0{index + 1}/</span>
                    <span className="flex-1">{link.label}</span>
                    <ArrowRight className="size-5 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 sm:size-6" aria-hidden="true" />
                  </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-white/15 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="text-xs font-bold uppercase text-green-200">Công nghệ xanh, kiến tạo tương lai</p>
                <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">Cùng doanh nghiệp và hợp tác xã chuyển đổi số.</h2>
                <address className="mt-8 space-y-3 text-sm not-italic text-white/75">
                  <p>183 Hà Huy Tập, Long Xuyên, An Giang</p>
                  <a className="block transition-colors hover:text-lime-200" href="tel:+84858300789">0858 300 789</a>
                  <a className="block transition-colors hover:text-lime-200" href="https://www.megatechaiag.com" target="_blank" rel="noreferrer">www.megatechaiag.com</a>
                </address>
                <Link href="https://zalo.me/0858300789" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-lime-300 px-5 py-3 text-sm font-bold text-ink-950 transition hover:bg-lime-200">
                  Kết nối qua Zalo
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


export function Navbar() {
  return <NavbarShell />;
}
