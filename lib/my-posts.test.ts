import { beforeEach, describe, expect, it } from "vitest";
import { posts as seedPosts } from "@/data/posts";
import { db } from "@/lib/db";
import {
  listMine,
  parseStatus,
  resolvePost,
  submitPost,
} from "@/lib/my-posts";
import type { PostInput } from "@/lib/post-validate";

const initialPosts = seedPosts.map((post) => ({ ...post }));
const validInput: PostInput = {
  title: "Mất tai nghe không dây",
  kind: "Thất lạc",
  category: "Điện tử",
  place: "Thư viện",
  date: "2026-11-10",
  description: "Tai nghe màu đen thất lạc gần cửa thư viện.",
  contactType: "Zalo",
  contact: "0912345678",
};

beforeEach(() => {
  db.posts.splice(0, db.posts.length, ...initialPosts.map((post) => ({ ...post })));
  db.nextPostId = 37;
});

describe("listMine", () => {
  it("phân trang 8 tin đầu tiên của sv01 và trả con trỏ tiếp theo", () => {
    const result = listMine("sv01@example.com", "", 0, 8);
    expect(result.items).toHaveLength(8);
    expect(result.nextCursor).toBe(8);
    expect(result.total).toBe(27);
  });

  it("lấy ba tin cuối cùng ở cursor 24", () => {
    const result = listMine("sv01@example.com", "", 24, 8);
    expect(result.items).toHaveLength(3);
    expect(result.nextCursor).toBeNull();
  });

  it("lọc trạng thái pending và bỏ qua status không hợp lệ", () => {
    expect(listMine("sv01@example.com", "pending").total).toBe(3);
    expect(parseStatus("approved")).toBe("approved");
    expect(parseStatus("unknown")).toBe("");
  });

  it("chỉ trả tin thuộc sv02", () => {
    const result = listMine("sv02@example.com");
    expect(result.total).toBe(9);
    expect(result.items.every((post) => post.email === "sv02@example.com")).toBe(true);
  });
});

describe("submitPost", () => {
  it("tạo tin pending, thêm liên hệ vào mô tả và đặt tin lên đầu", () => {
    const post = submitPost("sv01@example.com", validInput);
    expect(post.id).toBe("37");
    expect(post.status).toBe("pending");
    expect(post.resolved).toBe(false);
    expect(post.description).toContain("\nLiên hệ: Zalo 0912345678");
    expect(db.posts[0]).toBe(post);
    expect(db.nextPostId).toBe(38);
  });
});

describe("resolvePost", () => {
  it("trả not-found khi id không tồn tại", () => {
    expect(resolvePost("sv01@example.com", "missing")).toBe("not-found");
  });

  it("không cho đánh dấu tin của người khác", () => {
    expect(resolvePost("sv02@example.com", "2")).toBe("forbidden");
  });

  it("không cho đánh dấu tin chưa được duyệt", () => {
    expect(resolvePost("sv01@example.com", "1")).toBe("not-approved");
  });

  it("đánh dấu tin đã duyệt là đã nhận lại", () => {
    expect(resolvePost("sv01@example.com", "2")).toBe("ok");
    expect(db.posts.find((post) => post.id === "2")?.resolved).toBe(true);
  });
});
