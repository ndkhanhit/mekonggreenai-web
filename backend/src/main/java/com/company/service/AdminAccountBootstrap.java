package com.company.service;

import com.company.entity.AdminAccount;
import com.company.repository.AdminAccountRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Component
public class AdminAccountBootstrap implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminAccountBootstrap.class);

    private final AdminAccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;
    private final String username;
    private final String password;

    public AdminAccountBootstrap(
            AdminAccountRepository accountRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.bootstrap.username:}") String username,
            @Value("${app.admin.bootstrap.password:}") String password
    ) {
        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;
        this.username = username;
        this.password = password;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (accountRepository.count() > 0) return;

        if (username.isBlank() && password.isBlank()) {
            log.warn("No admin account exists. Set ADMIN_USERNAME and ADMIN_PASSWORD once to create the first persistent admin account.");
            return;
        }
        if (username.isBlank() || password.isBlank()) {
            throw new IllegalStateException("Set both ADMIN_USERNAME and ADMIN_PASSWORD to create the first admin account.");
        }

        String normalizedUsername = username.trim().toLowerCase(Locale.ROOT);
        if (!normalizedUsername.matches("[a-z0-9._-]{3,40}")) {
            throw new IllegalStateException("ADMIN_USERNAME must be 3-40 characters and use only letters, numbers, dot, underscore or hyphen.");
        }

        accountRepository.save(new AdminAccount(normalizedUsername, passwordEncoder.encode(password)));
        log.info("Created the first persistent admin account from ADMIN_USERNAME. Database accounts will be used for future logins.");
    }
}
