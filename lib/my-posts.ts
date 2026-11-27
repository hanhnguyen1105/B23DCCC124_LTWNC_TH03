import { db } from "@/lib/db";
import type { Post, PostStatus } from "@/types";
import type { PostInput } from "@/lib/post-validate";

export interface PostPage {
  items: Post[];
  nextCursor: number | null;
  total: number;
}

export type ResolveResult = "not-found" | "forbidden" | "not-approved" | "ok";

export function parseStatus(value: unknown): PostStatus | "" {
  return value === "pending" || value === "approved" || value === "hidden"
    ? value
    : "";
}

export function listMine(
  email: string,
  status: PostStatus | "" = "",
  cursor = 0,
  size = 8,
): PostPage {
  const filtered = db.posts.filter(
    (post) => post.email === email && (!status || post.status === status),
  );
  const start = Math.max(0, cursor);
  const items = filtered.slice(start, start + Math.max(0, size));
  const next = start + items.length;
  return {
    items,
    nextCursor: next < filtered.length ? next : null,
    total: filtered.length,
  };
}

export function submitPost(email: string, input: PostInput): Post {
  const post: Post = {
    id: String(db.nextPostId),
    email,
    title: input.title.trim(),
    kind: input.kind,
    category: input.category,
    place: input.place,
    date: input.date,
    description: `${input.description.trim()}\nLiên hệ: ${input.contactType} ${input.contact.trim()}`,
    status: "pending",
    resolved: false,
  };
  db.posts.unshift(post);
  db.nextPostId += 1;
  return post;
}

export function resolvePost(email: string, id: string): ResolveResult {
  const post = db.posts.find((item) => item.id === id);
  if (!post) return "not-found";
  if (post.email !== email) return "forbidden";
  if (post.status !== "approved") return "not-approved";
  post.resolved = true;
  return "ok";
}

export function listPublicPosts(): Post[] {
  return db.posts.filter((post) => post.status === "approved" && !post.resolved);
}
