import Link from "next/link";

import type { NavItem } from "@/config/site";

// 데스크톱 내비게이션 (md 이상에서만 표시, CSS로 전환)
export function MainNav({ items }: { items: NavItem[] }) {
  return (
    <nav className="hidden items-center gap-6 md:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}
