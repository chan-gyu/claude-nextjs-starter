# Next.js 모던 웹 스타터킷

Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui(Base UI), lucide-react로 구성한 스타터킷입니다.
공통 레이아웃(헤더, 푸터, 모바일 메뉴), 다크모드, 폼 검증 예시, 에러 페이지가 미리 준비되어 있습니다.

## 시작하기

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 검사
```

> 이 프로젝트는 Next.js 16 기반이며 `cacheComponents`가 켜져 있습니다.
> 렌더 중 `new Date()`, `Math.random()` 같은 동기 IO는 빌드 에러가 될 수 있습니다.
> 코드를 작성하기 전에 `node_modules/next/dist/docs/`의 문서를 참고하세요.

## 폴더 구조

```
app/                  라우트 (layout, page, about, login, error, not-found, loading)
components/
  ui/                 shadcn/ui 컴포넌트 (L1 Primitives, L2 Composites)
  shared/             서비스와 무관한 재사용 블록 (ThemeToggle, PageHeader, EmptyState, ConfirmDialog)
  layout/             페이지 골격 (SiteHeader, SiteFooter, MainNav, MobileNav, Container)
  providers/          전역 컨텍스트 (ThemeProvider)
config/site.ts        사이트 이름, 설명, 내비게이션 설정
lib/utils.ts          cn 유틸
```

## 컴포넌트 계층

| 계층 | 위치 | 예시 |
|---|---|---|
| L1 Primitives | `components/ui` | button, input, label, badge, skeleton |
| L2 Composites | `components/ui` | card, dialog, sheet, dropdown-menu, tabs, table |
| L3 Shared | `components/shared` | ThemeToggle, PageHeader, EmptyState, ConfirmDialog |
| L4 Layout | `components/layout` | SiteHeader, SiteFooter, MainNav, MobileNav |
| L5 Providers | `components/providers` | ThemeProvider |

위 계층은 아래 방향으로만 의존합니다. 예를 들어 `ui`는 `shared`나 `layout`을 가져오지 않습니다.

## 자주 하는 작업

- **사이트 이름, 내비게이션 변경**: `config/site.ts`를 수정합니다.
- **shadcn 컴포넌트 추가**: `npx shadcn@latest add <name>`
  이 프로젝트는 Base UI 기반이라 `asChild` 대신 `render` prop을 사용합니다.
- **테마 색상 변경**: `app/globals.css`의 CSS 변수(`:root`, `.dark`)를 수정합니다.
- **반응형 전환**: JS 훅 대신 Tailwind 클래스(`md:`, `lg:`)를 우선 사용합니다.
- **에러 페이지**: `app/error.tsx`는 `reset`이 아닌 `retry`를 받습니다.

## 사용한 라이브러리

| 기능 | 라이브러리 |
|---|---|
| 다크모드 | next-themes |
| 토스트 | sonner |
| 폼, 검증 | react-hook-form, zod, @hookform/resolvers |
| 아이콘 | lucide-react |
| 클래스 병합 | cn, class-variance-authority |

## 포함하지 않은 것

인증 로직, DB, API 서버, 전역 상태관리, 다국어(i18n)는 포함하지 않았습니다.
`/login`의 폼은 UI와 검증 예시이며, 실제 인증 API 연동은 `app/login/login-form.tsx`의 TODO 위치에서 구현합니다.
