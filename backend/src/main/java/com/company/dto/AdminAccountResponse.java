package com.company.dto;

import com.company.entity.AdminAccount;
import com.company.entity.AdminRole;

import java.time.OffsetDateTime;

public record AdminAccountResponse(
        long id,
        String username,
        AdminRole role,
        boolean enabled,
        OffsetDateTime createdAt,
        OffsetDateTime lastLoginAt
) {

    public static AdminAccountResponse from(AdminAccount account) {
        return new AdminAccountResponse(
                account.getId(),
                account.getUsername(),
                account.getRole(),
                account.isEnabled(),
                account.getCreatedAt(),
                account.getLastLoginAt()
        );
    }
}
