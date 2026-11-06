import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "소개",
};

const stack = [
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS v4",
  "shadcn/ui (Base UI)",
  "lucide-react",
  "next-themes",
];

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-bold tracking-tight">소개</h1>
      <p className="mt-3 text-muted-foreground">
        이 스타터킷은 공통 레이아웃과 UI 컴포넌트를 미리 갖춰 바로 서비스 개발을
        시작할 수 있도록 만들었습니다.
      </p>
      <Separator className="my-8" />
      <h2 className="text-xl font-semibold">기술 스택</h2>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-muted-foreground">
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Container>
  );
}
