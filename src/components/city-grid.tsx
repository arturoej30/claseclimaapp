import CityCard from './city-card';
import { FIXED_CITIES, MOCK_WEATHER } from '@/data/cities';


export default function CityGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FIXED_CITIES.map((city) => (
        <CityCard
          key={city.id}  // OBLIGATORIO PARA DIFERENCIAR  0.28 CLASE 30 nov
          city={city}
          country={city.country}
          weather={MOCK_WEATHER [city.id]}
        />
      ))}
    </div>
  );
}


/*Este componente es el que va a renderizar el grid de ciudades.*/
//Se trae las ciudades

/*Aquí está la lógica principal.
- FIXED_CITIES: es el array que contiene las ciudades.
- .map(): es un método de JavaScript que recorre un array y devuelve un nuevo elemento por cada elemento recorrido.
- (city): es la variable que representa cada ciudad durante el recorrido.
- =>: es una función flecha.
- (...): contiene el JSX que se genera para cada ciudad.*/