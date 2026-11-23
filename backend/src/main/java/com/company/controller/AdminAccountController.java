package com.company.controller;

import com.company.config.AdminAuthenticationInterceptor;
import com.company.dto.AdminAccountResponse;
import com.company.dto.AdminAccountStatusUpdateRequest;
import com.company.dto.CreateAdminAccountRequest;
import com.company.service.AdminAccountService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/accounts")
public class AdminAccountController {

    private final AdminAccountService adminAccountService;

    public AdminAccountController(AdminAccountService adminAccountService) {
        this.adminAccountService = adminAccountService;
    }

    @GetMapping
    public List<AdminAccountResponse> listAccounts() {
        return adminAccountService.listAccounts();
    }

    @GetMapping("/employees")
    public List<AdminAccountResponse> listEnabledEmployees() {
        return adminAccountService.listEnabledEmployees();
    }

    @PostMapping
    public ResponseEntity<AdminAccountResponse> createAccount(@Valid @RequestBody CreateAdminAccountRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminAccountService.createAccount(request));
    }

    @PatchMapping("/{id}/enabled")
    public AdminAccountResponse updateEnabled(
            @PathVariable long id,
            @Valid @RequestBody AdminAccountStatusUpdateRequest request,
            HttpServletRequest httpRequest
    ) {
        return adminAccountService.updateEnabled(id, request.enabled(), currentUsername(httpRequest));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAccount(@PathVariable long id, HttpServletRequest httpRequest) {
        adminAccountService.deleteAccount(id, currentUsername(httpRequest));
        return ResponseEntity.noContent().build();
    }

    private static String currentUsername(HttpServletRequest request) {
        return (String) request.getAttribute(AdminAuthenticationInterceptor.AUTHENTICATED_USERNAME_ATTRIBUTE);
    }
}
