package com.company.dto;

import com.company.entity.ContactStatus;
import jakarta.validation.constraints.NotNull;

public record ContactStatusUpdateRequest(
        @NotNull(message = "Vui lòng chọn trạng thái") ContactStatus status
) {
}
