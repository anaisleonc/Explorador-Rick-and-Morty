import type { Personaje, PersonajeApi } from "../types/Personaje";
import { transformarPersonaje } from "../types/Personaje";

const URL_BASE = "https://rickandmortyapi.com/api/character";

interface RespuestaApi {
  results: PersonajeApi[];
}

// Obtiene personajes desde la API pública. No requiere API key.
// Lanza un Error con mensaje comprensible si algo falla, para que
// el componente que llama pueda mostrarlo en pantalla.
export async function obtenerPersonajes(): Promise<Personaje[]> {
  const respuesta = await fetch(URL_BASE);

  if (!respuesta.ok) {
    throw new Error(
      `No fue posible obtener los datos (código ${respuesta.status})`
    );
  }

  const data: RespuestaApi = await respuesta.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("La API no entregó resultados");
  }

  return data.results.map(transformarPersonaje);
}
