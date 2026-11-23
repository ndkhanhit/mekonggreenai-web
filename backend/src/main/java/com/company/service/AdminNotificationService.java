package com.company.service;

import com.company.dto.AdminNotificationResponse;
import com.company.entity.AdminRole;
import com.company.entity.ContactStatus;
import com.company.repository.AdminAccountRepository;
import com.company.repository.ContactNoteRepository;
import com.company.repository.ContactRepository;
import com.company.security.AdminPrincipal;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class AdminNotificationService {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private final ContactRepository contactRepository;
    private final ContactNoteRepository contactNoteRepository;
    private final AdminAccountRepository adminAccountRepository;

    public AdminNotificationService(
            ContactRepository contactRepository,
            ContactNoteRepository contactNoteRepository,
            AdminAccountRepository adminAccountRepository
    ) {
        this.contactRepository = contactRepository;
        this.contactNoteRepository = contactNoteRepository;
        this.adminAccountRepository = adminAccountRepository;
    }

    @Transactional(readOnly = true)
    public List<AdminNotificationResponse> listNotifications(AdminPrincipal actor) {
        if (actor.role() != AdminRole.ADMIN) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Chỉ admin mới có thể xem thông báo.");
        }

        LocalDate overdueCutoff = LocalDate.now(BUSINESS_ZONE).minusDays(1);
        List<AdminNotificationResponse> notifications = new ArrayList<>();
        contactRepository.findUnstartedOverdueContacts(ContactStatus.NEW, overdueCutoff)
                .stream()
                .map(AdminNotificationResponse::overdue)
                .forEach(notifications::add);

        List<String> employeeUsernames = adminAccountRepository.findAllByRoleOrderByUsernameAsc(AdminRole.EMPLOYEE)
                .stream()
                .map(account -> account.getUsername())
                .toList();
        if (!employeeUsernames.isEmpty()) {
            contactNoteRepository.findTop100ByAuthorUsernameInOrderByCreatedAtDesc(employeeUsernames)
                    .stream()
                    .map(AdminNotificationResponse::employeeUpdate)
                    .forEach(notifications::add);
        }

        notifications.sort(Comparator
                .comparingInt((AdminNotificationResponse item) -> "OVERDUE".equals(item.type()) ? 0 : 1)
                .thenComparing(AdminNotificationResponse::createdAt, Comparator.reverseOrder()));
        return notifications.stream().limit(150).toList();
    }
}
