import { describe, expect, it } from "vitest";
import { formatDate } from "@/lib/format";

describe("formatDate", () => {
  it("định dạng ngày YYYY-MM-DD thành DD/MM/YYYY", () => {
    expect(formatDate("2026-11-05")).toBe("05/11/2026");
  });

  it("giữ nguyên chuỗi không phải định dạng ngày đã hỗ trợ", () => {
    expect(formatDate("không rõ")).toBe("không rõ");
  });
});
