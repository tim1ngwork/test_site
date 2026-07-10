"use client";

import type { ReactNode } from "react";
import { logoutAction } from "@/app/auth/actions";

/**
 * Кнопка выхода: нативная <form action={logoutAction}> — Server Action
 * сам чистит HMAC-куки и кидает на главную. Стиль передаётся ребёнком.
 */
export function SignOutButton({ children }: { children: ReactNode }) {
  return (
    <form action={logoutAction} className="contents">
      <button type="submit" className="contents">
        {children}
      </button>
    </form>
  );
}
