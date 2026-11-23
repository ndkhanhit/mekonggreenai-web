package com.company.security;

import com.company.entity.AdminRole;

public record AdminPrincipal(long accountId, String username, AdminRole role) {
}
