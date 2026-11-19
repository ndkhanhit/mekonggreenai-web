package com.company.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ServiceUpsertRequest(
        @NotBlank(message = "Vui lòng nhập tên dịch vụ")
        @Size(max = 150, message = "Tên dịch vụ không được vượt quá 150 ký tự")
        String title,

        @NotBlank(message = "Vui lòng nhập mô tả dịch vụ")
        String description,

        @NotBlank(message = "Vui lòng chọn icon")
        @Size(max = 50, message = "Icon không hợp lệ")
        String icon,

        boolean published
) {
}
