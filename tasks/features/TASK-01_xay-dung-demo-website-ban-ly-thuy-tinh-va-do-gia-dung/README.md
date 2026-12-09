# TASK-01: Xây dựng sản phẩm Demo Website Bán Ly Thủy Tinh & Đồ Gia Dụng

> **Trạng thái**: 🟢 DONE
> **Ngày tạo**: 09/12/2026 | **Ngày hoàn tất**: 09/12/2026
> **Liên quan**: Yêu cầu từ khách hàng qua Zalo ([Screenshot 2026-12-09 113623.png](../../../Screenshot%202026-12-09%20113623.png))

---

## 1. Mô tả yêu cầu

### Bối cảnh & Yêu cầu từ khách hàng
Khách hàng chuyên kinh doanh **ly thủy tinh và đồ gia dụng**, đang muốn:
1. Mua mới tên miền (Domain) và Hosting, xây dựng mới hoàn toàn một website bán hàng riêng.
2. **Mục tiêu cốt lõi**: Đẩy mạnh kênh **bán ngoài sàn** (giảm phụ thuộc sàn TMĐT) bằng cách mang lại **trải nghiệm mua hàng mượt mà, tin cậy, sang trọng và dễ chốt đơn** trên website.
3. Hiện tại khách đang yêu cầu **xem mẫu website từng làm** để tham khảo trước khi quyết định book job.

### Mục tiêu của TASK-01 (Giai đoạn Demo chốt Job)
Xây dựng nhanh một **website bán hàng mẫu (interactive demo)** chuyên biệt cho ngành **Ly thủy tinh & Đồ gia dụng**, đạt tiêu chuẩn thẩm mỹ cao, chạy mượt trên cả **Mobile (ưu tiên vì khách click từ Zalo/Facebook)** và **Desktop**, có thể deploy lên link online miễn phí để gửi ngay cho khách trải nghiệm thực tế.

### Tiêu chuẩn đầu ra (Acceptance Criteria)
- Giao diện mang phong cách **tinh tế, trong trẻo, ấm cúng** (tôn lên vẻ đẹp của thủy tinh & đồ gia dụng hiện đại), hình ảnh sắc nét, bố cục rõ ràng.
- Đầy đủ luồng mua hàng trọn vẹn (**không phải giao diện tĩnh chết**):
  1. **Trang chủ (Home)**: Hero Banner nổi bật, Thanh cam kết bán hàng ngoài sàn (Đóng gói chống vỡ 3 lớp – Đổi mới 1-1 nếu bể vỡ – Kiểm hàng trước khi thanh toán – Freeship đơn từ 299k), Danh mục sản phẩm, Sản phẩm bán chạy / Flash Sale, Combo tiết kiệm (Ly + Bình / Set gia dụng), Đánh giá thực tế từ khách hàng, Tin tức/Mẹo bảo quản thủy tinh.
  2. **Trang Danh sách sản phẩm (Catalog)**: Tìm kiếm realtime, lọc theo danh mục (Ly thủy tinh, Bình nước & Bình trà, Hũ đựng thực phẩm, Đồ gia dụng bếp, Set quà tặng), lọc theo khoảng giá, dung tích/chất liệu, sắp xếp (Bán chạy, Giá tăng/giảm, Mới nhất).
  3. **Trang Chi tiết sản phẩm (Product Detail)**: Bộ sưu tập ảnh, chọn biến thể (Dung tích / Màu sắc / Quy cách: Lẻ 1 cái – Bộ 4 cái – Bộ 6 cái với giá ưu đãi theo set), thông số kỹ thuật (chịu nhiệt, borosilicate...), đánh giá khách hàng, sản phẩm liên quan, nút **Thêm vào giỏ** & **Mua ngay**.
  4. **Giỏ hàng trượt (Slide-over Cart Drawer)**: Tăng/giảm số lượng, xóa sản phẩm, thanh tiến độ Freeship (tự động tính còn thiếu bao nhiêu để được miễn phí vận chuyển), gợi ý mua kèm, áp dụng mã giảm giá (ví dụ: `GIAM10`, `FREESHIP`).
  5. **Trang Thanh toán tối ưu (1-Page Checkout)**: Điền thông tin nhanh (Họ tên, SĐT, Địa chỉ), chọn phương thức thanh toán (**COD kiểm hàng**, **Chuyển khoản VietQR** có hiển thị mã QR demo), xác nhận đơn hàng & cấp mã đơn hàng.
  6. **Tra cứu đơn hàng & Nút liên hệ nhanh**: Cho phép khách nhập SĐT / mã đơn vừa đặt để xem trạng thái đơn hàng; nút nổi liên hệ **Zalo / Hotline** cố định góc màn hình.
  7. **Trang Quản trị Demo (Mini Admin - tùy chọn xem thử)**: Hiển thị danh sách đơn hàng vừa đặt từ storefront và quản lý danh mục/sản phẩm cơ bản, giúp khách thấy rõ năng lực làm hệ thống quản lý sau này.
- Dữ liệu giỏ hàng & đơn hàng lưu bền vững trên trình duyệt (`localStorage`) qua lớp Repository để khách bấm thử đặt hàng xong có thể tra cứu lại ngay lập tức.

---

## 2. Giải pháp xử lý

### 2.1. Công nghệ đã chốt (Tương thích Hosting phổ thông – Không cần VPS)
- **Framework**: **Next.js (App Router) + TypeScript + Tailwind CSS** với cấu hình `output: 'export'` (xuất tĩnh HTML/CSS/JS thuần vào thư mục `out/`).
  - **Ưu điểm vượt trội cho khách dùng Hosting**: Chỉ cần upload lên mọi gói Shared Hosting (cPanel / DirectAdmin tại iNET, Mắt Bão, TinoHost, AZDIGI...) hoặc deploy miễn phí lên Vercel/Cloudflare Pages mà **không cần thuê VPS hay cấu hình server phức tạp**. Khi nâng cấp làm thật, có thể kết nối API PHP/MySQL ngay trên chính Hosting đó hoặc dịch vụ BaaS (Supabase/Firebase).
- **Thương hiệu mẫu (Brand Demo)**: **An Nhiên Glass & Home** — phong cách tinh tế, ấm cúng, gần gũi với khách hàng Việt Nam.
- **Hình ảnh sản phẩm**: Tạo bộ ảnh sản phẩm đồng bộ, sắc nét chuyên về ly thủy tinh, bình trà và đồ gia dụng tối giản.

### 2.2. Kiến trúc phân tầng (Thin Controller – Fat Service – SRP)
Tách biệt rõ `frontend/` và `backend/` ngay từ bản demo, sử dụng đường dẫn import tuyệt đối (`@/...`), sẵn sàng thay tầng Repository từ Mock/LocalStorage sang Database thật (PostgreSQL / MySQL / Supabase) khi khách chốt job mà **không phải viết lại Service hay UI**:

```text
src/
├── backend/
│   ├── entities/                  # 1 file = 1 thực thể (Product, Category, CartItem, Order, Voucher, Review)
│   ├── mappers/                   # Ánh xạ DTO <-> Entity (ProductMapper, OrderMapper, CartMapper)
│   ├── repositories/              # Truy vấn dữ liệu riêng từng bảng (ProductRepository, OrderRepository, VoucherRepository...)
│   ├── services/                  # Fat Service: 100% logic nghiệp vụ (tính giá theo set, Freeship, mã giảm giá, validate đơn hàng)
│   └── controllers/               # Thin Controller: nhận input, gọi Service, trả kết quả chuẩn hóa
└── frontend/
    ├── components/
    │   ├── dungchung/             # Header, Footer, ProductCard, CartDrawer, TrustBadges, FloatingZalo, Modal...
    │   └── views/                 # HomeView, CatalogView, ProductDetailView, CheckoutView, OrderTrackingView, AdminDemoView
    └── styles/                    # Design tokens, typography, animations
```

### 2.3. Lộ trình triển khai dự kiến
1. **Bước 1 — Khởi tạo dự án & Kiến trúc**: Cài đặt Next.js + TypeScript + Tailwind CSS, cấu hình alias `@/`, thiết lập bộ màu sắc & font chữ sang trọng (trắng sứ, xanh kính mờ, vàng cát/nâu ấm).
2. **Bước 2 — Xây dựng tầng Backend (Entities, Mappers, Repositories, Services, Controllers)**: Tạo bộ dữ liệu mẫu ~16–20 sản phẩm ly thủy tinh & đồ gia dụng thực tế (giá VNĐ, biến thể bộ 2/4/6 cái, thông số chịu nhiệt, đánh giá thật).
3. **Bước 3 — Xây dựng giao diện Storefront (Frontend)**:
   - Layout dùng chung (Header có tìm kiếm + giỏ hàng, Footer chuyên nghiệp, nút Zalo nổi).
   - Trang chủ chuyển đổi cao (Hero, Cam kết chống vỡ, Danh mục, Bán chạy, Combo, Đánh giá).
   - Trang Danh mục + Bộ lọc & Trang Chi tiết sản phẩm (chọn biến thể, giá theo bộ).
   - Giỏ hàng trượt (thanh tiến độ Freeship + mã giảm giá) & Trang Thanh toán 1 bước (COD / VietQR).
   - Trang Tra cứu đơn hàng & Trang Mini Admin xem đơn hàng vừa đặt.
4. **Bước 4 — Kiểm thử & Đóng gói gửi khách**: Kiểm tra responsive Mobile/Desktop, build production không lỗi, hướng dẫn đệ tử deploy lên Vercel lấy link gửi khách + kèm kịch bản tư vấn Tên miền & Hosting.

---

## 3. Hướng kiểm thử

### Kịch bản kiểm thử chức năng (Storefront & Logic)
1. **Hiển thị & Responsive**:
   - Mở trên màn hình Desktop (1440px) và Mobile (375px — mô phỏng mở link từ Zalo).
   - Kỳ vọng: Không vỡ layout, chữ dễ đọc, nút mua hàng bấm thuận tiện bằng một tay.
2. **Tìm kiếm & Lọc sản phẩm**:
   - Lọc theo danh mục "Ly thủy tinh", chọn khoảng giá, sắp xếp giá tăng dần, gõ từ khóa tìm kiếm.
   - Kỳ vọng: Danh sách cập nhật chính xác tức thì, hiển thị thông báo thân thiện khi không có kết quả.
3. **Chi tiết sản phẩm & Biến thể**:
   - Chuyển đổi quy cách từ "Lẻ 1 cái" sang "Bộ 6 cái".
   - Kỳ vọng: Giá bán, giá gốc (% giảm) và ảnh/mô tả cập nhật đúng theo biến thể.
4. **Giỏ hàng & Tính toán khuyến mãi**:
   - Thêm sản phẩm có tổng < 299.000đ → thanh Freeship hiển thị số tiền còn thiếu.
   - Tăng số lượng lên >= 299.000đ → tự động báo "Đã được Miễn phí vận chuyển".
   - Nhập mã `GIAM10` → giảm 10% đơn hàng; nhập mã sai → báo lỗi rõ ràng.
5. **Đặt hàng & Tra cứu đơn**:
   - Điền thiếu SĐT hoặc SĐT sai định dạng → hệ thống chặn và báo lỗi validate.
   - Chọn thanh toán VietQR → hiển thị thông tin chuyển khoản + mã QR.
   - Đặt hàng thành công → sinh mã đơn (VD: `DH-2026xxxx`), giỏ hàng được làm trống, tra cứu lại mã đơn ở trang "Tra cứu đơn hàng" và trong trang "Admin Demo" đều thấy đúng đơn vừa đặt.

### Kết quả kiểm thử thực tế
- **Build & Export tĩnh (`npm run build`)**: ✅ **PASS** — Biên dịch TypeScript không lỗi, xuất thành công 17 trang tĩnh (`out/`), sẵn sàng chạy trên mọi Shared Hosting (cPanel/DirectAdmin) hoặc Vercel/Netlify mà không cần VPS.
- **Kiểm thử thủ công bởi đệ tử**: ✅ **PASS** — Đệ tử đã kiểm thử và xác nhận đạt yêu cầu để gửi demo cho khách hàng.
