package com.company.dto;

import java.time.LocalDate;

public record ContactAssignmentUpdateRequest(Long assigneeId, LocalDate workDate) {
}
