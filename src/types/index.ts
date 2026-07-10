import type { Route } from "next";

/** Все маршруты приложения, типизированные для type-safe Link. */
export type SiteRoute =
  | Route
  | "/about"
  | "/schedule"
  | "/pricing"
  | "/reviews"
  | "/contact"
  | "/auth/login"
  | "/auth/signup"
  | "/account"
  | "/account/courses"
  | "/account/payments"
  | "/account/schedule"
  | "/admin"
  | "/admin/schedule"
  | "/admin/content"
  | "/admin/users"
  | "/admin/tariffs"
  | "/admin/stats";

/** Доменный тип пользователя (после Clerk/NextAuth-сессии). */
export interface User {
  id: string;
  email: string;
  name: string;
  role: "student" | "admin";
  telegramId?: string;
  createdAt: string;
}

/** Купленный курс/абонемент. */
export interface Subscription {
  id: string;
  userId: string;
  tariffName: string;
  remainingVisits: number | "unlimited";
  purchasedAt: string;
  expiresAt: string;
  status: "active" | "frozen" | "expired";
}

/** Запись в истории платежей. */
export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: "RUB";
  description: string;
  createdAt: string;
  status: "succeeded" | "pending" | "failed" | "refunded";
}

/** Запись на конкретное занятие из расписания. */
export interface Booking {
  id: string;
  userId: string;
  classId: string;
  classTitle: string;
  classDate: string; // ISO
  status: "reserved" | "attended" | "cancelled" | "no-show";
}

/** Черновик редактирования контента (для админа). */
export interface ContentDraft {
  id: string;
  page: "home" | "about" | "pricing" | "contact";
  field: string;
  value: string;
  updatedAt: string;
  authorId: string;
}
