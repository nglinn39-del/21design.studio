# 21design.studio

Website của 21design, dựng bằng Next.js từ thiết kế trong file Figma `21design.Studio`, page `Website 21design`.

```bash
npm install
npm run dev      # chạy thử tại http://localhost:3000
npm run build    # xuất trang tĩnh ra out/
```

- `/` là tiếng Việt, `/en` là tiếng Anh.
- `content/`: toàn bộ chữ trên trang. Dịch vụ và quy trình nằm trong hai file JSON, phần còn lại trong `dictionary.ts`.
- `app/globals.css`: màu, cỡ chữ và khoảng cách theo Foundation trong Figma.
- `lib/site.ts`: các đường dẫn. Trang nào chưa có thì để `null`.
- `NEXT_PUBLIC_INQUIRY_ENDPOINT`: địa chỉ nhận yêu cầu từ form (POST JSON). Chưa đặt thì form báo là chưa gửi được.
- `PREVIEW=1 npm run build`: bản xem thử dùng đường dẫn tương đối.

Font Manrope, Bricolage Grotesque và Playwrite US Trad lấy từ Google Fonts, giấy phép SIL Open Font License.
