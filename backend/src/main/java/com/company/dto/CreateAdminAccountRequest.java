package com.company.dto;

import com.company.entity.AdminRole;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateAdminAccountRequest(
        @NotBlank
        @Size(min = 3, max = 40)
        @Pattern(regexp = "^[A-Za-z0-9._-]+$", message = "Tên tài khoản chỉ được dùng chữ, số, dấu chấm, gạch dưới hoặc gạch ngang")
        String username,

        @NotBlank
        @Size(min = 12, max = 128, message = "Mật khẩu cần có từ 12 đến 128 ký tự")
        String password,

        AdminRole role
) {
}
