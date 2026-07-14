// Estructura que exactamente devuelve la API de Rick and Morty (la dejamos
// separada porque trae MUCHOS más campos de los que necesitamos: episodios,
// urls internas, etc. No la usamos directamente en la UI).
export interface PersonajeApi {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  image: string;
  origin: { name: string };
  location: { name: string };
}

// Estructura que SÍ usa nuestra aplicación (más simple, en español,
// solo con lo que la interfaz necesita). Esto es la "transformación"
// que pide el requerimiento 1.
export interface Personaje {
  id: number;
  nombre: string;
  imagen: string;
  especie: string;
  estado: "Alive" | "Dead" | "unknown";
  origen: string;
}

// Convierte un personaje "crudo" de la API a nuestro modelo interno.
export function transformarPersonaje(p: PersonajeApi): Personaje {
  return {
    id: p.id,
    nombre: p.name,
    imagen: p.image,
    especie: p.species,
    estado: p.status,
    origen: p.origin?.name ?? "Desconocido",
  };
}

// Registro que se guarda en Local Storage: es un Personaje + datos propios
// que el usuario agrega localmente (esto es lo que pide el punto de Update:
// "modificar al menos un dato local").
export interface RegistroColeccion {
  personaje: Personaje;
  nota: string;
  agregadoEl: string; // fecha ISO
}
