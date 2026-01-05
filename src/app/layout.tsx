import type { Metadata } from "next";
import "./globals.css";
import BBoxDevTools from "@/components/zlib/BBoxDevTools";

export const metadata: Metadata = {
  title: "Z-Library Clone",
  description: "Z-Library 静态复刻版 - 用于 GUI Agent 测试",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <BBoxDevTools />
      </body>
    </html>
  );
}

