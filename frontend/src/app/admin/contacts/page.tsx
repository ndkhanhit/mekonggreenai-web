import type { Metadata } from "next";
import { AdminContacts } from "@/components/admin/AdminContacts";

export const metadata: Metadata = {
  title: "Yêu cầu tư vấn",
  description: "Đăng nhập để xem và xử lý yêu cầu tư vấn đã gửi từ website.",
};

export default function AdminContactsPage() {
  return <AdminContacts />;
}
