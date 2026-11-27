import Link from "next/link";
import { loginAction } from "./actions";

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="page-shell narrow-shell">
      <section className="panel login-panel">
        <p className="eyebrow">Lost & Found</p>
        <h1>Đăng nhập</h1>
        <p>Dùng tài khoản sinh viên hoặc quản trị viên mẫu để tiếp tục.</p>
        {error === "credentials" && (
          <p role="alert" className="field-error">
            Email hoặc mật khẩu không chính xác.
          </p>
        )}
        <form action={loginAction} className="post-form">
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />
          </div>
          <div className="form-field">
            <label htmlFor="password">Mật khẩu</label>
            <input id="password" name="password" type="password" required />
          </div>
          <button type="submit">Đăng nhập</button>
        </form>
        <p className="login-hint">
          sv01@example.com / sv01pass · sv02@example.com / sv02pass ·
          admin@example.com / adminpass
        </p>
        <Link className="text-link" href="/">
          Về trang chủ
        </Link>
      </section>
    </main>
  );
}
