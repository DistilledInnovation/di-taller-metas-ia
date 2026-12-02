# 02 · Riesgos estratégicos: qué nos dicen antes de fijar metas

Los prompts de este bloque usan el resumen del taller de riesgos estratégicos 2026. Al copiarlos desde el sitio, el resumen se inserta solo en el lugar marcado.

### [prompt] leer-riesgos · Qué nos dice el mapa de riesgos sobre nuestras metas
> Para abrir la conversación del bloque. 10 minutos.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Resultados de nuestro taller de riesgos estratégicos:
[RESUMEN DEL TALLER DE RIESGOS]

Vamos a fijar hitos 2027 y una MEGA 2030 en cinco pilares: rentabilidad, sostenibilidad, sistemas y procesos, personas y enfoque de largo plazo.

1. Resume en cinco frases lo que este mapa dice sobre dónde somos vulnerables, sin repetir la lista.
2. Señala tres tensiones o preguntas que el equipo de gerentes debería discutir antes de fijar metas (por ejemplo, pilares con riesgos altos que no quedaron priorizados).
3. Para cada pilar, di qué riesgo debería verse reflejado en un hito 2027 y por qué.
4. Usa solo la información del resumen. Si algo no se puede concluir con estos datos, dilo.
```

### [prompt] riesgos-muy-altos · Los dos riesgos muy altos que no quedaron priorizados
> Conversación clave: los dos riesgos de mayor magnitud están en Enfoque de largo plazo.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Resultados de nuestro taller de riesgos estratégicos:
[RESUMEN DEL TALLER DE RIESGOS]

Los dos riesgos calificados como MUY ALTOS son "1 Implementar estrategia" y "2 Innovación y desarrollo". Ambos pertenecen al pilar Enfoque de largo plazo y ninguno quedó entre los 8 priorizados por Presidencia.

1. Plantea tres explicaciones posibles de por qué no se priorizaron (por ejemplo: se gestionan por otra vía, se consideran parte del trabajo de la gerencia, o falta un dueño claro). No asumas cuál es la correcta.
2. Formula las preguntas que el equipo debe responder para decidir quién los gestiona y cómo.
3. Explica cómo una MEGA 2030 con hitos verificables por año puede funcionar como control del riesgo "Implementar estrategia".
4. Propón un hito 2027 para cada uno de los dos riesgos, con evidencia y dueño único.
```

### [prompt] riesgo-a-hito · Convierte un riesgo priorizado en un hito o meta 2027
> Para cada uno de los 8 riesgos priorizados. El mapa de riesgos del sitio lo copia con el riesgo elegido.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Riesgo elegido:
[PEGA AQUÍ EL RIESGO]

1. Explica qué tendría que ser verdad a finales de 2027 para que este riesgo pese menos (probabilidad o impacto más bajos, o un control más fuerte).
2. Propón 2 opciones de hito 2027 verificable: qué queda funcionando, fecha, evidencia y dueño único.
3. Propón un indicador de alerta temprana que el jefe responsable pueda revisar cada mes.
4. Di en qué pilar de la MEGA 2030 impacta y cómo.
No inventes cifras: si un hito necesita un número que no tengo, déjalo como [DATO POR CONFIRMAR].
```

### [prompt] plan-tratamiento · Borrador del plan de tratamiento de un riesgo
> Los gerentes son dueños del riesgo: aprueban el plan y asignan recursos y responsables.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Riesgo: [NÚMERO Y NOMBRE DEL RIESGO]
Lo que sabemos de él (descripción, causas, control actual):
[PEGA AQUÍ LO QUE SABES]

Arma el borrador del plan de tratamiento en cuatro partes:
1. Causa: ¿qué lo detona? Separa causas internas y externas.
2. Control actual: ¿qué hacemos hoy y qué tan fuerte es?
3. Control nuevo: ¿qué falta? Propón máximo tres controles, del más simple al más exigente.
4. Plan de acción: qué, cuándo, quién y cuánto. Deja [POR DEFINIR] lo que no se pueda saber con lo que te di.
Al final, separa qué le toca a cada nivel: gerente (aprueba y asigna recursos), jefe (diseña controles, indicadores y seguimiento mensual) y líder de proceso (aplica controles y reporta eventos y casi-eventos).
```

### [prompt] riesgos-en-okr · Lleva los riesgos de mi área a mis OKR
> Para que cada gerente lo use con su equipo después del taller.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Resultados del taller de riesgos estratégicos:
[RESUMEN DEL TALLER DE RIESGOS]

Mi área o gerencia: [NOMBRE]
Hitos 2027 acordados en los cinco pilares: [PEGA AQUÍ LOS HITOS]

1. Identifica qué riesgos del mapa dependen de mi área (como dueña, como responsable de un control o como fuente del riesgo).
2. Para cada uno, propón un resultado clave 2027 que reduzca el riesgo y aporte a un hito acordado.
3. Distingue entre resultados clave comprometidos y aspiracionales.
4. Señala si algún riesgo de mi área no está cubierto por ningún OKR y qué haría falta.
```
