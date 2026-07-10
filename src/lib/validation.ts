import { z } from "zod";

/**
 * Схемы валидации для всех форм сайта.
 * Используются и в server actions, и в client-формах для UX (react-hook-form).
 */

export const LoginSchema = z.object({
  email: z.string().email("Введите корректный email"),
  password: z
    .string()
    .min(8, "Минимум 8 символов")
    .max(72, "Максимум 72 символа"),
  remember: z.boolean().optional(),
});

export const SignupSchema = z.object({
  name: z
    .string()
    .min(2, "Имя слишком короткое")
    .max(60, "Имя слишком длинное")
    .regex(/^[\p{L}\s'-]+$/u, "Только буквы, пробелы, дефисы и апострофы"),
  email: z.string().email("Введите корректный email"),
  password: z
    .string()
    .min(8, "Минимум 8 символов")
    .regex(/[A-ZА-Я]/u, "Хотя бы одна заглавная буква")
    .regex(/\d/u, "Хотя бы одна цифра"),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Подтвердите согласие с правилами" }),
  }),
});

export const ContactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  topic: z.enum(["classes", "subscriptions", "press", "partnership", "other"], {
    errorMap: () => ({ message: "Выберите тему" }),
  }),
  message: z
    .string()
    .min(10, "Сообщение слишком короткое")
    .max(2000, "Сообщение слишком длинное"),
});

export const PurchaseSchema = z.object({
  tariffId: z.string().uuid().or(z.string().min(1)),
  startDate: z.string().min(8),
});

export const ReviewDraftSchema = z.object({
  rating: z.number().int().min(1).max(5),
  title: z.string().min(2).max(80),
  body: z.string().min(20).max(2000),
});

/** Вывод типа из Zod-схемы — удобно для типизации server actions. */
export type LoginInput = z.infer<typeof LoginSchema>;
export type SignupInput = z.infer<typeof SignupSchema>;
export type ContactInput = z.infer<typeof ContactSchema>;
export type PurchaseInput = z.infer<typeof PurchaseSchema>;
export type ReviewDraft = z.infer<typeof ReviewDraftSchema>;
