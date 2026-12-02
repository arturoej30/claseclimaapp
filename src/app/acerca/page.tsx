import Link from 'next/link';

export default function AcercaPage() {



  
  
  return (
    <section className="max-w-none">
      <h1 className="text-2xl font-bold text-slate-900">
        Acerca de ClimaNext
      </h1>

      <p className="mt-2 text-slate-600">
        ClimaNext es el proyecto práctico de la unidad de Next.js. Muestra el
        tiempo de una lista de ciudades y permite añadirlas y eliminarlas.
      </p>

      <p className="mt-4">
        <Link href="/" className="text-sky-700 underline">
          Volver al inicio
        </Link>
      </p>
    </section>
  );
}