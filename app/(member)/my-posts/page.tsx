import Link from "next/link";
import { auth } from "@/auth";
import PostForm from "@/components/PostForm";
import { formatDate } from "@/lib/format";
import { listMine, parseStatus } from "@/lib/my-posts";
import { createPostAction, resolvePostAction } from "./actions";

export const instant = false;

type SearchParams = Promise<{
  status?: string | string[];
  limit?: string | string[];
}>;

const statusNames = {
  pending: "Chờ duyệt",
  approved: "Đang hiển thị",
  hidden: "Đã ẩn",
} as const;

function getLimit(value: string | string[] | undefined): number {
  const parsed = Number(Array.isArray(value) ? value[0] : value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? Math.min(parsed, 1000) : 8;
}

export default async function MyPostsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const [query, session] = await Promise.all([searchParams, auth()]);
  const email = session?.user?.email;
  if (!email) return null;

  const rawStatus = Array.isArray(query.status) ? query.status[0] : query.status;
  const status = parseStatus(rawStatus);
  const limit = getLimit(query.limit);
  const { items, nextCursor, total } = listMine(email, status, 0, limit);
  const nextHref = `/my-posts?${new URLSearchParams({
    ...(status ? { status } : {}),
    limit: String(limit + 8),
  }).toString()}`;

  return (
    <main className="page-shell">
      <header className="page-heading">
        <p className="eyebrow">Lost & Found</p>
        <h1>Tin đăng của tôi</h1>
        <p>Quản lý tin thất lạc và đồ vật bạn nhặt được trong khuôn viên.</p>
      </header>

      <section className="panel" aria-labelledby="create-post-heading">
        <h2 id="create-post-heading">Đăng tin mới</h2>
        <PostForm action={createPostAction} />
      </section>

      <section className="panel" aria-labelledby="my-posts-heading">
        <div className="section-heading">
          <div>
            <h2 id="my-posts-heading">Danh sách tin của bạn</h2>
            <p>
              Hiển thị {items.length} / {total} tin
            </p>
          </div>
          <form method="get" className="filter-form">
            <label htmlFor="status-filter">Trạng thái</label>
            <select id="status-filter" name="status" defaultValue={status}>
              <option value="">Tất cả</option>
              <option value="pending">Chờ duyệt</option>
              <option value="approved">Đang hiển thị</option>
              <option value="hidden">Đã ẩn</option>
            </select>
            <input type="hidden" name="limit" value={limit} />
            <button type="submit">Lọc</button>
          </form>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Tiêu đề</th>
                <th scope="col">Ngày</th>
                <th scope="col">Trạng thái</th>
                <th scope="col">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {items.map((post) => (
                <tr key={post.id}>
                  <td>{post.title}</td>
                  <td>{formatDate(post.date)}</td>
                  <td>
                    {post.resolved
                      ? "Đã nhận lại"
                      : statusNames[post.status]}
                  </td>
                  <td>
                    {post.status === "approved" && !post.resolved && (
                      <form action={resolvePostAction.bind(null, post.id)}>
                        <button className="button-secondary" type="submit">
                          Đánh dấu đã nhận lại
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={4}>Chưa có tin đăng phù hợp.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {nextCursor !== null ? (
          <Link className="text-link" href={nextHref}>
            Xem thêm
          </Link>
        ) : (
          <p className="end-of-list">Đã hiển thị hết tin</p>
        )}
      </section>
    </main>
  );
}
