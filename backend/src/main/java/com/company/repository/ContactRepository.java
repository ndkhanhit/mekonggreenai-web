package com.company.repository;

import com.company.entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * UC-4.1.1.2: Repository lưu trữ dữ liệu leads.
 */
@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {
}
