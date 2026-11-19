package com.company.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.OffsetDateTime;

/**
 * UC-2.1.1.1: Entity map với bảng {@code services}.
 * <p>
 * Lưu ý: tên lớp trùng với annotation {@code @Service} của Spring, vì vậy các lớp
 * service layer phải dùng tên đầy đủ {@code org.springframework.stereotype.Service}.
 */
@Entity
@Table(name = "services")
public class Service {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 50)
    private String icon;

    @Column(nullable = false)
    private boolean published = true;

    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private OffsetDateTime createdAt;

    protected Service() {
        // Required by JPA
    }

    public Service(String title, String description, String icon, boolean published) {
        this.title = title;
        this.description = description;
        this.icon = icon;
        this.published = published;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getIcon() {
        return icon;
    }

    public boolean isPublished() {
        return published;
    }

    public void update(String title, String description, String icon, boolean published) {
        this.title = title;
        this.description = description;
        this.icon = icon;
        this.published = published;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }
}
