package com.company.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.OffsetDateTime;

/**
 * UC-3.1.1.1: Entity map với bảng {@code projects}.
 * Cột {@code technologies} và {@code results} lưu dạng text, được tách thành danh sách ở tầng DTO.
 */
@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(nullable = false, length = 200)
    private String client;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String technologies;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String results;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String challenge = "";

    @Column(nullable = false, columnDefinition = "TEXT")
    private String solution = "";

    @Column(nullable = false, length = 120)
    private String category = "Giải pháp số";

    @Column(nullable = false)
    private boolean featured;

    @Column(nullable = false)
    private boolean published = true;

    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private OffsetDateTime createdAt;

    public Project() {
        // Required by JPA
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getClient() {
        return client;
    }

    public String getDescription() {
        return description;
    }

    public String getTechnologies() {
        return technologies;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public String getResults() {
        return results;
    }

    public String getChallenge() {
        return challenge;
    }

    public String getSolution() {
        return solution;
    }

    public String getCategory() {
        return category;
    }

    public boolean isFeatured() {
        return featured;
    }

    public boolean isPublished() {
        return published;
    }

    public void update(
            String name,
            String client,
            String description,
            String technologies,
            String imageUrl,
            String results,
            String challenge,
            String solution,
            String category,
            boolean featured,
            boolean published
    ) {
        this.name = name;
        this.client = client;
        this.description = description;
        this.technologies = technologies;
        this.imageUrl = imageUrl;
        this.results = results;
        this.challenge = challenge;
        this.solution = solution;
        this.category = category;
        this.featured = featured;
        this.published = published;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }
}
