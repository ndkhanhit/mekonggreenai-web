package com.company.dto;

import jakarta.validation.constraints.NotNull;

public record AdminAccountStatusUpdateRequest(@NotNull Boolean enabled) {
}
