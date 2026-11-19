package com.company.service;

import com.company.dto.ContactRequestDTO;
import com.company.dto.ContactResponseDTO;
import com.company.dto.AdminContactResponseDTO;
import com.company.entity.Contact;
import com.company.entity.ContactStatus;
import com.company.exception.ResourceNotFoundException;
import com.company.repository.ContactRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;

import java.util.Locale;
import java.util.List;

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

    public ContactService(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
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
    public List<AdminContactResponseDTO> getContactsForAdmin() {
        return contactRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .map(AdminContactResponseDTO::from)
                .toList();
    }

    @Transactional
    public AdminContactResponseDTO updateContactStatus(long id, ContactStatus status) {
        Contact contact = contactRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Yêu cầu tư vấn", id));
        contact.updateStatus(status);
        return AdminContactResponseDTO.from(contact);
    }

    private static String normalizeWhitespace(String value) {
        return value.trim().replaceAll("\\s+", " ");
    }
}
