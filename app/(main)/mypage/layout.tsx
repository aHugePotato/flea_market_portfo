import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "マイページ",
    description: "マイページ",
}

export default async function MypageLayout({ children }: LayoutProps<"/mypage">) {
  return children
}