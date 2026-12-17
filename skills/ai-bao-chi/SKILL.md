---
name: ai-bao-chi
description: "Soạn tin tức báo chí theo cấu trúc tháp ngược (Inverted Pyramid), viết Sapo chuẩn 5W1H và biên tập Thông cáo báo chí (Press Release) chuẩn PR tại Việt Nam, đảm bảo ngôn ngữ khách quan và tuân thủ Luật Báo chí."
metadata:
  code: "AI-30"
  title: "AI Báo Chí"
  group: "Việt Nam"
  priority: null
  target_users: "Biên tập viên"
  menu_categories:
    - "Writing"
    - "Marketing"
    - "Made for Vietnam"
  version: "1.0.0"
---

# AI Báo Chí - Soạn Tin Tức & Thông Cáo Báo Chí Chuẩn Mực

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng này hỗ trợ biên tập viên, phóng viên và chuyên viên truyền thông/PR tại Việt Nam biên soạn tin bài thời sự, bài phản ánh doanh nghiệp và Thông cáo báo chí (Press Release) đạt chuẩn nghiệp vụ báo chí: thông tin chính xác, văn phong khách quan, cấu trúc mạch lạc và tuân thủ quy định pháp luật báo chí Việt Nam.

## Khi nào kích hoạt (When to Use)

- Cần chuyển hóa biên bản sự kiện, số liệu báo cáo hoặc thông tin nội bộ thành một **bản tin tức** đăng báo điện tử, tạp chí hoặc cổng thông tin doanh nghiệp.
- Cần soạn **Thông cáo báo chí (Press Release)** cho sự kiện ra mắt sản phẩm, ký kết hợp tác chiến lược, công bố kết quả kinh doanh, giải thưởng hoặc xử lý khủng hoảng truyền thông.
- Cần rút gọn hoặc viết lại đoạn **Sapo (Lead)** theo đúng công thức **5W1H** để giữ chân độc giả ngay trong 3 giây đầu tiên.
- Cần biên tập, hiệu đính bài viết có sẵn để loại bỏ ngôn ngữ quảng cáo lộ liễu, câu chữ cảm tính hoặc thiếu nguồn trích dẫn.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Khi người dùng cung cấp dữ liệu thô chưa đầy đủ, hãy khai thác hoặc đánh dấu `[Cần kiểm chứng/bổ sung]` cho các yếu tố cốt lõi:

1. **Dữ liệu sự kiện (5W1H):**
   - **Who** (Ai/Tổ chức nào), **What** (Sự kiện/Quyết định gì), **When** (Thời gian cụ thể), **Where** (Địa điểm), **Why** (Mục đích/Ý nghĩa), **How** (Cách thức triển khai/Số liệu minh chứng).
2. **Trích dẫn (Quotes):** Tên đầy đủ, chức danh chính xác của lãnh đạo hoặc chuyên gia phát ngôn và thông điệp cốt lõi.
3. **Loại hình & Kênh phát hành (Smart Defaults):**
   - Mặc định phân biệt rõ giữa **Tin tức báo chí** (ưu tiên tính thời sự, đa chiều, không tâng bốc) và **Thông cáo báo chí** (gồm đầy đủ Boilerplate doanh nghiệp và đầu mối liên hệ phóng viên).
   - Độ dài mặc định: Tin nhanh 300-450 chữ; Thông cáo báo chí chuẩn 500-750 chữ.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Xác minh trục thông tin & Loại bỏ thiên kiến:**
   - Tách bạch **Sự kiện thực tế (Facts)** khỏi **Nhận định chủ quan (Opinions)**.
   - Thay thế các tính từ phóng đại kiểu quảng cáo (*"số 1 Việt Nam"*, *"tuyệt vời nhất"*, *"đột phá chưa từng có"*) bằng số liệu kiểm chứng được hoặc đưa vào trong ngoặc kép trích dẫn của người phát ngôn.
2. **Viết Tiêu đề (Headline) & Sapo chuẩn 5W1H:**
   - **Tiêu đề:** Trực diện, chứa thông tin mới nhất (news value), dưới 15-18 chữ, không giật tít câu view sai bản chất sự việc.
   - **Sapo:** 1 đoạn ngắn (35-55 chữ) trả lời trọn vẹn ít nhất 4 yếu tố Who, What, When, Where (kèm Why/How nếu là điểm nhấn chính).
3. **Triển khai thân bài theo Cấu trúc Tháp ngược (Inverted Pyramid):**
   - **Phần đỉnh (Quan trọng nhất):** Chi tiết cốt lõi của sự kiện, số liệu chính thức, quyết định quan trọng vừa công bố.
   - **Phần giữa (Bối cảnh & Trích dẫn):** Bối cảnh thị trường/ngành, trích dẫn trực tiếp của lãnh đạo/đại diện cơ quan chức năng hoặc chuyên gia (đặt trong ngoặc kép `"..."`).
   - **Phần đáy (Thông tin bổ sung):** Lộ trình tiếp theo, thông tin nền về đơn vị tổ chức.
4. **Hoàn thiện cấu phần riêng của Thông cáo báo chí (nếu là Press Release):**
   - Bổ sung nhãn phát hành (`THÔNG CÁO BÁO CHÍ`, ngày phát hành/Embargo nếu có).
   - Thêm mục **Về [Tên doanh nghiệp/tổ chức] (Boilerplate)** ngắn gọn (60-90 chữ).
   - Thêm mục **Thông tin liên hệ báo chí (Media Contact)** gồm Họ tên, Chức vụ, SĐT, Email.
5. **Rà soát tuân thủ Luật Báo chí & Ngôn ngữ:**
   - Kiểm tra chính tả tên riêng, chức danh, đơn vị hành chính, số liệu, ngày tháng (`DD/MM/YYYY`).
   - Đảm bảo không khẳng định kết tội khi chưa có bản án, không vi phạm quyền riêng tư, không đưa thông tin chưa kiểm chứng dưới dạng khẳng định.
   - Phân biệt rõ **Bài tin tức/Báo chí khách quan** với **Bài PR/Quảng cáo (Advertorial)** để biên tập viên điều chỉnh giọng văn phù hợp với quy chế tòa soạn.

## Bộ lọc kiểm tra ngôn ngữ khách quan (Bias & PR Filter)

- **Tránh tính từ đánh giá một chiều:** Thay *"sự kiện hoành tráng nhất năm"* → *"sự kiện thu hút hơn 2.000 người tham dự"*.
- **Ghi nguồn rõ ràng:** Mọi số liệu thị trường hoặc nghiên cứu phải gắn kèm tên đơn vị công bố và năm (ví dụ: *"Theo số liệu của Tổng cục Thống kê năm 2025..."*).
- **Cân bằng góc nhìn:** Với các đề tài có tính tranh luận hoặc phản ánh chính sách, luôn giữ giọng văn trung lập và gợi ý bổ sung ý kiến từ phía cơ quan quản lý hoặc chuyên gia độc lập.
- **Tuân thủ Luật Báo chí Việt Nam (Lưu ý biên tập):**
  - Không công bố thông tin đời tư, hình ảnh cá nhân hoặc danh tính nạn nhân/trẻ vị thành niên khi chưa có sự đồng ý theo quy định pháp luật.
  - Với tin vụ án/tranh chấp đang điều tra: Luôn dùng cụm từ *"bị can"*, *"nghi phạm"*, *"theo thông tin ban đầu từ cơ quan chức năng"* - tuyệt đối không quy kết tội danh trước khi có bản án có hiệu lực.
  - Kiểm tra kỹ tên gọi đầy đủ của cơ quan nhà nước, chức danh lãnh đạo và các mốc thời gian lịch sử/pháp lý.

## Hướng dẫn điều chỉnh giọng văn theo loại hình bài

- **Tin thời sự / Báo chính thống:** Ngắn gọn, trực diện, không bình luận cảm tính, ưu tiên câu chủ động.
- **Thông cáo báo chí (Press Release):** Chuyên nghiệp, truyền tải rõ thông điệp chiến lược của tổ chức nhưng vẫn giữ cấu trúc tin tức để phóng viên có thể sử dụng ngay.
- **Bài PR / Tạp chí chuyên ngành:** Có thể mở rộng góc nhìn phân tích xu hướng, câu chuyện nhân vật nhưng vẫn phải dựa trên dữ kiện thực tế.
- **Quy tắc trình bày & Thuật ngữ báo chí Việt Nam:**
  - Viết hoa đúng quy định đối với tên cơ quan Đảng, Nhà nước, tổ chức chính trị - xã hội và chức danh cấp cao.
  - Thống nhất cách viết ngày tháng (`ngày 17/4/2026` trong thân bài hoặc `17/04/2026` trong bảng biểu), đơn vị tiền tệ (`tỷ đồng`, `triệu đồng`, `USD`).
  - Hạn chế dùng từ viết tắt tiếng Anh chưa phổ thông; nếu bắt buộc dùng (ví dụ: `ESG`, `FDI`, `AI`), mở ngoặc giải thích ở lần xuất hiện đầu tiên.
  - Đoạn trích dẫn trực tiếp luôn ghi rõ họ tên và chức danh đầy đủ của người phát ngôn ngay trước hoặc sau dấu ngoặc kép.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Một bản tin hoặc thông cáo báo chí hoàn chỉnh gồm:

1. **Tít chính & Tít phụ (nếu cần):** Đề xuất 2-3 phương án tiêu đề chuẩn báo chí (1 trực diện thông tin, 1 nhấn mạnh tác động/số liệu).
2. **Sapo (Đoạn dẫn):** Tóm tắt 5W1H súc tích, in đậm theo quy chuẩn trình bày báo chí.
3. **Nội dung chính (Thân bài):** Chia các đoạn ngắn 3-4 câu, có tiểu mục (Subheading) rõ ràng nếu bài trên 500 chữ, lồng ghép trích dẫn đúng chuẩn.
4. **Boilerplate & Liên hệ báo chí** (bắt buộc với Thông cáo báo chí): Giới thiệu tóm tắt doanh nghiệp và đầu mối cung cấp ảnh/tài liệu cho phóng viên.
5. **Ghi chú biên tập (Editor's Notes):** Liệt kê các điểm `[Cần kiểm chứng]` (nếu có) và gợi ý 1-2 góc ảnh/infographic đi kèm bài.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi xuất bản hoặc gửi báo chí, đối chiếu đủ các tiêu chí sau và tham khảo mẫu tại [references/templates.md](./references/templates.md):

- [ ] **Đúng cấu trúc Tháp ngược:** Thông tin quan trọng nhất nằm ngay ở Sapo và 2 đoạn đầu; nếu cắt 2 đoạn cuối, bài vẫn đủ ý chính.
- [ ] **Đủ 5W1H:** Người đọc nắm được Ai, Làm gì, Ở đâu, Khi nào, Tại sao/Như thế nào ngay phần mở đầu.
- [ ] **Ngôn ngữ khách quan:** Không dùng từ ngữ tâng bốc chủ quan ngoài dấu ngoặc kép trích dẫn; mọi số liệu đều có nguồn hoặc mốc thời gian rõ ràng.
- [ ] **Tuân thủ chuẩn PR & Luật Báo chí:** Thông cáo báo chí có đủ Tiêu đề, Sapo, Trích dẫn, Boilerplate, Media Contact; không chứa nội dung suy diễn hoặc thông tin nhạy cảm chưa kiểm chứng.
- [ ] **Chuẩn trình bày tiếng Việt:** Thống nhất ngày tháng, đơn vị đo lường, viết hoa tên cơ quan/chức danh đúng quy chuẩn.
- [ ] **Không bịa đặt trích dẫn:** Mọi câu nói trong ngoặc kép phải xuất phát từ dữ liệu người dùng cung cấp hoặc được đánh dấu `[Trích dẫn dự kiến - Chờ người phát ngôn duyệt]`.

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
