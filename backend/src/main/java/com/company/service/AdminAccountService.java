package com.company.service;

import com.company.dto.AdminAccountResponse;
import com.company.dto.CreateAdminAccountRequest;
import com.company.entity.AdminAccount;
import com.company.entity.AdminRole;
import com.company.entity.ContactStatus;
import com.company.repository.ContactRepository;
import com.company.repository.AdminAccountRepository;
import com.company.repository.AdminSessionRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Locale;

@Service
public class AdminAccountService {

    private final AdminAccountRepository accountRepository;
    private final AdminSessionRepository sessionRepository;
    private final PasswordEncoder passwordEncoder;
    private final ContactRepository contactRepository;

    public AdminAccountService(
            AdminAccountRepository accountRepository,
            AdminSessionRepository sessionRepository,
            PasswordEncoder passwordEncoder,
            ContactRepository contactRepository
    ) {
        this.accountRepository = accountRepository;
        this.sessionRepository = sessionRepository;
        this.passwordEncoder = passwordEncoder;
        this.contactRepository = contactRepository;
    }

    @Transactional(readOnly = true)
    public List<AdminAccountResponse> listAccounts() {
        return accountRepository.findAll(Sort.by(Sort.Direction.ASC, "username")).stream()
                .map(AdminAccountResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<AdminAccountResponse> listEnabledEmployees() {
        return accountRepository.findAllByEnabledTrueAndRoleOrderByUsernameAsc(AdminRole.EMPLOYEE).stream()
                .map(AdminAccountResponse::from)
                .toList();
    }

    @Transactional
    public AdminAccountResponse createAccount(CreateAdminAccountRequest request) {
        String username = request.username().trim().toLowerCase(Locale.ROOT);
        if (accountRepository.existsByUsernameIgnoreCase(username)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Tên tài khoản này đã được sử dụng.");
        }

        AdminAccount account = accountRepository.save(
                new AdminAccount(username, passwordEncoder.encode(request.password()),
                        request.role() == null ? AdminRole.EMPLOYEE : request.role()));
        return AdminAccountResponse.from(account);
    }

    @Transactional
    public AdminAccountResponse updateEnabled(long id, boolean enabled, String currentUsername) {
        AdminAccount account = findAccount(id);
        if (!enabled && account.getUsername().equals(currentUsername)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Bạn không thể vô hiệu hóa tài khoản đang đăng nhập.");
        }
        if (!enabled && account.isEnabled() && account.getRole() == AdminRole.ADMIN
                && accountRepository.countByEnabledTrueAndRole(AdminRole.ADMIN) <= 1) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cần giữ lại ít nhất một tài khoản quản trị đang hoạt động.");
        }

        account.setEnabled(enabled);
        if (!enabled) {
            sessionRepository.deleteByAccount_Id(account.getId());
            contactRepository.clearAssignmentsForAccount(account.getId(), ContactStatus.NEW, ContactStatus.UNCONTACTED);
        }
        return AdminAccountResponse.from(account);
    }

    @Transactional
    public void deleteAccount(long id, String currentUsername) {
        AdminAccount account = findAccount(id);
        if (account.getUsername().equals(currentUsername)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Bạn không thể xóa tài khoản đang đăng nhập.");
        }
        if (account.isEnabled() && account.getRole() == AdminRole.ADMIN
                && accountRepository.countByEnabledTrueAndRole(AdminRole.ADMIN) <= 1) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cần giữ lại ít nhất một tài khoản quản trị đang hoạt động.");
        }
        sessionRepository.deleteByAccount_Id(account.getId());
        contactRepository.clearAssignmentsForAccount(account.getId(), ContactStatus.NEW, ContactStatus.UNCONTACTED);
        accountRepository.delete(account);
    }

    private AdminAccount findAccount(long id) {
        return accountRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy tài khoản quản trị."));
    }
}
