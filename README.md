# Mekong Green AI Website

Website giới thiệu và tiếp nhận nhu cầu tư vấn của **Công ty TNHH Công nghệ Mekong Green AI**. Website tập trung vào các dịch vụ thiết kế website, phần mềm quản lý, chuyển đổi số và nghiên cứu ứng dụng AI cho doanh nghiệp, hợp tác xã.

## Tính năng

- Landing page giới thiệu thương hiệu, năng lực và dịch vụ.
- Danh sách dịch vụ được lấy từ Spring Boot API.
- Portfolio dự án có bộ lọc và trang chi tiết case study.
- Biểu mẫu liên hệ có kiểm tra dữ liệu ở frontend và backend.
- Lưu thông tin liên hệ vào PostgreSQL.
- Cache dữ liệu dịch vụ và dự án bằng Redis.
- Giao diện responsive, tiếng Việt, hỗ trợ dark visual style và hiệu ứng chuyển động.

## Kiến trúc

```text
Trình duyệt
    │
    ├── Next.js 16 / React 19 (:3010)
    │       └── REST/JSON
    │
    └── Spring Boot 3.5 (:8095)
            ├── PostgreSQL 16 (:5442)
            └── Redis 7 (:6392)
```

### Công nghệ sử dụng

| Thành phần | Công nghệ |
| --- | --- |
| Frontend | Next.js 16.4.3, React 19.3, TypeScript |
| Giao diện | Tailwind CSS 4, Framer Motion, Lucide React |
| Form | React Hook Form, Zod, React Toastify |
| Backend | Spring Boot 3.5.16, Java 17 |
| Dữ liệu | Spring Data JPA, PostgreSQL 16 |
| Cache | Redis 7, Spring Cache |
| Migration | Flyway |
| Hạ tầng | Docker Compose |

## Cấu trúc thư mục

```text
mekonggreenai/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/company/
│       │   ├── config/       # CORS và cấu hình ứng dụng
│       │   ├── controller/   # REST API
│       │   ├── dto/          # Request/response DTO
│       │   ├── entity/       # JPA entity
│       │   ├── exception/    # Xử lý lỗi tập trung
│       │   ├── repository/   # Repository
│       │   └── service/      # Business logic
│       └── resources/
│           ├── application.yml
│           └── db/migration/ # Flyway migrations
├── frontend/
│   ├── package.json
│   └── src/
│       ├── app/              # Home, Portfolio, Contact
│       ├── components/       # Thành phần giao diện dùng lại
│       ├── services/api/     # HTTP client và API modules
│       ├── types/            # TypeScript types
│       └── utils/            # Tiện ích và schema validation
├── docker-compose.yml
└── docs/
```

## Yêu cầu môi trường

- Node.js 20 trở lên và npm.
- JDK 17 trở lên.
- Maven 3.9 trở lên.
- Docker Desktop hoặc Docker Engine kèm Docker Compose.

## Chạy dự án ở local

### 1. Khởi động PostgreSQL và Redis

Từ thư mục gốc:

```bash
docker compose up -d
docker compose ps
```

Các cổng mặc định:

- PostgreSQL: `localhost:5442`
- Redis: `localhost:6392`

### 2. Chạy backend

Mở terminal tại thư mục `backend`:

```bash
mvn spring-boot:run
```

Backend chạy tại `http://localhost:8095`. Flyway sẽ tự động tạo schema và dữ liệu mẫu khi ứng dụng khởi động.

### 3. Chạy frontend

Mở terminal khác tại thư mục `frontend`:

```bash
npm install
npm run dev -- --port 3010
```

Mở website tại `http://localhost:3010`.

> Port `3010` được dùng mặc định trong cấu hình CORS của backend. Nếu chạy frontend ở port khác, hãy cập nhật `CORS_ALLOWED_ORIGINS` hoặc truyền origin tương ứng khi khởi động backend.

## Biến môi trường

Các giá trị sau có thể ghi đè bằng biến môi trường.

### Backend

| Biến | Mặc định | Mô tả |
| --- | --- | --- |
| `SERVER_PORT` | `8095` | Cổng HTTP của backend |
| `DB_HOST` | `localhost` | Host PostgreSQL |
| `DB_PORT` | `5442` | Cổng PostgreSQL |
| `DB_NAME` | `company_db` | Tên database |
| `DB_USERNAME` | `company` | Tài khoản database |
| `DB_PASSWORD` | `company_secret` | Mật khẩu database |
| `DB_POOL_SIZE` | `10` | Kích thước connection pool |
| `REDIS_HOST` | `localhost` | Host Redis |
| `REDIS_PORT` | `6392` | Cổng Redis |
| `CACHE_TYPE` | `redis` | Loại cache |
| `CACHE_TTL` | `10m` | Thời gian sống cache |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3010,http://127.0.0.1:3010` | Origin được phép gọi API |

### Frontend

Tạo file `frontend/.env.local` khi cần thay đổi địa chỉ backend:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8095
NEXT_PUBLIC_SITE_URL=http://localhost:3010
```

`NEXT_PUBLIC_API_BASE_URL` là URL gốc; frontend tự nối thêm `/api/v1`.

## API

Base URL: `http://localhost:8095/api/v1`

| Method | Endpoint | Mô tả |
| --- | --- | --- |
| `GET` | `/services` | Lấy danh sách dịch vụ |
| `GET` | `/projects` | Lấy danh sách dự án |
| `GET` | `/projects/{id}` | Lấy chi tiết một dự án |
| `POST` | `/contacts` | Gửi thông tin liên hệ/tư vấn |

Ví dụ gửi liên hệ:

```bash
curl -X POST http://localhost:8095/api/v1/contacts \
  -H "Content-Type: application/json" \
  -d "{\"fullName\":\"Nguyen Van A\",\"email\":\"vana@example.com\",\"phoneNumber\":\"0987654321\",\"companyName\":\"Tech Corp\",\"message\":\"Can tu van giai phap AI.\"}"
```

## Database migration

Flyway quản lý migration trong `backend/src/main/resources/db/migration`:

- `V1`: Tạo bảng dịch vụ.
- `V2`: Tạo bảng dự án.
- `V3`: Tạo bảng liên hệ.
- `V4`: Bổ sung kết quả/KPI cho dự án.
- `V5`: Thêm dữ liệu mẫu.
- `V6`: Cập nhật dữ liệu dịch vụ Mekong Green AI.

## Kiểm tra và build

Frontend:

```bash
cd frontend
npm run lint
npm run build
```

Backend:

```bash
cd backend
mvn test
mvn package
```

## Liên hệ

- Địa chỉ: 183 Hà Huy Tập, Long Xuyên, An Giang
- Điện thoại/Zalo: [0858 300 789](tel:+84858300789)
- Website: [megatechaiag.com](https://www.megatechaiag.com)

## License

Dự án được phát hành theo [MIT License](https://opensource.org/licenses/MIT).
