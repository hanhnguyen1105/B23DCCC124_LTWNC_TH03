export interface PostInput {
  title: string;
  kind: string;
  category: string;
  place: string;
  date: string;
  description: string;
  contactType: string;
  contact: string;
}

export type PostErrors = Partial<Record<keyof PostInput, string>>;

export interface PostFormState {
  errors: PostErrors;
  values: Partial<PostInput>;
  message?: string;
  ok?: boolean;
}

const kinds = ["Thất lạc", "Nhặt được"];
const categories = ["Điện tử", "Ví và giấy tờ", "Chìa khóa", "Quần áo", "Khác"];
const places = ["Tòa A2", "Tòa B1", "Tòa C3", "Thư viện"];
const contactTypes = ["Zalo", "SĐT", "Email"];

export function today(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function readString(source: Record<string, unknown>, key: keyof PostInput): string {
  const value = source[key];
  return typeof value === "string" ? value : "";
}

export function toPostInput(raw: FormData | Record<string, unknown>): PostInput {
  const source: Record<string, unknown> =
    raw instanceof FormData
      ? Object.fromEntries(raw.entries())
      : raw;
  return {
    title: readString(source, "title"),
    kind: readString(source, "kind"),
    category: readString(source, "category"),
    place: readString(source, "place"),
    date: readString(source, "date"),
    description: readString(source, "description"),
    contactType:
      source.contactType === undefined ? "Zalo" : readString(source, "contactType"),
    contact: readString(source, "contact"),
  };
}

function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function validatePost(input: PostInput): PostErrors {
  const errors: PostErrors = {};
  const title = input.title.trim();
  const description = input.description.trim();

  if (title.length < 5) errors.title = "Tiêu đề tối thiểu 5 ký tự";
  else if (title.length > 80) errors.title = "Tiêu đề tối đa 80 ký tự";

  if (!kinds.includes(input.kind)) errors.kind = "Hãy chọn loại tin";
  if (!categories.includes(input.category)) errors.category = "Hãy chọn danh mục";
  if (!places.includes(input.place)) errors.place = "Hãy chọn địa điểm";

  if (!input.date || !isCalendarDate(input.date)) {
    errors.date = "Hãy chọn ngày";
  } else if (input.date > today()) {
    errors.date = "Ngày không được ở tương lai";
  }

  if (description.length < 20) errors.description = "Mô tả tối thiểu 20 ký tự";

  if (!contactTypes.includes(input.contactType)) {
    errors.contact = "Hãy chọn loại liên hệ";
  } else if (input.contactType === "Email") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.contact.trim())) {
      errors.contact = "Email không hợp lệ";
    }
  } else if (!/^0\d{9}$/.test(input.contact.trim())) {
    errors.contact =
      input.contactType === "Zalo"
        ? "Số Zalo gồm 10 chữ số, bắt đầu bằng 0"
        : "Số điện thoại gồm 10 chữ số, bắt đầu bằng 0";
  }

  return errors;
}
