// 사이트 전역 설정: 이름, 설명, 내비게이션을 한곳에서 관리한다.
export type NavItem = {
  title: string;
  href: string;
};

export const siteConfig = {
  name: "Next Starter",
  description:
    "Next.js, TypeScript, Tailwind CSS, shadcn/ui로 만든 모던 웹 스타터킷",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    github: "https://github.com/chan-gyu/claude-nextjs-starter",
  },
  mainNav: [
    { title: "홈", href: "/" },
    { title: "소개", href: "/about" },
    { title: "로그인", href: "/login" },
  ] satisfies NavItem[],
};
