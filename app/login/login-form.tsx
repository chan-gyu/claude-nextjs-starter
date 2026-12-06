"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// 입력값 검증 스키마 (zod)
const loginSchema = z.object({
  // 빈 값과 형식 오류의 안내 문구를 구분한다.
  email: z.email({
    error: (issue) =>
      issue.input === "" ? "이메일을 입력해 주세요." : "올바른 이메일 형식이 아닙니다.",
  }),
  password: z.string().min(8, "비밀번호는 8자 이상이어야 합니다."),
});

type LoginValues = z.infer<typeof loginSchema>;

// 로그인 폼 예시: 실제 인증 API 연동 지점은 onSubmit 안의 TODO 부분이다.
export function LoginForm() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginValues) {
    try {
      // TODO: 인증 API 호출로 교체한다. 지금은 요청을 흉내 낸다.
      await new Promise((resolve) => setTimeout(resolve, 600));
      toast.success(`${values.email} 로그인 요청이 완료되었습니다.`);
    } catch {
      toast.error("로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">이메일</FieldLabel>
              <Input
                {...field}
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={fieldState.invalid}
                placeholder="you@example.com"
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password">비밀번호</FieldLabel>
              <Input
                {...field}
                id="password"
                type="password"
                autoComplete="current-password"
                aria-invalid={fieldState.invalid}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "처리 중..." : "로그인"}
        </Button>
      </FieldGroup>
    </form>
  );
}
