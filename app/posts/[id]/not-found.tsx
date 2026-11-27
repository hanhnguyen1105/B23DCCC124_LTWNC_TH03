import Link from "next/link";

export default function PostNotFound() {
  return (
    <main className="page-shell narrow-shell">
      <section className="panel">
        <h1>Không tìm thấy tin đăng</h1>
        <Link className="text-link" href="/posts">
          Xem các tin đang hiển thị
        </Link>
      </section>
    </main>
  );
}
