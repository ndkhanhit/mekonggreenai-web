package com.company.service;

import com.company.dto.ContactRequestDTO;
import com.company.dto.ContactResponseDTO;
import com.company.dto.AdminContactResponseDTO;
import com.company.dto.AdminContactNoteResponse;
import com.company.entity.AdminAccount;
import com.company.entity.AdminRole;
import com.company.entity.Contact;
import com.company.entity.ContactNote;
import com.company.entity.ContactStatus;
import com.company.exception.ResourceNotFoundException;
import com.company.repository.AdminAccountRepository;
import com.company.repository.ContactRepository;
import com.company.repository.ContactNoteRepository;
import com.company.security.AdminPrincipal;
import org.springframework.http.HttpStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.data.domain.Sort;

import java.util.Locale;
import java.util.List;
import java.time.LocalDate;
import java.time.ZoneId;

/**
 * UC-4.1.1.3: Validate, chuẩn hóa và lưu thông tin yêu cầu tư vấn vào DB.
 * <p>
 * Ràng buộc định dạng được kiểm tra bằng Bean Validation ở controller ({@code @Valid});
 * service chịu trách nhiệm chuẩn hóa dữ liệu trước khi lưu.
 */
@Service
public class ContactService {

    private static final Logger log = LoggerFactory.getLogger(ContactService.class);

    private final ContactRepository contactRepository;
    private final ContactNoteRepository contactNoteRepository;
    private final AdminAccountRepository adminAccountRepository;

    public ContactService(
            ContactRepository contactRepository,
            ContactNoteRepository contactNoteRepository,
            AdminAccountRepository adminAccountRepository
    ) {
        this.contactRepository = contactRepository;
        this.contactNoteRepository = contactNoteRepository;
        this.adminAccountRepository = adminAccountRepository;
    }

    @Transactional
    public ContactResponseDTO createContact(ContactRequestDTO request) {
        Contact contact = new Contact(
                normalizeWhitespace(request.customerName()),
                request.email().trim().toLowerCase(Locale.ROOT),
                request.phone().replaceAll("[\\s.-]", ""),
                request.requirements().trim()
        );

        Contact saved = contactRepository.save(contact);
        log.info("New lead received: id={}", saved.getId());
        return ContactResponseDTO.from(saved);
    }

    @Transactional(readOnly = true)
    public List<AdminContactResponseDTO> getContactsForAdmin(AdminPrincipal actor) {
        List<Contact> contacts = actor.role() == AdminRole.EMPLOYEE
                ? contactRepository.findAllByAssignedTo_IdOrderByCreatedAtDesc(actor.accountId())
                : contactRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
        return contacts
                .stream()
                .map(AdminContactResponseDTO::from)
                .toList();
    }

    @Transactional
    public AdminContactResponseDTO updateContactStatus(long id, ContactStatus status, AdminPrincipal actor) {
        Contact contact = findContactForActor(id, actor);
        if (status == ContactStatus.UNCONTACTED && actor.role() == AdminRole.EMPLOYEE) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nhân viên không thể chuyển yêu cầu về hàng chờ chưa liên hệ.");
        }
        ContactStatus previousStatus = contact.getStatus();
        contact.updateStatus(status);
        if (actor.role() == AdminRole.EMPLOYEE && previousStatus != status) {
            String update = "Nhân viên đã đổi trạng thái: " + statusLabel(previousStatus) + " → " + statusLabel(status) + ".";
            contactNoteRepository.save(new ContactNote(contact, actor.username(), update));
        }
        if (status == ContactStatus.UNCONTACTED) {
            contact.assignTo(null);
            contact.setWorkDate(null);
        }
        return AdminContactResponseDTO.from(contact);
    }

    @Transactional
    public AdminContactResponseDTO assignContact(long id, Long assigneeId, LocalDate workDate) {
        Contact contact = findContact(id);
        if (assigneeId == null) {
            contact.assignTo(null);
            contact.setWorkDate(null);
            if (contact.getStatus() == ContactStatus.NEW) contact.updateStatus(ContactStatus.UNCONTACTED);
        } else {
            AdminAccount assignee = adminAccountRepository.findById(assigneeId)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy tài khoản nhân viên."));
            if (assignee.getRole() != AdminRole.EMPLOYEE || !assignee.isEnabled()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Chỉ có thể phân công cho nhân viên đang hoạt động.");
            }
            contact.assignTo(assignee);
            if (contact.getStatus() == ContactStatus.UNCONTACTED) contact.updateStatus(ContactStatus.NEW);
            contact.setWorkDate(workDate == null ? LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh")) : workDate);
        }
        return AdminContactResponseDTO.from(contact);
    }

    @Transactional(readOnly = true)
    public List<AdminContactNoteResponse> listNotes(long contactId, AdminPrincipal actor) {
        findContactForActor(contactId, actor);
        return contactNoteRepository.findAllByContact_IdOrderByCreatedAtDesc(contactId).stream()
                .map(AdminContactNoteResponse::from)
                .toList();
    }

    @Transactional
    public AdminContactNoteResponse addNote(long contactId, String content, AdminPrincipal actor) {
        Contact contact = findContactForActor(contactId, actor);
        ContactNote note = contactNoteRepository.save(new ContactNote(contact, actor.username(), content.trim()));
        return AdminContactNoteResponse.from(note);
    }

    private Contact findContactForActor(long id, AdminPrincipal actor) {
        Contact contact = findContact(id);
        if (actor.role() == AdminRole.EMPLOYEE
                && (contact.getAssignedTo() == null || !contact.getAssignedTo().getId().equals(actor.accountId()))) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy yêu cầu được phân công cho bạn.");
        }
        return contact;
    }

    private Contact findContact(long id) {
        return contactRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Yêu cầu tư vấn", id));
    }

    private static String statusLabel(ContactStatus status) {
        return switch (status) {
            case UNCONTACTED -> "Chưa liên hệ";
            case NEW -> "Cần liên hệ";
            case IN_PROGRESS -> "Đang tư vấn";
            case CONTACTED -> "Chờ khách phản hồi";
            case CLOSED -> "Đã kết thúc";
        };
    }

    private static String normalizeWhitespace(String value) {
        return value.trim().replaceAll("\\s+", " ");
    }
}
