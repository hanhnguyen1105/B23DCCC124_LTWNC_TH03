export type UserRole = "guest" | "member" | "admin";
export type PostStatus = "pending" | "approved" | "hidden";

export interface Post {
  id: string;
  email: string;
  title: string;
  kind: string;
  category: string;
  place: string;
  date: string;
  description: string;
  status: PostStatus;
  resolved: boolean;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Exclude<UserRole, "guest">;
}
