import Link from "next/link";
import { formatDate } from "@/lib/format";
import { getPublicPosts } from "@/lib/posts";

export const instant = false;

type SearchParams = Promise<{
  q?: string | string[];
  place?: string | string[];
  sort?: string | string[];
}>;

const places = ["Tòa A2", "Tòa B1", "Tòa C3", "Thư viện"];

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const search = first(query.q).trim().toLocaleLowerCase("vi");
  const place = places.includes(first(query.place)) ? first(query.place) : "";
  const sort = first(query.sort) === "oldest" ? "oldest" : "newest";
  const items = getPublicPosts()
    .filter(
      (post) =>
        (!search ||
          `${post.title} ${post.description}`.toLocaleLowerCase("vi").includes(search)) &&
        (!place || post.place === place),
    )
    .sort((a, b) =>
      sort === "oldest"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date),
    );

  return (
    <main className="page-shell">
      <header className="page-heading">
        <p className="eyebrow">Cộng đồng trường</p>
        <h1>Tin thất lạc và nhặt được</h1>
        <p>{items.length} tin đang hiển thị</p>
      </header>
      <form method="get" className="filter-form public-filter">
        <label htmlFor="search-posts">Tìm kiếm</label>
        <input
          id="search-posts"
          name="q"
          type="search"
          defaultValue={first(query.q)}
          placeholder="Ví dụ: tai nghe"
        />
        <label htmlFor="place-filter">Địa điểm</label>
        <select id="place-filter" name="place" defaultValue={place}>
          <option value="">Tất cả địa điểm</option>
          {places.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <label htmlFor="sort-posts">Sắp xếp</label>
        <select id="sort-posts" name="sort" defaultValue={sort}>
          <option value="newest">Mới nhất</option>
          <option value="oldest">Cũ nhất</option>
        </select>
        <button type="submit">Lọc</button>
      </form>
      <section className="post-grid" aria-label="Danh sách tin công khai">
        {items.map((post) => (
          <article className="post-card" key={post.id}>
            <p className="eyebrow">{post.kind}</p>
            <h2>
              <Link href={`/posts/${post.id}`}>{post.title}</Link>
            </h2>
            <p>{post.place} · {formatDate(post.date)}</p>
            <p>{post.description}</p>
          </article>
        ))}
        {items.length === 0 && <p>Không tìm thấy tin đăng phù hợp.</p>}
      </section>
    </main>
  );
}
