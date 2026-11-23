package com.company.service;

import com.company.dto.AdminLoginResponse;
import com.company.entity.AdminAccount;
import com.company.entity.AdminSession;
import com.company.security.AdminPrincipal;
import com.company.repository.AdminAccountRepository;
import com.company.repository.AdminSessionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Locale;
import java.util.UUID;

@Service
public class AdminAuthService {

    private static final int SESSION_LIFETIME_DAYS = 30;
    private final AdminAccountRepository accountRepository;
    private final AdminSessionRepository sessionRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecureRandom secureRandom = new SecureRandom();
    private final String dummyPasswordHash;

    public AdminAuthService(
            AdminAccountRepository accountRepository,
            AdminSessionRepository sessionRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.accountRepository = accountRepository;
        this.sessionRepository = sessionRepository;
        this.passwordEncoder = passwordEncoder;
        this.dummyPasswordHash = passwordEncoder.encode(UUID.randomUUID().toString());
    }

    @Transactional
    public AdminLoginResponse login(String suppliedUsername, String suppliedPassword) {
        String username = suppliedUsername.trim().toLowerCase(Locale.ROOT);
        AdminAccount account = accountRepository.findByUsername(username).orElse(null);
        String passwordHash = account == null ? dummyPasswordHash : account.getPasswordHash();
        boolean passwordMatches = passwordEncoder.matches(suppliedPassword, passwordHash);

        if (account == null || !account.isEnabled() || !passwordMatches) {
            if (accountRepository.count() == 0) {
                throw new ResponseStatusException(
                        HttpStatus.SERVICE_UNAVAILABLE,
                        "Chưa có tài khoản quản trị. Hãy cấu hình ADMIN_USERNAME và ADMIN_PASSWORD để tạo tài khoản đầu tiên, rồi khởi động lại backend."
                );
            }
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Tài khoản hoặc mật khẩu chưa chính xác.");
        }

        OffsetDateTime now = OffsetDateTime.now(ZoneOffset.UTC);
        sessionRepository.deleteByExpiresAtBefore(now);
        byte[] tokenBytes = new byte[32];
        secureRandom.nextBytes(tokenBytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(tokenBytes);
        OffsetDateTime expiresAt = now.plusDays(SESSION_LIFETIME_DAYS);

        account.setLastLoginAt(now);
        sessionRepository.save(new AdminSession(account, hashToken(token), now, expiresAt));
        return new AdminLoginResponse(token, "Bearer", account.getUsername(), account.getRole(), expiresAt);
    }

    @Transactional(readOnly = true)
    public AdminPrincipal authenticatedPrincipal(String authorizationHeader) {
        String token = bearerToken(authorizationHeader);
        if (token.isEmpty()) return null;

        AdminSession session = sessionRepository.findByTokenHash(hashToken(token)).orElse(null);
        if (session == null || !session.getExpiresAt().isAfter(OffsetDateTime.now(ZoneOffset.UTC))) {
            return null;
        }

        AdminAccount account = session.getAccount();
        return account.isEnabled()
                ? new AdminPrincipal(account.getId(), account.getUsername(), account.getRole())
                : null;
    }

    @Transactional
    public void logout(String authorizationHeader) {
        String token = bearerToken(authorizationHeader);
        if (!token.isEmpty()) sessionRepository.deleteByTokenHash(hashToken(token));
    }

    private static String bearerToken(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.regionMatches(true, 0, "Bearer ", 0, 7)) {
            return "";
        }
        return authorizationHeader.substring(7).trim();
    }

    private String hashToken(String token) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256").digest(token.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 is unavailable", ex);
        }
    }
}
