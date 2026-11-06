"use client";

import { useEffect } from "react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

// 라우트 에러 바운더리: 이 Next.js 버전은 reset 대신 retry를 전달한다.
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // 운영 환경에서는 여기서 에러 리포팅 서비스로 전송한다.
    console.error(error);
  }, [error]);

  return (
    <Container className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">문제가 발생했습니다</h1>
      <p className="text-muted-foreground">
        잠시 후 다시 시도해 주세요. 문제가 계속되면 관리자에게 문의하세요.
      </p>
      <Button onClick={() => retry()}>다시 시도</Button>
    </Container>
  );
}
