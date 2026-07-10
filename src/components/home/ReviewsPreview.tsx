import Link from "next/link";
import { REVIEWS } from "@/lib/mock-data";
import { sanitizeReviewHtml } from "@/lib/sanitize";
import { Card, CardBody } from "@/components/ui/Card";
import { ArrowRight, Star } from "lucide-react";

const SHOWN = REVIEWS.slice(0, 3);

export function ReviewsPreview() {
  return (
    <section
      id="reviews-preview"
      className="py-24 bg-sand/60 border-y border-ink-100/60"
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
              Отзывы
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 font-display text-4xl md:text-5xl text-ink-800"
            >
              Что говорят студенты
            </h2>
          </div>
          <Link
            href="/reviews"
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-ink-800 no-underline hover:text-ink-600"
          >
            Все отзывы
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SHOWN.map((r) => (
            <Card key={r.id}>
              <CardBody>
                <Stars value={r.rating} />
                <p className="mt-4 font-display text-xl text-ink-800">
                  {r.title}
                </p>
                {/* text приходит из БД — обязательно через DOMPurify. */}
                <p
                  className="mt-3 text-sm text-ink-600 leading-relaxed"
                  // dangerouslySetInnerHTML после санитизации — безопасно.
                  dangerouslySetInnerHTML={{
                    __html: sanitizeReviewHtml(r.body),
                  }}
                />
                <p className="mt-5 text-xs uppercase tracking-wider text-ink-400">
                  — {r.author}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-teal-accent"
      aria-label={`Оценка ${value} из 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < value ? "h-4 w-4 fill-teal-accent" : "h-4 w-4 text-ink-100"
          }
          aria-hidden
        />
      ))}
    </div>
  );
}
