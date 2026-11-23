package com.company.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactNoteCreateRequest(
        @NotBlank(message = "Ghi chú không được để trống")
        @Size(max = 4000, message = "Ghi chú không được vượt quá 4000 ký tự")
        String content
) {
}
