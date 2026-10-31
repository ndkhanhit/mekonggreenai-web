import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundDecor } from "@/components/layout/BackgroundDecor";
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
    default: "Mekong Green AI — Công ty Phát triển Phần mềm & Giải pháp AI",
    template: "%s | Mekong Green AI",
  },
  description:
    "Mekong Green AI cung cấp dịch vụ phát triển Web, ứng dụng Di động, AI & Dữ liệu, Cloud & DevOps cho doanh nghiệp Việt Nam. Nhận tư vấn miễn phí ngay hôm nay.",
  keywords: ["công ty phần mềm", "phát triển web", "ứng dụng di động", "AI", "chuyển đổi số", "Cần Thơ"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Mekong Green AI",
  },
};

export const viewport: Viewport = {
  themeColor: "#10b981",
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
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ToastProvider />
      </body>
    </html>
  );
}
