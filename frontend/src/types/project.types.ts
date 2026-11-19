/** UC-3.1.1.6: Dữ liệu dự án trả về từ `GET /api/v1/projects` và `GET /api/v1/projects/{id}`. */
export interface IProject {
  id: number;
  name: string;
  client: string;
  description: string;
  technologies: string[];
  image_url: string | null;
  /** Các kết quả hoặc giá trị trọng tâm được biên tập cho case study. */
  results: string[];
  challenge: string;
  solution: string;
  category: string;
  featured: boolean;
  published: boolean;
  created_at: string;
}
