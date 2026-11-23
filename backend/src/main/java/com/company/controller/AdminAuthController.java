package com.company.controller;

import com.company.dto.AdminLoginRequest;
import com.company.dto.AdminLoginResponse;
import com.company.service.AdminAuthService;
import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/auth")
public class AdminAuthController {

    private final AdminAuthService adminAuthService;

    public AdminAuthController(AdminAuthService adminAuthService) {
        this.adminAuthService = adminAuthService;
    }

    @PostMapping("/login")
    public AdminLoginResponse login(
            @Valid @RequestBody AdminLoginRequest request,
            HttpServletResponse response
    ) {
        response.setHeader("Cache-Control", "no-store, max-age=0");
        response.setHeader("Pragma", "no-cache");
        return adminAuthService.login(request.username(), request.password());
    }

    @PostMapping("/logout")
    public void logout(jakarta.servlet.http.HttpServletRequest request) {
        adminAuthService.logout(request.getHeader("Authorization"));
    }
}
