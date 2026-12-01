# Metas que se cumplen · Taller de planeación con IA

Taller presencial de 3 a 4 horas de [Distilled Innovation](https://distilledinnovation.co) para equipos directivos:

1. Fijar las **metas 2027** en cinco objetivos estratégicos: rentabilidad, sostenibilidad (flujo de caja), sistemas y procesos, personas y enfoque de largo plazo.
2. Trazar la **ruta al largo plazo** (2030 o 2031) con un reparto por año que no es una línea recta.
3. Dejar diseñado el **sistema de cascada** para que cada vertical, área y equipo fije sus metas y OKR alineados.

La IA es el copiloto en cada bloque. Los prompts funcionan con Microsoft Copilot, ChatGPT, Claude o Gemini.

**Sitio del taller:** https://distilledinnovation.github.io/di-taller-metas-ia/

## Bloques

| # | Bloque | Tiempo | Herramienta en vivo |
|---|---|---|---|
| 0 | Apertura y ficha de planeación | 15 min | Ficha de planeación |
| 1 | Punto de partida: dos verticales, una meta | 20 min | Escena 3D de consolidación |
| 2 | Metas 2027: números e hitos | 60 min | Consolidador de rentabilidad, ciclo de caja, constructor de hitos |
| — | Descanso | 15 min | |
| 3 | Ruta al largo plazo | 45 min | Constructor de ruta no lineal, escalera de hitos |
| 4 | Cascada a áreas y equipos (planteada) | 30 min | Matriz de contribución |
| 5 | Documento de metas y cierre | 15 min | Documento de metas |

## Contenido del repositorio

- `index.html` y `assets/`: el sitio del taller (HTML, CSS y JavaScript, sin compilación).
- `prompts/`: 31 prompts y agentes en Markdown, fuente única del sitio (`python3 scripts/build.py` regenera `assets/prompts.js`).
- `plantillas/`: guía del facilitador, ficha de planeación, documento de metas, hitos verificables, ruta, OKR por área, cascada y canvas imprimibles.
- `herramientas/tablero-cascada-metas.xlsx`: metas corporativas, consolidación de verticales, matriz de contribución, OKR y tablero.

## Datos y privacidad

El sitio público no contiene datos de ningún cliente. Lo que los participantes escriben se guarda solo en su navegador (localStorage) y puede exportarse o importarse como archivo `.json` desde la Caja de herramientas. Para usar la IA con datos de la empresa, utilicen la herramienta aprobada por la organización con su cuenta de trabajo.

## Ejecutar en local

```bash
python3 -m http.server 8767
```

Licencia: ver `LICENSE`.
