import type { ContactFormValues } from "@/utils/validators/contactSchema";
import { httpClient } from "./httpClient";

export interface ContactResponse {
  id: number;
  status: string;
  created_at: string;
  message: string;
}

/** UC-4.1.1.6: Gửi yêu cầu tư vấn lên `POST /api/v1/contacts`. */
export const contactApi = {
  async postContact(payload: ContactFormValues): Promise<ContactResponse> {
    const { data } = await httpClient.post<ContactResponse>("/contacts", payload);
    return data;
  },
};
