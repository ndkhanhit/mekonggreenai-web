import { z } from "zod";

/** Khớp với `@Pattern` của ContactRequestDTO phía backend. Cho phép dấu cách, chấm, gạch ngang. */
export const PHONE_REGEX = /^(\+84|0)(?:[\s.-]?\d){9,10}$/;

/** UC-4.1.1.5: Schema validation cho form liên hệ (đồng bộ với Bean Validation phía backend). */
export const contactSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập họ tên")
    .min(2, "Họ tên phải từ 2 đến 100 ký tự")
    .max(100, "Họ tên phải từ 2 đến 100 ký tự"),
  email: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập email")
    .max(150, "Email tối đa 150 ký tự")
    .pipe(z.email("Email không hợp lệ")),
  phone: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập số điện thoại")
    .regex(PHONE_REGEX, "Số điện thoại không hợp lệ (VD: 0987654321)"),
  requirements: z
    .string()
    .trim()
    .min(1, "Vui lòng mô tả yêu cầu")
    .min(10, "Mô tả yêu cầu phải từ 10 đến 2000 ký tự")
    .max(2000, "Mô tả yêu cầu phải từ 10 đến 2000 ký tự"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
