import CityGrid from "@/components/city-grid";  


export default function Home() {
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">
        El tiempo en tus ciudades
      </h1>

      <p className="mt-1 text-slate-600">
        Ciudades de ejemplo. En la sesión 9 podrás añadir y eliminar las tuyas.
      </p>

      <div className="mt-6">
        <CityGrid />
      </div>
    </section>
  );
}