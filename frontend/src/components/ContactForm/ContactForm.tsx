"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/utils/validators/contactSchema";
import { contactApi } from "@/services/api/contactApi";
import { getErrorMessage, isApiError } from "@/services/api/httpClient";
import { cn } from "@/utils/cn";

const fieldClassName =
  "w-full min-w-0 max-w-full scroll-mt-24 rounded-xl border bg-gray-50/70 px-4 py-3 text-base text-ink-900 placeholder:text-ink-400 transition-all focus:bg-white focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 lg:text-sm";

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    shouldFocusError: true,
    defaultValues: {
      customer_name: "",
      email: "",
      phone: "",
      requirements: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const res = await contactApi.postContact(values);
      toast.success(res.message || "Gửi yêu cầu tư vấn thành công! Chúng tôi sẽ liên hệ lại sớm.");
      setIsSuccess(true);
      reset();
    } catch (err) {
      if (isApiError(err) && err.response?.data?.errors) {
        // Map backend validation field errors back to the form fields
        const fieldErrors = err.response.data.errors;
        Object.entries(fieldErrors).forEach(([field, msg]) => {
          if (["customer_name", "email", "phone", "requirements"].includes(field)) {
            setError(field as keyof ContactFormValues, { message: msg });
          }
        });
        toast.error("Vui lòng kiểm tra lại các trường thông tin chưa hợp lệ.");
      } else {
        const errorMsg = getErrorMessage(err, "Không thể gửi yêu cầu. Vui lòng thử lại sau.");
        toast.error(errorMsg);
      }
    }
  };

  return (
    <div className="mx-auto w-full min-w-0 max-w-lg">
      {isSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-900 shadow-sm backdrop-blur-md"
        >
          <CheckCircle2 className="size-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Đã gửi thông tin thành công!</p>
            <p className="mt-1 text-emerald-700">
              Đội ngũ chuyên gia Mekong Green AI sẽ phân tích yêu cầu và liên hệ với bạn trong vòng 24 giờ.
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Biểu mẫu liên hệ tư vấn"
        className="flex w-full min-w-0 flex-col gap-5 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-glass backdrop-blur-xl sm:p-8"
      >
        {/* Họ tên */}
        <div>
          <label htmlFor="customer_name" className="block text-sm font-semibold text-ink-800">
            Họ và tên <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <div className="mt-1.5">
            <input
              id="customer_name"
              type="text"
              autoComplete="name"
              placeholder="Nguyễn Văn A"
              aria-invalid={!!errors.customer_name}
              aria-describedby={errors.customer_name ? "customer_name-error" : undefined}
              disabled={isSubmitting}
              className={cn(
                fieldClassName,
                errors.customer_name
                  ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                  : "border-gray-200 focus:border-brand-500 focus:ring-brand-200"
              )}
              {...register("customer_name")}
            />
          </div>
          {errors.customer_name && (
            <p id="customer_name-error" role="alert" className="mt-1 text-xs font-medium text-red-500">
              {errors.customer_name.message}
            </p>
          )}
        </div>

        {/* Email & Số điện thoại (2 cột trên desktop) */}
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="email" className="block text-sm font-semibold text-ink-800">
              Email công việc <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <div className="mt-1.5">
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="a.nguyen@company.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                disabled={isSubmitting}
                className={cn(
                  fieldClassName,
                  errors.email
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-gray-200 focus:border-brand-500 focus:ring-brand-200"
                )}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1 text-xs font-medium text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label htmlFor="phone" className="block text-sm font-semibold text-ink-800">
              Số điện thoại <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <div className="mt-1.5">
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="0987 654 321"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                disabled={isSubmitting}
                className={cn(
                  fieldClassName,
                  errors.phone
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-gray-200 focus:border-brand-500 focus:ring-brand-200"
                )}
                {...register("phone")}
              />
            </div>
            {errors.phone && (
              <p id="phone-error" role="alert" className="mt-1 text-xs font-medium text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Mô tả yêu cầu */}
        <div>
          <label htmlFor="requirements" className="block text-sm font-semibold text-ink-800">
            Mô tả yêu cầu dự án <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <div className="mt-1.5">
            <textarea
              id="requirements"
              rows={4}
              placeholder="Tôi quan tâm và muốn nhận tư vấn về dịch vụ..."
              aria-invalid={!!errors.requirements}
              aria-describedby={errors.requirements ? "requirements-error" : undefined}
              disabled={isSubmitting}
              className={cn(
                fieldClassName,
                errors.requirements
                  ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                  : "border-gray-200 focus:border-brand-500 focus:ring-brand-200"
              )}
              {...register("requirements")}
            />
          </div>
          {errors.requirements && (
            <p id="requirements-error" role="alert" className="mt-1 text-xs font-medium text-red-500">
              {errors.requirements.message}
            </p>
          )}
        </div>

        {/* Nút Submit */}
        <button
          type="submit"
          id="contact-submit-btn"
          disabled={isSubmitting}
          className="btn-primary mt-2 w-full py-3.5 text-base font-semibold shadow-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              <span>Đang gửi thông tin...</span>
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              <span>Gửi yêu cầu tư vấn ngay</span>
            </>
          )}
        </button>

        <p className="text-center text-xs text-ink-400">
          Thông tin của bạn được cam kết bảo mật theo chính sách quyền riêng tư.
        </p>
      </form>
    </div>
  );
}
