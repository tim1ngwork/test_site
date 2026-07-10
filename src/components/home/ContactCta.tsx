import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export function ContactCta() {
  return (
    <section
      id="contact-cta"
      className="py-24"
      aria-labelledby="contact-cta-heading"
    >
      <div className="container">
        <Card className="overflow-hidden bg-gradient-to-br from-ink-800 to-ink-600 text-white border-transparent">
          <CardBody className="p-10 md:p-16 grid gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-teal-accent">
                Готовы начать?
              </p>
              <h2
                id="contact-cta-heading"
                className="mt-3 font-display text-4xl md:text-5xl leading-tight"
              >
                Выберите занятие — мы зафиксируем место и пришлём напоминание.
              </h2>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild variant="teal" size="lg">
                  <Link href="/schedule">Посмотреть расписание</Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link
                    href="/contact"
                    className="text-white border border-white/40 hover:bg-white/10"
                  >
                    Связаться с нами
                  </Link>
                </Button>
              </div>
            </div>
            <ul className="space-y-4 text-white/85 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-teal-accent" aria-hidden />
                Москва, центр · уточняйте в личном кабинете после записи.
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 text-teal-accent" aria-hidden />
                <a href="tel:+74950000000" className="hover:underline">
                  +7 (495) 000-00-00
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 text-teal-accent" aria-hidden />
                <a href="mailto:hello@yoga-na-kryshe.ru" className="hover:underline">
                  hello@yoga-na-kryshe.ru
                </a>
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
