import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lost & Found | Tìm đồ thất lạc",
  description: "Cộng đồng tìm kiếm và trao trả đồ vật thất lạc trong trường.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
