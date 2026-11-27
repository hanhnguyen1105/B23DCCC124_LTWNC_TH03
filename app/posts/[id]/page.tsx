import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/format";
import { getPublicPosts, getPostById } from "@/lib/posts";

export async function generateStaticParams() {
  return getPublicPosts().map((post) => ({ id: post.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostById(id);
  return post ? { title: `${post.title} | Lost & Found` } : { title: "Không tìm thấy tin" };
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Thing",
    name: post.title,
    description: post.description,
    locationCreated: post.place,
    dateCreated: post.date,
  };

  return (
    <main className="page-shell narrow-shell">
      <article className="panel detail-panel">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <p className="eyebrow">{post.kind} · {post.category}</p>
        <h1>{post.title}</h1>
        <p>{post.place} · {formatDate(post.date)}</p>
        <p className="post-description">{post.description}</p>
        <Link className="text-link" href="/posts">
          Quay lại danh sách tin
        </Link>
      </article>
    </main>
  );
}
