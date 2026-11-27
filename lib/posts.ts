import { cacheLife } from "next/cache";
import { db } from "@/lib/db";
import { listPublicPosts } from "@/lib/my-posts";

export async function getPostById(id: string) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 60, expire: 3600 });
  return db.posts.find(
    (post) => post.id === id && post.status === "approved" && !post.resolved,
  );
}

export function getPublicPosts() {
  return listPublicPosts().sort((a, b) => b.date.localeCompare(a.date));
}
