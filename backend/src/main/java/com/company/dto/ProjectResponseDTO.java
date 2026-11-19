package com.company.dto;

import com.company.entity.Project;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.io.Serializable;
import java.time.OffsetDateTime;
import java.util.Arrays;
import java.util.List;

/**
 * UC-3.1.1.1: DTO trả về cho API {@code GET /api/v1/projects} và {@code GET /api/v1/projects/{id}}.
 */
public record ProjectResponseDTO(
        Long id,
        String name,
        String client,
        String description,
        List<String> technologies,
        @JsonProperty("image_url") String imageUrl,
        List<String> results,
        String challenge,
        String solution,
        String category,
        boolean featured,
        boolean published,
        @JsonProperty("created_at") OffsetDateTime createdAt
) implements Serializable {

    public static ProjectResponseDTO from(Project entity) {
        return new ProjectResponseDTO(
                entity.getId(),
                entity.getName(),
                entity.getClient(),
                entity.getDescription(),
                split(entity.getTechnologies(), ","),
                entity.getImageUrl(),
                split(entity.getResults(), "\n"),
                entity.getChallenge(),
                entity.getSolution(),
                entity.getCategory(),
                entity.isFeatured(),
                entity.isPublished(),
                entity.getCreatedAt()
        );
    }

    private static List<String> split(String raw, String delimiter) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }
        return Arrays.stream(raw.split(delimiter))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
    }
}
