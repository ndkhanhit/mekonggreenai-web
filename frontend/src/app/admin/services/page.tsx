import type { Metadata } from "next";
import { AdminCatalogManager } from "@/components/admin/AdminCatalogManager";

export const metadata: Metadata = {
  title: "Quản lý dịch vụ",
  robots: { index: false, follow: false },
};

export default function AdminServicesPage() {
  return <AdminCatalogManager kind="services" />;
}
