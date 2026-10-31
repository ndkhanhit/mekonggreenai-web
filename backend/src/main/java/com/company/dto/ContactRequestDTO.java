package com.company.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * UC-4.1.1.1: Payload cho {@code POST /api/v1/contacts}.
 * Các ràng buộc khớp với Zod schema phía frontend ({@code contactSchema.ts}).
 */
public record ContactRequestDTO(
        @JsonProperty("customer_name")
        @NotBlank(message = "Vui lòng nhập họ tên")
        @Size(min = 2, max = 100, message = "Họ tên phải từ 2 đến 100 ký tự")
        String customerName,

        @NotBlank(message = "Vui lòng nhập email")
        @Email(message = "Email không hợp lệ")
        @Size(max = 150, message = "Email tối đa 150 ký tự")
        String email,

        @NotBlank(message = "Vui lòng nhập số điện thoại")
        @Pattern(regexp = "^(\\+84|0)(?:[\\s.-]?\\d){9,10}$", message = "Số điện thoại không hợp lệ (VD: 0987654321)")
        String phone,

        @NotBlank(message = "Vui lòng mô tả yêu cầu")
        @Size(min = 10, max = 2000, message = "Mô tả yêu cầu phải từ 10 đến 2000 ký tự")
        String requirements
) {
}
