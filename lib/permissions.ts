import type { UserRole } from "@/types";

export type Permission =
  | "post:view"
  | "post:create"
  | "post:resolve"
  | "post:moderate";

const permissions: Record<UserRole, readonly Permission[]> = {
  guest: ["post:view"],
  member: ["post:view", "post:create", "post:resolve"],
  admin: ["post:view", "post:moderate"],
};

export function can(role: UserRole | undefined, permission: Permission): boolean {
  return role !== undefined && permissions[role].includes(permission);
}
