# WBS: Website Công ty Phần mềm

## Epic 1: Database, Infrastructure & Core Setup

*Phần này luôn chứa các công việc khởi tạo nền tảng, thiết kế CSDL và môi trường (Docker).*

### Feature 1.1: Database Schema & Migration

#### Use Case 1.1.1: Khởi tạo cấu trúc dữ liệu cốt lõi

**Mô tả:** Thiết kế các bảng dữ liệu nền tảng cho hệ thống (Quản lý dịch vụ, Dự án, Khách hàng liên hệ).
**Dependencies:** None

**Database/DevOps Tasks:**

* [x] Viết file `docker-compose.yml` để khởi chạy PostgreSQL và Redis. (path: `/docker-compose.yml`)
* [x] Tạo schema migration file cho bảng `services` (các trường: id, title, description, icon, created_at). (path: `backend/src/main/resources/db/migration/V1__Create_services_table.sql`)
* [x] Tạo schema migration file cho bảng `projects` (các trường: id, name, client, description, technologies, image_url, created_at). (path: `backend/src/main/resources/db/migration/V2__Create_projects_table.sql`)
* [x] Tạo schema migration file cho bảng `contacts` (các trường: id, customer_name, email, phone, requirements, status, created_at). (path: `backend/src/main/resources/db/migration/V3__Create_contacts_table.sql`)
* [x] Cấu hình kết nối Database trong file application properties. (path: `backend/src/main/resources/application.yml`)

## Epic 2: Core Platform & Content Management

### Feature 2.1: Quản lý thông tin Dịch vụ (Services)

#### Use Case 2.1.1: Hiển thị danh sách dịch vụ trên Landing Page

**Mô tả:** Truy xuất và hiển thị danh sách các dịch vụ phần mềm cốt lõi (Web, Mobile, AI/Data) công ty cung cấp.
**Dependencies:** Epic 1

**Backend Tasks:**

* [x] Tạo Entity `Service` map với database table. (path: `backend/src/main/java/com/company/entity/Service.java`)
* [x] Tạo Data Transfer Object `ServiceResponseDTO` cho API. (path: `backend/src/main/java/com/company/dto/ServiceResponseDTO.java`)
* [x] Tạo `ServiceRepository` interface kế thừa JpaRepository. (path: `backend/src/main/java/com/company/repository/ServiceRepository.java`)
* [x] Viết Service logic truy vấn danh sách dịch vụ từ DB. (path: `backend/src/main/java/com/company/service/ServiceService.java`)
* [x] Cấu hình Controller tạo API Endpoint `GET /api/v1/services`. (path: `backend/src/main/java/com/company/controller/ServiceController.java`)

**Frontend Tasks:**

* [x] Định nghĩa interface `IService` trong TypeScript. (path: `frontend/src/types/service.types.ts`)
* [x] Viết service gọi API `GET /api/v1/services` sử dụng Axios/Fetch. (path: `frontend/src/services/api/serviceApi.ts`)
* [x] Tạo UI Component `ServiceCard` để hiển thị thông tin rút gọn của một dịch vụ. (path: `frontend/src/components/ServiceCard/ServiceCard.tsx`)
* [x] Tạo UI Component `ServiceSection` hiển thị grid các `ServiceCard` và xử lý state. (path: `frontend/src/components/ServiceSection/ServiceSection.tsx`)
* [x] Tích hợp `ServiceSection` vào layout trang chủ. (path: `frontend/src/app/page.tsx`)

### Feature 2.2: Trang Giới thiệu Công ty (About Us) & Điều hướng

#### Use Case 2.2.1: Hiển thị câu chuyện, sứ mệnh, giá trị cốt lõi và đội ngũ chuyên gia

**Mô tả:** Cung cấp thông tin tổng quan về năng lực, tầm nhìn, cột mốc phát triển và đội ngũ lãnh đạo của công ty.
**Dependencies:** Epic 1

**Frontend Tasks:**

* [x] Cập nhật thanh điều hướng `Navbar` và `Footer` bổ sung liên kết `/about`. (path: `frontend/src/components/layout/Navbar.tsx`, `frontend/src/components/layout/Footer.tsx`)
* [x] Xây dựng trang Giới thiệu công ty (`/about`) với Sứ mệnh, Tầm nhìn, Giá trị cốt lõi, Cột mốc và Đội ngũ chuyên gia. (path: `frontend/src/app/about/page.tsx`)
* [x] Xây dựng trang `404 Not Found` đồng bộ phong cách Glassmorphism. (path: `frontend/src/app/not-found.tsx`)

## Epic 3: Portfolio & Case Studies

### Feature 3.1: Trưng bày dự án tiêu biểu (Projects Portfolio)

#### Use Case 3.1.1: Hiển thị danh sách và chi tiết dự án đã thực hiện

**Mô tả:** Giới thiệu năng lực thực thi của công ty thông qua các Case Study thực tế.
**Dependencies:** Epic 1

**Backend Tasks:**

* [x] Tạo Entity `Project` và các DTO liên quan. (path: `backend/src/main/java/com/company/entity/Project.java`)
* [x] Tạo `ProjectRepository` interface. (path: `backend/src/main/java/com/company/repository/ProjectRepository.java`)
* [x] Viết Service logic lấy danh sách tất cả dự án và chi tiết dự án theo ID. (path: `backend/src/main/java/com/company/service/ProjectService.java`)
* [x] Cấu hình Controller tạo API Endpoints `GET /api/v1/projects` và `GET /api/v1/projects/{id}`. (path: `backend/src/main/java/com/company/controller/ProjectController.java`)

**Frontend Tasks:**

* [x] Viết service gọi API danh sách và chi tiết dự án. (path: `frontend/src/services/api/projectApi.ts`)
* [x] Định nghĩa interface `IProject` trong TypeScript. (path: `frontend/src/types/project.types.ts`)
* [x] Tạo UI Component `ProjectCard` hiển thị banner và tên dự án. (path: `frontend/src/components/ProjectCard/ProjectCard.tsx`)
* [x] Xây dựng trang danh sách Portfolio với layout dạng Grid/Masonry. (path: `frontend/src/app/portfolio/page.tsx`)
* [x] Xây dựng trang chi tiết dự án hiển thị mô tả, stack công nghệ và kết quả. (path: `frontend/src/app/portfolio/[id]/page.tsx`)

## Epic 4: Customer Interaction & Lead Generation

### Feature 4.1: Hệ thống Liên hệ & Báo giá

#### Use Case 4.1.1: Khách hàng gửi yêu cầu tư vấn phần mềm

**Mô tả:** Cho phép khách hàng tiềm năng điền form để lại thông tin và yêu cầu dự án.
**Dependencies:** Epic 1

**Backend Tasks:**

* [x] Tạo Entity `Contact` và `ContactRequestDTO`. (path: `backend/src/main/java/com/company/entity/Contact.java`)
* [x] Tạo `ContactRepository` để lưu trữ dữ liệu leads. (path: `backend/src/main/java/com/company/repository/ContactRepository.java`)
* [x] Viết Service logic validate dữ liệu, lưu thông tin vào DB. (path: `backend/src/main/java/com/company/service/ContactService.java`)
* [x] Cấu hình Controller tạo API Endpoint `POST /api/v1/contacts`. (path: `backend/src/main/java/com/company/controller/ContactController.java`)

**Frontend Tasks:**

* [x] Định nghĩa schema validation cho form liên hệ (ví dụ dùng Zod/Yup). (path: `frontend/src/utils/validators/contactSchema.ts`)
* [x] Viết service POST data lên API `/api/v1/contacts`. (path: `frontend/src/services/api/contactApi.ts`)
* [x] Tạo UI Component `ContactForm` (Gồm Tên, Email, SĐT, Mô tả yêu cầu). (path: `frontend/src/components/ContactForm/ContactForm.tsx`)
* [x] Xử lý state React Hook Form và component thông báo (Toast) khi submit thành công/lỗi. (path: `frontend/src/components/ContactForm/ContactForm.tsx`)
* [x] Tích hợp `ContactForm` vào trang Liên hệ. (path: `frontend/src/app/contact/page.tsx`)