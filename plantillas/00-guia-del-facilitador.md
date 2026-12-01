# Guía del facilitador · Metas que se cumplen

Taller presencial para el equipo directivo. Duración: 3 h 20 min (3 h 05 min de trabajo y un descanso de 15 minutos).

## Antes del taller

| Qué | Quién | Cuándo |
|---|---|---|
| Frentes estratégicos 2027 de cada vertical, con renuncias | Líderes de vertical | Una semana antes |
| Línea base 2026: ventas y utilidad operacional por vertical, gastos corporativos no asignados | Finanzas | Una semana antes |
| Línea base de caja: flujo de caja operativo, EBITDA, días de cartera, inventario y proveedores por vertical | Finanzas | Una semana antes |
| Lista de sistemas o procesos candidatos a automatizar | Tecnología y procesos | Una semana antes |
| Hitos de personas 2026 y resultados de la medición de cultura | Talento humano | Una semana antes |
| Avance del mapa de procesos (áreas, misión, indicadores) | Responsable del mapa de procesos | Una semana antes |
| Ficha de planeación prellenada con lo anterior | Facilitador | Dos días antes |

**Logística**
- Un computador conectado al proyector con el sitio del taller abierto y la sesión importada (Caja de herramientas → Importar sesión).
- Cada participante con acceso a la herramienta de IA aprobada (Copilot con cuenta de trabajo, o la que use la empresa).
- Canvas impresos en A3 para trabajo en mesa (plantillas/canvas-imprimibles.html).
- Mesas por vertical en los bloques 1 a 3; mesa mixta en el bloque 4.

**Roles**
- Facilitador: guía los bloques, controla el tiempo y opera el sitio en el proyector.
- Escribano: registra acuerdos y supuestos en las herramientas del sitio.
- Responsable de cada objetivo: lidera la conversación en su objetivo.

## Agenda minuto a minuto

| Hora | Bloque | Dinámica | Herramienta | Salida |
|---|---|---|---|---|
| 0:00 | 0 · Apertura | Propósito, agenda y reglas de la IA. Demostración en vivo: la misma pregunta con y sin contexto (prompt `demo-contexto`). | Prompts del bloque 0 | Reglas aceptadas; ficha de planeación cargada |
| 0:15 | 1 · Punto de partida | Por vertical: ordenar los frentes por objetivo y detectar vacíos (prompt `frentes-a-objetivos`). Plenaria: cómo se consolidan las dos verticales. | Escena 3D, prompts del bloque 1 | Mapa frentes × objetivos; reglas de consolidación |
| 0:35 | 2A · Rentabilidad | Probar combinaciones en el consolidador; pedir el puente de rentabilidad a la IA. | Consolidador de rentabilidad | Meta corporativa afinada y margen esperado por vertical |
| 0:50 | 2B · Caja | Decidir el indicador (recomendación: conversión de caja + ciclo de conversión). Cargar días actuales y meta. | Ciclo de caja por vertical | Indicador y meta de caja 2027 |
| 1:05 | 2C · Hitos | Por mesa: un hito por objetivo (sistemas, personas, largo plazo). Prueba de calidad 5/5. | Constructor de hitos | Hitos verificables 2027 |
| 1:25 | 2D · Prueba de estrés | Coherencia entre metas y pre-mortem en plenaria. | Prompts del bloque 2 | Ajustes finales a las metas 2027 |
| 1:35 | Descanso | | | |
| 1:50 | 3 · Ruta | Confirmar horizonte (2030 o 2031). Para cada meta numérica, elegir la forma de la ruta y justificarla con factores. Escalera de hitos para los objetivos de hito. | Constructor de ruta, escalera de hitos | Metas al horizonte y valores por año |
| 2:35 | 4 · Cascada | Presentar los cuatro niveles. Llenar la matriz de contribución con las áreas del mapa de procesos. Probar con un objetivo: OKR de un área con el prompt `okr-area`. | Matriz de contribución | Matriz validada; ejemplo de OKR; agente para las áreas |
| 3:05 | 5 · Cierre | Revisar el borrador del documento; asignar compromisos con responsable y fecha. | Documento de metas | Borrador del documento y plan de 6 semanas |
| 3:20 | Fin | | | |

## Preguntas que el facilitador debe hacer

- ¿Si a fin de año miramos esta meta, podremos decir sin discusión si se cumplió?
- ¿Qué frente estratégico mueve esta meta? ¿Qué renuncia libera recursos para ella?
- ¿Esta meta se contradice con otra de las cinco?
- ¿Es una meta comprometida o aspiracional?
- ¿Qué área es la dueña? ¿Cuál contribuye?

## Puntos por validar en la sesión

- Si "Enfoque de largo plazo" es un objetivo con meta propia o el requisito de que todas las áreas fijen hitos 2027 y de largo plazo en los cinco frentes.
- Horizonte: 2030 o 2031.
- El porcentaje inicial de la meta de rentabilidad (se afina con la línea base de cada vertical).
- El indicador de caja.

## Después del taller

1. Enviar el documento de metas (prompt `documento-metas`) en 48 horas.
2. Cerrar lo provisional con responsable y fecha.
3. Sesiones de cascada con cada área usando el agente `agente-metas-area` y la plantilla de OKR.
4. Montar el tablero de cascada (herramientas/tablero-cascada-metas.xlsx) y acordar el ritmo de seguimiento.
