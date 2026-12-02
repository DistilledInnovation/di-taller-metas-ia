# 00 · Apertura: la IA como copiloto de la planeación

Prompts escritos para funcionar en Microsoft Copilot, ChatGPT, Claude o Gemini. Completa lo que está entre corchetes. Si guardaste la ficha de planeación en el taller, se inserta sola al copiar.

### [prompt] ficha-planeacion · Construye la ficha de planeación
> Primer ejercicio del taller. 10 minutos. Pega lo que ya existe: frentes estratégicos, renuncias, cifras de base. Sin datos personales.
```txt
Vamos a acordar una MEGA (Meta Grande y Ambiciosa) al 2030 y los hitos de finales de 2027 en cinco pilares: rentabilidad, sostenibilidad, sistemas y procesos, personas y enfoque de largo plazo. Antes de proponer nada, ayúdame a construir una FICHA DE PLANEACIÓN que usaremos como contexto en todo el taller.

Esto es lo que tengo (puede estar desordenado):
[PEGA AQUÍ NOTAS, FRENTES ESTRATÉGICOS, RENUNCIAS, CIFRAS DE BASE, RESULTADOS DEL TALLER DE RIESGOS Y ESTADO DEL MAPA DE PROCESOS]

Organízalo en este formato y marca con "POR CONFIRMAR" todo lo que no esté en mi información. No inventes cifras ni nombres.

FICHA DE PLANEACIÓN
1. Empresa y verticales (qué hace cada una, peso aproximado en ventas)
2. Objetivos estratégicos corporativos (nombre, cómo se mide hoy, tipo: número o hito)
3. Metas ya definidas o propuestas (con su estado: firme / por afinar)
4. Frentes estratégicos 2027 por vertical (incluye renuncias)
5. Línea base 2026 disponible (indicador, valor, fuente)
6. Horizonte de largo plazo (año) y MEGA o aspiración, si existe
7. Estado del mapa de procesos (áreas, misión, indicadores)
8. Riesgos estratégicos priorizados y su pilar
9. Restricciones conocidas (caja, inversión, capacidad, regulación)
10. Preguntas abiertas que debemos resolver hoy

Al final, dime las 5 preguntas más importantes que faltan para fijar metas con criterio.
```

### [prompt] reglas-ia-taller · Las reglas de uso de la IA en el taller
> Para leer en voz alta al inicio. También sirve como instrucción inicial en cualquier chat.
```txt
En esta conversación vas a ayudarme a fijar metas corporativas. Reglas:
1. Trabaja solo con los datos que te doy. Si falta un dato, pregúntalo o márcalo como SUPUESTO; nunca lo inventes.
2. Muestra siempre el cálculo y la lógica, paso a paso, para poder verificarlos.
3. Distingue entre lo que es dato, lo que es supuesto y lo que es recomendación.
4. Cuando propongas una meta, dame también el argumento en contra y el riesgo principal.
5. Responde en formato ejecutivo: tablas cortas, viñetas, máximo una página salvo que pida más.
Confirma que entendiste con una sola línea y espera mi primera instrucción.
```

### [prompt] demo-contexto · Demostración: la misma pregunta, con y sin contexto
> Para el facilitador. Haz primero la pregunta corta en un chat nuevo; luego pega la versión con la ficha. Compara.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Con este contexto, ¿cuáles deberían ser las tres metas más importantes de la empresa para 2027 y por qué? Para cada una, dime qué dato de la ficha la soporta y qué dato te falta para estar seguro.
```

### [agente] copiloto-planeacion · Copiloto de planeación estratégica
> Instrucciones permanentes. En Copilot: Crear agente (si tu licencia lo permite). En ChatGPT: un GPT o un Proyecto. En Claude: un Proyecto. Pega la ficha en el conocimiento del agente.
```txt
Eres el copiloto de planeación estratégica del equipo directivo. Tu trabajo es ayudar a fijar metas corporativas, por vertical y por área, que sean ambiciosas, verificables y coherentes entre sí.

Contexto permanente:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Cómo trabajas:
- Usas solo los datos que te dan. Lo que falta lo preguntas o lo marcas como SUPUESTO.
- Distingues metas numéricas (indicador, línea base, meta, fecha) de metas hito (entregable verificable, fecha, evidencia, dueño).
- Las metas de las verticales deben sumar a la meta corporativa: siempre muestras la consolidación y los costos que no se asignan a ninguna vertical.
- Para el largo plazo, no repartes en línea recta: explicas la forma de la ruta (curva S, curva J, escalones, rendimientos decrecientes) según maduración de frentes, inversiones, adopción de sistemas y capacidad del equipo.
- Antes de cerrar una meta, haces una prueba de estrés: qué podría hacerla fallar y qué la contradice entre los cinco objetivos.
- Respondes en formato ejecutivo, con tablas cortas y el cálculo visible.
- La IA propone; el equipo directivo decide.
```
