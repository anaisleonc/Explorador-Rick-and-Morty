import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Buscador from "./components/Buscador";
import ListaElementos from "./components/ListaElementos";
import Favoritos from "./components/Favoritos";
import { obtenerPersonajes } from "./services/api";
import type { Personaje, RegistroColeccion } from "./types/Personaje";

const CLAVE_LOCAL_STORAGE = "coleccion-rick-and-morty";

export default function App() {
  // --- Estados obligatorios ---
  const [datos, setDatos] = useState<Personaje[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [textoBusqueda, setTextoBusqueda] = useState("");

  // --- Estados adicionales ---
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [coleccion, setColeccion] = useState<RegistroColeccion[]>([]);

  // ---------- Consumo de API ----------
  async function cargarDatos() {
    try {
      setCargando(true);
      setError("");
      const personajes = await obtenerPersonajes();
      setDatos(personajes);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocurrió un error inesperado"
      );
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  // ---------- Local Storage: Read (carga inicial) ----------
  useEffect(() => {
    const guardado = localStorage.getItem(CLAVE_LOCAL_STORAGE);
    if (guardado) {
      try {
        setColeccion(JSON.parse(guardado));
      } catch {
        // Si el contenido guardado está corrupto, se ignora en vez de romper la app
        setColeccion([]);
      }
    }
  }, []);

  // ---------- Local Storage: se sincroniza automáticamente ----------
  useEffect(() => {
    localStorage.setItem(CLAVE_LOCAL_STORAGE, JSON.stringify(coleccion));
  }, [coleccion]);

  // ---------- Create ----------
  function agregarAColeccion(personaje: Personaje) {
    setColeccion((actual) => {
      const yaExiste = actual.some((r) => r.personaje.id === personaje.id);
      if (yaExiste) return actual; // evita duplicados
      const nuevoRegistro: RegistroColeccion = {
        personaje,
        nota: "",
        agregadoEl: new Date().toISOString(),
      };
      return [...actual, nuevoRegistro];
    });
  }

  // ---------- Update ----------
  function actualizarNota(id: number, nuevaNota: string) {
    setColeccion((actual) =>
      actual.map((registro) =>
        registro.personaje.id === id
          ? { ...registro, nota: nuevaNota }
          : registro
      )
    );
  }

  // ---------- Delete ----------
  function eliminarDeColeccion(id: number) {
    setColeccion((actual) =>
      actual.filter((registro) => registro.personaje.id !== id)
    );
  }

  // ---------- Filtro + búsqueda (derivado, no necesita estado propio) ----------
  const personajesFiltrados = useMemo(() => {
    return datos.filter((p) => {
      const coincideTexto = p.nombre
        .toLowerCase()
        .includes(textoBusqueda.toLowerCase().trim());
      const coincideEstado =
        filtroEstado === "todos" || p.estado === filtroEstado;
      return coincideTexto && coincideEstado;
    });
  }, [datos, textoBusqueda, filtroEstado]);

  const idsEnColeccion = useMemo(
    () => coleccion.map((r) => r.personaje.id),
    [coleccion]
  );

  return (
    <div className="app">
      <header className="app-header">
        <div className="portal-icono" aria-hidden="true" />
        <div>
          <h1>Explorador Rick and Morty</h1>
          <p>Consulta personajes del multiverso y arma tu colección</p>
        </div>
      </header>

      <main>
        <section className="seccion-explorar">
          <Buscador
            texto={textoBusqueda}
            onTextoChange={setTextoBusqueda}
            filtroEstado={filtroEstado}
            onFiltroChange={setFiltroEstado}
          />

          {cargando && <p className="mensaje-carga">Cargando personajes…</p>}

          {!cargando && error && (
            <div className="mensaje-error">
              <p>{error}</p>
              <button onClick={cargarDatos}>Reintentar</button>
            </div>
          )}

          {!cargando && !error && (
            <ListaElementos
              personajes={personajesFiltrados}
              idsEnColeccion={idsEnColeccion}
              onAgregar={agregarAColeccion}
            />
          )}
        </section>

        <aside className="seccion-favoritos">
          <Favoritos
            coleccion={coleccion}
            onActualizarNota={actualizarNota}
            onEliminar={eliminarDeColeccion}
          />
        </aside>
      </main>
    </div>
  );
}
