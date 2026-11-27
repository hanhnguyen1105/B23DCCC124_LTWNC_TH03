import type { AppUser } from "@/types";

export const users: AppUser[] = [
  {
    id: "sv01",
    name: "Sinh viên 01",
    email: "sv01@example.com",
    password: "sv01pass",
    role: "member",
  },
  {
    id: "sv02",
    name: "Sinh viên 02",
    email: "sv02@example.com",
    password: "sv02pass",
    role: "member",
  },
  {
    id: "admin",
    name: "Quản trị viên",
    email: "admin@example.com",
    password: "adminpass",
    role: "admin",
  },
];
