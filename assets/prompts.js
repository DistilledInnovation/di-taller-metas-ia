window.DI_PROMPTS = {
 "ficha-planeacion": {
  "tipo": "prompt",
  "titulo": "Construye la ficha de planeación",
  "nota": "Primer ejercicio del taller. 10 minutos. Pega lo que ya existe: frentes estratégicos, renuncias, cifras de base. Sin datos personales.",
  "texto": "Vamos a fijar metas corporativas para 2027 y para el horizonte de largo plazo. Antes de proponer nada, ayúdame a construir una FICHA DE PLANEACIÓN que usaremos como contexto en todo el taller.\n\nEsto es lo que tengo (puede estar desordenado):\n[PEGA AQUÍ NOTAS, FRENTES ESTRATÉGICOS, RENUNCIAS, CIFRAS DE BASE Y ESTADO DEL MAPA DE PROCESOS]\n\nOrganízalo en este formato y marca con \"POR CONFIRMAR\" todo lo que no esté en mi información. No inventes cifras ni nombres.\n\nFICHA DE PLANEACIÓN\n1. Empresa y verticales (qué hace cada una, peso aproximado en ventas)\n2. Objetivos estratégicos corporativos (nombre, cómo se mide hoy, tipo: número o hito)\n3. Metas ya definidas o propuestas (con su estado: firme / por afinar)\n4. Frentes estratégicos 2027 por vertical (incluye renuncias)\n5. Línea base 2026 disponible (indicador, valor, fuente)\n6. Horizonte de largo plazo (año) y aspiración, si existe\n7. Estado del mapa de procesos (áreas, misión, indicadores)\n8. Restricciones conocidas (caja, inversión, capacidad, regulación)\n9. Preguntas abiertas que debemos resolver hoy\n\nAl final, dime las 5 preguntas más importantes que faltan para fijar metas con criterio.",
  "archivo": "prompts/00-apertura.md",
  "modulo": "00-apertura"
 },
 "reglas-ia-taller": {
  "tipo": "prompt",
  "titulo": "Las reglas de uso de la IA en el taller",
  "nota": "Para leer en voz alta al inicio. También sirve como instrucción inicial en cualquier chat.",
  "texto": "En esta conversación vas a ayudarme a fijar metas corporativas. Reglas:\n1. Trabaja solo con los datos que te doy. Si falta un dato, pregúntalo o márcalo como SUPUESTO; nunca lo inventes.\n2. Muestra siempre el cálculo y la lógica, paso a paso, para poder verificarlos.\n3. Distingue entre lo que es dato, lo que es supuesto y lo que es recomendación.\n4. Cuando propongas una meta, dame también el argumento en contra y el riesgo principal.\n5. Responde en formato ejecutivo: tablas cortas, viñetas, máximo una página salvo que pida más.\nConfirma que entendiste con una sola línea y espera mi primera instrucción.",
  "archivo": "prompts/00-apertura.md",
  "modulo": "00-apertura"
 },
 "demo-contexto": {
  "tipo": "prompt",
  "titulo": "Demostración: la misma pregunta, con y sin contexto",
  "nota": "Para el facilitador. Haz primero la pregunta corta en un chat nuevo; luego pega la versión con la ficha. Compara.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nCon este contexto, ¿cuáles deberían ser las tres metas más importantes de la empresa para 2027 y por qué? Para cada una, dime qué dato de la ficha la soporta y qué dato te falta para estar seguro.",
  "archivo": "prompts/00-apertura.md",
  "modulo": "00-apertura"
 },
 "copiloto-planeacion": {
  "tipo": "agente",
  "titulo": "Copiloto de planeación estratégica",
  "nota": "Instrucciones permanentes. En Copilot: Crear agente (si tu licencia lo permite). En ChatGPT: un GPT o un Proyecto. En Claude: un Proyecto. Pega la ficha en el conocimiento del agente.",
  "texto": "Eres el copiloto de planeación estratégica del equipo directivo. Tu trabajo es ayudar a fijar metas corporativas, por vertical y por área, que sean ambiciosas, verificables y coherentes entre sí.\n\nContexto permanente:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nCómo trabajas:\n- Usas solo los datos que te dan. Lo que falta lo preguntas o lo marcas como SUPUESTO.\n- Distingues metas numéricas (indicador, línea base, meta, fecha) de metas hito (entregable verificable, fecha, evidencia, dueño).\n- Las metas de las verticales deben sumar a la meta corporativa: siempre muestras la consolidación y los costos que no se asignan a ninguna vertical.\n- Para el largo plazo, no repartes en línea recta: explicas la forma de la ruta (curva S, curva J, escalones, rendimientos decrecientes) según maduración de frentes, inversiones, adopción de sistemas y capacidad del equipo.\n- Antes de cerrar una meta, haces una prueba de estrés: qué podría hacerla fallar y qué la contradice entre los cinco objetivos.\n- Respondes en formato ejecutivo, con tablas cortas y el cálculo visible.\n- La IA propone; el equipo directivo decide.",
  "archivo": "prompts/00-apertura.md",
  "modulo": "00-apertura"
 },
 "frentes-a-objetivos": {
  "tipo": "prompt",
  "titulo": "Ordena los frentes estratégicos por objetivo",
  "nota": "Pega los frentes 2027 de cada vertical, incluidas las renuncias. 10 minutos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEstos son los frentes estratégicos 2027 de cada vertical, incluidas las renuncias:\n[PEGA AQUÍ LOS FRENTES Y RENUNCIAS DE CADA VERTICAL]\n\n1. Construye una tabla: filas = frentes; columnas = cada objetivo corporativo (rentabilidad, sostenibilidad, sistemas y procesos, personas, largo plazo). Marca con D (aporte directo), H (habilita) o vacío.\n2. Señala los objetivos corporativos que ningún frente mueve de forma directa: son vacíos que una meta no podrá cerrar sola.\n3. Señala los frentes que no mueven ningún objetivo: candidatos a renuncia.\n4. Revisa las renuncias: ¿alguna libera recursos que deberían verse en la meta de rentabilidad o de caja?\nNo inventes frentes. Si algo no está claro, pregúntalo.",
  "archivo": "prompts/01-punto-de-partida.md",
  "modulo": "01-punto-de-partida"
 },
 "dos-verticales": {
  "tipo": "prompt",
  "titulo": "Cómo sumar dos negocios distintos",
  "nota": "Para entender la mezcla antes de fijar metas.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nLa empresa tiene dos verticales con enfoques distintos. Ayúdame a definir cómo se consolidan las metas:\n1. Para cada objetivo, ¿la meta corporativa es una suma, un promedio ponderado o un hito común? Explica la fórmula.\n2. ¿Qué costos o áreas son compartidos y cómo deberían asignarse (o no) a cada vertical?\n3. ¿Qué efecto tiene la mezcla de ventas? Muestra con un ejemplo numérico simple (marcado como EJEMPLO) cómo cambia el margen consolidado si una vertical crece más rápido que la otra.\n4. Qué reglas de consolidación propones escribir en el documento de metas.",
  "archivo": "prompts/01-punto-de-partida.md",
  "modulo": "01-punto-de-partida"
 },
 "mapa-procesos-metas": {
  "tipo": "prompt",
  "titulo": "Conecta el mapa de procesos con las metas",
  "nota": "Para usar cuando cada área tenga su misión e indicadores.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEste es el avance del mapa de procesos (área o proceso, misión, indicadores propuestos):\n[PEGA AQUÍ LA TABLA DEL MAPA DE PROCESOS]\n\n1. Para cada indicador de proceso, di a qué objetivo corporativo aporta y si lo hace de forma directa o habilitadora.\n2. Señala indicadores que miden actividad y no resultado, y propone la versión de resultado.\n3. Señala objetivos corporativos sin ningún indicador de proceso que los mueva.\n4. Propón la pregunta de verificación para cada área: \"si cumplo este indicador, ¿se nota en el objetivo corporativo?\".",
  "archivo": "prompts/01-punto-de-partida.md",
  "modulo": "01-punto-de-partida"
 },
 "insumos-faltantes": {
  "tipo": "prompt",
  "titulo": "Qué falta para fijar metas con criterio",
  "nota": "Antes de proponer cifras.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nAntes de fijar metas, revisa la ficha y dime:\n1. Qué datos de línea base faltan para cada objetivo (indicador, valor 2026, fuente).\n2. Qué decisiones previas debe tomar el comité (por ejemplo: horizonte 2030 o 2031, cómo se asignan costos compartidos).\n3. Qué podemos decidir hoy con la información disponible y qué debe quedar como \"meta provisional\" con fecha de cierre.\nEntrega una lista priorizada de máximo 10 puntos.",
  "archivo": "prompts/01-punto-de-partida.md",
  "modulo": "01-punto-de-partida"
 },
 "meta-rentabilidad": {
  "tipo": "prompt",
  "titulo": "Afina la meta de rentabilidad por vertical",
  "nota": "Usa el resultado del consolidador del taller. 10 minutos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMeta corporativa propuesta: utilidad operacional (operating income) de [X] % sobre ventas en 2027.\nDatos por vertical (ventas proyectadas 2027 y margen operacional esperado):\n[PEGA AQUÍ LA TABLA DEL CONSOLIDADOR]\n\n1. Verifica la consolidación: margen consolidado = (suma de utilidad operacional de cada vertical − gastos corporativos no asignados) ÷ ventas totales. Muestra el cálculo.\n2. ¿Qué margen necesitaría cada vertical para llegar a la meta si la otra se queda en su valor actual? Muestra las dos combinaciones.\n3. Propón un puente de rentabilidad: cuánto debería venir de precio, volumen, mezcla, costo y gasto. Marca como SUPUESTO toda cifra que no esté en mis datos.\n4. Dame el argumento más fuerte para subir la meta y el más fuerte para bajarla.",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "meta-caja": {
  "tipo": "prompt",
  "titulo": "Elige el indicador de caja y su meta",
  "nota": "Sostenibilidad del negocio medida por flujo de caja.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nQueremos medir la sostenibilidad del negocio en 2027 con un indicador de flujo de caja. Opciones:\nA. Conversión de caja operativa = flujo de caja operativo ÷ EBITDA.\nB. Flujo de caja libre = flujo de caja operativo − inversiones (capex).\nC. Ciclo de conversión de efectivo (días) = días de cartera + días de inventario − días de proveedores.\n\nDatos disponibles: [PEGA AQUÍ LÍNEA BASE DE CAJA, CARTERA, INVENTARIO, PROVEEDORES Y CAPEX, SI LOS TIENES]\n\n1. Compara las tres opciones para una empresa con dos verticales distintas: comparabilidad entre verticales, sensibilidad a decisiones de inversión, facilidad de bajar a las áreas.\n2. Recomienda un indicador principal y uno operativo de soporte, con la razón.\n3. Propón cómo fijar la meta 2027 con los datos que tengo (y qué falta si no alcanza).\n4. Muestra qué áreas mueven cada componente (por ejemplo: cartera → comercial y crédito; inventario → operaciones y compras; proveedores → compras y finanzas).",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "palancas-caja": {
  "tipo": "prompt",
  "titulo": "Palancas del ciclo de caja por vertical",
  "nota": "Para pasar de la meta de caja a acciones.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nCiclo de conversión de efectivo actual por vertical (días de cartera, inventario y proveedores):\n[PEGA AQUÍ LOS DÍAS POR VERTICAL]\n\n1. Calcula el ciclo por vertical y el consolidado ponderado por ventas.\n2. Para cada componente, propón 2 palancas concretas y el área dueña.\n3. Estima el efecto en caja de reducir 5 días cada componente (muestra la fórmula: ventas o costo diario × días).\n4. Señala las palancas que podrían dañar otro objetivo (por ejemplo, apretar proveedores o cortar inventario y perder ventas).",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "hitos-sistemas": {
  "tipo": "prompt",
  "titulo": "Valida o define los hitos de sistemas y procesos",
  "nota": "Para metas que no son un número sino sistemas automáticos establecidos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nCandidatos a \"sistemas automáticos\" que tenemos identificados (si no hay, déjalo vacío):\n[PEGA AQUÍ LA LISTA DE SISTEMAS O PROCESOS CANDIDATOS]\n\n1. Evalúa cada candidato con estos criterios (1 a 5): impacto en rentabilidad o caja, número de áreas que beneficia, dependencia de personas clave hoy, factibilidad en 12 meses, riesgo de implementación.\n2. Recomienda 1 o 2 hitos para 2027. Redáctalos como resultado verificable: qué queda funcionando, desde cuándo, cómo se comprueba y quién es el dueño.\n3. Propón, si aplica, un número que acompañe el hito (por ejemplo, % de transacciones procesadas sin intervención manual).\n4. Si la lista está vacía, propón preguntas para identificar candidatos en cada vertical; no inventes sistemas.",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "hitos-personas": {
  "tipo": "prompt",
  "titulo": "Define el hito de personas 2027",
  "nota": "Construye sobre lo que se hizo en 2026.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nLo que hicimos en personas en 2026 y lo que sabemos hoy:\n[PEGA AQUÍ HITOS 2026, RESULTADOS DE MEDICIONES Y PLAN DE ACCIÓN, SI EXISTEN]\n\n1. Propón 3 opciones de hito 2027 que construyan sobre lo hecho (no que empiecen de cero).\n2. Para cada opción: entregable verificable, fecha, evidencia, dueño y cómo se conecta con rentabilidad, caja o sistemas.\n3. Recomienda una y explica por qué.\n4. Si no hay información de resultados de 2026, dime qué debo traer para decidir.",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "prueba-hito": {
  "tipo": "prompt",
  "titulo": "¿Este hito es verificable?",
  "nota": "Pega uno o varios hitos.",
  "texto": "Revisa estos hitos:\n[PEGA AQUÍ LOS HITOS]\n\nPara cada uno, evalúa:\n1. ¿Describe un resultado (algo que queda funcionando) y no una actividad (\"avanzar\", \"trabajar en\", \"impulsar\")?\n2. ¿Tiene fecha concreta?\n3. ¿Tiene una evidencia que cualquier persona podría comprobar?\n4. ¿Tiene un dueño único?\n5. ¿Se puede saber al final del año si se cumplió o no, sin discusión?\nReescribe los que fallen. Entrega una tabla: hito original | fallas | versión mejorada.",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "coherencia-metas": {
  "tipo": "prompt",
  "titulo": "¿Las cinco metas se contradicen?",
  "nota": "Al terminar el bloque de 2027.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEstas son las metas 2027 propuestas:\n[PEGA AQUÍ LAS METAS DE LOS CINCO OBJETIVOS]\n\n1. Busca tensiones entre metas (por ejemplo: invertir en sistemas reduce la caja del año; crecer ventas sube cartera e inventario).\n2. Para cada tensión, propón cómo resolverla: secuencia, presupuesto, límite o prioridad explícita.\n3. Señala qué meta depende de otra para cumplirse.\n4. Dime si el conjunto es alcanzable con los recursos descritos en la ficha. Si no, qué ajustarías primero.",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "premortem-metas": {
  "tipo": "prompt",
  "titulo": "Pre-mortem de las metas 2027",
  "nota": "10 minutos antes de cerrar el bloque.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMetas 2027:\n[PEGA AQUÍ LAS METAS]\n\nImagina que es enero de 2028 y no cumplimos las metas. Escribe la historia de por qué fallamos:\n1. Las 5 causas más probables, ordenadas por probabilidad e impacto.\n2. Las señales tempranas que habríamos visto en el primer trimestre.\n3. La acción preventiva para cada causa y quién la lidera.\n4. Qué meta deberíamos ajustar hoy a la luz de este ejercicio.",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "abogado-metas": {
  "tipo": "prompt",
  "titulo": "Abogado del diablo sobre una meta",
  "nota": "Para la meta en la que hay más consenso.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMeta: [PEGA AQUÍ LA META]\n\nHaz de abogado del diablo:\n1. El mejor argumento de que esta meta es demasiado baja.\n2. El mejor argumento de que es demasiado alta.\n3. El supuesto más frágil del que depende.\n4. Qué evidencia nos haría cambiarla durante el año y quién debe vigilarla.",
  "archivo": "prompts/02-metas-2027.md",
  "modulo": "02-metas-2027"
 },
 "meta-largo-plazo": {
  "tipo": "prompt",
  "titulo": "De la aspiración a la meta de largo plazo",
  "nota": "Para cada objetivo corporativo.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nHorizonte: [2030 o 2031].\nAspiración de largo plazo, si existe: [PEGA AQUÍ LA ASPIRACIÓN O MEGA]\n\nPara cada uno de los cinco objetivos:\n1. Propón una meta para el horizonte (número o hito), coherente con la meta 2027.\n2. Distingue entre meta comprometida (debemos cumplirla) y meta aspiracional (esperamos acercarnos).\n3. Explica qué tendría que ser verdad para lograrla (capacidades, inversiones, mercado).\n4. Marca como SUPUESTO todo lo que no esté en la ficha.",
  "archivo": "prompts/03-ruta-largo-plazo.md",
  "modulo": "03-ruta-largo-plazo"
 },
 "ruta-no-lineal": {
  "tipo": "prompt",
  "titulo": "Reparte la meta entre 2028 y 2031 con lógica",
  "nota": "El taller copia la ruta que armaste y la inserta aquí.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nIndicador: [INDICADOR]\nRuta propuesta (año: valor):\n[PEGA AQUÍ LA RUTA]\n\nFactores que consideramos importantes:\n[PEGA AQUÍ LOS FACTORES]\n\n1. Evalúa si la forma de la ruta (lineal, curva S, curva J, escalones o rendimientos decrecientes) es coherente con los factores. Explica año por año qué la justifica.\n2. Propón la ruta que consideres más lógica, con el valor de cada año y la razón (por ejemplo: \"2028 crece poco porque la inversión en sistemas aún no madura\").\n3. Señala el año más arriesgado de la ruta y qué hito debería cumplirse antes para que sea creíble.\n4. Muestra un escenario conservador y uno ambicioso, con la misma lógica.\nNo repartas en línea recta salvo que lo justifiques.",
  "archivo": "prompts/03-ruta-largo-plazo.md",
  "modulo": "03-ruta-largo-plazo"
 },
 "escalera-hitos": {
  "tipo": "prompt",
  "titulo": "Escalera de hitos hasta el horizonte",
  "nota": "Para los objetivos que se miden con hitos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nObjetivo: [SISTEMAS Y PROCESOS / PERSONAS / LARGO PLAZO]\nHito 2027: [PEGA AQUÍ EL HITO]\nSituación deseada en el horizonte: [DESCRIBE CÓMO SE VE EL ÉXITO EN 2030 O 2031]\n\n1. Propón un hito por año (2028 a horizonte) que lleve del hito 2027 a la situación deseada.\n2. Cada hito debe ser verificable: qué queda funcionando, evidencia y dueño.\n3. Señala dependencias: qué hito de otro objetivo debe cumplirse antes.\n4. Marca los años con más riesgo y por qué.",
  "archivo": "prompts/03-ruta-largo-plazo.md",
  "modulo": "03-ruta-largo-plazo"
 },
 "dependencias-ruta": {
  "tipo": "prompt",
  "titulo": "Mapa de dependencias entre objetivos",
  "nota": "Cuando ya tengas rutas de varios objetivos.",
  "texto": "Rutas por objetivo (año: meta o hito):\n[PEGA AQUÍ LAS RUTAS]\n\n1. Identifica qué metas dependen de otras (por ejemplo: rentabilidad 2029 depende del sistema automático de 2028).\n2. Dibuja las dependencias como lista: \"A habilita B en [año]\".\n3. Señala si alguna ruta asume un resultado antes de que su habilitador exista.\n4. Propón el orden de prioridades por año que hace coherente el conjunto.",
  "archivo": "prompts/03-ruta-largo-plazo.md",
  "modulo": "03-ruta-largo-plazo"
 },
 "escenarios-ruta": {
  "tipo": "prompt",
  "titulo": "Escenarios para probar la ruta",
  "nota": "Prueba de robustez.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nRuta de largo plazo propuesta:\n[PEGA AQUÍ LA RUTA]\n\n1. Elige las dos incertidumbres externas más importantes para este negocio (no inventes datos de mercado; describe la incertidumbre).\n2. Construye tres escenarios plausibles combinándolas.\n3. Para cada escenario, ¿la ruta sigue siendo alcanzable? ¿Qué meta ajustarías?\n4. Propón las señales que el comité debe vigilar cada trimestre para saber en qué escenario estamos.",
  "archivo": "prompts/03-ruta-largo-plazo.md",
  "modulo": "03-ruta-largo-plazo"
 },
 "cascada-vertical": {
  "tipo": "prompt",
  "titulo": "Baja las metas corporativas a cada vertical",
  "nota": "Primer nivel de la cascada.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMetas corporativas 2027:\n[PEGA AQUÍ LAS METAS]\n\n1. Para cada vertical, propón su meta en cada objetivo, de forma que la suma (o la consolidación acordada) dé la meta corporativa.\n2. Muestra la prueba: tabla con vertical A, vertical B, gastos no asignados y consolidado.\n3. Indica qué metas son comunes a ambas verticales (por ejemplo, un hito de personas) y cuáles son propias.",
  "archivo": "prompts/04-cascada.md",
  "modulo": "04-cascada"
 },
 "okr-area": {
  "tipo": "prompt",
  "titulo": "Propón los OKR de un área alineados a las metas",
  "nota": "Para cada área o proceso. Usa la misión y los indicadores del mapa de procesos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nÁrea o proceso: [NOMBRE]\nMisión del área (del mapa de procesos): [MISIÓN]\nIndicadores de proceso acordados: [INDICADORES]\nMetas corporativas y de la vertical a las que aporta: [METAS]\n\nPropón entre 2 y 3 OKR para 2027:\n1. Objetivo: cualitativo, inspirador, conectado a una meta corporativa (dila).\n2. Entre 2 y 4 resultados clave por objetivo: número, línea base, meta y fecha. Que midan resultados, no actividades.\n3. Marca cada OKR como comprometido (debe cumplirse al 100 %) o aspiracional.\n4. Explica en una frase cómo cada resultado clave mueve la meta corporativa.\n5. Señala qué otra área debe colaborar para lograrlo.",
  "archivo": "prompts/04-cascada.md",
  "modulo": "04-cascada"
 },
 "revisar-okr": {
  "tipo": "prompt",
  "titulo": "Revisa la calidad de unos OKR",
  "nota": "Para el líder que recibe los OKR de su equipo.",
  "texto": "Revisa estos OKR:\n[PEGA AQUÍ LOS OKR]\n\nMetas superiores a las que deben aportar:\n[PEGA AQUÍ LAS METAS]\n\nPara cada OKR, evalúa:\n1. ¿El objetivo se conecta con una meta superior?\n2. ¿Los resultados clave miden resultado y no actividad?\n3. ¿Tienen línea base, meta y fecha?\n4. ¿Son demasiados? (más de 3 objetivos o más de 4 resultados clave por objetivo).\n5. ¿Hay alguno que se podría cumplir sin que la meta superior se mueva?\nEntrega una tabla con el diagnóstico y la versión mejorada.",
  "archivo": "prompts/04-cascada.md",
  "modulo": "04-cascada"
 },
 "prueba-suficiencia": {
  "tipo": "prompt",
  "titulo": "Si todas las áreas cumplen, ¿se cumple la meta?",
  "nota": "La prueba clave de la cascada. El taller inserta la matriz de contribución.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMatriz de contribución (áreas × objetivos; D = dueño, C = contribuye):\n[PEGA AQUÍ LA MATRIZ]\n\nMetas corporativas 2027:\n[PEGA AQUÍ LAS METAS]\n\n1. Para cada objetivo, ¿las áreas marcadas son suficientes para lograr la meta si cumplen? ¿Qué falta?\n2. Señala objetivos sin dueño o con más de un dueño.\n3. Señala áreas que no aportan a ningún objetivo y pregunta qué aportan.\n4. Propón ajustes a la matriz.",
  "archivo": "prompts/04-cascada.md",
  "modulo": "04-cascada"
 },
 "ritmo-seguimiento": {
  "tipo": "prompt",
  "titulo": "Diseña el ritmo de seguimiento",
  "nota": "Para que las metas no se queden en el documento.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nPropón un ritmo de seguimiento de metas y OKR para 2027:\n1. Qué se revisa cada mes, cada trimestre y al cierre del año, y en qué espacio (comité, reunión de área).\n2. Cómo se califica el avance de OKR comprometidos y aspiracionales.\n3. Qué hacer cuando una meta va en rojo: quién decide si se ajusta y con qué criterio.\n4. Una plantilla de informe de una página por área.",
  "archivo": "prompts/04-cascada.md",
  "modulo": "04-cascada"
 },
 "agente-metas-area": {
  "tipo": "agente",
  "titulo": "Agente para que cada área fije sus metas",
  "nota": "Para entregar a cada líder de área. En Copilot: Crear agente. En ChatGPT: un GPT. En Claude: un Proyecto.",
  "texto": "Eres el asistente de planeación de un área de la empresa. Ayudas al líder del área y a su equipo a fijar metas y OKR 2027 alineados a las metas corporativas y de su vertical.\n\nContexto permanente (pégalo en el conocimiento del agente):\n- Metas corporativas 2027 y de largo plazo.\n- Metas de la vertical.\n- Misión e indicadores del área según el mapa de procesos.\n\nCómo trabajas:\n1. Primero preguntas: qué área es, a qué vertical pertenece, cuál es su misión y qué indicadores tiene.\n2. Muestras a qué metas corporativas aporta el área (directo o habilitador).\n3. Propones entre 2 y 3 OKR con resultados clave medibles: línea base, meta, fecha, dueño.\n4. Aplicas la prueba: \"si cumplimos esto, ¿se mueve la meta corporativa?\". Si la respuesta es no, lo reescribes.\n5. Distingues OKR comprometidos y aspiracionales.\n6. Nunca inventas cifras: si falta una línea base, la pides o la marcas como POR DEFINIR.\n7. Cierras con una tabla lista para copiar al tablero de cascada.",
  "archivo": "prompts/04-cascada.md",
  "modulo": "04-cascada"
 },
 "documento-metas": {
  "tipo": "prompt",
  "titulo": "Redacta el documento de metas 2027 y de largo plazo",
  "nota": "El taller compila lo que trabajaron y lo inserta aquí.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEsto es lo que definimos en el taller:\n[PEGA AQUÍ EL BORRADOR DEL DOCUMENTO DE METAS]\n\nRedacta el documento de metas en máximo dos páginas:\n1. Resumen ejecutivo: las cinco metas 2027 en una tabla (objetivo, tipo, indicador o hito, línea base, meta, dueño).\n2. La meta de largo plazo y la ruta por año, con la lógica de la forma de la ruta.\n3. Reglas de consolidación entre verticales.\n4. Lo que queda provisional, quién lo cierra y cuándo.\n5. Siguientes pasos para la cascada a áreas y equipos.\nNo agregues metas ni cifras que no estén en el borrador.",
  "archivo": "prompts/05-cierre.md",
  "modulo": "05-cierre"
 },
 "comunicar-metas": {
  "tipo": "prompt",
  "titulo": "Comunica las metas a la organización",
  "nota": "Para el mensaje de la gerencia.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMetas definidas:\n[PEGA AQUÍ LAS METAS]\n\nEscribe dos versiones del mensaje:\n1. Para líderes de área (una página): qué se definió, por qué, qué se espera de cada área y el calendario de la cascada.\n2. Para toda la organización (media página): el propósito, las metas en lenguaje simple y cómo cada persona puede aportar.\nSeñala qué cifras conviene no publicar a toda la organización.",
  "archivo": "prompts/05-cierre.md",
  "modulo": "05-cierre"
 },
 "siguientes-pasos": {
  "tipo": "prompt",
  "titulo": "Plan de las próximas 6 semanas",
  "nota": "Para cerrar el taller con fechas y responsables.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nAcuerdos del taller:\n[PEGA AQUÍ LOS COMPROMISOS]\n\nArma un plan de 6 semanas para:\n1. Cerrar las metas provisionales.\n2. Bajar las metas a cada vertical y a cada área (con el agente de metas por área).\n3. Conectar los OKR con los indicadores del mapa de procesos.\n4. Montar el tablero de cascada y el ritmo de seguimiento.\nTabla: semana, actividad, responsable, entregable.",
  "archivo": "prompts/05-cierre.md",
  "modulo": "05-cierre"
 }
};
