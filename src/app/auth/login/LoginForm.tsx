"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { type LoginState, loginAction } from "./actions";

const initialState: LoginState = { ok: false };

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <input type="hidden" name="next" value={next} />

      <label className="block">
        <span className="text-sm text-ink-700">Email</span>
        <Input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="mt-1"
        />
      </label>

      <label className="block">
        <span className="text-sm text-ink-700">Пароль</span>
        <Input
          type="password"
          name="password"
          required
          minLength={8}
          autoComplete="current-password"
          placeholder="Минимум 8 символов"
          className="mt-1"
        />
      </label>

      {state.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Входим…" : "Войти"}
      </Button>
    </form>
  );
}
