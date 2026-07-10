import type { Metadata } from "next";
import { Card, CardBody } from "@/components/ui/Card";
import { TARIFFS } from "@/lib/mock-data";
import { formatRub } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Публичная оферта",
  description: "Условия предоставления услуг студии «Йога на крыше».",
};

export default function OfferPage() {
  return (
    <article className="container py-20 max-w-3xl">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Юридическая информация</p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl text-ink-800">
        Публичная оферта
      </h1>
      <p className="mt-5 text-ink-600">
        Настоящий документ является публичной офертой. Оформляя абонемент или
        оплачивая разовое занятие, вы принимаете условия.
      </p>

      <Card className="mt-10">
        <CardBody className="space-y-4">
          <h2 className="font-display text-2xl text-ink-800">Действующие тарифы</h2>
          <div className="divide-y divide-ink-100">
            {TARIFFS.map((t) => (
              <div key={t.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-ink-800">{t.name}</p>
                  <p className="text-sm text-ink-600">{t.visits}</p>
                </div>
                <p className="font-display text-xl text-ink-800">
                  {formatRub(t.price)}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-ink-400 border-t border-ink-100 pt-4">
            Полный юридический текст оферты готовится и будет опубликован
            до начала продаж.
          </p>
        </CardBody>
      </Card>
    </article>
  );
}
