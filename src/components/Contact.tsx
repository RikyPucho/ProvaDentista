const contactInfo = [
  {
    label: "Indirizzo",
    value: "Via Montenapoleone 12, 20121 Milano",
    href: "https://maps.google.com",
  },
  {
    label: "Telefono",
    value: "+39 02 1234 5678",
    href: "tel:+390212345678",
  },
  {
    label: "Email",
    value: "info@studiodentistico.it",
    href: "mailto:info@studiodentistico.it",
  },
  {
    label: "Orari",
    value: "Lun–Ven 9:00–19:00 · Sab 9:00–13:00",
    href: undefined,
  },
];

export function Contact() {
  return (
    <section id="contatti" className="border-t border-stone-200 bg-stone-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-teal-800 uppercase">
              Contatti
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-stone-900 sm:text-4xl">
              Vieni a trovarci
            </h2>
            <p className="mt-4 max-w-md text-stone-600">
              Siamo nel cuore del quadrilatero della moda, facilmente raggiungibili
              con la Metro M3 (Montenapoleone).
            </p>

            <dl className="mt-10 space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-stone-900">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="transition hover:text-teal-900"
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <form className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
            <h3 className="font-serif text-xl text-stone-900">
              Scrivici un messaggio
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block sm:col-span-1">
                <span className="text-xs font-medium text-stone-600">Nome</span>
                <input
                  type="text"
                  name="nome"
                  className="mt-1.5 w-full rounded-lg border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
                  placeholder="Mario Rossi"
                />
              </label>
              <label className="block sm:col-span-1">
                <span className="text-xs font-medium text-stone-600">Email</span>
                <input
                  type="email"
                  name="email"
                  className="mt-1.5 w-full rounded-lg border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
                  placeholder="mario@email.it"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-medium text-stone-600">Messaggio</span>
                <textarea
                  name="messaggio"
                  rows={4}
                  className="mt-1.5 w-full resize-none rounded-lg border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
                  placeholder="Descrivi la tua richiesta..."
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-teal-900 py-3 text-sm font-medium text-white transition hover:bg-teal-800 sm:w-auto sm:px-10"
            >
              Invia messaggio
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
