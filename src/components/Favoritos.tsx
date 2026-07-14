import { useState } from "react";
import type { RegistroColeccion } from "../types/Personaje";

interface FavoritosProps {
  coleccion: RegistroColeccion[];
  onActualizarNota: (id: number, nuevaNota: string) => void;
  onEliminar: (id: number) => void;
}

export default function Favoritos({
  coleccion,
  onActualizarNota,
  onEliminar,
}: FavoritosProps) {
  // id del registro que se está editando en este momento (o null si ninguno)
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [borrador, setBorrador] = useState("");

  function iniciarEdicion(registro: RegistroColeccion) {
    setEditandoId(registro.personaje.id);
    setBorrador(registro.nota);
  }

  function guardarEdicion(id: number) {
    onActualizarNota(id, borrador.trim());
    setEditandoId(null);
    setBorrador("");
  }

  if (coleccion.length === 0) {
    return (
      <div className="favoritos">
        <h2>Mi colección</h2>
        <p className="mensaje-vacio">
          Aún no has agregado personajes. Usa el botón "Agregar a mi
          colección" en cualquier tarjeta.
        </p>
      </div>
    );
  }

  return (
    <div className="favoritos">
      <h2>Mi colección ({coleccion.length})</h2>
      <ul className="lista-favoritos">
        {coleccion.map((registro) => (
          <li key={registro.personaje.id} className="item-favorito">
            <img
              src={registro.personaje.imagen}
              alt={`Retrato de ${registro.personaje.nombre}`}
            />
            <div className="item-favorito-info">
              <strong>{registro.personaje.nombre}</strong>

              {editandoId === registro.personaje.id ? (
                <div className="edicion-nota">
                  <label htmlFor={`nota-${registro.personaje.id}`}>
                    Nota personal
                  </label>
                  <input
                    id={`nota-${registro.personaje.id}`}
                    type="text"
                    value={borrador}
                    onChange={(e) => setBorrador(e.target.value)}
                    placeholder="Ej: mi personaje favorito de la temporada 3"
                  />
                  <div className="acciones-edicion">
                    <button onClick={() => guardarEdicion(registro.personaje.id)}>
                      Guardar
                    </button>
                    <button
                      className="btn-secundario"
                      onClick={() => setEditandoId(null)}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <p className="nota">
                  {registro.nota ? registro.nota : "Sin nota"}
                </p>
              )}
            </div>

            <div className="acciones-item">
              <button
                className="btn-secundario"
                onClick={() => iniciarEdicion(registro)}
              >
                Editar nota
              </button>
              <button
                className="btn-eliminar"
                onClick={() => onEliminar(registro.personaje.id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
