import type { City, MockWeather } from "@/data/cities";


/*Hay que indicar que el componente CityCard tiene dos props: city y weather, son objetos que 
recibimos del padre y que vamos a usar en el componente, lo va a renderizar .*/
interface CityCardProps {
    city: City;
    country: string;
    weather: MockWeather;
  }
  
  export default function CityCard({ city, weather }: CityCardProps) {
    return (
      <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-400">{city.name}</h2>
  
            <p className="text-sm text-slate-500">{city.country}</p>
        
          </div>
  
          <span className="text-3xl" aria-hidden="true">
          {weather.icon}
          </span>
        </div>
      </article>
    );
  }

