import {
  Layers,
  Moon,
  Palette,
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Rocket,
    title: "빠른 시작",
    description: "Next.js App Router와 TypeScript 설정이 끝난 상태로 바로 개발합니다.",
  },
  {
    icon: Palette,
    title: "shadcn/ui",
    description: "토큰 기반 디자인 시스템과 재사용 가능한 UI 컴포넌트를 제공합니다.",
  },
  {
    icon: Moon,
    title: "다크모드",
    description: "next-themes로 깜빡임 없는 라이트/다크/시스템 테마를 지원합니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 레이아웃",
    description: "Tailwind 클래스 기반의 헤더, 모바일 메뉴, 푸터가 준비되어 있습니다.",
  },
  {
    icon: ShieldCheck,
    title: "에러 처리",
    description: "404, 에러 바운더리, 로딩 UI가 기본 포함되어 있습니다.",
  },
  {
    icon: Layers,
    title: "계층형 구조",
    description: "ui, shared, layout, providers로 컴포넌트를 계층별로 분리했습니다.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="py-20 sm:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Badge variant="secondary">Starter Kit</Badge>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/about" className={cn(buttonVariants({ size: "lg" }))}>
              시작하기
            </Link>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              GitHub
            </a>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="mb-2 size-6 text-primary" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
