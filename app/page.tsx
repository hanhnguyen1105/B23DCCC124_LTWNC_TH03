import Link from "next/link";
import { getPublicPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPublicPosts();
  return (
    <main className="home-shell">
      <nav className="top-nav">
        <Link className="brand" href="/">Lost & Found</Link>
        <div>
          <Link href="/posts">Xem tin</Link>
          <Link href="/my-posts">Tin của tôi</Link>
          <Link className="nav-cta" href="/login">Đăng nhập</Link>
        </div>
      </nav>
      <section className="hero">
        <p className="eyebrow">Cộng đồng trường · Tìm lại điều quan trọng</p>
        <h1>Thất lạc hay nhặt được?<br />Cùng giúp đồ vật về đúng chủ.</h1>
        <p className="hero-copy">
          Đăng tin, tìm kiếm và kết nối an toàn với cộng đồng sinh viên.
        </p>
        <div className="hero-actions">
          <Link className="button-link" href="/posts">Khám phá tin đăng</Link>
          <Link className="text-link" href="/my-posts">Đăng tin ngay →</Link>
        </div>
        <div className="hero-stat">
          <strong>{posts.length}</strong>
          <span>tin đang hiển thị trong trường</span>
        </div>
      </section>
      <section className="home-latest">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Mới cập nhật</p>
            <h2>Tin đăng gần đây</h2>
          </div>
          <Link className="text-link" href="/posts">Xem tất cả →</Link>
        </div>
        <div className="post-grid">
          {posts.slice(0, 3).map((post) => (
            <article className="post-card" key={post.id}>
              <p className="eyebrow">{post.kind} · {post.place}</p>
              <h3><Link href={`/posts/${post.id}`}>{post.title}</Link></h3>
              <p>{post.date.split("-").reverse().join("/")}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
