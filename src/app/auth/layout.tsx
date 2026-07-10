import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-1px)] flex flex-col bg-paper">
      <nav
        aria-label="Логотип"
        className="container py-8 flex items-center justify-between"
      >
        <Link
          href="/"
          className="flex items-center gap-2 no-underline"
        >
          <span
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-ink-800 to-teal-accent text-white font-display text-lg"
          >
            ॐ
          </span>
          <span className="font-display text-lg text-ink-800">Йога на крыше</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-ink-600 hover:text-ink-800 no-underline"
        >
          ← на сайт
        </Link>
      </nav>
      <main className="flex-1 grid place-items-center container pb-20">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
