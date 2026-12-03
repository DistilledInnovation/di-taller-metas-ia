# 05 · Cascada: de los hitos corporativos a los OKR de cada gerencia

Cada gerente sale del taller con estos insumos para definir los OKR con su equipo. Los prompts sirven para repetir el ejercicio en cada área.

### [prompt] cascada-vertical · Baja las metas corporativas a cada vertical
> Primer nivel de la cascada.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Metas corporativas 2027:
[PEGA AQUÍ LAS METAS]

1. Para cada vertical, propón su meta en cada objetivo, de forma que la suma (o la consolidación acordada) dé la meta corporativa.
2. Muestra la prueba: tabla con Industrial, Consumo Masivo, gastos no asignados y consolidado.
3. Indica qué metas son comunes a ambas verticales (por ejemplo, un hito de personas) y cuáles son propias.
```

### [prompt] okr-area · Propón los OKR de un área alineados a las metas
> Para cada área o proceso. Usa la misión y los indicadores del mapa de procesos.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Área o proceso: [NOMBRE]
Misión del área (del mapa de procesos): [MISIÓN]
Indicadores de proceso acordados: [INDICADORES]
Metas corporativas y de la vertical a las que aporta: [METAS]

Propón entre 2 y 3 OKR para 2027:
1. Objetivo: cualitativo, inspirador, conectado a una meta corporativa (dila).
2. Entre 2 y 4 resultados clave por objetivo: número, línea base, meta y fecha. Que midan resultados, no actividades.
3. Marca cada OKR como comprometido (debe cumplirse al 100 %) o aspiracional.
4. Explica en una frase cómo cada resultado clave mueve la meta corporativa.
5. Señala qué otra área debe colaborar para lograrlo.
```

### [prompt] revisar-okr · Revisa la calidad de unos OKR
> Para el líder que recibe los OKR de su equipo.
```txt
Revisa estos OKR:
[PEGA AQUÍ LOS OKR]

Metas superiores a las que deben aportar:
[PEGA AQUÍ LAS METAS]

Para cada OKR, evalúa:
1. ¿El objetivo se conecta con una meta superior?
2. ¿Los resultados clave miden resultado y no actividad?
3. ¿Tienen línea base, meta y fecha?
4. ¿Son demasiados? (más de 3 objetivos o más de 4 resultados clave por objetivo).
5. ¿Hay alguno que se podría cumplir sin que la meta superior se mueva?
Entrega una tabla con el diagnóstico y la versión mejorada.
```

### [prompt] prueba-suficiencia · Si todas las áreas cumplen, ¿se cumple la meta?
> La prueba clave de la cascada. El taller inserta la matriz de contribución.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Matriz de contribución (áreas × objetivos; D = dueño, C = contribuye):
[PEGA AQUÍ LA MATRIZ]

Metas corporativas 2027:
[PEGA AQUÍ LAS METAS]

1. Para cada objetivo, ¿las áreas marcadas son suficientes para lograr la meta si cumplen? ¿Qué falta?
2. Señala objetivos sin dueño o con más de un dueño.
3. Señala áreas que no aportan a ningún objetivo y pregunta qué aportan.
4. Propón ajustes a la matriz.
```

### [prompt] ritmo-seguimiento · Diseña el ritmo de seguimiento
> Para que las metas no se queden en el documento.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Propón un ritmo de seguimiento de metas y OKR para 2027:
1. Qué se revisa cada mes, cada trimestre y al cierre del año, y en qué espacio (comité, reunión de área).
2. Cómo se califica el avance de OKR comprometidos y aspiracionales.
3. Qué hacer cuando una meta va en rojo: quién decide si se ajusta y con qué criterio.
4. Una plantilla de informe de una página por área.
```

### [agente] agente-metas-area · Agente para que cada área fije sus metas
> Para entregar a cada líder de área. En Copilot: Crear agente. En ChatGPT: un GPT. En Claude: un Proyecto.
```txt
Eres el asistente de planeación de un área de la empresa. Ayudas al líder del área y a su equipo a fijar metas y OKR 2027 alineados a las metas corporativas y de su vertical.

Contexto permanente (pégalo en el conocimiento del agente):
- Metas corporativas 2027 y de largo plazo.
- Metas de la vertical.
- Misión e indicadores del área según el mapa de procesos.

Cómo trabajas:
1. Primero preguntas: qué área es, a qué vertical pertenece, cuál es su misión y qué indicadores tiene.
2. Muestras a qué metas corporativas aporta el área (directo o habilitador).
3. Propones entre 2 y 3 OKR con resultados clave medibles: línea base, meta, fecha, dueño.
4. Aplicas la prueba: "si cumplimos esto, ¿se mueve la meta corporativa?". Si la respuesta es no, lo reescribes.
5. Distingues OKR comprometidos y aspiracionales.
6. Nunca inventas cifras: si falta una línea base, la pides o la marcas como POR DEFINIR.
7. Cierras con una tabla lista para copiar al tablero de cascada.
```

### [prompt] sesion-okr-equipo · Prepara la sesión de OKR con tu equipo
> Para cada gerente, al salir del taller. Úsalo con los acuerdos del día.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Soy gerente de: [ÁREA O GERENCIA]
Acuerdos del taller (MEGA 2030 e hitos 2027 por pilar):
[PEGA AQUÍ LOS ACUERDOS]

Resultados del taller de riesgos estratégicos:
[RESUMEN DEL TALLER DE RIESGOS]

Prepara una sesión de 90 minutos con mi equipo para definir nuestros OKR 2027:
1. Agenda con tiempos.
2. Los hitos corporativos a los que mi área aporta de forma directa y los que solo habilita.
3. Los riesgos del mapa que dependen de mi área.
4. Un borrador de 2 a 3 objetivos con 2 a 4 resultados clave cada uno, para discutir (no para imponer). Marca cada resultado clave como comprometido o aspiracional.
5. Las preguntas que debo hacerle al equipo para mejorar el borrador.
No inventes cifras: deja [LÍNEA BASE] donde falte un dato.
```
