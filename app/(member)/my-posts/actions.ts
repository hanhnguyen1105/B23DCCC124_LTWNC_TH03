"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { can } from "@/lib/permissions";
import { resolvePost, submitPost } from "@/lib/my-posts";
import {
  toPostInput,
  validatePost,
  type PostFormState,
} from "@/lib/post-validate";

export async function createPostAction(
  _previousState: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  const session = await auth();
  const values = toPostInput(formData);
  if (!session?.user?.email || !can(session.user.role, "post:create")) {
    return { errors: {}, values, message: "Không có quyền" };
  }

  const errors = validatePost(values);
  if (Object.keys(errors).length > 0) return { errors, values };

  submitPost(session.user.email, values);
  revalidatePath("/my-posts");
  revalidatePath("/posts");
  revalidatePath("/");
  return {
    errors: {},
    values: {},
    message: "Đã gửi tin, chờ kiểm duyệt",
    ok: true,
  };
}

export async function resolvePostAction(id: string): Promise<void> {
  const session = await auth();
  if (!session?.user?.email || !can(session.user.role, "post:resolve")) {
    throw new Error("Không có quyền");
  }

  const result = resolvePost(session.user.email, id);
  if (result !== "ok") {
    throw new Error(
      result === "forbidden"
        ? "Không có quyền"
        : result === "not-approved"
          ? "Tin chưa được duyệt"
          : "Không tìm thấy tin",
    );
  }

  revalidatePath("/my-posts");
  revalidatePath("/posts");
  revalidatePath("/");
  revalidatePath(`/posts/${id}`);
}
