import type { Metadata } from "next";
import { AdminCatalogManager } from "@/components/admin/AdminCatalogManager";

export const metadata: Metadata = {
  title: "Quản lý sản phẩm và case study",
  robots: { index: false, follow: false },
};

export default function AdminProductsPage() {
  return <AdminCatalogManager kind="products" />;
}
