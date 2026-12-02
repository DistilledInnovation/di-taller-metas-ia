# Metas que se cumplen · Taller de planeación con IA

Taller presencial de [Distilled Innovation](https://distilledinnovation.co) para los gerentes de TRONEX, de 8:00 a 12:00. Objetivo: mostrar información, detonar conversaciones de valor y acordar entregables.

1. Leer los **resultados del taller de riesgos estratégicos 2026** (28 riesgos, 2 muy altos, 8 priorizados) por pilar.
2. Acordar la **MEGA 2030** de cada uno de los cinco pilares (rentabilidad, sostenibilidad, sistemas y procesos, personas, enfoque de largo plazo) y caminar hacia atrás año a año.
3. Acordar los **hitos de finales de 2027** en cada pilar, con el riesgo que reducen.
4. Que cada gerente se lleve el **borrador de OKR de su gerencia** y los prompts para trabajarlos con su equipo.

La IA es el copiloto en cada bloque. Los prompts funcionan con Microsoft Copilot, ChatGPT, Claude o Gemini.

**Sitio del taller:** https://distilledinnovation.github.io/di-taller-metas-ia/

## Bloques

| # | Bloque | Hora | Herramienta en vivo |
|---|---|---|---|
| 0 | Apertura y agenda | 8:00 | Ficha de planeación |
| 1 | Punto de partida: cinco pilares | 8:15 | Escena 3D de consolidación |
| 2 | Riesgos estratégicos | 8:30 | Mapa de calor, riesgos por pilar |
| 3 | MEGA 2030 y escalera hacia atrás | 9:00 | Escalera de hitos, ruta numérica |
| — | Descanso | 9:50 | |
| 4 | Hitos 2027 | 10:05 | Consolidador, ciclo de caja, constructor de hitos con riesgo |
| 5 | De los hitos a los OKR | 11:05 | Matriz de contribución, OKR de mi gerencia |
| 6 | Acuerdos y cierre | 11:40 | Documento de acuerdos |

## Contenido del repositorio

- `index.html` y `assets/`: el sitio del taller (HTML, CSS y JavaScript, sin compilación).
- `prompts/`: 39 prompts y agentes en Markdown, fuente única del sitio (`python3 scripts/build.py` regenera `assets/prompts.js`).
- `plantillas/`: guía del facilitador, ficha de planeación TRONEX, documento de acuerdos, hitos verificables, MEGA y escalera, OKR por área, cascada, riesgos y metas, y canvas imprimibles.
- `herramientas/tablero-cascada-metas.xlsx`: metas corporativas, consolidación de verticales, matriz de contribución, OKR y tablero.

## Datos y privacidad

El sitio incluye, con autorización, el resumen de resultados del taller de riesgos estratégicos 2026 de TRONEX (sin cifras de presupuesto). Lo que los participantes escriben se guarda solo en su navegador (localStorage) y puede exportarse o importarse como archivo `.json` desde la Caja de herramientas. Para usar la IA con datos de la empresa, utilicen la herramienta aprobada por la organización con su cuenta de trabajo.

## Ejecutar en local

```bash
python3 -m http.server 8767
```

Licencia: ver `LICENSE`.
