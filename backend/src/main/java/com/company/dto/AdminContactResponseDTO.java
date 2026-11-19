package com.company.dto;

import com.company.entity.Contact;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.OffsetDateTime;

/** Chỉ trả thông tin yêu cầu cho các API quản trị đã xác thực. */
public record AdminContactResponseDTO(
        Long id,
        @JsonProperty("customer_name") String customerName,
        String email,
        String phone,
        String requirements,
        String status,
        @JsonProperty("created_at") OffsetDateTime createdAt
) {
    public static AdminContactResponseDTO from(Contact contact) {
        return new AdminContactResponseDTO(
                contact.getId(),
                contact.getCustomerName(),
                contact.getEmail(),
                contact.getPhone(),
                contact.getRequirements(),
                contact.getStatus().name(),
                contact.getCreatedAt()
        );
    }
}
