import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <p className="text-sm text-stone-500">
          © {new Date().getFullYear()} Studio Dentistico Milano. Tutti i diritti
          riservati.
        </p>
        <nav className="flex gap-6 text-sm text-stone-600">
          <Link href="#" className="transition hover:text-teal-900">
            Privacy
          </Link>
          <Link href="#" className="transition hover:text-teal-900">
            Cookie
          </Link>
          <Link href="#contatti" className="transition hover:text-teal-900">
            Contatti
          </Link>
        </nav>
      </div>
    </footer>
  );
}
