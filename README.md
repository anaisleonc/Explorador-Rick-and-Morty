# Explorador Rick and Morty

SPA desarrollada con **React + TypeScript + Vite** que consume la
[Rick and Morty API](https://rickandmortyapi.com/api/character) para explorar
personajes, buscarlos, filtrarlos por estado, y guardar una colección
personal persistente en **Local Storage**.

## API utilizada

- **Rick and Morty API** — `https://rickandmortyapi.com/api/character`
- Pública, sin necesidad de API key, con CORS habilitado para uso desde el navegador.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrir la URL que indica la terminal (por defecto `http://localhost:5173`).

Para generar la build de producción:

```bash
npm run build
```

## Funcionalidades

- Carga de personajes desde la API con indicador de carga y manejo de errores (botón "Reintentar").
- Búsqueda por nombre en tiempo real (input controlado).
- Filtro por estado (vivo / muerto / desconocido).
- Colección personal ("Mi colección") persistida en Local Storage:
  - **Create**: agregar un personaje desde su tarjeta.
  - **Read**: se carga automáticamente al abrir la app.
  - **Update**: editar una nota personal por personaje.
  - **Delete**: quitar un personaje de la colección.
  - Evita duplicados y sincroniza el estado de React con Local Storage en cada cambio.
- Diseño responsive, con foco visible por teclado y textos alternativos en imágenes.

## Estructura del proyecto

```
src/
├── components/
│   ├── Buscador.tsx        (input de búsqueda + filtro por estado)
│   ├── ListaElementos.tsx  (renderiza la grilla con map())
│   ├── ElementoCard.tsx    (tarjeta individual reutilizable)
│   └── Favoritos.tsx       (colección local: read/update/delete)
├── types/
│   └── Personaje.ts        (tipos + transformación de datos de la API)
├── services/
│   └── api.ts               (fetch a la API, validación de respuesta)
├── App.tsx                  (estados, orquestación, create de Local Storage)
└── main.tsx
```

## Capturas

_Agregar aquí 2-3 capturas de pantalla de la aplicación funcionando antes de la entrega._
