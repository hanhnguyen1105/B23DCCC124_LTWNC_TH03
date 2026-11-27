import type { Post, PostStatus } from "@/types";

const categories = ["Điện tử", "Ví và giấy tờ", "Chìa khóa", "Quần áo", "Khác"];
const places = ["Tòa A2", "Tòa B1", "Tòa C3", "Thư viện"];

function makePost(
  id: number,
  email: string,
  title: string,
  status: PostStatus,
  place = places[id % places.length],
): Post {
  return {
    id: String(id),
    email,
    title,
    kind: id % 2 === 0 ? "Nhặt được" : "Thất lạc",
    category: categories[id % categories.length],
    place,
    date: `2026-11-${String((id % 27) + 1).padStart(2, "0")}`,
    description: `Thông tin chi tiết về ${title.toLowerCase()} tại ${place}.`,
    status,
    resolved: false,
  };
}

export const posts: Post[] = [
  makePost(1, "sv01@example.com", "Mất tai nghe không dây", "pending"),
  makePost(2, "sv01@example.com", "Nhặt được ví da màu nâu", "approved"),
  ...Array.from({ length: 25 }, (_, index) => {
    const number = index + 3;
    const status: PostStatus =
      index < 2 ? "pending" : index < 18 ? "approved" : "hidden";
    return makePost(number, "sv01@example.com", `Tin đăng mẫu ${number}`, status);
  }),
  ...Array.from({ length: 9 }, (_, index) => {
    const number = index + 28;
    const status: PostStatus =
      index < 1 ? "pending" : index < 8 ? "approved" : "hidden";
    return makePost(number, "sv02@example.com", `Tin đăng mẫu ${number}`, status);
  }),
];

export const nextPostId = 37;
