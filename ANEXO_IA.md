# Anexo de uso de Inteligencia Artificial

> Completa este anexo con TUS propias palabras antes de entregar. Está en
> formato Markdown para que lo redactes rápido; luego pásalo a Word según
> pide el enunciado ("defensa breve... en formato word").

**Herramienta utilizada:** Claude (Anthropic), modelo Claude Sonnet 5, vía claude.ai

**¿Para qué se usó?**
- Generar la estructura inicial del proyecto (carpetas, componentes, tipos) a partir de los requisitos del enunciado.
- Explicar cómo conectar useEffect + Local Storage para persistencia.
- Resolver un error de compilación de TypeScript (`verbatimModuleSyntax`) relacionado con imports de tipos.
- Redactar el README y el diseño visual (paleta de colores y tipografía).

**Prompts utilizados (resumen):**
1. "Ayúdame paso a paso a construir la evaluación práctica: SPA con React, TypeScript, consumo de Rick and Morty API y CRUD en Local Storage."
2. (agrega aquí cualquier prompt adicional que uses tú mismo al seguir modificando el proyecto)

**Fragmentos apoyados por IA:**
- Estructura base de `App.tsx`, componentes (`Buscador`, `ElementoCard`, `ListaElementos`, `Favoritos`), `services/api.ts` y `types/Personaje.ts`.
- Hoja de estilos `App.css`.

**Validaciones realizadas por el estudiante:**
- [ ] Ejecuté `npm install` y `npm run dev` y verifiqué que la app carga los personajes.
- [ ] Probé agregar, editar la nota y eliminar un personaje de "Mi colección", y confirmé que persiste al recargar la página (F5).
- [ ] Probé el buscador y el filtro por estado.
- [ ] Desconecté internet momentáneamente para verificar que el mensaje de error y el botón "Reintentar" funcionan.
- [ ] Leí y entiendo cada archivo del proyecto y puedo explicar el flujo de datos sin apoyo externo.

**Fuentes consultadas:**
- Documentación oficial de Rick and Morty API: https://rickandmortyapi.com/documentation
- Documentación de React (useState, useEffect, useMemo): https://react.dev
