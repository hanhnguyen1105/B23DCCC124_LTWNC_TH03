# Lost & Found

Ứng dụng Next.js cho cộng đồng sinh viên đăng và tìm tin thất lạc/nhặt được.

## Chạy ứng dụng

```bash
npm install
cp .env.example .env.local
# Điền AUTH_SECRET bằng giá trị ngẫu nhiên, có thể tạo bằng: npx auth secret
# Giữ AUTH_TRUST_HOST=true khi chạy sau máy chủ Next.js/proxy tin cậy.
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Tài khoản mẫu:

| Vai trò | Email | Mật khẩu |
| --- | --- | --- |
| Sinh viên 01 | `sv01@example.com` | `sv01pass` |
| Sinh viên 02 | `sv02@example.com` | `sv02pass` |
| Quản trị viên | `admin@example.com` | `adminpass` |

Tài khoản và tin đăng hiện là dữ liệu mẫu trong bộ nhớ của server; dữ liệu thay đổi sẽ được đặt lại khi khởi động lại ứng dụng.

## Kiểm tra

```bash
npm test
npm run coverage
npm run lint
npm run build
```
