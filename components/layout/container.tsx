import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// 페이지 콘텐츠 폭을 통일하는 컨테이너
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}
      {...props}
    />
  );
}
