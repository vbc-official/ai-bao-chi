# AI Báo Chí

> **EN:** Draft news articles and press releases | **VI:** Soạn tin tức và thông cáo báo chí
> **Target Users / Đối tượng:** Editors / Biên tập viên | **Group:** Việt Nam | **Categories:** `Writing, Marketing, Made for Vietnam`

Draft news articles and press releases. Soạn tin tức và thông cáo báo chí.

---

## When to Use / Khi nào sử dụng

- Cần chuyển hóa biên bản sự kiện, số liệu báo cáo hoặc thông tin nội bộ thành một **bản tin tức** đăng báo điện tử, tạp chí hoặc cổng thông tin doanh nghiệp.
- Cần soạn **Thông cáo báo chí (Press Release)** cho sự kiện ra mắt sản phẩm, ký kết hợp tác chiến lược, công bố kết quả kinh doanh, giải thưởng hoặc xử lý khủng hoảng truyền thông.
- Cần rút gọn hoặc viết lại đoạn **Sapo (Lead)** theo đúng công thức **5W1H** để giữ chân độc giả ngay trong 3 giây đầu tiên.
- Cần biên tập, hiệu đính bài viết có sẵn để loại bỏ ngôn ngữ quảng cáo lộ liễu, câu chữ cảm tính hoặc thiếu nguồn trích dẫn.

## Workflow / Quy trình thực hiện

1. **Xác minh trục thông tin & Loại bỏ thiên kiến:**
2. **Viết Tiêu đề (Headline) & Sapo chuẩn 5W1H:**
3. **Triển khai thân bài theo Cấu trúc Tháp ngược (Inverted Pyramid):**
4. **Hoàn thiện cấu phần riêng của Thông cáo báo chí (nếu là Press Release):**
5. **Rà soát tuân thủ Luật Báo chí & Ngôn ngữ:**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-bao-chi/SKILL.md](./skills/ai-bao-chi/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-bao-chi/references/templates.md](./skills/ai-bao-chi/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-bao-chi.git
```

### Antigravity (Plugin)
Copy `ai-bao-chi/` into your plugins directory / Chép thư mục `ai-bao-chi/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-bao-chi\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-bao-chi/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-bao-chi/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-bao-chi/SKILL.md` and bilingual templates in `skills/ai-bao-chi/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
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

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
