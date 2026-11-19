package com.company.dto;

import com.company.entity.Service;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.io.Serializable;
import java.time.OffsetDateTime;

/**
 * UC-2.1.1.2: DTO trả về cho API {@code GET /api/v1/services}.
 * Implements {@link Serializable} để có thể lưu vào Redis cache.
 */
public record ServiceResponseDTO(
        Long id,
        String title,
        String description,
        String icon,
        boolean published,
        @JsonProperty("created_at") OffsetDateTime createdAt
) implements Serializable {

    public static ServiceResponseDTO from(Service entity) {
        return new ServiceResponseDTO(
                entity.getId(),
                entity.getTitle(),
                entity.getDescription(),
                entity.getIcon(),
                entity.isPublished(),
                entity.getCreatedAt()
        );
    }
}
