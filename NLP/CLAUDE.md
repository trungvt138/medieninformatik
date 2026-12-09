# NLP (HAW Hamburg, WiSe 26/27): ngữ cảnh cho Claude

Trạng thái cập nhật lần cuối: **09.12.2026**.

## Cách làm việc với user

- Trả lời bằng **tiếng Việt**. Thuật ngữ chuyên môn, tên hàm và tiêu đề slide giữ nguyên tiếng Anh/Đức.
- Đây là bài học: user **tự viết code**. Claude giải thích, đưa khung hàm, gợi ý, test case và review code. Claude không viết lời giải hộ, trừ khi user yêu cầu rõ (ví dụ "sửa đi", "đề xuất luôn"). Khi user nói "không đưa đáp án" thì tuyệt đối không đưa.
- Khi review: đọc notebook trên đĩa (parse JSON bằng `python3 -c "import json; ..."`), chỉ ra lỗi, giải thích vì sao sai, và gợi ý cách sửa. Nếu user nói đã lưu mà file không đổi, kiểm tra `mtime` trước khi kết luận.
- Hay sửa notebook trực tiếp trong VS Code. Nếu Claude sửa file `.ipynb` trên đĩa, nhắc user **Revert/Reload**, không Save đè bản cũ.
- Lúc vấn đáp user phải giải thích được từng dòng code, nên luôn giải thích *vì sao*, không chỉ *cái gì*.

## Git

- Repo gốc: `Medieninformatik/` (GitHub `trungvt138/medieninformatik`). Commit thẳng lên `main`, đây là workflow của repo.
- Commit message dạng `[NLP] project1: <mô tả ngắn>`.
- Chỉ `git add` đúng file liên quan. **Không bao giờ commit**:
  - `epds/` hay `NLP/project-1/epds/`: dữ liệu môn học, không được chia sẻ ra ngoài
  - các thay đổi chỉ là metadata trong `project-1-starter/faq/notebooks/*.ipynb`
  - `WebProgramming/state-management-demo/package-lock.json`

## Project 1: Tìm lỗi bất thường (Auffälligkeiten) trong EPD

- Thư mục: `NLP/nlp_team5_project1/`. Đề bài: `Aufgabenstellung.pdf`. Code mẫu FAQ: `NLP/project-1-starter/faq/`.
- **Nộp code: 13.12.2026** (zip lên Moodle, kèm Eigenständigkeitserklärung nộp riêng). **Thuyết trình và vấn đáp: 17.12.2026.**
- Đầu vào: một thư mục chứa các file `epd_<ID>_with_anomalies.md`. Đầu ra: CSV với các cột `id,line,type`. Một finding được tính là trúng khi khớp `(id, line, type)`. Số dòng bắt đầu từ 1 và có tính cả dòng trống.
- 4 loại lỗi: `spelling` (Wortliste + Wortähnlichkeit), `format` (regex), `extra_word` (lặp từ, n-gram), `advertising` (vectorize + classifier).
- Phải nộp: `README.md`, hướng dẫn cài đặt và chạy (`GETTING_STARTED.md`), code, kết quả đánh giá trên validation (P/R/F1 + TP/FP/FN theo từng loại, kèm ví dụ, trong một file Markdown như `RESULTS.md`), và `BEITRAEGE_UND_KI.md` (ghi rõ việc dùng KI, kể cả Claude).
- `CLAUDE.md` này nằm ở `NLP/`, **bên ngoài** thư mục project, nên không lọt vào file zip nộp bài.

### Dữ liệu (không có trong git, tải từ Teams General/project-1/epds)

Đặt vào `nlp_team5_project1/epds/`:
```
epds/training/{markdown,anomaly_markdown,pdf}/, epds/training/findings.csv      (100 EPD)
epds/validation/{markdown,anomaly_markdown,pdf}/, epds/validation/findings.csv  (50 EPD)
```
`findings.csv` có các cột: `id,line,type,original_line,anomaly_line`.

### Những gì đã biết về dữ liệu

- Training: 1347 findings: spelling 400, advertising 347, format 300, extra_word 300. Validation: 671 findings (200/171/150/150).
- **advertising:** có 47 dòng quảng cáo có `original_line == anomaly_line`, tức quảng cáo đã nằm sẵn trong bản gốc. Vì vậy `training/markdown` **không sạch hoàn toàn** về mặt quảng cáo.
- **format:** 4 nhóm theo `original_line`: epd 57, date 80, percent 82, en 81 (tổng 300). Các pattern nằm trong `FORMAT_GROUP_PATTERNS` của notebook, và thứ tự trong dict quan trọng.
  - Số khai báo đôi khi dùng **soft hyphen `\xad`** thay vì `-`, ví dụ `EPD\xadVDP\xad2021...`.
  - Ngày tháng có hai dạng `dd.mm.yyyy` và `dd/mm/yyyy`.
  - Số tiêu chuẩn có khi viết `EN15804` không có khoảng trắng.
  - Trong training **không có lỗi ISO nào**. 8 dòng chứa ISO đều có lỗi nằm ở số EN.
  - Các kiểu sửa: ngày (tháng 13, ngày 32, ngày hết hạn trước ngày cấp → phải so sánh với dòng khác trong cùng tài liệu), phần trăm (`75 → 75.0.5`, `85 → 85..0`), số tiêu chuẩn (`15804 → 158O4 / 15B04 / 1580A`), số khai báo (`-` → `/`, đuôi `EN → E9`).

### Trạng thái `project1.ipynb` (một notebook duy nhất, theo ý user)

Đã xong, có test bằng `assert`:
- Cell import: `Path`, `csv`, `ndiff`, `re`. Đường dẫn: `training_dir`, `input_dir`, `training_findings_path`.
- `document_id(path)`, `read_lines(path)`, `read_documents(folder)` (key là ID), `read_findings(path)`, `count_errors(findings)`, `show_changes(findings, error_types, limit, show_context)`.
- Section `# Analasys: format`: `format_rows`, `FORMAT_GROUP_PATTERNS`, `format_group(line)`, đếm nhóm.

Việc dọn dẹp nhỏ (còn tồn): tham số `error_types` nên đổi thành `error_type`; sửa chính tả tiêu đề `Analasys`; bỏ `findings = []` thừa trong `read_findings`; viết ô Markdown ghi chú cho phân tích format; Restart, Run All và lưu để xóa output cũ.

### Việc tiếp theo (kế hoạch đến hạn nộp)

1. **Pipeline (làm ngay):**
   - `check_line(line) -> list[str]`
   - `check_folder(folder) -> list[dict]` (dùng `read_lines` + `document_id`)
   - `write_predictions(predictions, path)` (CSV `id,line,type`, xem FAQ 04)
   - đánh giá P/R/F1 theo từng loại so với `epds/validation/findings.csv`. Có thể dùng lại `project-1-starter/faq/notebooks/evaluation.py` hoặc `precision/recall/f1_score` từ bài 04-1.

   Detector rỗng thì pipeline phải chạy được và cho toàn 0.
2. **Detector format:** ngày không hợp lệ (tháng > 12, ngày > 31), phần trăm có nhiều dấu chấm, số EN chứa chữ cái, số khai báo sai định dạng, ngày hết hạn trước ngày cấp (cần ngữ cảnh của cả tài liệu).
3. **spelling:** Wortliste từ `read_documents(training_dir)` + edit distance 1. Cẩn thận với tên riêng và thuật ngữ chuyên ngành. Xem `haw/02-1_word-similarity/02_dictionary_check.ipynb`.
4. **extra_word:** lặp từ liền nhau trước, sau đó bigram học từ bản gốc (giống bài 04-2).
5. **advertising:** CountVectorizer + kNN/classifier (bài 04-1). `fit` chỉ trên training.
6. Chỉnh ngưỡng **chỉ** trên validation. Không bao giờ học từ vựng hay huấn luyện trên validation.
7. **12.12:** viết tài liệu, chạy Run All từ một bản clone mới.

Câu hỏi còn mở với user: nhóm có mấy người (`BEITRAEGE_UND_KI.md` mới có "Quang Trung Dam"), và pipeline do user tự viết hay để Claude viết khung.

## Môi trường

- Mac: Anaconda Python 3.12. Từng bị lỗi numpy 2.x không tương thích với scipy của conda, đã sửa bằng `pip install "numpy<2"`. `GETTING_STARTED.md` đang ghi "Python 3.13.14", cần kiểm tra lại.
- PC: cài `scikit-learn==1.9.1` (version môn học dùng) và tải `epds/` về đúng chỗ.
