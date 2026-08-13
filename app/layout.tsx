import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "プライバシーポリシー | ぐにゃカメ",
  description: "おもしろカメラアプリ『ぐにゃカメ』のプライバシーポリシー",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
