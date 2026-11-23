package com.company.controller;

import com.company.dto.AdminContactResponseDTO;
import com.company.dto.AdminContactNoteResponse;
import com.company.dto.ContactAssignmentUpdateRequest;
import com.company.dto.ContactNoteCreateRequest;
import com.company.dto.ContactStatusUpdateRequest;
import com.company.config.AdminAuthenticationInterceptor;
import com.company.security.AdminPrincipal;
import com.company.service.ContactService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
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
    public List<AdminContactResponseDTO> listContacts(HttpServletRequest request) {
        return contactService.getContactsForAdmin(currentAdmin(request));
    }

    @PatchMapping("/{id}/status")
    public AdminContactResponseDTO updateStatus(
            @PathVariable long id,
            @Valid @RequestBody ContactStatusUpdateRequest request,
            HttpServletRequest httpRequest
    ) {
        return contactService.updateContactStatus(id, request.status(), currentAdmin(httpRequest));
    }

    @PatchMapping("/{id}/assignee")
    public AdminContactResponseDTO assignContact(
            @PathVariable long id,
            @RequestBody ContactAssignmentUpdateRequest request
    ) {
        return contactService.assignContact(id, request.assigneeId(), request.workDate());
    }

    @GetMapping("/{id}/notes")
    public List<AdminContactNoteResponse> listNotes(@PathVariable long id, HttpServletRequest request) {
        return contactService.listNotes(id, currentAdmin(request));
    }

    @PostMapping("/{id}/notes")
    public AdminContactNoteResponse addNote(
            @PathVariable long id,
            @Valid @RequestBody ContactNoteCreateRequest request,
            HttpServletRequest httpRequest
    ) {
        return contactService.addNote(id, request.content(), currentAdmin(httpRequest));
    }

    private static AdminPrincipal currentAdmin(HttpServletRequest request) {
        return (AdminPrincipal) request.getAttribute(AdminAuthenticationInterceptor.AUTHENTICATED_ADMIN_ATTRIBUTE);
    }
}
