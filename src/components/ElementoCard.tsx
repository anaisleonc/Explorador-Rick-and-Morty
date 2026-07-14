import type { Personaje } from "../types/Personaje";

interface ElementoCardProps {
  personaje: Personaje;
  enColeccion: boolean;
  onAgregar: (personaje: Personaje) => void;
}

const ETIQUETA_ESTADO: Record<Personaje["estado"], string> = {
  Alive: "Vivo",
  Dead: "Muerto",
  unknown: "Desconocido",
};

export default function ElementoCard({
  personaje,
  enColeccion,
  onAgregar,
}: ElementoCardProps) {
  return (
    <article className="tarjeta">
      <div className="tarjeta-imagen">
        <img
          src={personaje.imagen}
          alt={`Retrato de ${personaje.nombre}`}
          loading="lazy"
        />
        <span className={`estado-punto estado-${personaje.estado}`} />
      </div>

      <div className="tarjeta-cuerpo">
        <h3>{personaje.nombre}</h3>
        <p className="tarjeta-meta">
          {personaje.especie} · {ETIQUETA_ESTADO[personaje.estado]}
        </p>
        <p className="tarjeta-origen">Origen: {personaje.origen}</p>

        <button
          type="button"
          className="btn-agregar"
          disabled={enColeccion}
          onClick={() => onAgregar(personaje)}
        >
          {enColeccion ? "En tu colección" : "Agregar a mi colección"}
        </button>
      </div>
    </article>
  );
}
