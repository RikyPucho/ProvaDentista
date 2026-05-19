const services = [
  {
    title: "Igiene e prevenzione",
    description:
      "Pulizia professionale, fluoroprofilassi e piani personalizzati per mantenere denti e gengive in salute.",
    icon: SparkleIcon,
  },
  {
    title: "Implantologia",
    description:
      "Impianti in titanio con guida chirurgica 3D per un recupero rapido e risultati naturali.",
    icon: ImplantIcon,
  },
  {
    title: "Ortodonzia invisibile",
    description:
      "Allineatori trasparenti su misura per correggere il sorriso in modo discreto e confortevole.",
    icon: AlignIcon,
  },
  {
    title: "Estetica dentale",
    description:
      "Sbiancamento professionale, faccette in ceramica e armonizzazione del sorriso.",
    icon: SmileIcon,
  },
  {
    title: "Protesi e corone",
    description:
      "Soluzioni fisse e mobili realizzate con materiali biocompatibili di altissima qualità.",
    icon: CrownIcon,
  },
  {
    title: "Chirurgia orale",
    description:
      "Estrazioni, apicectomie e rigenerazione ossea con sedazione cosciente su richiesta.",
    icon: SurgeryIcon,
  },
];

export function Services() {
  return (
    <section id="servizi" className="bg-stone-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-teal-800 uppercase">
            I nostri servizi
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-stone-900 sm:text-4xl">
            Cure complete per ogni esigenza
          </h2>
          <p className="mt-4 text-stone-600">
            Dalla prevenzione alla chirurgia avanzata, ogni trattamento è
            eseguito con protocolli certificati e attenzione al dettaglio.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-2xl border border-stone-200/80 bg-white p-8 shadow-sm transition hover:border-teal-200 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-900 transition group-hover:bg-teal-900 group-hover:text-white">
                <service.icon />
              </div>
              <h3 className="mt-6 font-serif text-xl text-stone-900">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SparkleIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  );
}

function ImplantIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18c-2 0-3 2-3 5v4c0 3 1 5 3 5m0-14c2 0 3 2 3 5v4c0 3-1 5-3 5" />
    </svg>
  );
}

function AlignIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 12h10M4 16h6" />
    </svg>
  );
}

function SmileIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CrownIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 19l2-8 5 4 5-4 2 8H5zM12 3l2 5h-4l2-5z" />
    </svg>
  );
}

function SurgeryIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}
