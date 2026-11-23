package com.company.dto;

import com.company.entity.AdminRole;
import java.time.OffsetDateTime;

public record AdminLoginResponse(
        String token,
        String tokenType,
        String username,
        AdminRole role,
        OffsetDateTime expiresAt
) {
}
