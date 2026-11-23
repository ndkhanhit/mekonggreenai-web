ALTER TABLE contacts
    DROP CONSTRAINT chk_contacts_status;

ALTER TABLE contacts
    ADD CONSTRAINT chk_contacts_status
        CHECK (status IN ('UNCONTACTED', 'NEW', 'IN_PROGRESS', 'CONTACTED', 'CLOSED'));

ALTER TABLE contacts
    ADD COLUMN work_date DATE;

UPDATE contacts
SET status = 'UNCONTACTED'
WHERE status = 'NEW' AND assigned_to_account_id IS NULL;

UPDATE contacts
SET work_date = CURRENT_DATE
WHERE assigned_to_account_id IS NOT NULL AND work_date IS NULL;

CREATE INDEX idx_contacts_work_date_status
    ON contacts(work_date, status, created_at DESC);
