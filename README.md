# HCM-AquaCleaner — Website Đồ án Kỹ năng mềm (FIT–HCMUS)

**Môn học:** Kỹ năng mềm (`CSC10121`)  
**Lớp:** `26C10` · **Nhóm 04:** *Tháng Tư là lời nói dối của em*  
**Trường:** Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (FIT–HCMUS)

> *“Lách ngõ hẹp – Dẹp rác kênh – Xanh dòng nước”*

## Cấu trúc thư mục

```text
hcm-aquacleaner/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── model-viewer.min.js
├── assets/
│   ├── fonts/          # Font Inter tự lưu trữ (.woff2 + LICENSE)
│   ├── images/         # Ảnh minh họa, 5 cụm hệ thống & minh chứng (.webp)
│   └── models/         # Mô hình 3D robot.glb + model-viewer LICENSE
└── docs/
    ├── hop-dong-nhom.pdf
    └── bao-cao-ke-hoach.pdf
```

## Các tính năng chính

- **Trình xem mô hình 3D tương tác (`model-viewer`):** Hỗ trợ xoay, phóng to, chọn góc nhìn nhanh (Phối cảnh / Mặt trên / Mặt bên), tự xoay và ảnh chờ `poster` giúp hiển thị tức thì.
- **Minh họa chuyển động 5 hệ thống kỹ thuật:** Năng lượng mặt trời, hai bánh guồng công tác, băng tải ngăn gai & nghiền nén rác, camera thường & hồng ngoại, điều khiển vô tuyến & cảm biến báo đầy 90%.
- **Mô phỏng quy trình vận hành 5 bước:** Chuyển bước thủ công hoặc tự động chạy từ trạm bờ đến điểm tập kết.
- **Nhúng Video Sản phẩm YouTube:** Tích hợp video chính thức của nhóm kèm chọn nhanh 5 phân đoạn theo mốc thời gian.
- **Hồ sơ Tiến độ, Minh chứng & Hợp đồng Nhóm:** Biểu đồ lộ trình Gantt 9 tuần, thư viện minh chứng có Lightbox phóng to (Mindmap, Ý tưởng nền tảng, Xây Cầu, Mô hình 3D), tóm tắt biên bản họp, hợp đồng nhóm và bảng tiêu chí đánh giá thành viên.

## Hướng dẫn cập nhật lên GitHub Pages

1. Giải nén toàn bộ thư mục này vào nhánh chính (`main`) của repository `hcm-aquacleaner` (xóa các file cũ nằm rời rạc ở thư mục gốc để repo sạch gọn).
2. Commit và push lên GitHub; GitHub Pages sẽ tự động xuất bản trang mới từ `index.html`.
