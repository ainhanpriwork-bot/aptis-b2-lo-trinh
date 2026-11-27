# Lộ trình Aptis B2 · 84 ngày

Trang web tự học Aptis B2 trong 12 tuần, chỉ dùng tài liệu ôn thi của người học (không có nội dung tự soạn).

Mở `index.html` bằng trình duyệt là dùng được, hoặc dùng bản online: https://ainhanpriwork-bot.github.io/aptis-b2-lo-trinh/

**Lưu tiến độ:** bấm nút 👤 để tạo hồ sơ riêng cho từng người (nhiều người dùng chung một máy không bị lẫn). Tiến độ chỉ lưu trên trình duyệt, không gửi lên máy chủ nào; để chuyển sang máy khác, dùng “Tải file tiến độ” rồi “Nhập file tiến độ” trên máy mới.

## Nội dung
- **Lộ trình 84 ngày**: mỗi ngày có kế hoạch học, phần học trong ngày và bài kiểm tra cuối ngày tự chấm (cần đạt ≥ 80%). Ngày 7 mỗi tuần là ôn tập; ngày 73, 76, 80, 83 thi thử.
- **Máy chấm**: bài test chấm tự động toàn bộ, không có ô tự chấm. Listening và từ vựng chấm theo đáp án; Writing và Speaking chấm theo tiêu chí Aptis (hoàn thành yêu cầu, ngữ pháp & chính tả, từ vựng, liên kết, giọng văn email, độ trôi chảy) ra điểm ước lượng theo thang từng part (Writing P1 0–3, P2–P3 0–5, P4 0–6; Speaking P1–P3 0–5, P4 0–6). Speaking ghi âm qua micro; trên Chrome/Edge máy chuyển giọng nói thành chữ để chấm nội dung. Đây là điểm ước lượng bằng quy tắc tự động, không thay giám khảo.
- **Listening và Reading mỗi ngày**: ngày học nào cũng có đủ Listening Part 1–4 (câu mới của hôm đó + câu cũ ôn lại, ưu tiên câu từng sai) và Reading Part 1–4 trong file của cô. Toàn bộ câu Listening mới được học hết trong tuần 1–6; từ tuần 7 chỉ còn ôn.
- **Listening**
  - Part 1: ngân hàng 216 câu (2 bộ).
  - Part 2 (câu 14): 12 chủ đề có lời thoại và đáp án.
  - Part 3 (câu 15): 10 chủ đề có hội thoại và đáp án Man / Woman / Both.
  - Part 4 (câu 16–17): 34 topic trắc nghiệm + 23 topic bộ đáp án.
  - Liên kết tới trang luyện 17 đề online (Part 1 + Part 4), kèm bảng ghi điểm.
- **Writing**: 38 đề, 16 đề trọng điểm, có bàn luyện viết đếm chữ.
- **Speaking**
  - Part 1: 17 câu hỏi kèm bài mẫu.
  - Part 2: 35 đề, Part 3: 43 đề (đề ★ là đề in đậm/trọng điểm), có ảnh đề, câu hỏi và bài mẫu.
  - Part 4 (aim B1): 45 đề, 6 bài mẫu gộp đề, 4 đề dị, các form và TEMPLATE B1 dễ học.
- **Từ vựng**: 25 chủ đề × 15 từ (nghĩa, ví dụ, phát âm), gắn với đề của từng ngày. Phần này do trợ lý soạn, không có trong tài liệu gốc.
  - Đồng hồ luyện nói 30s / 45s / 1 phút chuẩn bị + 2 phút, ghi âm.

## Cập nhật nội dung
Dữ liệu nằm trong `src/lis*.js` (Listening), `src/sp.js` + `src/spforms.js` + `img/sp/` (Speaking Part 2–4), `src/vocab.js` (từ vựng) và `data/*.txt` (đề Viết, Speaking Part 1, ghi chú). Sau khi sửa, dựng lại trang:

```
node src/build.js data src/app.html index.html
```
