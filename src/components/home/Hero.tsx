"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

/**
 * Hero на главной — премиальный типографический фокус, декоративные «орбы»,
 * плавный entrance-эффект. Уважает prefers-reduced-motion.
 */
export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-paper"
      aria-labelledby="hero-heading"
    >
      {/* Декор: два плавающих «орба» — символизируют купол и дыхание. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <span
          className="absolute left-[8%] top-[18%] h-56 w-56 rounded-full
            bg-gradient-to-br from-teal-accent/40 to-ink-200/40
            blur-3xl orb-breathe"
        />
        <span
          className="absolute right-[5%] top-[10%] h-72 w-72 rounded-full
            bg-gradient-to-tr from-ink-600/25 to-teal-glow/40
            blur-3xl orb-breathe"
          style={{ animationDelay: "-3s" }}
        />
      </div>

      <div className="container py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white/70 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-ink-600">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-teal-accent" />
            пространство под куполом · Москва
          </p>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-5xl md:text-7xl leading-[1.05] text-ink-800"
          >
            Йога на крыше —<br />
            <span className="text-ink-600">тишина над</span>{" "}
            <span className="italic text-ink-800">городом</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-600">
            Тёплый купол на крыше, естественный свет и спокойные утренние и
            вечерние занятия. Хатха, виньяса, инь-йога и восстановительные
            практики — для тех, кто возвращается к себе в ритме мегаполиса.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link
                href="/pricing"
                aria-label="Посмотреть тарифы и записаться"
              >
                Записаться на занятие
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href="/about">Узнать больше</Link>
            </Button>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-6 text-sm">
            <Stat n="4.9" caption="средняя оценка" />
            <Stat n="22" caption="занятий в неделю" />
            <Stat n="184" caption="активных студента" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ n, caption }: { n: string; caption: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-ink-800">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-ink-400">
        {caption}
      </div>
    </div>
  );
}
