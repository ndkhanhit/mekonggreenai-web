import axios, { AxiosError } from "axios";

const rawApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const configuredApiBaseUrl =
  rawApiBaseUrl !== undefined
    ? rawApiBaseUrl.trim() || (typeof window === "undefined" ? "http://127.0.0.1:8095" : "")
    : "http://localhost:8095";
export const API_BASE_URL = configuredApiBaseUrl
  .replace(/\/+$/, "")
  .replace(/\/api\/v1$/i, "");

/** Axios instance dùng chung cho mọi API call tới backend Spring Boot. */
export const httpClient = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});

/** Định dạng lỗi chuẩn trả về từ GlobalExceptionHandler phía backend. */
export interface ApiErrorBody {
  status: number;
  error: string;
  message: string;
  errors?: Record<string, string>;
  timestamp: string;
}

export function isApiError(error: unknown): error is AxiosError<ApiErrorBody> {
  return axios.isAxiosError(error);
}

/** Trích xuất thông điệp lỗi thân thiện cho người dùng từ một lỗi bất kỳ. */
export function getErrorMessage(error: unknown, fallback = "Đã có lỗi xảy ra, vui lòng thử lại."): string {
  if (isApiError(error)) {
    if (!error.response) {
      return "Không thể kết nối tới máy chủ. Vui lòng kiểm tra kết nối và thử lại.";
    }
    return error.response.data?.message ?? fallback;
  }
  return fallback;
}
