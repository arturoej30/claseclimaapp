import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-sky-700">
          ClimaNext
        </Link>

        <nav className="flex gap-4 text-sm">
          <Link href="/" className="hover:underline">
            Inicio
          </Link>

          <Link href="/acerca" className="hover:underline">
            Acerca de
          </Link>
        </nav>
      </div>
    </header>
  );
}