interface BuscadorProps {
  texto: string;
  onTextoChange: (valor: string) => void;
  filtroEstado: string;
  onFiltroChange: (valor: string) => void;
}

// Componente "tonto": no tiene estado propio, todo lo recibe y lo comunica
// por props. Esto evita concentrar lógica en App.tsx.
export default function Buscador({
  texto,
  onTextoChange,
  filtroEstado,
  onFiltroChange,
}: BuscadorProps) {
  return (
    <div className="buscador">
      <div className="campo">
        <label htmlFor="input-busqueda">Buscar personaje</label>
        <input
          id="input-busqueda"
          type="text"
          placeholder="Ej: Rick, Morty, Summer..."
          value={texto}
          onChange={(e) => onTextoChange(e.target.value)}
        />
      </div>

      <div className="campo">
        <label htmlFor="select-estado">Estado</label>
        <select
          id="select-estado"
          value={filtroEstado}
          onChange={(e) => onFiltroChange(e.target.value)}
        >
          <option value="todos">Todos</option>
          <option value="Alive">Vivo</option>
          <option value="Dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
      </div>
    </div>
  );
}
