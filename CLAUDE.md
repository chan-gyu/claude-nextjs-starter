# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드 (타입 검사 포함)
npm run lint     # ESLint (eslint 9, eslint-config-next)
```

테스트 러너는 설정되어 있지 않다. UI 동작 확인은 `.mcp.json`에 등록된 Playwright MCP를 사용한다.

## 가장 중요한 주의점: 이 Next.js는 익숙한 버전이 아니다

- Next.js 16.4.5 / React 19.3 기반이며 API·규칙이 학습 데이터와 다를 수 있다. 코드를 쓰기 전에 `node_modules/next/dist/docs/`의 관련 가이드를 먼저 읽는다 (`AGENTS.md`).
- `next.config.ts`에서 `cacheComponents: true`, `partialPrefetching: true`가 켜져 있다. 렌더 중 `new Date()`, `Math.random()` 같은 동기 IO는 빌드 에러가 될 수 있다.
- `app/error.tsx`의 에러 바운더리는 `reset`이 아니라 **`retry`** prop을 받는다.
- 레이아웃/페이지 props 타입은 전역 헬퍼 `LayoutProps<"/">` 등을 사용한다 (`app/layout.tsx` 참고).
- Tailwind v4는 `next.config.ts`의 `turbopack.rules`에서 `@tailwindcss/turbopack` 로더로 `*.css`를 처리한다. 테마 색상은 `app/globals.css`의 CSS 변수(`:root`, `.dark`)에서 바꾼다.

## 아키텍처

App Router 기반 스타터킷이며 인증·DB·API·전역 상태·i18n은 의도적으로 없다. `/login`의 폼은 UI와 zod 검증 예시일 뿐이고, 실제 인증 연동 지점은 `app/login/login-form.tsx`의 TODO이다.

- `app/layout.tsx`: 전역 셸. `ThemeProvider`(next-themes, `class` 방식) → `TooltipProvider` → `SiteHeader` / `main` / `SiteFooter` + `Toaster`. `html`에 `suppressHydrationWarning`이 필요하다.
- `config/site.ts`: 사이트 이름, 설명, URL(`NEXT_PUBLIC_SITE_URL`), `mainNav`를 한곳에서 관리한다. 내비게이션 항목 추가는 여기서만 한다.

### 컴포넌트 계층 (아래 방향으로만 의존)

| 계층 | 위치 | 규칙 |
|---|---|---|
| L1/L2 | `components/ui` | shadcn/ui 컴포넌트. `shared`·`layout`을 import하지 않는다 |
| L3 | `components/shared` | 서비스와 무관한 재사용 블록 |
| L4 | `components/layout` | 페이지 골격 (헤더, 푸터, 내비, `Container`) |
| L5 | `components/providers` | 전역 컨텍스트 |

### shadcn/ui

- 스타일은 `base-nova`이며 **Radix가 아닌 Base UI**(`@base-ui/react`) 기반이다. `asChild` 대신 **`render` prop**을 사용한다.
- 컴포넌트 추가: `npx shadcn@latest add <name>`. import 별칭은 `@/components`, `@/lib/utils` (`components.json`).
- 반응형 전환은 JS 훅보다 Tailwind 클래스(`md:`, `lg:`)를 우선한다.

## 규약

- 코드 구현(기능 추가, 버그 수정, 리팩토링)을 마치면 `code-reviewer` 서브에이전트(`.claude/agents/code-reviewer.md`)를 실행해 리뷰를 받고, 필수 수정 사항은 반영한 뒤 완료를 보고한다.
- 응답, 주석, 문서는 한국어로 작성한다. 주석은 비즈니스 로직/비자명한 이유에만 단다. 변수명은 영어 camelCase, 들여쓰기 2칸.
