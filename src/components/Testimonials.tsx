const testimonials = [
  {
    quote:
      "Professionalità e gentilezza eccezionali. Il mio trattamento con allineatori è stato impeccabile, senza alcun disagio.",
    name: "Giulia R.",
    role: "Paziente da 3 anni",
    rating: 5,
  },
  {
    quote:
      "Dopo anni di paure, ho finalmente trovato uno studio dove mi sento a casa. L'implantologia è stata un successo totale.",
    name: "Marco B.",
    role: "Implantologia completa",
    rating: 5,
  },
  {
    quote:
      "Studio modernissimo, pulitissimo e con un team che spiega ogni passaggio. Consigliatissimo a tutta la famiglia.",
    name: "Elena V.",
    role: "Igiene e prevenzione",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonianze" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.2em] text-teal-800 uppercase">
              Testimonianze
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-stone-900 sm:text-4xl">
              La fiducia dei nostri pazienti
            </h2>
          </div>
          <p className="max-w-md text-stone-600 lg:text-right">
            Oltre 12.000 sorrisi curati con passione. Ecco cosa dicono di noi.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-8 shadow-sm"
            >
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="mt-6 flex-1 text-sm leading-relaxed text-stone-700">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-8 border-t border-stone-100 pt-6">
                <cite className="not-italic">
                  <span className="block font-medium text-stone-900">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-stone-500">
                    {item.role}
                  </span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
