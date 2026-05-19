import Link from "next/link";

const navLinks = [
  { href: "#servizi", label: "Servizi" },
  { href: "#testimonianze", label: "Testimonianze" },
  { href: "#contatti", label: "Contatti" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stone-200/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-900 text-sm font-semibold tracking-wider text-white">
            SD
          </span>
          <div className="leading-tight">
            <span className="font-serif text-lg font-medium text-stone-900">
              Studio Dentistico
            </span>
            <span className="block text-xs tracking-[0.2em] uppercase text-teal-800/80">
              Milano
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 transition-colors hover:text-teal-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#prenota"
          className="rounded-full bg-teal-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-teal-800"
        >
          Prenota visita
        </Link>
      </div>
    </header>
  );
}
