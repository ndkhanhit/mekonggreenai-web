import type { IProject } from "@/types/project.types";
import { httpClient, isApiError } from "./httpClient";

/** UC-3.1.1.5: Gọi API danh sách và chi tiết dự án. */
export const projectApi = {
  async getProjects(signal?: AbortSignal): Promise<IProject[]> {
    const { data } = await httpClient.get<IProject[]>("/projects", { signal });
    return data;
  },

  /** Trả về `null` nếu dự án không tồn tại (HTTP 404). Các lỗi khác được ném ra. */
  async getProjectById(id: number | string, signal?: AbortSignal): Promise<IProject | null> {
    try {
      const { data } = await httpClient.get<IProject>(`/projects/${encodeURIComponent(id)}`, { signal });
      return data;
    } catch (error) {
      if (isApiError(error) && (error.response?.status === 404 || error.response?.status === 400)) {
        return null;
      }
      throw error;
    }
  },
};
