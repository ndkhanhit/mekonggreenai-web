-- UC-1.1.1.4: Bảng lưu yêu cầu tư vấn (leads) từ khách hàng
CREATE TABLE contacts (
    id            BIGSERIAL    PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL,
    phone         VARCHAR(20)  NOT NULL,
    requirements  TEXT         NOT NULL,
    status        VARCHAR(20)  NOT NULL DEFAULT 'NEW',
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_contacts_status CHECK (status IN ('NEW', 'IN_PROGRESS', 'CONTACTED', 'CLOSED'))
);

CREATE INDEX idx_contacts_status ON contacts (status);
CREATE INDEX idx_contacts_created_at ON contacts (created_at DESC);
