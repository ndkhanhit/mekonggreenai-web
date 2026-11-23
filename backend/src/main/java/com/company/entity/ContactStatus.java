package com.company.entity;

/**
 * Vòng đời xử lý yêu cầu tư vấn. Bao gồm hàng chờ trước khi admin phân công.
 */
public enum ContactStatus {
    UNCONTACTED,
    NEW,
    IN_PROGRESS,
    CONTACTED,
    CLOSED
}
