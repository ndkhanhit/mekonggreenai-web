package com.company.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.time.OffsetDateTime;
import java.time.LocalDate;
import java.time.ZoneOffset;

/**
 * UC-4.1.1.1: Entity map với bảng {@code contacts} (leads từ form liên hệ).
 */
@Entity
@Table(name = "contacts")
public class Contact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "customer_name", nullable = false, length = 100)
    private String customerName;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String requirements;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ContactStatus status = ContactStatus.UNCONTACTED;

    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_to_account_id")
    private AdminAccount assignedTo;

    @Column(name = "work_date")
    private LocalDate workDate;

    protected Contact() {
        // Required by JPA
    }

    public Contact(String customerName, String email, String phone, String requirements) {
        this.customerName = customerName;
        this.email = email;
        this.phone = phone;
        this.requirements = requirements;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null) {
            createdAt = OffsetDateTime.now(ZoneOffset.UTC);
        }
    }

    public Long getId() {
        return id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getRequirements() {
        return requirements;
    }

    public ContactStatus getStatus() {
        return status;
    }

    public void updateStatus(ContactStatus status) {
        this.status = status;
    }

    public LocalDate getWorkDate() {
        return workDate;
    }

    public void setWorkDate(LocalDate workDate) {
        this.workDate = workDate;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }

    public AdminAccount getAssignedTo() {
        return assignedTo;
    }

    public void assignTo(AdminAccount account) {
        this.assignedTo = account;
    }
}
