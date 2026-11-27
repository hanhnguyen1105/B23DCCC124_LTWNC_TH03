import { describe, expect, it } from "vitest";
import { can } from "@/lib/permissions";

describe("can", () => {
  it("khách chỉ xem được tin", () => {
    expect(can("guest", "post:view")).toBe(true);
    expect(can("guest", "post:create")).toBe(false);
  });

  it("thành viên đăng tin và đánh dấu đã nhận lại nhưng không kiểm duyệt", () => {
    expect(can("member", "post:create")).toBe(true);
    expect(can("member", "post:resolve")).toBe(true);
    expect(can("member", "post:moderate")).toBe(false);
  });

  it("quản trị viên kiểm duyệt nhưng không đăng tin", () => {
    expect(can("admin", "post:moderate")).toBe(true);
    expect(can("admin", "post:create")).toBe(false);
  });
});
