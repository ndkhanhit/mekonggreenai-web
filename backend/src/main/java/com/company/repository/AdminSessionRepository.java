package com.company.repository;

import com.company.entity.AdminSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.OffsetDateTime;
import java.util.Optional;

public interface AdminSessionRepository extends JpaRepository<AdminSession, Long> {

    Optional<AdminSession> findByTokenHash(String tokenHash);

    void deleteByTokenHash(String tokenHash);

    void deleteByAccount_Id(long accountId);

    void deleteByExpiresAtBefore(OffsetDateTime expiresAt);
}
