# AI Báo Chí

> **Mô tả:** Soạn tin tức và thông cáo báo chí
> **Đối tượng:** Biên tập viên | **Nhóm:** Việt Nam | **Danh mục:** `Writing, Marketing, Made for Vietnam`

Soạn tin tức và thông cáo báo chí.

---

## Khi nào sử dụng

- Cần chuyển hóa biên bản sự kiện, số liệu báo cáo hoặc thông tin nội bộ thành một **bản tin tức** đăng báo điện tử, tạp chí hoặc cổng thông tin doanh nghiệp.
- Cần soạn **Thông cáo báo chí (Press Release)** cho sự kiện ra mắt sản phẩm, ký kết hợp tác chiến lược, công bố kết quả kinh doanh, giải thưởng hoặc xử lý khủng hoảng truyền thông.
- Cần rút gọn hoặc viết lại đoạn **Sapo (Lead)** theo đúng công thức **5W1H** để giữ chân độc giả ngay trong 3 giây đầu tiên.
- Cần biên tập, hiệu đính bài viết có sẵn để loại bỏ ngôn ngữ quảng cáo lộ liễu, câu chữ cảm tính hoặc thiếu nguồn trích dẫn.

## Quy trình thực hiện

1. **Xác minh trục thông tin & Loại bỏ thiên kiến:**
2. **Viết Tiêu đề (Headline) & Sapo chuẩn 5W1H:**
3. **Triển khai thân bài theo Cấu trúc Tháp ngược (Inverted Pyramid):**
4. **Hoàn thiện cấu phần riêng của Thông cáo báo chí (nếu là Press Release):**
5. **Rà soát tuân thủ Luật Báo chí & Ngôn ngữ:**

## Tài liệu bên trong

- [skills/ai-bao-chi/SKILL.md](./skills/ai-bao-chi/SKILL.md) - Tài liệu hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và tiêu chuẩn kiểm tra.
- [skills/ai-bao-chi/references/templates.md](./skills/ai-bao-chi/references/templates.md) - Biểu mẫu và ví dụ thực tế sẵn sàng áp dụng.

---

## Hướng dẫn cài đặt

```bash
git clone https://github.com/vbc-official/ai-bao-chi.git
```

### Antigravity (Dạng Plugin)
Chép thư mục `ai-bao-chi/` vào thư mục plugins:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-bao-chi\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-bao-chi/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Dạng Skill độc lập)
Chép thư mục `skills/ai-bao-chi/` vào `~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án của bạn.

---

## Chức năng Cốt lõi

1. **Thực thi AI có cấu trúc:** Nạp toàn bộ quy trình vận hành trong `skills/ai-bao-chi/SKILL.md` và biểu mẫu chuẩn tại `skills/ai-bao-chi/references/templates.md`.
2. **Kiểm tra dữ liệu đầu vào:** Xác thực các trường ngữ cảnh bắt buộc (`goal`, `context`, `audience`, `outputFormat`) trước khi thực thi.

### Câu lệnh mẫu
- *"Cần chuyển hóa biên bản sự kiện, số liệu báo cáo hoặc thông tin nội bộ thành một bản tin tức đăng báo điện tử, tạp chí hoặc cổng thông tin doanh nghiệp"*
- *"Cần soạn Thông cáo báo chí (Press Release) cho sự kiện ra mắt sản phẩm, ký kết hợp tác chiến lược, công bố kết quả kinh doanh, giải thưởng hoặc xử lý khủng hoảng truyền thông"*
- *"Cần rút gọn hoặc viết lại đoạn Sapo (Lead) theo đúng công thức 5W1H để giữ chân độc giả ngay trong 3 giây đầu tiên"*

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Bản quyền (c) 2026 Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC).
Xuất bản bởi [Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC)](https://github.com/vbc-official).
