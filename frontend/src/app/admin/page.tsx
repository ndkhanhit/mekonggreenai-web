import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Tổng quan quản trị",
  robots: { index: false, follow: false },
};

export default function AdminHomePage() {
  return <AdminDashboard />;
}
