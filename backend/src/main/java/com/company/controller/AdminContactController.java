package com.company.controller;

import com.company.dto.AdminContactResponseDTO;
import com.company.dto.ContactStatusUpdateRequest;
import com.company.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** API quản trị yêu cầu tư vấn; được bảo vệ bởi AdminAuthenticationInterceptor. */
@RestController
@RequestMapping("/api/v1/admin/contacts")
public class AdminContactController {

    private final ContactService contactService;

    public AdminContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping
    public List<AdminContactResponseDTO> listContacts() {
        return contactService.getContactsForAdmin();
    }

    @PatchMapping("/{id}/status")
    public AdminContactResponseDTO updateStatus(
            @PathVariable long id,
            @Valid @RequestBody ContactStatusUpdateRequest request
    ) {
        return contactService.updateContactStatus(id, request.status());
    }
}
