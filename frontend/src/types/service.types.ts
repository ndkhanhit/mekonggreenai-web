/** UC-2.1.1.6: Dữ liệu dịch vụ trả về từ `GET /api/v1/services`. */
export interface IService {
  id: number;
  title: string;
  description: string;
  /** Khóa icon Lucide, ví dụ: "globe", "smartphone", "brain". */
  icon: string;
  published: boolean;
  created_at: string;
}
