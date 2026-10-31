import type { IService } from "@/types/service.types";
import { httpClient } from "./httpClient";

/** UC-2.1.1.7: Gọi API dịch vụ. */
export const serviceApi = {
  async getServices(signal?: AbortSignal): Promise<IService[]> {
    const { data } = await httpClient.get<IService[]>("/services", { signal });
    return data;
  },
};
