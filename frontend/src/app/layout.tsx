import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundDecor } from "@/components/layout/BackgroundDecor";
import { ContactDock } from "@/components/layout/ContactDock";
import { ToastProvider } from "@/components/providers/ToastProvider";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3010"),
  title: {
    default: "Mekong Green AI — Công nghệ xanh, kiến tạo tương lai",
    template: "%s | Mekong Green AI",
  },
  description:
    "Công ty TNHH Công nghệ Mekong Green AI cung cấp giải pháp website, phần mềm quản lý, tư vấn chuyển đổi số và ứng dụng AI tại Long Xuyên, An Giang.",
  keywords: ["Mekong Green AI", "thiết kế website", "phần mềm quản lý", "chuyển đổi số", "trí tuệ nhân tạo", "An Giang"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Mekong Green AI",
  },
};

export const viewport: Viewport = {
  themeColor: "#168a4b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnam.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
        >
          Bỏ qua tới nội dung chính
        </a>
        <BackgroundDecor />
        <Navbar />
        <ContactDock />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ToastProvider />
      </body>
    </html>
  );
}
