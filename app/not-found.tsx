import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#05040a] px-4 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(185,167,255,0.24),transparent_28rem),linear-gradient(180deg,#05040a_0%,#120b1f_65%,#05040a_100%)]" />
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:74px_74px]" />

      <div className="section-shell relative z-10 flex min-h-[calc(100vh-14rem)] items-center justify-center">
        <div className="max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b9a7ff]">404</p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight sm:text-7xl">
            Эта сцена пока не найдена
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
            Возможно, страница переехала или ссылка устарела. Можно вернуться в главный мир HERO LAB или вытянуть карту героя.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(185,167,255,0.22)] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
            >
              На главную
            </Link>
            <Link
              href="/hero-card"
              className="inline-flex justify-center rounded-full border border-white/18 bg-white/8 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/14"
            >
              Вытянуть карту
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
