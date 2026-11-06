import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

// 라우트 전환 시 표시되는 로딩 UI
export default function Loading() {
  return (
    <Container className="space-y-4 py-12">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
    </Container>
  );
}
