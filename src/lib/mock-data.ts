/**
 * Mock-данные для прототипа. В проде заменяются запросами к Supabase/Prisma.
 * Содержимое тщательно выверено на нейтральность (wellness, без политики и эзотерики)
 * в соответствии с требованиями заказчика.
 */

export type CourseLevel = "beginner" | "intermediate" | "advanced";

export interface Course {
  id: string;
  slug: string;
  title: string;
  level: CourseLevel;
  duration: string;
  description: string;
  benefits: string[];
  tariffIds: string[];
}

export interface Tariff {
  id: string;
  name: string;
  price: number;
  visits: string;
  perks: string[];
  highlight?: boolean;
}

export interface ScheduleClass {
  id: string;
  day: "Пн" | "Вт" | "Ср" | "Чт" | "Пт" | "Сб" | "Вс";
  time: string;
  title: string;
  instructor: string;
  level: CourseLevel;
  spotsLeft: number;
}

export interface Review {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  date: string; // ISO
}

export const COURSES: Course[] = [
  {
    id: "c-hatha",
    slug: "хатха-йога",
    title: "Хатха-йога: основы",
    level: "beginner",
    duration: "75 мин",
    description:
      "Базовый курс для тех, кто начинает практику. Спокойный темп, простые асаны, " +
      "акцент на дыхании и осанке. Подходит для восстановления после сидячей работы.",
    benefits: [
      "мягкое укрепление мышечного корсета",
      "снижение напряжения в шее и пояснице",
      "навык ровного дыхания",
      "улучшение качества сна",
    ],
    tariffIds: ["t-single", "t-month"],
  },
  {
    id: "c-vinyasa",
    slug: "виньяса-флоу",
    title: "Виньяса: динамический флоу",
    level: "intermediate",
    duration: "60 мин",
    description:
      "Связки асан, синхронизированные с дыханием. Поддерживает подвижность суставов, " +
      "развивает баланс и концентрацию внимания.",
    benefits: [
      "повышение гибкости и баланса",
      "тренировка сердечно-сосудистой системы",
      "снижение уровня стресса",
      "развитие осознанности движений",
    ],
    tariffIds: ["t-month", "t-pack10"],
  },
  {
    id: "c-yin",
    slug: "инь-йога",
    title: "Инь-йога: глубокое расслабление",
    level: "beginner",
    duration: "75 мин",
    description:
      "Долгие статичные положения с опорами. Восстанавливает после интенсивных нагрузок, " +
      "помогает при хронической усталости и бессоннице.",
    benefits: [
      "глубокое расслабление нервной системы",
      "восстановление суставных тканей",
      "улучшение качества сна",
      "эмоциональная перезагрузка",
    ],
    tariffIds: ["t-single", "t-month", "t-pack10"],
  },
  {
    id: "c-restorative",
    slug: "восстановительная-практика",
    title: "Восстановительная практика",
    level: "beginner",
    duration: "60 мин",
    description:
      "Занятие для тех, кто восстанавливается после травм или длительных перегрузок. " +
      "Все положения выполняются с опорами, без силовых элементов.",
    benefits: [
      "мягкое восстановление после травм",
      "снижение уровня тревожности",
      "возвращение к регулярной практике",
    ],
    tariffIds: ["t-single", "t-month"],
  },
];

export const TARIFFS: Tariff[] = [
  {
    id: "t-single",
    name: "Разовое занятие",
    price: 1400,
    visits: "1 занятие",
    perks: ["любой стиль на выбор", "опоры и коврик включены", "бронирование онлайн"],
  },
  {
    id: "t-month",
    name: "Абонемент на месяц",
    price: 8200,
    visits: "8 занятий в месяц",
    perks: [
      "любой стиль и время",
      "заморозка до 7 дней в месяц",
      "доступ к медитациям и дыхательным практикам",
    ],
    highlight: true,
  },
  {
    id: "t-pack10",
    name: "Пакет 10 занятий",
    price: 11900,
    visits: "10 занятий, 90 дней",
    perks: [
      "удобно для долгих поездок",
      "переносится на следующий сезон",
      "скидка 15% на интенсивы",
    ],
  },
  {
    id: "t-intensive",
    name: "Летний интенсив",
    price: 16900,
    visits: "4 дня подряд, по 2 практики",
    perks: [
      "4 дня практики под куполом",
      "индивидуальные рекомендации",
      "план домашних занятий на месяц",
    ],
  },
];

export const SCHEDULE: ScheduleClass[] = [
  {
    id: "s-mon-1",
    day: "Пн",
    time: "07:30",
    title: "Утренняя хатха",
    instructor: "Алина К.",
    level: "beginner",
    spotsLeft: 4,
  },
  {
    id: "s-mon-2",
    day: "Пн",
    time: "19:00",
    title: "Виньяса: флоу",
    instructor: "Игорь М.",
    level: "intermediate",
    spotsLeft: 6,
  },
  {
    id: "s-tue-1",
    day: "Вт",
    time: "12:30",
    title: "Инь и дыхание",
    instructor: "Анна С.",
    level: "beginner",
    spotsLeft: 8,
  },
  {
    id: "s-wed-1",
    day: "Ср",
    time: "08:00",
    title: "Утренняя виньяса",
    instructor: "Игорь М.",
    level: "intermediate",
    spotsLeft: 5,
  },
  {
    id: "s-thu-1",
    day: "Чт",
    time: "19:30",
    title: "Восстановление и сон",
    instructor: "Анна С.",
    level: "beginner",
    spotsLeft: 7,
  },
  {
    id: "s-fri-1",
    day: "Пт",
    time: "07:30",
    title: "Утренняя хатха",
    instructor: "Алина К.",
    level: "beginner",
    spotsLeft: 3,
  },
  {
    id: "s-sat-1",
    day: "Сб",
    time: "11:00",
    title: "Субботний флоу",
    instructor: "Игорь М.",
    level: "intermediate",
    spotsLeft: 9,
  },
  {
    id: "s-sun-1",
    day: "Вс",
    time: "10:00",
    title: "Инь-йога",
    instructor: "Анна С.",
    level: "beginner",
    spotsLeft: 6,
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r-1",
    author: "Мария, 32 года",
    rating: 5,
    title: "Лучший способ начать утро",
    body:
      "Пришла с сидячей работой и бессонницей. Через два месяца сплю без будильника, " +
      "и спина перестала болеть. Атмосфера и инструкторы — выше всяких похвал.",
    date: "2026-05-04",
  },
  {
    id: "r-2",
    author: "Дмитрий, 41 год",
    rating: 5,
    title: "Помогло вернуться к спорту после травмы",
    body:
      "Занятия для восстановления очень аккуратные, без рывков. Преподаватели видят " +
      "ограничения и предложили альтернативы. Занимаюсь уже полгода, прогресс ощутимый.",
    date: "2026-04-12",
  },
  {
    id: "r-3",
    author: "Светлана, 28 лет",
    rating: 4,
    title: "Уютно и спокойно",
    body:
      "Купол, вид на город, мягкий свет — здесь легко отключиться от рабочих чатов. " +
      "Очень рекомендую инь-йогу вечером, особенно если день был нервным.",
    date: "2026-03-22",
  },
  {
    id: "r-4",
    author: "Ольга, 36 лет",
    rating: 5,
    title: "Инструкторы объясняют понятно",
    body:
      "Раньше пробовала хатху в зале около дома — было непонятно и тесно. Сюда пришла без " +
      "опыта, через месяц уверенно делаю базовые асаны. Подход внимательный и без эзотерики.",
    date: "2026-02-18",
  },
  {
    id: "r-5",
    author: "Екатерина, 45 лет",
    rating: 5,
    title: "Изменилось отношение к себе",
    body:
      "Не «спорт» в привычном смысле, а скорее час тишины. После двух месяцев перестала " +
      "реагировать на мелкие раздражители. Беру абонемент на месяц уже третий раз подряд.",
    date: "2026-01-30",
  },
];

// Админские счётчики — для главной панели.
export const ADMIN_STATS = {
  monthlyRevenue: 412800,
  activeStudents: 184,
  classesThisWeek: 22,
  averageRating: 4.9,
};
