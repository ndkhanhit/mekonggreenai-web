package com.company.dto;

import com.company.entity.Contact;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.OffsetDateTime;

/**
 * Phản hồi sau khi tạo liên hệ thành công. Không trả lại thông tin cá nhân của khách hàng.
 */
public record ContactResponseDTO(
        Long id,
        String status,
        @JsonProperty("created_at") OffsetDateTime createdAt,
        String message
) {

    public static ContactResponseDTO from(Contact entity) {
        return new ContactResponseDTO(
                entity.getId(),
                entity.getStatus().name(),
                entity.getCreatedAt(),
                "Cảm ơn bạn! Chúng tôi sẽ liên hệ lại trong vòng 24 giờ."
        );
    }
}
