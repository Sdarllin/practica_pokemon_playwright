# Práctica 5.1 — Pruebas Automatizadas de UI y API con Playwright (PokéExplorer)

Proyecto de pruebas automatizadas End-to-End (UI) y de integración de servicios (API) desarrollado con **Playwright** sobre la aplicación web **PokéExplorer**, conectada a **PokéAPI** (`https://pokeapi.co/api/v2/`).

## Estructura del Proyecto

```text
practica-5-1-pokemon-playwright/
├── app/
│   ├── index.html        # Buscador de Pokémon y consumo en vivo de PokéAPI
│   ├── favoritos.html    # Gestión de equipo favorito y validación de formulario
│   └── styles.css        # Estilos responsivos de la aplicación
├── tests/
│   ├── ui.spec.js        # 4 casos de prueba automatizados de UI
│   └── api.spec.js       # 3 casos de prueba automatizados de API (PokéAPI)
├── evidencia/            # Capturas de pantalla generadas durante la ejecución
├── .gitignore
├── package.json
├── playwright.config.js
└── README.md
```

## Requisitos Previos

- **Node.js** 18 o superior
- **npm**

## Instalación

```bash
npm install
npx playwright install chromium
```

## Ejecución de las Pruebas

Ejecutar toda la suite (UI + API) y guardar capturas en `evidencia/`:

```bash
npm test
```

Abrir el reporte HTML interactivo generado por Playwright:

```bash
npm run test:report
```

## Casos de Prueba Implementados

### Pruebas de Interfaz de Usuario (`tests/ui.spec.js`)
- **CP-UI-01:** Navegación entre páginas (`Inicio / Pokédex` y `Mi Equipo`).
- **CP-UI-02:** Búsqueda dinámica de un Pokémon (`pikachu`) mediante formulario, botón de búsqueda y renderizado de datos desde PokéAPI.
- **CP-UI-03:** Acción principal de agregar Pokémon al equipo favorito y verificación del contador/listado.
- **CP-UI-04:** Validación de formulario de registro de entrenador en `favoritos.html`.

### Pruebas de API (`tests/api.spec.js`)
- **CP-API-01:** Consulta válida `GET /api/v2/pokemon/pikachu` — valida código HTTP `200`, estructura JSON (`id`, `name`, `types`, `stats`) y valores esperados.
- **CP-API-02:** Consulta paginada `GET /api/v2/pokemon?limit=10&offset=0` — valida código HTTP `200`, arreglo `results` con 10 elementos y URLs válidas.
- **CP-API-03:** Consulta de recurso inexistente `GET /api/v2/pokemon/pokemon-inexistente-99999` — valida código HTTP `404`.
