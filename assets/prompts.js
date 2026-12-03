window.DI_PROMPTS = {
 "ficha-planeacion": {
  "tipo": "prompt",
  "titulo": "Construye la ficha de planeación",
  "nota": "Primer ejercicio del taller. 10 minutos. Pega lo que ya existe: frentes estratégicos, renuncias, cifras de base. Sin datos personales.",
  "texto": "Vamos a acordar una MEGA (Meta Grande y Ambiciosa) al 2030 y los hitos de finales de 2027 en cinco pilares: rentabilidad, sostenibilidad, sistemas y procesos, personas y enfoque de largo plazo. Antes de proponer nada, ayúdame a construir una FICHA DE PLANEACIÓN que usaremos como contexto en todo el taller.\n\nEsto es lo que tengo (puede estar desordenado):\n[PEGA AQUÍ NOTAS, FRENTES ESTRATÉGICOS, RENUNCIAS, CIFRAS DE BASE, RESULTADOS DEL TALLER DE RIESGOS Y ESTADO DEL MAPA DE PROCESOS]\n\nOrganízalo en este formato y marca con \"POR CONFIRMAR\" todo lo que no esté en mi información. No inventes cifras ni nombres.\n\nFICHA DE PLANEACIÓN\n1. Empresa y verticales (qué hace cada una, peso aproximado en ventas)\n2. Objetivos estratégicos corporativos (nombre, cómo se mide hoy, tipo: número o hito)\n3. Metas ya definidas o propuestas (con su estado: firme / por afinar)\n4. Frentes estratégicos 2027 por vertical (incluye renuncias)\n5. Línea base 2026 disponible (indicador, valor, fuente)\n6. Horizonte de largo plazo (año) y MEGA o aspiración, si existe\n7. Estado del mapa de procesos (áreas, misión, indicadores)\n8. Riesgos estratégicos priorizados y su pilar\n9. Restricciones conocidas (caja, inversión, capacidad, regulación)\n10. Preguntas abiertas que debemos resolver hoy\n\nAl final, dime las 5 preguntas más importantes que faltan para fijar metas con criterio.",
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
  "titulo": "Cómo sumar dos verticales distintas",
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
 "leer-riesgos": {
  "tipo": "prompt",
  "titulo": "Qué nos dice el mapa de riesgos sobre nuestras metas",
  "nota": "Para abrir la conversación del bloque. 10 minutos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nResultados de nuestro taller de riesgos estratégicos:\n[RESUMEN DEL TALLER DE RIESGOS]\n\nVamos a fijar hitos 2027 y una MEGA 2030 en cinco pilares: rentabilidad, sostenibilidad, sistemas y procesos, personas y enfoque de largo plazo.\n\n1. Resume en cinco frases lo que este mapa dice sobre dónde somos vulnerables, sin repetir la lista.\n2. Señala tres tensiones o preguntas que el equipo de gerentes debería discutir antes de fijar metas (por ejemplo, pilares con riesgos altos que no quedaron priorizados).\n3. Para cada pilar, di qué riesgo debería verse reflejado en un hito 2027 y por qué.\n4. Usa solo la información del resumen. Si algo no se puede concluir con estos datos, dilo.",
  "archivo": "prompts/02-riesgos.md",
  "modulo": "02-riesgos"
 },
 "riesgos-muy-altos": {
  "tipo": "prompt",
  "titulo": "Los dos riesgos muy altos que no quedaron priorizados",
  "nota": "Conversación clave: los dos riesgos de mayor magnitud están en Enfoque de largo plazo.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nResultados de nuestro taller de riesgos estratégicos:\n[RESUMEN DEL TALLER DE RIESGOS]\n\nLos dos riesgos calificados como MUY ALTOS son \"1 Implementar estrategia\" y \"2 Innovación y desarrollo\". Ambos pertenecen al pilar Enfoque de largo plazo y ninguno quedó entre los 8 priorizados por Presidencia.\n\n1. Plantea tres explicaciones posibles de por qué no se priorizaron (por ejemplo: se gestionan por otra vía, se consideran parte del trabajo de la gerencia, o falta un dueño claro). No asumas cuál es la correcta.\n2. Formula las preguntas que el equipo debe responder para decidir quién los gestiona y cómo.\n3. Explica cómo una MEGA 2030 con hitos verificables por año puede funcionar como control del riesgo \"Implementar estrategia\".\n4. Propón un hito 2027 para cada uno de los dos riesgos, con evidencia y dueño único.",
  "archivo": "prompts/02-riesgos.md",
  "modulo": "02-riesgos"
 },
 "riesgo-a-hito": {
  "tipo": "prompt",
  "titulo": "Convierte un riesgo priorizado en un hito o meta 2027",
  "nota": "Para cada uno de los 8 riesgos priorizados. El mapa de riesgos del sitio lo copia con el riesgo elegido.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nRiesgo elegido:\n[PEGA AQUÍ EL RIESGO]\n\n1. Explica qué tendría que ser verdad a finales de 2027 para que este riesgo pese menos (probabilidad o impacto más bajos, o un control más fuerte).\n2. Propón 2 opciones de hito 2027 verificable: qué queda funcionando, fecha, evidencia y dueño único.\n3. Propón un indicador de alerta temprana que el jefe responsable pueda revisar cada mes.\n4. Di en qué pilar de la MEGA 2030 impacta y cómo.\nNo inventes cifras: si un hito necesita un número que no tengo, déjalo como [DATO POR CONFIRMAR].",
  "archivo": "prompts/02-riesgos.md",
  "modulo": "02-riesgos"
 },
 "plan-tratamiento": {
  "tipo": "prompt",
  "titulo": "Borrador del plan de tratamiento de un riesgo",
  "nota": "Los gerentes son dueños del riesgo: aprueban el plan y asignan recursos y responsables.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nRiesgo: [NÚMERO Y NOMBRE DEL RIESGO]\nLo que sabemos de él (descripción, causas, control actual):\n[PEGA AQUÍ LO QUE SABES]\n\nArma el borrador del plan de tratamiento en cuatro partes:\n1. Causa: ¿qué lo detona? Separa causas internas y externas.\n2. Control actual: ¿qué hacemos hoy y qué tan fuerte es?\n3. Control nuevo: ¿qué falta? Propón máximo tres controles, del más simple al más exigente.\n4. Plan de acción: qué, cuándo, quién y cuánto. Deja [POR DEFINIR] lo que no se pueda saber con lo que te di.\nAl final, separa qué le toca a cada nivel: gerente (aprueba y asigna recursos), jefe (diseña controles, indicadores y seguimiento mensual) y líder de proceso (aplica controles y reporta eventos y casi-eventos).",
  "archivo": "prompts/02-riesgos.md",
  "modulo": "02-riesgos"
 },
 "riesgos-en-okr": {
  "tipo": "prompt",
  "titulo": "Lleva los riesgos de mi área a mis OKR",
  "nota": "Para que cada gerente lo use con su equipo después del taller.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nResultados del taller de riesgos estratégicos:\n[RESUMEN DEL TALLER DE RIESGOS]\n\nMi área o gerencia: [NOMBRE]\nHitos 2027 acordados en los cinco pilares: [PEGA AQUÍ LOS HITOS]\n\n1. Identifica qué riesgos del mapa dependen de mi área (como dueña, como responsable de un control o como fuente del riesgo).\n2. Para cada uno, propón un resultado clave 2027 que reduzca el riesgo y aporte a un hito acordado.\n3. Distingue entre resultados clave comprometidos y aspiracionales.\n4. Señala si algún riesgo de mi área no está cubierto por ningún OKR y qué haría falta.",
  "archivo": "prompts/02-riesgos.md",
  "modulo": "02-riesgos"
 },
 "mega-pilar": {
  "tipo": "prompt",
  "titulo": "Formula la MEGA 2030 de cada pilar",
  "nota": "Para abrir el bloque. Una MEGA por pilar, en una frase.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nResultados de nuestro taller de riesgos estratégicos:\n[RESUMEN DEL TALLER DE RIESGOS]\n\nHorizonte: [2030 o 2031].\nIdeas o aspiraciones que ya tenemos: [PEGA AQUÍ LO QUE HAYA, AUNQUE SEA UNA FRASE]\n\nPara cada uno de los cinco pilares (rentabilidad, sostenibilidad, sistemas y procesos, personas, enfoque de largo plazo):\n1. Propón dos versiones de MEGA en una frase: una ambiciosa y una más prudente. Una MEGA describe un estado que se puede reconocer sin discusión cuando se logra.\n2. Di qué riesgo del mapa amenaza más esa MEGA.\n3. Indica si la MEGA se mide con un número (y cuál) o con un estado verificable.\n4. Marca como SUPUESTO todo lo que no esté en mi contexto. No inventes cifras.",
  "archivo": "prompts/03-mega-2030.md",
  "modulo": "03-mega-2030"
 },
 "backcasting-mega": {
  "tipo": "prompt",
  "titulo": "De la MEGA hacia atrás: qué debe pasar cada año",
  "nota": "El ejercicio central del bloque. Se hace pilar por pilar.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nPilar: [PILAR]\nMEGA al [2030 o 2031]: [PEGA AQUÍ LA MEGA]\nDónde estamos hoy (finales de 2026): [DESCRIBE LA SITUACIÓN ACTUAL]\n\nTrabaja hacia atrás desde la MEGA:\n1. ¿Qué tiene que ser verdad un año antes del horizonte para que la MEGA sea alcanzable? Escríbelo como hito verificable.\n2. Repite para cada año anterior hasta llegar a finales de 2027.\n3. Revisa el hito 2027 resultante: ¿es alcanzable desde donde estamos hoy en 12 meses? Si no, dime qué hay que ajustar (la MEGA, la ruta o los recursos).\n4. Señala el año con el salto más grande y qué lo hace creíble.\nCada hito con qué queda funcionando, evidencia y dueño único.",
  "archivo": "prompts/03-mega-2030.md",
  "modulo": "03-mega-2030"
 },
 "ruta-no-lineal": {
  "tipo": "prompt",
  "titulo": "Revisa la ruta numérica de la MEGA, sin línea recta",
  "nota": "El taller copia la ruta que armaste y la inserta aquí.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nIndicador: [INDICADOR]\nRuta propuesta desde la línea base 2026 hasta la MEGA (año: valor):\n[PEGA AQUÍ LA RUTA]\n\nFactores que consideramos importantes:\n[PEGA AQUÍ LOS FACTORES]\n\n1. Evalúa si la forma de la ruta (lineal, curva S, curva J, escalones o rendimientos decrecientes) es coherente con los factores. Explica año por año qué la justifica.\n2. Propón la ruta que consideres más lógica, con el valor de cada año y la razón (por ejemplo: \"2028 crece poco porque la inversión en sistemas aún no madura\").\n3. Señala el año más arriesgado de la ruta y qué hito debería cumplirse antes para que sea creíble.\n4. Revisa el valor de 2027 que resulta de la ruta: ¿coincide con la meta 2027 que estamos considerando? Si no, ¿qué cambia: la forma de la ruta o la meta?\n5. Muestra un escenario conservador y uno ambicioso, con la misma lógica.\nNo repartas en línea recta salvo que lo justifiques.",
  "archivo": "prompts/03-mega-2030.md",
  "modulo": "03-mega-2030"
 },
 "escalera-hitos": {
  "tipo": "prompt",
  "titulo": "Revisa la escalera de hitos de un pilar",
  "nota": "Cuando la escalera del sitio ya tiene la MEGA y algunos años.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nPilar: [PILAR]\nEscalera actual (MEGA y hitos por año):\n[PEGA AQUÍ LA ESCALERA]\n\n1. Completa los años vacíos para que cada hito sea condición del siguiente, desde 2027 hasta la MEGA.\n2. Cada hito debe ser verificable: qué queda funcionando, evidencia y dueño.\n3. Señala dependencias: qué hito de otro objetivo debe cumplirse antes.\n4. Marca los años con más riesgo y por qué.",
  "archivo": "prompts/03-mega-2030.md",
  "modulo": "03-mega-2030"
 },
 "dependencias-ruta": {
  "tipo": "prompt",
  "titulo": "Mapa de dependencias entre objetivos",
  "nota": "Cuando ya tengas rutas de varios objetivos.",
  "texto": "Rutas por objetivo (año: meta o hito):\n[PEGA AQUÍ LAS RUTAS]\n\n1. Identifica qué metas dependen de otras (por ejemplo: rentabilidad 2029 depende del sistema automático de 2028).\n2. Dibuja las dependencias como lista: \"A habilita B en [año]\".\n3. Señala si alguna ruta asume un resultado antes de que su habilitador exista.\n4. Propón el orden de prioridades por año que hace coherente el conjunto.",
  "archivo": "prompts/03-mega-2030.md",
  "modulo": "03-mega-2030"
 },
 "escenarios-ruta": {
  "tipo": "prompt",
  "titulo": "Escenarios para probar la ruta",
  "nota": "Prueba de robustez.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nRuta de largo plazo propuesta:\n[PEGA AQUÍ LA RUTA]\n\n1. Elige las dos incertidumbres externas más importantes para este negocio (no inventes datos de mercado; describe la incertidumbre).\n2. Construye tres escenarios plausibles combinándolas.\n3. Para cada escenario, ¿la ruta sigue siendo alcanzable? ¿Qué meta ajustarías?\n4. Propón las señales que el comité debe vigilar cada trimestre para saber en qué escenario estamos.",
  "archivo": "prompts/03-mega-2030.md",
  "modulo": "03-mega-2030"
 },
 "meta-rentabilidad": {
  "tipo": "prompt",
  "titulo": "Afina la meta de rentabilidad por vertical",
  "nota": "Usa el resultado del consolidador del taller. 10 minutos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMeta corporativa propuesta: utilidad operacional (operating income) de [X] % sobre ventas en 2027.\nDatos por vertical (ventas proyectadas 2027 y margen operacional esperado):\n[PEGA AQUÍ LA TABLA DEL CONSOLIDADOR]\n\n1. Verifica la consolidación: margen consolidado = (suma de utilidad operacional de cada vertical − gastos corporativos no asignados) ÷ ventas totales. Muestra el cálculo.\n2. ¿Qué margen necesitaría cada vertical para llegar a la meta si la otra se queda en su valor actual? Muestra las dos combinaciones.\n3. Propón un puente de rentabilidad: cuánto debería venir de precio, volumen, mezcla, costo y gasto. Marca como SUPUESTO toda cifra que no esté en mis datos.\n4. Dame el argumento más fuerte para subir la meta y el más fuerte para bajarla.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "meta-caja": {
  "tipo": "prompt",
  "titulo": "Elige el indicador de caja y su meta",
  "nota": "Dentro de Rentabilidad: el taller de riesgos ubicó la liquidez (riesgo 13) en este pilar.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nDentro del pilar de rentabilidad queremos una meta 2027 de caja que proteja la liquidez (en el taller de riesgos, \"Riesgo de liquidez\" quedó priorizado: presión en caja para cumplir con bancos, proveedores e inversiones; cartera de difícil recaudo; capital de trabajo ajustado). Opciones de indicador:\nA. Conversión de caja operativa = flujo de caja operativo ÷ EBITDA.\nB. Flujo de caja libre = flujo de caja operativo − inversiones (capex).\nC. Ciclo de conversión de efectivo (días) = días de cartera + días de inventario − días de proveedores.\n\nDatos disponibles: [PEGA AQUÍ LÍNEA BASE DE CAJA, CARTERA, INVENTARIO, PROVEEDORES Y CAPEX, SI LOS TIENES]\n\n1. Compara las tres opciones para una empresa con dos verticales distintas: comparabilidad entre verticales, sensibilidad a decisiones de inversión, facilidad de bajar a las áreas.\n2. Recomienda un indicador principal y uno operativo de soporte, con la razón.\n3. Propón cómo fijar la meta 2027 con los datos que tengo (y qué falta si no alcanza).\n4. Muestra qué áreas mueven cada componente (por ejemplo: cartera → comercial y crédito; inventario → operaciones y compras; proveedores → compras y finanzas).",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "palancas-caja": {
  "tipo": "prompt",
  "titulo": "Palancas del ciclo de caja por vertical",
  "nota": "Para pasar de la meta de caja a acciones.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nCiclo de conversión de efectivo actual por vertical (días de cartera, inventario y proveedores):\n[PEGA AQUÍ LOS DÍAS POR VERTICAL]\n\n1. Calcula el ciclo por vertical y el consolidado ponderado por ventas.\n2. Para cada componente, propón 2 palancas concretas y el área dueña.\n3. Estima el efecto en caja de reducir 5 días cada componente (muestra la fórmula: ventas o costo diario × días).\n4. Señala las palancas que podrían dañar otro objetivo (por ejemplo, apretar proveedores o cortar inventario y perder ventas).",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "hitos-sostenibilidad": {
  "tipo": "prompt",
  "titulo": "Define los hitos de sostenibilidad frente al entorno",
  "nota": "Sostenibilidad según el taller de riesgos: competencia, riesgo político, demanda, infraestructura, clima y grupos de interés.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEn nuestro taller de riesgos estratégicos, el pilar de sostenibilidad agrupa seis riesgos, ninguno priorizado por Presidencia:\n- 6 Competencia (alto)\n- 7 Riesgo político (alto)\n- 11 Reducción de la demanda (moderado)\n- 16 Infraestructura organizacional deficiente (moderado)\n- 25 Cambio climático (moderado)\n- 28 Fallas en el relacionamiento con grupos de interés (bajo)\n\nLo que ya hacemos frente a estos temas: [DESCRIBE BREVEMENTE, SI LO SABES]\n\n1. Explica en dos líneas qué significa para nosotros \"sostenibilidad del negocio\" si la leemos desde estos seis riesgos.\n2. Propón 3 opciones de hito 2027 que nos hagan menos vulnerables al entorno (por ejemplo, una capacidad de vigilancia, un plan de continuidad, una diversificación). Cada una con qué queda funcionando, fecha, evidencia y dueño único.\n3. Para cada opción, di qué riesgo reduce y cómo sabríamos a fin de 2027 que lo redujo.\n4. Si alguno se puede medir con un número de apoyo, propónlo y di qué dato necesitamos.\nNo inventes datos de mercado: si algo depende de información que no tengo, márcalo como SUPUESTO.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "hitos-sistemas": {
  "tipo": "prompt",
  "titulo": "Valida o define los hitos de sistemas y procesos",
  "nota": "Para metas que no son un número sino sistemas automáticos establecidos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nCandidatos a \"sistemas automáticos\" que tenemos identificados (si no hay, déjalo vacío):\n[PEGA AQUÍ LA LISTA DE SISTEMAS O PROCESOS CANDIDATOS]\n\nRiesgos de este pilar en el taller de riesgos: 3 Ataque cibernético (alto, priorizado, control fuerte) y 5 Transformación digital (alto, control débil); además responsabilidad de producto, licencias y permisos, y normatividad.\n\n1. Evalúa cada candidato con estos criterios (1 a 5): impacto en rentabilidad o caja, reducción de los riesgos de este pilar, número de áreas que beneficia, dependencia de personas clave hoy, factibilidad en 12 meses, riesgo de implementación.\n2. Recomienda 1 o 2 hitos para 2027. Redáctalos como resultado verificable: qué queda funcionando, desde cuándo, cómo se comprueba y quién es el dueño.\n3. Propón, si aplica, un número que acompañe el hito (por ejemplo, % de transacciones procesadas sin intervención manual).\n4. Si la lista está vacía, propón preguntas para identificar candidatos en cada vertical; no inventes sistemas.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "hitos-personas": {
  "tipo": "prompt",
  "titulo": "Define el hito de personas 2027",
  "nota": "Construye sobre lo que se hizo en 2026.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nLo que hicimos en personas en 2026 y lo que sabemos hoy:\n[PEGA AQUÍ HITOS 2026, RESULTADOS DE MEDICIONES Y PLAN DE ACCIÓN, SI EXISTEN]\n\nEn el taller de riesgos, los cuatro riesgos de personas quedaron priorizados por Presidencia:\n- 4 Capacidad organizacional deficiente (alto): brechas de competencias (vertical Industrial, IA), procesos que trabajan como islas, decisiones reactivas.\n- 14 Estrategia de talento humano (moderado): rotación de personal capacitado, fuga de conocimiento crítico, faltan perfiles comerciales.\n- 15 Accidentes laborales por alto riesgo previsible (moderado): manipulación de litio, alturas y equipos energizados.\n- 22 Transformación cultural (moderado): resistencia al cambio en líderes, comunicación insuficiente, roles poco alineados.\n\n1. Propón 3 opciones de hito 2027 que construyan sobre lo hecho (no que empiecen de cero) y que reduzcan uno o más de estos riesgos.\n2. Para cada opción: entregable verificable, fecha, evidencia, dueño, riesgo que reduce y cómo se conecta con rentabilidad o sistemas (Personas + Sistemas y procesos = Rentabilidad).\n3. Recomienda una y explica por qué.\n4. Si no hay información de resultados de 2026, dime qué debo traer para decidir.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "prueba-hito": {
  "tipo": "prompt",
  "titulo": "¿Este hito es verificable?",
  "nota": "Pega uno o varios hitos.",
  "texto": "Revisa estos hitos:\n[PEGA AQUÍ LOS HITOS]\n\nPara cada uno, evalúa:\n1. ¿Describe un resultado (algo que queda funcionando) y no una actividad (\"avanzar\", \"trabajar en\", \"impulsar\")?\n2. ¿Tiene fecha concreta?\n3. ¿Tiene una evidencia que cualquier persona podría comprobar?\n4. ¿Tiene un dueño único?\n5. ¿Se puede saber al final del año si se cumplió o no, sin discusión?\nReescribe los que fallen. Entrega una tabla: hito original | fallas | versión mejorada.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "coherencia-metas": {
  "tipo": "prompt",
  "titulo": "¿Las cinco metas se contradicen?",
  "nota": "Al terminar el bloque de 2027.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEstas son las metas 2027 propuestas:\n[PEGA AQUÍ LAS METAS DE LOS CINCO OBJETIVOS]\n\n1. Busca tensiones entre metas (por ejemplo: invertir en sistemas reduce la caja del año; crecer ventas sube cartera e inventario).\n2. Para cada tensión, propón cómo resolverla: secuencia, presupuesto, límite o prioridad explícita.\n3. Señala qué meta depende de otra para cumplirse.\n4. Dime si el conjunto es alcanzable con los recursos descritos en la ficha. Si no, qué ajustarías primero.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "premortem-metas": {
  "tipo": "prompt",
  "titulo": "Pre-mortem de las metas 2027",
  "nota": "10 minutos antes de cerrar el bloque.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMetas 2027:\n[PEGA AQUÍ LAS METAS]\n\nImagina que es enero de 2028 y no cumplimos las metas. Escribe la historia de por qué fallamos:\n1. Las 5 causas más probables, ordenadas por probabilidad e impacto.\n2. Las señales tempranas que habríamos visto en el primer trimestre.\n3. La acción preventiva para cada causa y quién la lidera.\n4. Qué meta deberíamos ajustar hoy a la luz de este ejercicio.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "abogado-metas": {
  "tipo": "prompt",
  "titulo": "Abogado del diablo sobre una meta",
  "nota": "Para la meta en la que hay más consenso.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMeta: [PEGA AQUÍ LA META]\n\nHaz de abogado del diablo:\n1. El mejor argumento de que esta meta es demasiado baja.\n2. El mejor argumento de que es demasiado alta.\n3. El supuesto más frágil del que depende.\n4. Qué evidencia nos haría cambiarla durante el año y quién debe vigilarla.",
  "archivo": "prompts/04-hitos-2027.md",
  "modulo": "04-hitos-2027"
 },
 "cascada-vertical": {
  "tipo": "prompt",
  "titulo": "Baja las metas corporativas a cada vertical",
  "nota": "Primer nivel de la cascada.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMetas corporativas 2027:\n[PEGA AQUÍ LAS METAS]\n\n1. Para cada vertical, propón su meta en cada objetivo, de forma que la suma (o la consolidación acordada) dé la meta corporativa.\n2. Muestra la prueba: tabla con Industrial, Consumo Masivo, gastos no asignados y consolidado.\n3. Indica qué metas son comunes a ambas verticales (por ejemplo, un hito de personas) y cuáles son propias.",
  "archivo": "prompts/05-cascada.md",
  "modulo": "05-cascada"
 },
 "okr-area": {
  "tipo": "prompt",
  "titulo": "Propón los OKR de un área alineados a las metas",
  "nota": "Para cada área o proceso. Usa la misión y los indicadores del mapa de procesos.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nÁrea o proceso: [NOMBRE]\nMisión del área (del mapa de procesos): [MISIÓN]\nIndicadores de proceso acordados: [INDICADORES]\nMetas corporativas y de la vertical a las que aporta: [METAS]\n\nPropón entre 2 y 3 OKR para 2027:\n1. Objetivo: cualitativo, inspirador, conectado a una meta corporativa (dila).\n2. Entre 2 y 4 resultados clave por objetivo: número, línea base, meta y fecha. Que midan resultados, no actividades.\n3. Marca cada OKR como comprometido (debe cumplirse al 100 %) o aspiracional.\n4. Explica en una frase cómo cada resultado clave mueve la meta corporativa.\n5. Señala qué otra área debe colaborar para lograrlo.",
  "archivo": "prompts/05-cascada.md",
  "modulo": "05-cascada"
 },
 "revisar-okr": {
  "tipo": "prompt",
  "titulo": "Revisa la calidad de unos OKR",
  "nota": "Para el líder que recibe los OKR de su equipo.",
  "texto": "Revisa estos OKR:\n[PEGA AQUÍ LOS OKR]\n\nMetas superiores a las que deben aportar:\n[PEGA AQUÍ LAS METAS]\n\nPara cada OKR, evalúa:\n1. ¿El objetivo se conecta con una meta superior?\n2. ¿Los resultados clave miden resultado y no actividad?\n3. ¿Tienen línea base, meta y fecha?\n4. ¿Son demasiados? (más de 3 objetivos o más de 4 resultados clave por objetivo).\n5. ¿Hay alguno que se podría cumplir sin que la meta superior se mueva?\nEntrega una tabla con el diagnóstico y la versión mejorada.",
  "archivo": "prompts/05-cascada.md",
  "modulo": "05-cascada"
 },
 "prueba-suficiencia": {
  "tipo": "prompt",
  "titulo": "Si todas las áreas cumplen, ¿se cumple la meta?",
  "nota": "La prueba clave de la cascada. El taller inserta la matriz de contribución.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMatriz de contribución (áreas × objetivos; D = dueño, C = contribuye):\n[PEGA AQUÍ LA MATRIZ]\n\nMetas corporativas 2027:\n[PEGA AQUÍ LAS METAS]\n\n1. Para cada objetivo, ¿las áreas marcadas son suficientes para lograr la meta si cumplen? ¿Qué falta?\n2. Señala objetivos sin dueño o con más de un dueño.\n3. Señala áreas que no aportan a ningún objetivo y pregunta qué aportan.\n4. Propón ajustes a la matriz.",
  "archivo": "prompts/05-cascada.md",
  "modulo": "05-cascada"
 },
 "ritmo-seguimiento": {
  "tipo": "prompt",
  "titulo": "Diseña el ritmo de seguimiento",
  "nota": "Para que las metas no se queden en el documento.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nPropón un ritmo de seguimiento de metas y OKR para 2027:\n1. Qué se revisa cada mes, cada trimestre y al cierre del año, y en qué espacio (comité, reunión de área).\n2. Cómo se califica el avance de OKR comprometidos y aspiracionales.\n3. Qué hacer cuando una meta va en rojo: quién decide si se ajusta y con qué criterio.\n4. Una plantilla de informe de una página por área.",
  "archivo": "prompts/05-cascada.md",
  "modulo": "05-cascada"
 },
 "agente-metas-area": {
  "tipo": "agente",
  "titulo": "Agente para que cada área fije sus metas",
  "nota": "Para entregar a cada líder de área. En Copilot: Crear agente. En ChatGPT: un GPT. En Claude: un Proyecto.",
  "texto": "Eres el asistente de planeación de un área de la empresa. Ayudas al líder del área y a su equipo a fijar metas y OKR 2027 alineados a las metas corporativas y de su vertical.\n\nContexto permanente (pégalo en el conocimiento del agente):\n- Metas corporativas 2027 y de largo plazo.\n- Metas de la vertical.\n- Misión e indicadores del área según el mapa de procesos.\n\nCómo trabajas:\n1. Primero preguntas: qué área es, a qué vertical pertenece, cuál es su misión y qué indicadores tiene.\n2. Muestras a qué metas corporativas aporta el área (directo o habilitador).\n3. Propones entre 2 y 3 OKR con resultados clave medibles: línea base, meta, fecha, dueño.\n4. Aplicas la prueba: \"si cumplimos esto, ¿se mueve la meta corporativa?\". Si la respuesta es no, lo reescribes.\n5. Distingues OKR comprometidos y aspiracionales.\n6. Nunca inventas cifras: si falta una línea base, la pides o la marcas como POR DEFINIR.\n7. Cierras con una tabla lista para copiar al tablero de cascada.",
  "archivo": "prompts/05-cascada.md",
  "modulo": "05-cascada"
 },
 "sesion-okr-equipo": {
  "tipo": "prompt",
  "titulo": "Prepara la sesión de OKR con tu equipo",
  "nota": "Para cada gerente, al salir del taller. Úsalo con los acuerdos del día.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nSoy gerente de: [ÁREA O GERENCIA]\nAcuerdos del taller (MEGA 2030 e hitos 2027 por pilar):\n[PEGA AQUÍ LOS ACUERDOS]\n\nResultados del taller de riesgos estratégicos:\n[RESUMEN DEL TALLER DE RIESGOS]\n\nPrepara una sesión de 90 minutos con mi equipo para definir nuestros OKR 2027:\n1. Agenda con tiempos.\n2. Los hitos corporativos a los que mi área aporta de forma directa y los que solo habilita.\n3. Los riesgos del mapa que dependen de mi área.\n4. Un borrador de 2 a 3 objetivos con 2 a 4 resultados clave cada uno, para discutir (no para imponer). Marca cada resultado clave como comprometido o aspiracional.\n5. Las preguntas que debo hacerle al equipo para mejorar el borrador.\nNo inventes cifras: deja [LÍNEA BASE] donde falte un dato.",
  "archivo": "prompts/05-cascada.md",
  "modulo": "05-cascada"
 },
 "documento-metas": {
  "tipo": "prompt",
  "titulo": "Redacta el documento de acuerdos: MEGA 2030 e hitos 2027",
  "nota": "El taller compila lo que trabajaron y lo inserta aquí.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEsto es lo que definimos en el taller:\n[PEGA AQUÍ EL BORRADOR DEL DOCUMENTO DE METAS]\n\nRedacta el documento de metas en máximo dos páginas:\n1. La MEGA de cada pilar al horizonte, en una frase.\n2. Los hitos de finales de 2027 por pilar en una tabla (pilar, hito o meta, evidencia, dueño, riesgo que reduce).\n3. La escalera de hitos por año entre 2027 y el horizonte.\n4. Reglas de consolidación entre verticales para la meta de rentabilidad.\n5. Lo que queda provisional, quién lo cierra y cuándo.\n6. Qué se lleva cada gerente para definir los OKR con su equipo.\nNo agregues metas ni cifras que no estén en el borrador.",
  "archivo": "prompts/06-cierre.md",
  "modulo": "06-cierre"
 },
 "comunicar-metas": {
  "tipo": "prompt",
  "titulo": "Comunica las metas a la organización",
  "nota": "Para el mensaje de la gerencia.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nMetas definidas:\n[PEGA AQUÍ LAS METAS]\n\nEscribe dos versiones del mensaje:\n1. Para líderes de área (una página): qué se definió, por qué, qué se espera de cada área y el calendario de la cascada.\n2. Para toda la organización (media página): el propósito, las metas en lenguaje simple y cómo cada persona puede aportar.\nSeñala qué cifras conviene no publicar a toda la organización.",
  "archivo": "prompts/06-cierre.md",
  "modulo": "06-cierre"
 },
 "siguientes-pasos": {
  "tipo": "prompt",
  "titulo": "Plan de las próximas 6 semanas",
  "nota": "Para cerrar el taller con fechas y responsables.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nAcuerdos del taller:\n[PEGA AQUÍ LOS COMPROMISOS]\n\nArma un plan de 6 semanas para:\n1. Cerrar las metas provisionales.\n2. Que cada gerente defina los OKR con su equipo a partir de los hitos 2027 (con el agente de metas por área).\n3. Convertir los 8 riesgos priorizados en planes de tratamiento conectados con los hitos.\n4. Conectar los OKR con los indicadores del mapa de procesos.\n5. Montar el tablero de cascada y el ritmo de seguimiento.\nTabla: semana, actividad, responsable, entregable.",
  "archivo": "prompts/06-cierre.md",
  "modulo": "06-cierre"
 }
};
