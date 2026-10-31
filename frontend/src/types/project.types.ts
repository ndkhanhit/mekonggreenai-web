/** UC-3.1.1.6: Dữ liệu dự án trả về từ `GET /api/v1/projects` và `GET /api/v1/projects/{id}`. */
export interface IProject {
  id: number;
  name: string;
  client: string;
  description: string;
  technologies: string[];
  image_url: string | null;
  /** Các kết quả nổi bật của dự án (hiển thị ở trang chi tiết). */
  results: string[];
  created_at: string;
}
