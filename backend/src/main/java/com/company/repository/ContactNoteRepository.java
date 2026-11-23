package com.company.repository;

import com.company.entity.ContactNote;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContactNoteRepository extends JpaRepository<ContactNote, Long> {

    List<ContactNote> findAllByContact_IdOrderByCreatedAtDesc(long contactId);

    List<ContactNote> findTop100ByAuthorUsernameInOrderByCreatedAtDesc(List<String> usernames);
}
