# Ruta Full Stack Junior

Tracker personal para seguir el pensum **Full Stack Junior**: 9 módulos, 20 ciclos, 400 horas.
Cada persona entra, marca los temas que va dominando, registra horas, evalúa ciclos y practica entrevistas.

**Sitio:** https://dkalvex.github.io/full_stack_curse/

## Cómo funciona

- Sitio estático, sin backend. El progreso se guarda **en el navegador de cada persona** (localStorage).
  Para cambiar de dispositivo: *Datos y respaldo → Exportar JSON*.
- Cada tema de cada ciclo trae links de estudio (gratuitos y en español cuando hay buena fuente).

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La app (template dc-runtime exportado de Claude Design) |
| `pensum-data.js` | Contenido del pensum: módulos, ciclos, temas, preguntas |
| `topic-resources.js` | Links de estudio por tema (`c{ciclo}-t{n}` → `[{ n, u }]`) |
| `support.js` | Runtime que renderiza el template (carga React desde unpkg) |

### Agregar o cambiar un link de estudio

Editá `topic-resources.js`. La clave es el id del tema (`c3-t4` = ciclo 3, tema 4). Después corré `npm run test:links`.

## Desarrollo

```bash
npm install
npx playwright install chromium
npm run serve          # http://127.0.0.1:8080
npm run test:e2e       # e2e local
npm run test:links     # verifica que todos los links respondan
BASE_URL=https://dkalvex.github.io/full_stack_curse/ npm run test:e2e   # e2e contra producción
```
