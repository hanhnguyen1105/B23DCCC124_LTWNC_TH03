import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PostForm, { type PostAction } from "@/components/PostForm";
import type { PostFormState } from "@/lib/post-validate";

describe("PostForm", () => {
  it("hiện lỗi dưới đúng trường và khôi phục giá trị đã nhập", async () => {
    const action: PostAction = vi.fn(async () => ({
      errors: { title: "Tiêu đề tối thiểu 5 ký tự", contact: "Email không hợp lệ" },
      values: { title: "Vật bị mất", contactType: "Email", contact: "abc" },
    }));
    render(<PostForm action={action} />);
    await userEvent.setup().click(screen.getByRole("button", { name: "Đăng tin" }));
    expect(await screen.findByText("Tiêu đề tối thiểu 5 ký tự")).toBeInTheDocument();
    expect(screen.getByLabelText("Tiêu đề")).toHaveValue("Vật bị mất");
    expect(screen.getByLabelText("Thông tin liên hệ")).toHaveValue("abc");
  });

  it("gửi các giá trị đã nhập trong FormData", async () => {
    let submitted: FormData | undefined;
    const action: PostAction = vi.fn(
      async (_state: PostFormState, formData: FormData) => {
        submitted = formData;
        return { errors: {}, values: {} };
      },
    );
    const user = userEvent.setup();
    render(<PostForm action={action} />);

    await user.type(screen.getByLabelText("Tiêu đề"), "Mất tai nghe không dây");
    await user.selectOptions(screen.getByLabelText("Loại tin"), "Thất lạc");
    await user.selectOptions(screen.getByLabelText("Danh mục"), "Điện tử");
    await user.selectOptions(screen.getByLabelText("Địa điểm"), "Thư viện");
    await user.type(screen.getByLabelText("Ngày"), "2020-01-01");
    await user.type(
      screen.getByLabelText("Mô tả"),
      "Tai nghe màu trắng thất lạc tại thư viện.",
    );
    await user.selectOptions(screen.getByLabelText("Loại liên hệ"), "Email");
    await user.type(screen.getByLabelText("Thông tin liên hệ"), "a@b.c");
    await user.click(screen.getByRole("button", { name: "Đăng tin" }));

    await waitFor(() => expect(action).toHaveBeenCalledTimes(1));
    expect(submitted?.get("kind")).toBe("Thất lạc");
    expect(submitted?.get("contactType")).toBe("Email");
    expect(submitted?.get("contact")).toBe("a@b.c");
  });

  it("hiện thông báo quyền và giữ lại tiêu đề đã nhập", async () => {
    const action: PostAction = vi.fn(async () => ({
      errors: {},
      message: "Không có quyền",
      values: { title: "Tin cần giữ lại" },
    }));
    render(<PostForm action={action} />);
    await userEvent.setup().click(screen.getByRole("button", { name: "Đăng tin" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Không có quyền");
    expect(screen.getByLabelText("Tiêu đề")).toHaveValue("Tin cần giữ lại");
  });

  it("chọn Zalo làm loại liên hệ mặc định", () => {
    render(<PostForm action={vi.fn(async () => ({ errors: {}, values: {} }))} />);
    expect(screen.getByLabelText("Loại liên hệ")).toHaveValue("Zalo");
  });
});
