-- UC-1.1.1.3: Bảng dự án tiêu biểu (Portfolio / Case Study)
CREATE TABLE projects (
    id           BIGSERIAL    PRIMARY KEY,
    name         VARCHAR(200) NOT NULL,
    client       VARCHAR(200) NOT NULL,
    description  TEXT         NOT NULL,
    -- Danh sách công nghệ, phân tách bằng dấu phẩy. Ví dụ: 'Next.js,Spring Boot,PostgreSQL'
    technologies TEXT         NOT NULL DEFAULT '',
    image_url    VARCHAR(500),
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_projects_created_at ON projects (created_at DESC);
