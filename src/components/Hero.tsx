import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-teal-100/80 via-amber-50/40 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-teal-50/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/50 px-4 py-1.5 text-xs font-medium tracking-wide text-teal-900 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Eccellenza odontoiatrica dal 1998
          </p>
          <h1 className="font-serif text-4xl leading-[1.1] font-medium tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Il tuo sorriso,
            <span className="block text-teal-900">curato con cura</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-600">
            Uno studio dentistico di lusso nel cuore di Milano. Tecnologie
            all&apos;avanguardia, approccio umano e trattamenti personalizzati
            per un sorriso naturale e duraturo.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="#prenota"
              className="inline-flex items-center justify-center rounded-full bg-teal-900 px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-teal-900/20 transition hover:bg-teal-800"
            >
              Prenota la prima visita
            </Link>
            <Link
              href="#servizi"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-8 py-3.5 text-sm font-medium text-stone-700 transition hover:border-teal-800 hover:text-teal-900"
            >
              Scopri i servizi
              <ArrowIcon />
            </Link>
          </div>
          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-stone-200 pt-10">
            {[
              { value: "25+", label: "Anni di esperienza" },
              { value: "12k", label: "Pazienti soddisfatti" },
              { value: "4.9", label: "Valutazione media" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-2xl text-teal-900 lg:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-stone-500 sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-stone-200 via-teal-100 to-stone-100 shadow-2xl shadow-stone-900/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.9),transparent_50%)]" />
            <DentalIllustration />
            <div className="absolute inset-0 flex items-end p-8">
              <div className="w-full rounded-2xl border border-white/60 bg-white/90 p-6 backdrop-blur-sm">
                <p className="text-sm font-medium text-teal-900">
                  Prima visita gratuita
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  Consulenza completa con radiografia digitale inclusa.
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full rounded-3xl border border-amber-200/60 bg-amber-50/40" />
        </div>
      </div>
    </section>
  );
}

function DentalIllustration() {
  return (
    <svg
      className="absolute inset-0 m-auto h-48 w-48 text-teal-900/15"
      viewBox="0 0 120 120"
      fill="currentColor"
      aria-hidden
    >
      <path d="M60 8c-8 0-14 6-16 14-2 10-6 18-14 22-6 4-10 12-8 20 2 10 12 16 22 14 4-1 8-4 10-8 2 4 6 7 10 8 10 2 20-4 22-14 2-8-2-16-8-20-8-4-12-12-14-22C74 14 68 8 60 8z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  );
}
