package com.company.entity;

/**
 * Vòng đời xử lý một yêu cầu tư vấn (lead). Khớp với CHECK constraint trong V3 migration.
 */
public enum ContactStatus {
    NEW,
    IN_PROGRESS,
    CONTACTED,
    CLOSED
}
