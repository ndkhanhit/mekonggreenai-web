package com.company.repository;

import com.company.entity.AdminAccount;
import com.company.entity.AdminRole;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AdminAccountRepository extends JpaRepository<AdminAccount, Long> {

    Optional<AdminAccount> findByUsername(String username);

    boolean existsByUsernameIgnoreCase(String username);

    long countByEnabledTrue();

    long countByEnabledTrueAndRole(AdminRole role);

    List<AdminAccount> findAllByEnabledTrueAndRoleOrderByUsernameAsc(AdminRole role);

    List<AdminAccount> findAllByRoleOrderByUsernameAsc(AdminRole role);

    List<AdminAccount> findAll(Sort sort);
}
