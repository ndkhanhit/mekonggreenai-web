package com.company.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record ProjectUpsertRequest(
        @NotBlank(message = "Vui lòng nhập tên sản phẩm hoặc dự án")
        @Size(max = 200, message = "Tên sản phẩm không được vượt quá 200 ký tự")
        String name,

        @NotBlank(message = "Vui lòng nhập nhóm khách hàng")
        @Size(max = 200, message = "Nhóm khách hàng không được vượt quá 200 ký tự")
        String client,

        @NotBlank(message = "Vui lòng nhập phần giới thiệu")
        String description,

        @NotNull(message = "Danh sách công nghệ không hợp lệ")
        List<@NotBlank(message = "Tên công nghệ không được để trống") String> technologies,

        @JsonProperty("image_url")
        @Size(max = 500, message = "Đường dẫn hình ảnh không được vượt quá 500 ký tự")
        String imageUrl,

        @NotNull(message = "Danh sách giá trị không hợp lệ")
        List<@NotBlank(message = "Mỗi giá trị cần có nội dung") String> results,

        String challenge,
        String solution,

        @NotBlank(message = "Vui lòng chọn lĩnh vực")
        @Size(max = 120, message = "Lĩnh vực không được vượt quá 120 ký tự")
        String category,

        boolean featured,
        boolean published
) {
}
