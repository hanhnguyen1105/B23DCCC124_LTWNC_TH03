"use client";

import { useActionState } from "react";
import type { PostFormState } from "@/lib/post-validate";

export type PostAction = (
  previousState: PostFormState,
  formData: FormData,
) => Promise<PostFormState>;

const initialState: PostFormState = { errors: {}, values: {} };

const fields = [
  { name: "title", label: "Tiêu đề", type: "text" },
  { name: "kind", label: "Loại tin", type: "select" },
  { name: "category", label: "Danh mục", type: "select" },
  { name: "place", label: "Địa điểm", type: "select" },
  { name: "date", label: "Ngày", type: "date" },
  { name: "description", label: "Mô tả", type: "textarea" },
  { name: "contactType", label: "Loại liên hệ", type: "select" },
  { name: "contact", label: "Thông tin liên hệ", type: "text" },
] as const;

const options: Record<string, string[]> = {
  kind: ["Thất lạc", "Nhặt được"],
  category: ["Điện tử", "Ví và giấy tờ", "Chìa khóa", "Quần áo", "Khác"],
  place: ["Tòa A2", "Tòa B1", "Tòa C3", "Thư viện"],
  contactType: ["Zalo", "SĐT", "Email"],
};

function fieldValue(state: PostFormState, name: string): string {
  const value = state.values[name as keyof typeof state.values];
  return typeof value === "string" ? value : "";
}

export default function PostForm({ action }: { action: PostAction }) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form
      key={JSON.stringify(state.values)}
      action={formAction}
      className="post-form"
      noValidate
    >
      {fields.map((field) => {
        const error = state.errors[field.name];
        const id = `post-${field.name}`;
        return (
          <div className="form-field" key={field.name}>
            <label htmlFor={id}>{field.label}</label>
            {field.type === "select" ? (
              <select
                id={id}
                name={field.name}
                defaultValue={
                  fieldValue(state, field.name) ||
                  (field.name === "contactType" ? "Zalo" : "")
                }
                aria-describedby={error ? `${id}-error` : undefined}
              >
                <option value="">-- Chọn --</option>
                {(options[field.name] ?? []).map((option) => (
                  <option value={option} key={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                id={id}
                name={field.name}
                defaultValue={fieldValue(state, field.name)}
                rows={4}
                aria-describedby={error ? `${id}-error` : undefined}
              />
            ) : (
              <input
                id={id}
                name={field.name}
                type={field.type}
                defaultValue={fieldValue(state, field.name)}
                aria-describedby={error ? `${id}-error` : undefined}
              />
            )}
            {error && (
              <p id={`${id}-error`} role="alert" className="field-error">
                {error}
              </p>
            )}
          </div>
        );
      })}
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className="form-message">
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending}>
        {pending ? "Đang gửi..." : "Đăng tin"}
      </button>
    </form>
  );
}
