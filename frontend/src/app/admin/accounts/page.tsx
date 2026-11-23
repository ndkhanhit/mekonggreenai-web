import type { Metadata } from "next";
import { AdminAccountsManager } from "@/components/admin/AdminAccountsManager";

export const metadata: Metadata = {
  title: "Quản lý tài khoản",
  description: "Quản lý tài khoản truy cập khu vực quản trị.",
};

export default function AdminAccountsPage() {
  return <AdminAccountsManager />;
}
