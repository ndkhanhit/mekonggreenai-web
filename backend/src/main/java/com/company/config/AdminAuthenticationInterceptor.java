package com.company.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;

/** Protects admin APIs with credentials supplied through server environment variables. */
@Component
public class AdminAuthenticationInterceptor implements HandlerInterceptor {

    private final String configuredUsername;
    private final String configuredPassword;

    public AdminAuthenticationInterceptor(
            @Value("${app.admin.username:}") String configuredUsername,
            @Value("${app.admin.password:}") String configuredPassword
    ) {
        this.configuredUsername = configuredUsername;
        this.configuredPassword = configuredPassword;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws IOException {
        // CORS preflight requests do not include credentials and must reach Spring's CORS handling.
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        response.setHeader("Cache-Control", "no-store, max-age=0");
        response.setHeader("Pragma", "no-cache");

        if (configuredUsername.isBlank() || configuredPassword.isBlank()) {
            return reject(response, HttpStatus.SERVICE_UNAVAILABLE,
                    "Chưa cấu hình tài khoản quản trị trên backend.");
        }

        if (isAuthorized(request.getHeader("Authorization"))) {
            return true;
        }

        return reject(response, HttpStatus.UNAUTHORIZED, "Thông tin đăng nhập quản trị không đúng.");
    }

    private boolean isAuthorized(String authorization) {
        if (authorization == null || !authorization.regionMatches(true, 0, "Basic ", 0, 6)) {
            return false;
        }

        try {
            byte[] decoded = Base64.getDecoder().decode(authorization.substring(6).trim());
            String credentials = new String(decoded, StandardCharsets.UTF_8);
            int separator = credentials.indexOf(':');
            if (separator < 0) return false;

            byte[] username = credentials.substring(0, separator).getBytes(StandardCharsets.UTF_8);
            byte[] password = credentials.substring(separator + 1).getBytes(StandardCharsets.UTF_8);
            boolean usernameMatches = MessageDigest.isEqual(
                    configuredUsername.getBytes(StandardCharsets.UTF_8), username);
            boolean passwordMatches = MessageDigest.isEqual(
                    configuredPassword.getBytes(StandardCharsets.UTF_8), password);
            return usernameMatches & passwordMatches;
        } catch (IllegalArgumentException ex) {
            return false;
        }
    }

    private static boolean reject(HttpServletResponse response, HttpStatus status, String message) throws IOException {
        response.setStatus(status.value());
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        response.setContentType("application/json");
        response.getWriter().write("{\"message\":\"" + message + "\"}");
        return false;
    }
}
