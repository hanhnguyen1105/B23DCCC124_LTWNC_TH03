import { describe, expect, it } from "vitest";
import {
  today,
  toPostInput,
  validatePost,
  type PostInput,
} from "@/lib/post-validate";

const validPost: PostInput = {
  title: "Mất tai nghe không dây",
  kind: "Thất lạc",
  category: "Điện tử",
  place: "Thư viện",
  date: "2020-01-01",
  description: "Tai nghe màu trắng, thất lạc tại khu vực thư viện.",
  contactType: "Zalo",
  contact: "0912345678",
};

function tomorrow(): string {
  const date = new Date(`${today()}T00:00:00`);
  date.setDate(date.getDate() + 1);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

describe("toPostInput", () => {
  it("đổi dữ liệu form thành chuỗi và mặc định loại liên hệ là Zalo", () => {
    expect(toPostInput({ title: 123, place: "Thư viện" })).toEqual({
      title: "",
      kind: "",
      category: "",
      place: "Thư viện",
      date: "",
      description: "",
      contactType: "Zalo",
      contact: "",
    });
  });

  it("đọc dữ liệu từ FormData", () => {
    const formData = new FormData();
    formData.set("title", "Đồ vật thất lạc");
    formData.set("contactType", "Email");
    expect(toPostInput(formData).title).toBe("Đồ vật thất lạc");
    expect(toPostInput(formData).contactType).toBe("Email");
  });
});

describe("validatePost", () => {
  it("chấp nhận tin hợp lệ", () => {
    expect(validatePost(validPost)).toEqual({});
  });

  it("báo các trường bắt buộc khi form trống", () => {
    expect(validatePost(toPostInput({}))).toEqual({
      title: "Tiêu đề tối thiểu 5 ký tự",
      kind: "Hãy chọn loại tin",
      category: "Hãy chọn danh mục",
      place: "Hãy chọn địa điểm",
      date: "Hãy chọn ngày",
      description: "Mô tả tối thiểu 20 ký tự",
      contact: "Số Zalo gồm 10 chữ số, bắt đầu bằng 0",
    });
  });

  it("không nhận ngày trong tương lai", () => {
    expect(validatePost({ ...validPost, date: tomorrow() }).date).toBe(
      "Ngày không được ở tương lai",
    );
  });

  it("kiểm tra độ dài tiêu đề sau khi trim", () => {
    expect(validatePost({ ...validPost, title: "  abc " }).title).toBe(
      "Tiêu đề tối thiểu 5 ký tự",
    );
    expect(validatePost({ ...validPost, title: "x".repeat(81) }).title).toBe(
      "Tiêu đề tối đa 80 ký tự",
    );
  });

  it("từ chối loại tin không tồn tại", () => {
    expect(validatePost({ ...validPost, kind: "Mất đồ" }).kind).toBe(
      "Hãy chọn loại tin",
    );
  });

  it("báo lỗi Email sai định dạng", () => {
    expect(
      validatePost({ ...validPost, contactType: "Email", contact: "abc" }).contact,
    ).toBe("Email không hợp lệ");
  });

  it("chấp nhận Email hợp lệ", () => {
    expect(
      validatePost({
        ...validPost,
        contactType: "Email",
        contact: "a@b.c",
      }).contact,
    ).toBeUndefined();
  });

  it("yêu cầu SĐT có đủ 10 chữ số và bắt đầu bằng 0", () => {
    expect(
      validatePost({ ...validPost, contactType: "SĐT", contact: "09123" }).contact,
    ).toBe("Số điện thoại gồm 10 chữ số, bắt đầu bằng 0");
  });

  it("không chấp nhận loại liên hệ lạ", () => {
    expect(
      validatePost({ ...validPost, contactType: "Telegram" }).contact,
    ).toBe("Hãy chọn loại liên hệ");
  });

  it("báo ngày có định dạng nhưng không phải ngày lịch hợp lệ", () => {
    expect(validatePost({ ...validPost, date: "2026-02-31" }).date).toBe(
      "Hãy chọn ngày",
    );
  });
});
