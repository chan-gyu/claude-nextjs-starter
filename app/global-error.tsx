"use client";

import { useEffect } from "react";

// 루트 레이아웃 오류용 폴백: 자체 html/body가 필요하며 전역 스타일이 적용되지 않는다.
export default function GlobalError({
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
    <html lang="ko">
      <body
        style={{
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1>심각한 오류가 발생했습니다</h1>
        <button onClick={() => retry()}>다시 시도</button>
      </body>
    </html>
  );
}
