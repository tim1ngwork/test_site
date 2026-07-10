import DOMPurify from "isomorphic-dompurify";

/**
 * Конфигурация DOMPurify под наш контент.
 * Пропускаем только безопасные теги для отзывов / описаний курсов,
 * которые приходят из БД или от пользователей.
 */
const REVIEW_CONFIG = {
  ALLOWED_TAGS: ["b", "strong", "i", "em", "u", "br", "p", "ul", "ol", "li", "a"],
  ALLOWED_ATTR: ["href", "rel", "target"],
  ALLOW_DATA_ATTR: false,
  // Защищаем от «javascript:» в href.
  ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|#)/i,
};

/**
 * Санитизация HTML-содержимого отзыва или описания курса.
 * Используется при рендере server-компонентом или клиентом — isomorphic-dompurify
 * сама выберет подходящий движок (jsdom в Node, реальный DOM в браузере).
 */
export function sanitizeReviewHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, REVIEW_CONFIG);
}

/**
 * Санитизация произвольного текста, где допустимы только базовые inline.
 * Используется в формах обратной связи и комментариях.
 */
export function sanitizePlainText(input: string): string {
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: ["br", "b", "i"],
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
  });
}
