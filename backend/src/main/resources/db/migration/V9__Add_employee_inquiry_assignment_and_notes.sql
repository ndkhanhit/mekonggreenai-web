ALTER TABLE admin_accounts
    ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'ADMIN';

ALTER TABLE admin_accounts
    ADD CONSTRAINT chk_admin_accounts_role CHECK (role IN ('ADMIN', 'EMPLOYEE'));

ALTER TABLE contacts
    ADD COLUMN assigned_to_account_id BIGINT REFERENCES admin_accounts(id) ON DELETE SET NULL;

CREATE INDEX idx_contacts_assigned_to_created_at
    ON contacts(assigned_to_account_id, created_at DESC);

CREATE TABLE contact_notes (
    id BIGSERIAL PRIMARY KEY,
    contact_id BIGINT NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    author_username VARCHAR(40) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_contact_notes_contact_created_at
    ON contact_notes(contact_id, created_at DESC);
