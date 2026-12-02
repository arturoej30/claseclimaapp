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

  export interface MockWeather
  {
    temperature: number;
    description: string;
    icon: string;
  }

  export const MOCK_WEATHER: Record<string, MockWeather> = {
    madrid: { temperature: 20, description: 'soleado', icon: 'sun' },
    londres: { temperature: 18, description: 'nublado', icon: 'cloud' },
    paris: { temperature: 16, description: 'lluvioso', icon: 'rain' },
    'nueva-york': { temperature: 14, description: 'tormenta', icon: 'storm' },
    tokio: { temperature: 12, description: 'nevado', icon: 'snow' },
  };


