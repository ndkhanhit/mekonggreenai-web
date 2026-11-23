package com.company.repository;

import com.company.entity.Contact;
import com.company.entity.ContactStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * UC-4.1.1.2: Repository lưu trữ dữ liệu leads.
 */
@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {

    java.util.List<Contact> findAllByAssignedTo_IdOrderByCreatedAtDesc(long accountId);

    @Query("select c from Contact c join fetch c.assignedTo " +
            "where c.status = :status and c.workDate <= :cutoff " +
            "order by c.workDate asc, c.createdAt desc")
    List<Contact> findUnstartedOverdueContacts(
            @Param("status") ContactStatus status,
            @Param("cutoff") LocalDate cutoff
    );

    @Modifying
    @Query("update Contact c set c.assignedTo = null, c.workDate = null, " +
            "c.status = case when c.status = :newStatus then :uncontactedStatus else c.status end " +
            "where c.assignedTo.id = :accountId")
    void clearAssignmentsForAccount(
            @Param("accountId") long accountId,
            @Param("newStatus") ContactStatus newStatus,
            @Param("uncontactedStatus") ContactStatus uncontactedStatus
    );
}
