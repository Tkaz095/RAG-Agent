# ORTT (Optimal RAG Training & Tactics)

Hệ thống RAG AI thông minh ứng dụng LangGraph và Local Embeddings cho tiếng Việt, kết hợp với giao diện Dashboard quản lý được phát triển trên React.

## Cấu Trúc Dự Án

- **`back-end/`**: Ứng dụng AI API xây dựng trên FastAPI. Quản lý việc kết nối Supabase, quá trình đọc tài liệu (OCR + PDF Parsing), lưu trữ và gọi Gemini LLM thông qua flow quản lý của LangGraph.
- **`front-end/`**: Giao diện website UI xây dựng bằng React 19 + Vite + Tailwind CSS.
- **`data/`**: (Tuỳ chọn) Nơi lưu trữ tài liệu gốc, database mẫu.

## Hướng Dẫn Sử Dụng Nhanh

Các hướng dẫn chi tiết nằm tại từng package cụ thể:

1. **[Backend Documentation](./back-end/README.md):** 
   Cung cấp cấu hình Python, poppler, Tesseract OCR và biến môi trường biến AI, hướng dẫn khởi chạy FastAPI Server.
2. **[Frontend Documentation](./front-end/README.md):**
   Cung cấp cấu hình NodeJS, cài đặt npm và kịch bản khởi chạy React + Vite.

## Quy Trình Xử Lý Tài Liệu (RAG Pipeline)
Hệ thống sử dụng cơ chế trích xuất dữ liệu riêng biệt cho tiếng Việt đã được tùy chỉnh hóa:
1. Nhận tài liệu PDF.
2. Kiểm tra PDF có lớp Text Layer hay không.
3. Nếu không có (ảnh PDF), tự động kích hoạt Tesseract OCR để đọc text.
4. Băm (Chunking) dữ liệu bằng `RecursiveCharacterTextSplitter` với định mức đặc thù (1024/100).
5. Vectorize chunks sử dụng `HuggingFaceEmbeddings` bằng model Tiếng Việt nội trú (`keepitreal/vietnamese-sbert`).
6. Tìm kiếm và phản hồi thông qua Chroma Vector Store và LangGraph logic.

## Đóng Góp (Contributing)
*Ghi chú: [Liên hệ quản trị viên trước khi clone và tạo Pull Request]*