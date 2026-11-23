package com.company.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import com.company.service.AdminAuthService;
import com.company.entity.AdminRole;
import com.company.security.AdminPrincipal;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

/** Protects admin APIs with database-backed sessions issued after a successful login. */
@Component
public class AdminAuthenticationInterceptor implements HandlerInterceptor {

    public static final String AUTHENTICATED_USERNAME_ATTRIBUTE = "authenticatedAdminUsername";
    public static final String AUTHENTICATED_ADMIN_ATTRIBUTE = "authenticatedAdminPrincipal";

    private final AdminAuthService adminAuthService;

    public AdminAuthenticationInterceptor(AdminAuthService adminAuthService) {
        this.adminAuthService = adminAuthService;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws IOException {
        // CORS preflight requests do not include credentials and must reach Spring's CORS handling.
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        response.setHeader("Cache-Control", "no-store, max-age=0");
        response.setHeader("Pragma", "no-cache");

        AdminPrincipal principal = adminAuthService.authenticatedPrincipal(request.getHeader("Authorization"));
        if (principal != null) {
            request.setAttribute(AUTHENTICATED_ADMIN_ATTRIBUTE, principal);
            request.setAttribute(AUTHENTICATED_USERNAME_ATTRIBUTE, principal.username());
            if (principal.role() == AdminRole.EMPLOYEE && !isEmployeeAllowed(request)) {
                return reject(response, HttpStatus.FORBIDDEN, "Tài khoản nhân viên chỉ được xem và cập nhật yêu cầu được phân công.");
            }
            return true;
        }

        return reject(response, HttpStatus.UNAUTHORIZED, "Phiên đăng nhập đã hết hạn hoặc tài khoản đã bị vô hiệu hóa.");
    }

    private static boolean isEmployeeAllowed(HttpServletRequest request) {
        String path = request.getRequestURI();
        String method = request.getMethod();
        if ("POST".equalsIgnoreCase(method) && "/api/v1/admin/auth/logout".equals(path)) return true;
        if ("GET".equalsIgnoreCase(method) && "/api/v1/admin/contacts".equals(path)) return true;
        return path.matches("/api/v1/admin/contacts/[0-9]+/(status|notes)")
                && (("PATCH".equalsIgnoreCase(method) && path.endsWith("/status"))
                || ("GET".equalsIgnoreCase(method) && path.endsWith("/notes"))
                || ("POST".equalsIgnoreCase(method) && path.endsWith("/notes")));
    }

    private static boolean reject(HttpServletResponse response, HttpStatus status, String message) throws IOException {
        response.setStatus(status.value());
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        response.setContentType("application/json");
        response.getWriter().write("{\"message\":\"" + message + "\"}");
        return false;
    }
}
