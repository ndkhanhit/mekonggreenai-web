-- UC-1.1.1.2: Bảng dịch vụ phần mềm công ty cung cấp
CREATE TABLE services (
    id          BIGSERIAL    PRIMARY KEY,
    title       VARCHAR(150) NOT NULL,
    description TEXT         NOT NULL,
    icon        VARCHAR(50)  NOT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_services_created_at ON services (created_at);
