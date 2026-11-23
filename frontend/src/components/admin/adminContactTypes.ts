export type LeadStatus = "UNCONTACTED" | "NEW" | "IN_PROGRESS" | "CONTACTED" | "CLOSED";
export type StatusFilter = "ALL" | LeadStatus;

export type ContactRecord = {
  id: number;
  customer_name: string;
  email: string;
  phone: string;
  requirements: string;
  status: LeadStatus;
  created_at: string;
  assigned_to_account_id: number | null;
  assigned_to_username: string | null;
  work_date: string | null;
};

export type EmployeeAccount = { id: number; username: string; role: "EMPLOYEE"; enabled: boolean };
export type ContactNote = { id: number; author_username: string; content: string; created_at: string };

export const STATUS_OPTIONS: {
  value: LeadStatus;
  label: string;
  description: string;
  nextStep: string;
  className: string;
  dotClassName: string;
}[] = [
  { value: "UNCONTACTED", label: "Chưa liên hệ", description: "Yêu cầu mới đang chờ admin giao cho nhân viên.", nextStep: "Admin phân công nhân viên và chọn ngày xử lý; yêu cầu sẽ chuyển thành Cần liên hệ.", className: "bg-orange-50 text-orange-900 ring-orange-200", dotClassName: "bg-orange-600" },
  { value: "NEW", label: "Cần liên hệ", description: "Đã giao nhân viên, khách chưa được phản hồi.", nextStep: "Gọi hoặc gửi email lần đầu, rồi chuyển sang Đang tư vấn.", className: "bg-amber-50 text-amber-900 ring-amber-200", dotClassName: "bg-amber-600" },
  { value: "IN_PROGRESS", label: "Đang tư vấn", description: "Đang trao đổi về nhu cầu, giải pháp hoặc báo giá.", nextStep: "Sau khi gửi thông tin cho khách và chờ trả lời, chuyển sang Chờ khách phản hồi.", className: "bg-brand-50 text-brand-900 ring-brand-200", dotClassName: "bg-brand-700" },
  { value: "CONTACTED", label: "Chờ khách phản hồi", description: "Đã gọi hoặc gửi email, hiện đang đợi khách trả lời.", nextStep: "Nhắc lại nếu quá hạn; khi khách trả lời, chuyển về Đang tư vấn.", className: "bg-emerald-50 text-emerald-900 ring-emerald-200", dotClassName: "bg-emerald-700" },
  { value: "CLOSED", label: "Đã kết thúc", description: "Đã hoàn tất tư vấn hoặc dừng theo dõi yêu cầu.", nextStep: "Không cần theo dõi tiếp; đổi trạng thái nếu khách quay lại.", className: "bg-ink-100 text-ink-800 ring-ink-200", dotClassName: "bg-ink-500" },
];
