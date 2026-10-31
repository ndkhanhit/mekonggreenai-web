UPDATE services
SET title = 'Thiết kế website chuyên nghiệp',
    description = 'Thiết kế website hiện đại, dễ sử dụng và phù hợp với mục tiêu kinh doanh của doanh nghiệp.',
    icon = 'globe'
WHERE title = 'Phát triển Web';

UPDATE services
SET title = 'Phần mềm quản lý nghiệp vụ theo yêu cầu',
    description = 'Phát triển phần mềm hỗ trợ quản lý công việc và quy trình vận hành theo nhu cầu riêng của doanh nghiệp.',
    icon = 'settings'
WHERE title = 'Ứng dụng Di động';

UPDATE services
SET title = 'Tư vấn chuyển đổi số',
    description = 'Tư vấn lộ trình chuyển đổi số phù hợp cho doanh nghiệp và hợp tác xã.',
    icon = 'trending-up'
WHERE title = 'AI & Dữ liệu';

UPDATE services
SET title = 'Nghiên cứu và ứng dụng AI',
    description = 'Nghiên cứu, phát triển và ứng dụng trí tuệ nhân tạo vào các bài toán thực tế.',
    icon = 'brain'
WHERE title = 'Cloud & DevOps';

UPDATE services
SET title = 'Giải pháp công nghệ số theo nhu cầu',
    description = 'Đề xuất và triển khai giải pháp công nghệ số phù hợp với mục tiêu và nguồn lực của khách hàng.',
    icon = 'lightbulb'
WHERE title = 'Thiết kế UI/UX';

DELETE FROM services WHERE title = 'Bảo mật & Kiểm thử';