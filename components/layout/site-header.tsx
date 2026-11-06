import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { siteConfig } from "@/config/site";

// 상단 고정 헤더: 로고, 내비게이션, 테마 토글
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <MobileNav items={siteConfig.mainNav} />
          <Link href="/" className="font-semibold">
            {siteConfig.name}
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <MainNav items={siteConfig.mainNav} />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
