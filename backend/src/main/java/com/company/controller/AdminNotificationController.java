package com.company.controller;

import com.company.config.AdminAuthenticationInterceptor;
import com.company.dto.AdminNotificationResponse;
import com.company.security.AdminPrincipal;
import com.company.service.AdminNotificationService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/notifications")
public class AdminNotificationController {

    private final AdminNotificationService notificationService;

    public AdminNotificationController(AdminNotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public List<AdminNotificationResponse> listNotifications(HttpServletRequest request) {
        AdminPrincipal actor = (AdminPrincipal) request.getAttribute(AdminAuthenticationInterceptor.AUTHENTICATED_ADMIN_ATTRIBUTE);
        return notificationService.listNotifications(actor);
    }
}
