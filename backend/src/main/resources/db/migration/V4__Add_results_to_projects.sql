-- Bổ sung cột "kết quả" cho trang chi tiết dự án (Use Case 3.1.1 - hiển thị mô tả, stack công nghệ và kết quả).
-- Mỗi kết quả nằm trên một dòng (phân tách bằng ký tự xuống dòng).
ALTER TABLE projects ADD COLUMN results TEXT NOT NULL DEFAULT '';
