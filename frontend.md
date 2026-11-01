Frontend Blueprint: Website Công ty Phần mềm
1. Context & UX Vision
Mô tả: Website đại diện cho công ty phần mềm với mục tiêu trưng bày năng lực thông qua danh sách dịch vụ và dự án, đồng thời tối ưu hóa tỷ lệ chuyển đổi khách hàng tiềm năng qua form liên hệ. Giao diện áp dụng phong cách Minimalist và Glassmorphism, đảm bảo trải nghiệm mượt mà, chuyên nghiệp và có độ tin cậy cao.
Tech Stack: Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod, Axios.   
wbs.md
2. Dependencies Setup
Yêu cầu Antigravity chạy các lệnh sau (nếu chưa cài):
[x] Cài đặt thư viện cốt lõi: npm install axios framer-motion lucide-react clsx tailwind-merge
[x] Cài đặt thư viện Form & Validation: npm install react-hook-form @hookform/resolvers zod react-toastify
3. File Structure
Antigravity cần tạo/chỉnh sửa các file sau theo đúng kiến trúc từ tài liệu:
frontend/src/types/service.types.ts: Định nghĩa interface IService.   
wbs.md
frontend/src/types/project.types.ts: Định nghĩa interface IProject.   
wbs.md
frontend/src/services/api/serviceApi.ts: Xử lý gọi API dịch vụ.   
wbs.md
frontend/src/services/api/projectApi.ts: Xử lý gọi API dự án.   
wbs.md
frontend/src/utils/validators/contactSchema.ts: Chứa schema validation bằng Zod.   
wbs.md
frontend/src/services/api/contactApi.ts: Xử lý gọi API liên hệ.   
wbs.md
frontend/src/components/ServiceCard/ServiceCard.tsx: UI Component thẻ dịch vụ rút gọn.   
wbs.md
frontend/src/components/ServiceSection/ServiceSection.tsx: UI Component hiển thị grid dịch vụ.   
wbs.md
frontend/src/components/ProjectCard/ProjectCard.tsx: UI Component hiển thị banner và tên dự án.   
wbs.md
frontend/src/components/ContactForm/ContactForm.tsx: Component form thu thập thông tin khách hàng.   
wbs.md
frontend/src/app/page.tsx: Layout trang chủ tích hợp ServiceSection.   
wbs.md
frontend/src/app/about/page.tsx: Trang giới thiệu công ty, sứ mệnh, giá trị cốt lõi và đội ngũ chuyên gia.
frontend/src/app/portfolio/page.tsx: Trang danh sách Portfolio dạng Grid/Masonry.   
wbs.md
frontend/src/app/portfolio/[id]/page.tsx: Trang chi tiết dự án (mô tả, công nghệ, kết quả).   
wbs.md
frontend/src/app/contact/page.tsx: Trang liên hệ tích hợp ContactForm.   
wbs.md
4. Implementation Tasks cho Antigravity
File: frontend/src/components/ServiceSection/ServiceSection.tsx
[x] Setup: Import React, ServiceCard, framer-motion, và hook gọi dữ liệu.   
wbs.md
[x] State Management: Khởi tạo các state/hooks: services (mảng IService), isLoading (boolean), error (string).   
wbs.md
[x] Logic: Dùng useEffect gọi serviceApi.getServices() để fetch danh sách.   
wbs.md
[x] UI Rendering:
Render thẻ <section> semantic chứa grid các ServiceCard.   
wbs.md
Áp dụng Tailwind classes: grid gap-6 container mx-auto py-16.
[x] Micro-interaction: Thêm Skeleton loading state khi isLoading là true. Áp dụng Framer Motion staggerChildren để thẻ dịch vụ hiện ra mượt mà.
[x] Responsive: Đảm bảo bố cục đổi từ grid-cols-1 (mobile) sang md:grid-cols-2 lg:grid-cols-3.
File: frontend/src/components/ServiceCard/ServiceCard.tsx
[x] Setup: Import IService interface, Lucide icons (tương ứng với icon trong data).   
wbs.md
[x] UI Rendering:
Semantic HTML với <article>. Hiển thị tiêu đề, mô tả và icon.   
wbs.md
Áp dụng Tailwind classes: bg-white/50 backdrop-blur-md border border-gray-100 p-6 rounded-2xl shadow-sm.
[x] Micro-interaction: Thêm hiệu ứng hover:-translate-y-2 hover:shadow-xl transition-all duration-300.
[x] Accessibility: Bổ sung aria-label cho bài viết và thẻ tabIndex.
File: frontend/src/components/ProjectCard/ProjectCard.tsx
[x] Setup: Import IProject, Next/Image, framer-motion.   
wbs.md
[x] UI Rendering:
Render banner hình ảnh và tên dự án.   
wbs.md
Áp dụng Tailwind classes: group relative overflow-hidden rounded-xl cursor-pointer.
[x] Micro-interaction: Khi hover, hiển thị overlay tối màu kèm thông tin text trượt lên (translate-y-0 từ translate-y-full), ảnh nền zoom nhẹ (group-hover:scale-110 transition-transform).
[x] Accessibility: Thuộc tính alt chi tiết cho hình ảnh banner.
File: frontend/src/components/ContactForm/ContactForm.tsx
[x] Setup: Import useForm (React Hook Form), zodResolver, contactSchema, toast (từ react-toastify).   
wbs.md
[x] State Management: Khởi tạo form với các field: Tên, Email, SĐT, Mô tả yêu cầu. Cấu hình state isSubmitting.   
wbs.md
[x] Logic: Viết hàm onSubmit gọi contactApi.postContact(data). Hiển thị Toast thông báo thành công hoặc lỗi dựa trên response.   
wbs.md
[x] UI Rendering:
Render <form> với các thẻ <input>, <textarea>.   
wbs.md
Áp dụng Tailwind classes: flex flex-col gap-4 w-full max-w-lg mx-auto. Các input dùng focus:ring-2 focus:ring-blue-500 rounded-lg bg-gray-50.
[x] Micro-interaction: Nút Submit thêm spinner quay tròn khi isSubmitting=true và vô hiệu hóa nút (disabled:opacity-50).
[x] Accessibility: Liên kết <label> với id của <input>, tự động focus field lỗi đầu tiên bằng React Hook Form. Hiển thị text lỗi (text-red-500) rành mạch hỗ trợ screen reader (aria-invalid, aria-describedby).
5. Integration Notes
Kết nối với API Endpoint dịch vụ: GET /api/v1/services.   
wbs.md
Kết nối với API Endpoint dự án (danh sách & chi tiết): GET /api/v1/projects và GET /api/v1/projects/{id}.   
wbs.md
Kết nối với API Endpoint tạo liên hệ: POST /api/v1/contacts.   
wbs.md
Data Model dự kiến trả về cho Service:
{
  "id": 1,
  "title": "Web Development",
  "description": "High-performance scalable applications.",
  "icon": "globe",
  "created_at": "2023-01-01T10:00:00Z"
}
Data Model dự kiến POST lên Contact:

{
  "customer_name": "Nguyen Van A",
  "email": "a.nguyen@email.com",
  "phone": "0987654321",
  "requirements": "I need a scalable ecommerce platform."
}