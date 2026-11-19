ALTER TABLE services
    ADD COLUMN published BOOLEAN NOT NULL DEFAULT TRUE;

ALTER TABLE projects
    ADD COLUMN challenge TEXT NOT NULL DEFAULT '',
    ADD COLUMN solution TEXT NOT NULL DEFAULT '',
    ADD COLUMN category VARCHAR(120) NOT NULL DEFAULT 'Giải pháp số',
    ADD COLUMN featured BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN published BOOLEAN NOT NULL DEFAULT TRUE;

UPDATE projects
SET category = CASE
    WHEN name ILIKE '%coop%' OR name ILIKE '%rice%' OR name ILIKE '%mushroom%' OR name ILIKE '%insect%' THEN 'Nông nghiệp & HTX'
    WHEN name ILIKE '%aqua%' THEN 'Thủy sản'
    WHEN name ILIKE '%trace%' THEN 'Truy xuất nguồn gốc'
    WHEN name ILIKE '%chronic%' THEN 'Y tế'
    WHEN name ILIKE '%tourism%' THEN 'Du lịch'
    WHEN name ILIKE '%microbiz%' OR name ILIKE '%innovation%' THEN 'Doanh nghiệp & AI'
    ELSE 'AI & IoT'
END;

UPDATE projects
SET featured = TRUE
WHERE name ILIKE '%coop360%' OR name ILIKE '%microbiz%' OR name ILIKE '%smartrice%';
