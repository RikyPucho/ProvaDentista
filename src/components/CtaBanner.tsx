import Link from "next/link";

export function CtaBanner() {
  return (
    <section
      id="prenota"
      className="mx-6 mb-24 overflow-hidden rounded-3xl bg-teal-900 lg:mx-8 lg:mb-32"
    >
      <div className="relative mx-auto max-w-7xl px-8 py-16 lg:px-16 lg:py-20">
        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-teal-800/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-500/10 blur-2xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-medium text-white sm:text-4xl">
              Prenota la tua visita oggi
            </h2>
            <p className="mt-4 max-w-md text-teal-100/90">
              La prima consulenza è gratuita. Ti aspettiamo nel nostro studio in
              Via Montenapoleone per un percorso su misura verso il sorriso che
              desideri.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Link
              href="tel:+390212345678"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-teal-900 transition hover:bg-amber-50"
            >
              Chiama +39 02 1234 5678
            </Link>
            <Link
              href="#contatti"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Richiedi informazioni
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
