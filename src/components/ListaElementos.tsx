import type { Personaje } from "../types/Personaje";
import ElementoCard from "./ElementoCard";

interface ListaElementosProps {
  personajes: Personaje[];
  idsEnColeccion: number[];
  onAgregar: (personaje: Personaje) => void;
}

export default function ListaElementos({
  personajes,
  idsEnColeccion,
  onAgregar,
}: ListaElementosProps) {
  if (personajes.length === 0) {
    return (
      <p className="mensaje-vacio">
        No hay personajes que coincidan con tu búsqueda. Prueba con otro
        nombre o cambia el filtro.
      </p>
    );
  }

  return (
    <div className="grilla">
      {personajes.map((personaje) => (
        <ElementoCard
          key={personaje.id}
          personaje={personaje}
          enColeccion={idsEnColeccion.includes(personaje.id)}
          onAgregar={onAgregar}
        />
      ))}
    </div>
  );
}
