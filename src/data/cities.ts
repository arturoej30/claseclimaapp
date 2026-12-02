/*Aqui pnemos todos los interfaces y constantes que vamos a usar en la aplicación*/

export interface City {
    id: string;
    name: string;
    country: string;
  }
  
export const FIXED_CITIES: City[] = [
    { id: 'madrid', name: 'Madrid', country: 'ES' },
    { id: 'londres', name: 'Londres', country: 'GB' },
    { id: 'paris', name: 'París', country: 'FR' },
    { id: 'nueva-york', name: 'Nueva York', country: 'US' },
    { id: 'tokio', name: 'Tokio', country: 'JP' },
  ];

  