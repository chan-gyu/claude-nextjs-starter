import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

// 하단 푸터
// cacheComponents 환경에서는 렌더 중 new Date() 사용이 빌드 에러가 되므로 연도는 표시하지 않는다.
export function SiteFooter() {
  return (
    <footer className="border-t py-6">
      <Container className="flex flex-col items-center justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
        <p>© {siteConfig.name}. All rights reserved.</p>
        <p>Next.js · Tailwind CSS · shadcn/ui</p>
      </Container>
    </footer>
  );
}
