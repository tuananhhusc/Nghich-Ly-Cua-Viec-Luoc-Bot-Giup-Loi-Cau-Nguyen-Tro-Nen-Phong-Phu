# Magis Trong Linh Đạo Inhã

Ấn bản chuyên khảo kỹ thuật số xuất bản toàn văn báo cáo nghiên cứu *“Magis Trong Linh Đạo Inhã: Nghịch Lý Của Việc Lược Bớt Giúp Lời Cầu Nguyện Trở Nên Phong Phú”*, xây dựng bằng **Next.js 16 (App Router, Static Export)**, **TypeScript** và **Tailwind CSS v4**.

## Tính năng chính
- Đọc và biên dịch trực tiếp toàn văn từ `content/magis-linh-dao-i-nha.md` lúc build, kèm kiểm định tự động toàn vẹn nội dung (`npm run verify:content`).
- Bố cục đọc học thuật 2 cột (Mục lục cố định bên trái + Chế độ tập trung), hộp thoại Tìm kiếm nội bài (`Ctrl K`), chuyển đổi chế độ **Ban ngày / Kinh Chiều**, tùy chỉnh cỡ chữ (`A− / A / A+`), tối ưu in ấn A4 và hỗ trợ đầy đủ di động.
- Tích hợp 3 thành phần trực quan tương tác chuẩn WAI-ARIA Tabs:
  1. **Hình 1:** Sơ đồ khái niệm *Lược bớt tiếng ồn và bận tâm mở ra không gian cho sự phong phú của ân sủng*.
  2. **Hình 2:** *Phễu giản lược 5 tầng trong sách Linh Thao* và *Dòng thời gian giáo huấn điều độ (1522 đến 1550s)*.
  3. **Hình 3:** *La bàn phân định* đối chiếu 3 trạng thái và 3 tình huống thực hành phân định.
- Hệ thống 12 chú giải thuật ngữ Linh Thao tương tác và thư mục 92 nguồn trích dẫn có liên kết hai chiều.

## Chạy cục bộ

```bash
npm install
npm run dev
```

## Kiểm định & xuất bản tĩnh

```bash
npm run typecheck
npm run lint
npm run build
npm run verify:content -- --html out/index.html
```

## Triển khai GitHub Pages
Workflow `.github/workflows/deploy-pages.yml` tự động build static export vào `out/` và triển khai lên GitHub Pages mỗi khi push lên nhánh `main`.
