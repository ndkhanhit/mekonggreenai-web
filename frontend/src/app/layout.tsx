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
    default: "MEGATECH AI — Công ty TNHH Công nghệ Mekong Green AI",
    template: "%s | MEGATECH AI (Mekong Green AI)",
  },
  description:
    "Công ty TNHH Công nghệ Mekong Green AI (MEGATECH AI) — Phần mềm, Trí tuệ nhân tạo, Chuyển đổi số, Nghiên cứu và Chuyển giao công nghệ. Trụ sở: 183 Hà Huy Tập, phường Long Xuyên, tỉnh An Giang.",
  keywords: [
    "MEGATECH AI",
    "Mekong Green AI",
    "công ty phần mềm An Giang",
    "chuyển đổi số",
    "trí tuệ nhân tạo",
    "MGA Coop360",
    "MGA MicroBiz ERP",
    "Long Xuyên",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "MEGATECH AI — Công ty TNHH Công nghệ Mekong Green AI",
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
