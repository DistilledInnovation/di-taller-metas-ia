/* Metas que se cumplen · Taller de planeación con IA · Distilled Innovation */
(function () {
  const GH = 'https://github.com/DistilledInnovation/di-taller-metas-ia';
  const ghUrl = p => !p ? GH : (p.includes('.') ? `${GH}/blob/main/${p}` : `${GH}/tree/main/${p}`);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const P = window.DI_PROMPTS || {};
  const I = (n, c = '') => `<i data-lucide="${n}" class="li${c ? ' ' + c : ''}"></i>`;
  const icons = () => window.lucide && window.lucide.createIcons();
  window.DI_ICONS = icons;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PFX = 'dtm.';
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(PFX + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem(PFX + k, JSON.stringify(v)) };
  const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;
  const fmt = (v, d = 1) => v == null || !isFinite(v) ? '—' : v.toLocaleString('es-CO', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const fmtP = v => v == null || !isFinite(v) ? '—' : v.toLocaleString('es-CO', { maximumFractionDigits: 2 }) + ' %';

  /* ---------- Nombres de la sesión ---------- */
  const DEF_OBJ = ['Rentabilidad', 'Sostenibilidad', 'Sistemas y procesos', 'Personas', 'Enfoque de largo plazo'];
  const names = store.get('names', { empresa: 'TRONEX', v1: 'Industrial', v2: 'Consumo Masivo', objs: DEF_OBJ.slice() });
  const OBJ = [
    { ic: 'trending-up', c: '#00FFCC', tipo: 'Número', mide: 'Utilidad operacional sobre ventas: 3 % como dato global, por afinar. Incluye la caja, donde está el riesgo de liquidez.' },
    { ic: 'shield', c: '#469DE6', tipo: 'Hito (o número)', mide: 'Qué tan preparado está el negocio frente al entorno: competencia, riesgo político, demanda, infraestructura, clima y grupos de interés.' },
    { ic: 'cpu', c: '#FECB28', tipo: 'Hito (o número)', mide: 'Uno o dos sistemas automáticos establecidos. Hay candidatos identificados por validar.' },
    { ic: 'users', c: '#BCF8FF', tipo: 'Hito', mide: 'Hitos de capacidad, talento y cultura que construyen sobre lo logrado en 2026.' },
    { ic: 'telescope', c: '#7fd3ff', tipo: 'Hito', mide: 'Implementación de la estrategia e innovación. La MEGA 2030 y su escalera de hitos son su control.' }
  ];
  const on = (n) => names.objs[n] || DEF_OBJ[n];
  { const G = ['', 'Vertical industrial', 'Segunda vertical', 'Vertical A', 'Vertical B', 'Vertical 1', 'Vertical 2']; if (G.includes(names.v1)) names.v1 = 'Industrial'; if (G.includes(names.v2)) names.v2 = 'Consumo Masivo'; }
  const vn = i => i === 0 ? (names.v1 || 'Industrial') : (names.v2 || 'Consumo Masivo');
  window.DI_OBJ = () => OBJ.map((o, i) => ({ ...o, t: on(i) }));
  window.DI_VN = vn;

  /* ---------- Taller de riesgos estratégicos 2026 ---------- */
  // [n, nombre, pilar (0 Rent, 1 Sost, 2 Sist, 3 Pers, 4 LP), magnitud (0 muy alto … 3 bajo), probabilidad (0 muy alta … 3 baja), impacto (0 menor … 3 catastrófico), detalle si es priorizado]
  const MAG = ['Muy alto', 'Alto', 'Moderado', 'Bajo'], MAGC = ['#c8102e', '#e8862e', '#e6c229', '#5cbf74'];
  const PROB = ['Muy alta', 'Alta', 'Moderada', 'Baja'], IMP = ['Menor', 'Moderado', 'Mayor', 'Catastrófico'];
  const R = (n, t, o, m, pr, im, d) => ({ n, t, o, m, pr, im, d });
  const RISKS = [
    R(1, 'Implementación de la estrategia', 4, 0, 1, 3), R(2, 'Innovación y desarrollo', 4, 0, 0, 2),
    R(3, 'Ataque cibernético', 2, 1, 2, 3, { c: 'Fuerte', s: 'Cyber · verificar vigencia', x: 'Ransomware o denegación de servicio que afecta los sistemas core y servicios críticos.', k: ['Más digitalización, más exposición', 'Depende de proveedores y usuarios'] }),
    R(4, 'Capacidad organizacional deficiente', 3, 1, 1, 2, { c: 'Moderado', s: 'No asegurable', x: 'La estructura de procesos, personas y conocimiento no alcanza a soportar el crecimiento.', k: ['Brechas de competencias (vertical industrial, IA)', 'Procesos que trabajan como islas', 'Decisiones reactivas'] }),
    R(5, 'Transformación digital', 2, 1, 1, 2), R(6, 'Competencia', 1, 1, 1, 2), R(7, 'Riesgo político', 1, 1, 1, 2), R(8, 'Cadena de suministro', 0, 1, 1, 2),
    R(9, 'Cumplimiento y comportamiento corporativo (ética)', 4, 2, 3, 3), R(10, 'Continuidad de negocio y resiliencia organizacional', 4, 2, 2, 2),
    R(11, 'Reducción de la demanda', 1, 2, 2, 2), R(12, 'Responsabilidad de producto', 2, 2, 2, 2),
    R(13, 'Riesgo de liquidez', 0, 2, 2, 2, { c: 'Moderado', s: 'Crédito: verificar contratación', x: 'Presión en caja para cumplir con bancos, proveedores e inversiones programadas.', k: ['Cartera de difícil recaudo', 'Capital de trabajo ajustado'] }),
    R(14, 'Definición e implementación de la estrategia de talento humano', 3, 2, 2, 2, { c: 'Moderado', s: 'No asegurable', x: 'Sin una estrategia sólida de atracción, retención y sucesión perdemos conocimiento clave.', k: ['Rotación de personal capacitado', 'Fuga de talento con conocimiento crítico', 'Faltan perfiles comerciales'] }),
    R(15, 'Accidentes laborales por alto riesgo previsible', 3, 2, 2, 2, { c: 'Moderado', s: 'ARL · Vida patronal: verificar', x: 'Lesiones graves a colaboradores o contratistas en tareas de alto riesgo.', k: ['Riesgo de incendio al manipular litio', 'Alturas y equipos energizados'] }),
    R(16, 'Infraestructura organizacional deficiente', 1, 2, 1, 1),
    R(17, 'Fraude', 0, 2, 1, 1, { c: 'Débil', s: 'IRF · verificar vigencia', x: 'Fraude o infidelidad en el manejo de recursos financieros.', k: ['Colusión en compras y tesorería', 'Fallas en segregación de funciones', 'Probabilidad alta, control débil'] }),
    R(18, 'Gobierno corporativo', 4, 2, 2, 1), R(19, 'Variación en variables macroeconómicas', 0, 2, 2, 1), R(20, 'Dificultad en el traslado de costos al mercado', 0, 2, 2, 1),
    R(21, 'Gestión de proyectos', 0, 2, 2, 1, { c: 'Débil', s: 'No asegurable', x: 'Proyectos e inversiones que cuestan más o tardan más de lo planeado.', k: ['Ejecución de proyectos estratégicos', 'Escalabilidad de las iniciativas'] }),
    R(22, 'Transformación cultural (gestión del cambio)', 3, 2, 2, 1, { c: 'Moderado', s: 'No asegurable', x: 'Una cultura que no acompaña ni facilita la ejecución de la estrategia.', k: ['Resistencia al cambio en líderes', 'Comunicación insuficiente', 'Roles poco alineados'] }),
    R(23, 'Estrategia de desarrollo sostenible', 4, 2, 2, 1), R(24, 'Economía circular', 0, 2, 2, 1), R(25, 'Cambio climático', 1, 2, 2, 1),
    R(26, 'Licencias y permisos', 2, 3, 3, 2), R(27, 'Identificación y cumplimiento de normatividad', 2, 3, 3, 0), R(28, 'Fallas en el relacionamiento con grupos de interés (reputacional)', 1, 3, 3, 0)
  ];
  const PRIO = [4, 14, 15, 22, 3, 13, 21, 17];
  const rk = n => RISKS.find(r => r.n === n);
  const riskLine = r => `${r.n} ${r.t} · ${MAG[r.m].toLowerCase()}${r.d ? ` · control ${r.d.c.toLowerCase()} · PRIORIZADO` : ''}`;
  const RISK_TAG = '[RESUMEN DEL TALLER DE RIESGOS]';
  const RISK_SUM = `TALLER DE RIESGOS ESTRATÉGICOS 2026 (método ISO 31000; calificaron gerentes, jefes, líderes de proceso y el Comité de Gestión de Riesgos; Presidencia priorizó 8)
- 28 riesgos. Magnitud (probabilidad × impacto): 2 muy altos, 6 altos, 17 moderados, 3 bajos.
- Nivel de control: 5 fuerte, 13 moderado, 10 débil. 10 riesgos son asegurables o parcialmente asegurables; 18 dependen de la gestión.
- Los 2 riesgos muy altos (1 Implementación de la estrategia y 2 Innovación y desarrollo) están en Enfoque de largo plazo y no quedaron priorizados.
- Transformación digital es un riesgo alto con control débil.
- Lógica de la compañía: Personas + Sistemas y procesos = Rentabilidad.

8 PRIORIZADOS POR PRESIDENCIA
${PRIO.map(n => { const r = rk(n); return `- ${r.n} ${r.t} (${DEF_OBJ[r.o]}) · magnitud ${MAG[r.m].toLowerCase()} · control ${r.d.c.toLowerCase()} · ${r.d.x} Causas: ${r.d.k.join('; ')}.`; }).join('\n')}

RIESGOS POR PILAR
${DEF_OBJ.map((t, o) => `${t}: ` + RISKS.filter(r => r.o === o).map(r => `${r.n} ${r.t} (${MAG[r.m].toLowerCase()}${r.d ? ', priorizado' : ''})`).join('; ')).join('\n')}`;

  /* ---------- Toast y copia ---------- */
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200); };
  const copy = async txt => { try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } };

  /* ---------- Ficha de planeación ---------- */
  const FICHA_TAG = '[PEGA AQUÍ LA FICHA DE PLANEACIÓN]';
  const FICHA_TPL = `FICHA DE PLANEACIÓN · TRONEX
1. Empresa y verticales: TRONEX tiene dos verticales, Industrial y Consumo Masivo, cada una con varios negocios. Peso de cada una en ventas: POR COMPLETAR.
2. Pilares estratégicos y cómo se miden:
   - Rentabilidad (incluye caja): utilidad operacional (operating income) sobre ventas. Caja: indicador por elegir en el taller (riesgo de liquidez priorizado).
   - Sostenibilidad: capacidad de sostener el negocio frente al entorno (competencia, riesgo político, demanda, infraestructura, clima, grupos de interés). Se mide con hitos; por validar.
   - Sistemas y procesos: hitos; uno o dos sistemas automáticos establecidos. Hay candidatos identificados por validar.
   - Personas: hitos de capacidad, talento y cultura que construyen sobre lo logrado en 2026.
   - Enfoque de largo plazo: hitos; implementación de la estrategia e innovación.
   Lógica de la compañía: Personas + Sistemas y procesos = Rentabilidad.
3. Metas ya definidas o propuestas: rentabilidad 3 % de utilidad operacional sobre ventas como dato global, por afinar. Las metas de cada vertical suman la corporativa.
4. Frentes estratégicos 2027 por vertical (incluye renuncias): definidos por cada vertical. Detalle: POR COMPLETAR.
5. Línea base 2026 disponible: POR COMPLETAR (ventas y utilidad operacional por vertical, caja, hitos 2026).
6. Horizonte de la MEGA: 2030 (o 2031, por validar). Aspiración: se acuerda en el taller.
7. Estado del mapa de procesos: en curso; cada área revisa su misión y sus indicadores.
8. Riesgos priorizados: 8 de 28 (ver resumen del taller de riesgos): capacidad organizacional, estrategia de talento humano, accidentes laborales, transformación cultural, ataque cibernético, liquidez, gestión de proyectos y fraude.
9. Restricciones conocidas: POR COMPLETAR.
10. Preguntas abiertas que debemos resolver hoy: la MEGA de cada pilar; los hitos de finales de 2027; quién gestiona los dos riesgos muy altos (implementar estrategia, innovación y desarrollo).
Mi gerencia: POR COMPLETAR.`;
  const ficha = () => store.get('ficha', '');
  const withFicha = txt => { let f = ficha().trim(); const g = (store.get('okr', {}).g || '').trim(); if (g) f = f.replace(/Mi gerencia: POR COMPLETAR\.?/, 'Mi gerencia: ' + g + '.'); txt = txt.split(RISK_TAG).join(RISK_SUM); return f ? txt.split(FICHA_TAG).join(f) : txt; };
  const sb = $('.sidebar'), mb = $('#menu-btn');
  const closeMenu = () => { sb.classList.remove('open'); document.body.classList.remove('menu-open'); mb.setAttribute('aria-expanded', 'false'); };
  mb.onclick = () => { const o = !sb.classList.contains('open'); sb.classList.toggle('open', o); document.body.classList.toggle('menu-open', o); mb.setAttribute('aria-expanded', String(o)); };
  $('#scrim').onclick = closeMenu;
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); drawer.classList.remove('open'); } });
  const drawer = $('#drawer');
  document.addEventListener('click', e => { if (e.target.closest('.ficha-open')) { $('#ficha-txt').value = ficha(); paintNames(); drawer.classList.add('open'); closeMenu(); } });
  $('#drawer-x').onclick = () => drawer.classList.remove('open');
  $('#ficha-save').onclick = () => { store.set('ficha', $('#ficha-txt').value); toast('Ficha guardada en este navegador'); updateFicha(); };
  $('#ficha-tpl').onclick = () => { const t = $('#ficha-txt'); if (t.value.trim() && t.value.trim() !== FICHA_TPL && !confirm('¿Reemplazar lo que está escrito por la ficha TRONEX?')) return; t.value = FICHA_TPL; store.set('ficha', FICHA_TPL); updateFicha(); toast('Ficha TRONEX cargada y guardada. Completa lo que diga POR COMPLETAR.'); };
  $('#ficha-del').onclick = () => { store.set('ficha', ''); $('#ficha-txt').value = ''; toast('Ficha borrada'); updateFicha(); };
  const updateFicha = () => { const ok = !!ficha().trim(); $('#ficha-side').classList.toggle('on', ok); $('.tb-ficha').classList.toggle('on', ok); $('#ficha-side span').textContent = ok ? 'Ficha de planeación activa' : 'Ficha de planeación'; };
  updateFicha();
  const paintNames = () => {
    $('#names').innerHTML = `<label>Empresa<input data-n="empresa" value="${esc(names.empresa)}" placeholder="Nombre de la empresa"></label>
      <label>Vertical Industrial<input data-n="v1" value="${esc(names.v1)}"></label><label>Vertical Consumo Masivo<input data-n="v2" value="${esc(names.v2)}"></label>
      ${names.objs.map((o, i) => `<label>Objetivo ${i + 1}<input data-o="${i}" value="${esc(o)}"></label>`).join('')}`;
  };
  $('#names').addEventListener('change', e => {
    const t = e.target; if (t.dataset.n) names[t.dataset.n] = t.value.trim(); if (t.dataset.o) names.objs[+t.dataset.o] = t.value.trim() || DEF_OBJ[+t.dataset.o];
    store.set('names', names); renderAll(); toast('Nombres actualizados');
  });

  /* ---------- Tarjetas de prompt ---------- */
  function promptCard(id) {
    const p = P[id]; if (!p) return '';
    const kind = p.tipo === 'agente' ? `${I('bot')} Agente` : `${I('message-square')} Prompt`;
    const needs = p.texto.includes(FICHA_TAG), needsR = p.texto.includes(RISK_TAG);
    return `<details class="prompt ${p.tipo}" data-id="${id}">
      <summary><span class="chev">${I('chevron-right')}</span><span class="t">${esc(p.titulo)}</span><span class="k">${kind}</span></summary>
      <div class="body">${p.nota ? `<div class="note">${esc(p.nota)}${needs ? ' · <b>Inserta la ficha de planeación automáticamente.</b>' : ''}${needsR ? ' · <b>Inserta el resumen del taller de riesgos.</b>' : ''}</div>` : ''}
      <pre>${esc(p.texto)}</pre>
      <div class="acts"><button class="btn blue sm" data-copy="${id}">Copiar ${p.tipo === 'agente' ? 'instrucciones' : 'prompt'}</button>
      <a class="btn line sm" href="https://m365.cloud.microsoft/chat" target="_blank" rel="noopener">Abrir Copilot ↗</a>
      <a class="btn line sm" href="${ghUrl(p.archivo)}" target="_blank" rel="noopener">Ver en GitHub</a><span class="ok">¡Copiado!</span></div></div>
    </details>`;
  }
  $$('.prompts').forEach(el => { el.innerHTML = el.dataset.ids.split(',').map(s => promptCard(s.trim())).join(''); });
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const p = P[b.dataset.copy]; await copy(withFicha(p.texto));
    const ok = b.parentElement.querySelector('.ok'); if (ok) { ok.classList.add('show'); setTimeout(() => ok.classList.remove('show'), 1600); }
    toast(ficha().trim() && p.texto.includes(FICHA_TAG) ? 'Copiado con la ficha de planeación' : 'Copiado al portapapeles');
  });
  // inserta datos de una herramienta en un prompt
  const promptWith = (id, map) => { let t = P[id].texto; Object.entries(map).forEach(([k, v]) => { t = t.split(k).join(v); }); return withFicha(t); };
  $$('[data-gh]').forEach(a => { a.href = ghUrl(a.dataset.gh); a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- Agenda ---------- */
  const AG = [['b0', 'Apertura', 15, '#00FFCC'], ['b1', 'Punto de partida', 15, '#00FFCC'], ['b2', 'Riesgos estratégicos', 30, '#00FFCC'], ['b3', 'MEGA 2030', 50, '#469DE6'], [null, 'Descanso', 15, '#d8e3e7'], ['b4', 'Hitos 2027', 60, '#469DE6'], ['b5', 'Hitos a OKR', 35, '#FECB28'], ['b6', 'Acuerdos', 20, '#FECB28']];
  let acc = 480; const tot = AG.reduce((a, x) => a + x[2], 0);
  const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  $('#agenda').innerHTML = `<div class="ag-bar">${AG.map(([id, t, m, c]) => { const s = acc; acc += m; return `<${id ? `a href="#${id}"` : 'div'} class="ag-seg${id ? '' : ' brk'}" style="flex:${m};--c:${c}"><small>${hm(s)}</small><b>${t}</b><span>${m} min</span></${id ? 'a' : 'div'}>`; }).join('')}</div><div class="ag-tot">8:00 a ${hm(480 + tot)} · ${hm(tot)} h</div>`;

  /* ---------- Objetivos (bloque 1) y niveles (bloque 4) ---------- */
  const renderObj = () => { $('#obj5').innerHTML = OBJ.map((o, i) => { const rs = RISKS.filter(r => r.o === i), np = rs.filter(r => r.d).length; return `<div class="o5" style="--c:${o.c}"><div class="o5-ic">${I(o.ic)}</div><span class="o5-n">Pilar ${i + 1}</span><h4>${esc(on(i))}</h4><span class="o5-t">${o.tipo}</span><p>${o.mide}</p><span class="o5-r">${rs.length} riesgos · ${np} priorizados</span></div>`; }).join(''); };
  $('#levels').innerHTML = [
    ['building-2', 'Corporativo', 'MEGA 2030 e hitos 2027 en los cinco pilares. Los acuerdan los gerentes.', '#0F3B49'],
    ['git-fork', 'Vertical', 'Cada vertical fija su meta en los cinco objetivos. Se consolidan con reglas explícitas.', '#469DE6'],
    ['workflow', 'Área o proceso', 'OKR del año conectados a la misión y a los indicadores del mapa de procesos.', '#00b894'],
    ['users', 'Equipo', 'OKR del equipo y acciones del trimestre. Seguimiento mensual.', '#FECB28']
  ].map(([ic, t, d, c], i) => `<div class="lv4" style="--c:${c}"><span class="lv4-n">${i + 1}</span><div class="lv4-ic">${I(ic)}</div><h4>${t}</h4><p>${d}</p></div>`).join('<div class="lv4-arr">' + I('chevron-right') + '</div>');

  /* ---------- 2 · Mapa de riesgos ---------- */
  $('#rk-stats').innerHTML = [['28', 'riesgos calificados'], ['2', 'muy altos, ninguno priorizado'], ['8', 'priorizados por Presidencia'], ['10', 'con control débil'], ['18', 'dependen de nuestra gestión']].map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join('');
  // color de fondo de cada celda (zona) según el mapa del taller
  const ZONE = [[2, 1, 0, 0], [3, 2, 1, 0], [3, 2, 2, 1], [3, 3, 3, 2]];
  let rkF = -1, rkP = false, rkSel = 3;
  $('#rk-filt').innerHTML = `<button data-f="-1" class="on">Todos</button>` + DEF_OBJ.map((t, i) => `<button data-f="${i}">${esc(on(i))}</button>`).join('') + `<button data-p="1">Solo priorizados</button>`;
  const paintRk = () => {
    const vis = r => (rkF < 0 || r.o === rkF) && (!rkP || r.d);
    let h = `<div class="rk-ylab">Probabilidad</div>`;
    for (let pr = 0; pr < 4; pr++) {
      h += `<div class="rk-rl">${PROB[pr]}</div>`;
      for (let im = 0; im < 4; im++) h += `<div class="rk-cell" style="--z:${MAGC[ZONE[pr][im]]}">${RISKS.filter(r => r.pr === pr && r.im === im).map(r => `<button class="rk-chip${r.d ? ' prio' : ''}${vis(r) ? '' : ' dim'}${rkSel === r.n ? ' sel' : ''}" data-n="${r.n}" title="${esc(r.n + ' · ' + r.t)}" aria-label="Riesgo ${r.n}: ${esc(r.t)}${r.d ? ', priorizado' : ''}">${r.n}</button>`).join('')}</div>`;
    }
    h += `<div></div><div></div>${IMP.map(t => `<div class="rk-cl">${t}</div>`).join('')}<div class="rk-xlab">Impacto</div>`;
    $('#rk-map').innerHTML = h;
    const r = rk(rkSel), o = OBJ[r.o];
    $('#rk-det').innerHTML = `<span class="rk-n" style="--c:${MAGC[r.m]}">${r.n}</span><h4>${esc(r.t)}</h4>
      <div class="rk-tags"><span style="--c:${o.c}">${esc(on(r.o))}</span><span class="m" style="--c:${MAGC[r.m]}">Magnitud ${MAG[r.m].toLowerCase()}</span>${r.d ? `<span class="p">Priorizado</span>` : ''}</div>
      <p class="muted" style="font-size:13px;margin:6px 0">Probabilidad ${PROB[r.pr].toLowerCase()} · impacto ${IMP[r.im].toLowerCase()}${r.d ? ` · control ${r.d.c.toLowerCase()} · seguro: ${esc(r.d.s)}` : ''}</p>
      ${r.d ? `<p>${esc(r.d.x)}</p><ul>${r.d.k.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : `<p class="muted" style="font-size:14px">${r.m === 0 ? 'Uno de los dos riesgos de mayor magnitud. No quedó entre los priorizados: es una de las conversaciones del bloque.' : 'Permanece en la matriz corporativa para su seguimiento periódico.'}</p>`}
      <div class="acts-row"><button class="btn primary sm" id="rk-copy">Copiar con el prompt riesgo → hito</button><button class="btn line sm" id="rk-use">Usarlo en el constructor de hitos</button></div>`;
  };
  $('#rk-filt').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.p) { rkP = !rkP; b.classList.toggle('on', rkP); } else { rkF = +b.dataset.f; $$('#rk-filt [data-f]').forEach(x => x.classList.toggle('on', x === b)); } paintRk(); };
  $('#rk-map').onclick = e => { const b = e.target.closest('.rk-chip'); if (b) { rkSel = +b.dataset.n; paintRk(); } };
  const riskTxt = r => `${r.n} ${r.t}\nPilar: ${on(r.o)} · Magnitud: ${MAG[r.m].toLowerCase()} · Probabilidad: ${PROB[r.pr].toLowerCase()} · Impacto: ${IMP[r.im].toLowerCase()}${r.d ? `\nPriorizado por Presidencia · Control: ${r.d.c.toLowerCase()} · Seguro: ${r.d.s}\nDescripción: ${r.d.x}\nCausas: ${r.d.k.join('; ')}` : '\nNo priorizado por Presidencia.'}`;
  $('#rk-det').onclick = async e => {
    if (e.target.closest('#rk-copy')) { await copy(promptWith('riesgo-a-hito', { '[PEGA AQUÍ EL RIESGO]': riskTxt(rk(rkSel)) })); toast('Riesgo copiado dentro del prompt'); }
    if (e.target.closest('#rk-use')) { const r = rk(rkSel); $('#h-obj').value = r.o; $('#h-risk').value = r.n; paintMegaHint(); paintCheck(); location.hash = 'hito'; toast('Riesgo listo en el constructor de hitos'); }
  };
  const paintRkPil = () => {
    $('#rk-pil').innerHTML = DEF_OBJ.map((t, o) => { const rs = RISKS.filter(r => r.o === o).sort((a, b) => (!!b.d - !!a.d) || a.m - b.m), np = rs.filter(r => r.d).length;
      return `<div class="rp${np ? '' : ' none'}" style="--c:${OBJ[o].c}"><h4>${esc(on(o))}</h4><span class="rp-c">${np}/${rs.length} priorizados</span><ul>${rs.map(r => `<li class="${r.d ? 'prio' : ''}"><i style="--m:${MAGC[r.m]}" title="Magnitud ${MAG[r.m].toLowerCase()}"></i>${esc(r.t)}</li>`).join('')}</ul></div>`; }).join('');
    $('#rk-tbl').innerHTML = `<tr><th>N.º</th><th>Riesgo</th><th>Pilar</th><th>Magnitud</th><th>Control</th><th>Seguro</th></tr>` + PRIO.map(n => { const r = rk(n); return `<tr><td><b>${r.n}</b></td><td>${esc(r.t)}</td><td>${esc(on(r.o))}</td><td><i class="dot" style="--m:${MAGC[r.m]}"></i>${MAG[r.m]}</td><td class="${r.d.c === 'Débil' ? 'weak' : ''}">${r.d.c}</td><td>${esc(r.d.s)}</td></tr>`; }).join('');
  };

  /* ---------- 2A · Consolidador de rentabilidad ---------- */
  const rent = store.get('rent', { meta: '', corp: '', unit: '', v: [{ s: '', m: '' }, { s: '', m: '' }] });
  ['meta', 'corp', 'unit'].forEach(k => { $('#r-' + k).value = rent[k]; });
  const renderRentRows = () => {
    $('#r-rows').innerHTML = `<div class="vt-head"><span></span><span>Ventas 2027 proyectadas</span><span>Margen operacional esperado (%)</span><span>Utilidad operacional</span></div>` +
      rent.v.map((v, i) => `<div class="vt-row" data-i="${i}"><b class="vt-n" style="--c:${i ? '#469DE6' : '#00b894'}">${esc(vn(i))}</b><input type="number" step="any" data-f="s" value="${esc(v.s)}" aria-label="Ventas ${esc(vn(i))}" placeholder="Ej.: ${i ? 600 : 400}"><input type="number" step="0.1" data-f="m" value="${esc(v.m)}" aria-label="Margen ${esc(vn(i))}" placeholder="Ej.: ${i ? 4 : 6}"><span class="vt-oi" data-oi="${i}">—</span></div>`).join('');
  };
  const calcRent = () => {
    const S = rent.v.map(v => num(v.s)), M = rent.v.map(v => num(v.m)), corp = num(rent.corp) || 0, meta = num(rent.meta);
    const ok = S.every(x => x != null && x > 0) && M.every(x => x != null);
    const OI = rent.v.map((_, i) => S[i] != null && M[i] != null ? S[i] * M[i] / 100 : null);
    if (!ok) return { S, M, OI, corp, meta, ok };
    const ST = S[0] + S[1], OIT = OI[0] + OI[1] - corp, cons = OIT / ST * 100;
    const req = meta == null ? null : [0, 1].map(i => ((meta / 100) * ST + corp - OI[1 - i]) / S[i] * 100);
    return { S, M, OI, corp, meta, ok, ST, OIT, cons, req, mix: S.map(s => s / ST * 100) };
  };
  const drawRent = r => {
    const c = $('#r-chart'), x = c.getContext('2d'), W = c.width, H = c.height; x.clearRect(0, 0, W, H);
    const bars = [[vn(0), r.M[0], '#00b894'], [vn(1), r.M[1], '#469DE6'], ['Consolidado', r.ok ? r.cons : null, '#0F3B49']];
    const vals = bars.map(b => b[1]).concat([r.meta]).filter(v => v != null);
    const mx = Math.max(1, ...vals.map(Math.abs)) * 1.25, mn = Math.min(0, ...vals) * 1.25;
    const top = 26, bot = H - 40, y = v => bot - (v - mn) / (mx - mn) * (bot - top), y0 = y(0);
    x.font = '600 12px Montserrat, sans-serif'; x.textAlign = 'center';
    const bw = (W - 80) / 3;
    bars.forEach(([t, v, col], i) => {
      const cx = 60 + bw * i + bw / 2;
      if (v != null) { x.fillStyle = col; const yy = y(v); x.fillRect(cx - bw * .3, Math.min(yy, y0), bw * .6, Math.abs(y0 - yy)); x.fillStyle = '#0F3B49'; x.font = '800 15px Montserrat, sans-serif'; x.fillText(fmtP(v), cx, Math.min(yy, y0) - 8); }
      else { x.fillStyle = '#9fb3ba'; x.font = '600 12px Montserrat, sans-serif'; x.fillText('sin datos', cx, y0 - 10); }
      x.fillStyle = '#0F3B49'; x.font = '600 12px Montserrat, sans-serif'; x.fillText(t.length > 22 ? t.slice(0, 21) + '…' : t, cx, H - 16);
    });
    x.strokeStyle = '#c9d6db'; x.beginPath(); x.moveTo(40, y0); x.lineTo(W - 10, y0); x.stroke();
    if (r.meta != null) { const ym = y(r.meta); x.setLineDash([6, 5]); x.strokeStyle = '#d99a00'; x.lineWidth = 2; x.beginPath(); x.moveTo(40, ym); x.lineTo(W - 10, ym); x.stroke(); x.setLineDash([]); x.lineWidth = 1; x.fillStyle = '#9a6b00'; x.textAlign = 'left'; x.font = '700 12px Montserrat, sans-serif'; x.fillText('Meta ' + fmtP(r.meta), 44, ym - 6); }
  };
  const paintRent = () => {
    const r = calcRent(), u = rent.unit ? ' ' + rent.unit : '';
    r.OI.forEach((v, i) => { const el = $(`[data-oi="${i}"]`); if (el) el.textContent = v == null ? '—' : fmt(v, 2); });
    drawRent(r);
    if (!r.ok) { $('#r-sum').innerHTML = `<div class="rs-empty">Ingresa ventas y margen de las dos verticales para ver la consolidación.</div>`; $('#r-note').innerHTML = '<b>Cómo se consolida:</b> margen consolidado = (utilidad operacional de cada vertical − gastos corporativos no asignados) ÷ ventas totales. La vertical más grande pesa más.'; return r; }
    const gap = r.meta == null ? null : r.cons - r.meta;
    $('#r-sum').innerHTML = `<div><span>Ventas totales</span><b>${fmt(r.ST, 0)}${u}</b></div><div><span>Utilidad operacional consolidada</span><b>${fmt(r.OIT, 1)}${u}</b></div>
      <div><span>Margen consolidado</span><b class="${gap == null ? '' : gap >= 0 ? 'ok' : 'bad'}">${fmtP(r.cons)}</b></div>${gap == null ? '' : `<div><span>Frente a la meta</span><b class="${gap >= 0 ? 'ok' : 'bad'}">${gap >= 0 ? '+' : ''}${fmt(gap, 2)} pp</b></div>`}
      <div class="mixbar"><span style="flex:${r.mix[0]};background:#08705d">${fmt(r.mix[0], 0)} %</span><span style="flex:${r.mix[1]};background:#1D6CB0">${fmt(r.mix[1], 0)} %</span></div><small class="muted">Mezcla de ventas</small>`;
    $('#r-note').innerHTML = r.req ? `<b>Para llegar a la meta de ${fmtP(r.meta)}:</b> si ${esc(vn(1))} se queda en ${fmtP(r.M[1])}, ${esc(vn(0))} necesitaría <b>${fmtP(r.req[0])}</b>. Si ${esc(vn(0))} se queda en ${fmtP(r.M[0])}, ${esc(vn(1))} necesitaría <b>${fmtP(r.req[1])}</b>.${r.corp ? ` Incluye ${fmt(r.corp, 1)}${u} de gastos corporativos no asignados.` : ''}` : 'Escribe la meta corporativa para ver qué margen necesitaría cada vertical.';
    return r;
  };
  const rentTable = () => { const r = calcRent(), u = rent.unit || 'unidades'; return `Unidad: ${u}\n` + rent.v.map((v, i) => `${vn(i)}: ventas ${num(v.s) == null ? '—' : fmt(num(v.s), 2)} · margen operacional ${num(v.m) == null ? '—' : fmt(num(v.m), 2)} % · utilidad operacional ${r.OI[i] == null ? '—' : fmt(r.OI[i], 2)}`).join('\n') + `\nGastos corporativos no asignados: ${rent.corp || 0}` + (r.ok ? `\nMargen consolidado calculado: ${fmtP(r.cons)}` : ''); };
  $('#rent').addEventListener('input', e => {
    const t = e.target; if (t.dataset.f) rent.v[+t.closest('.vt-row').dataset.i][t.dataset.f] = t.value; else if (t.id && t.id.startsWith('r-')) rent[t.id.slice(2)] = t.value;
    store.set('rent', rent); paintRent(); paintCaja(); paintDoc();
  });
  $('#r-copy').onclick = async () => { await copy(promptWith('meta-rentabilidad', { '[X]': rent.meta || '[X]', '[PEGA AQUÍ LA TABLA DEL CONSOLIDADOR]': rentTable() })); toast('Consolidación copiada dentro del prompt'); };

  /* ---------- 2B · Ciclo de caja ---------- */
  const caja = store.get('caja', { v: [{}, {}] });
  const CC = [['dso', 'Días de cartera', '+'], ['dio', 'Días de inventario', '+'], ['dpo', 'Días de proveedores', '−']];
  const cyc = (v, s) => { const a = CC.map(([k]) => num(v[k + s])); return a.every(x => x != null) ? a[0] + a[1] - a[2] : null; };
  const renderCaja = () => {
    $('#c-grid').innerHTML = `<div class="cc-h"></div>${[0, 1].map(i => `<div class="cc-h" style="--c:${i ? '#469DE6' : '#00b894'}">${esc(vn(i))}<small>Actual · Meta</small></div>`).join('')}` +
      CC.map(([k, t, sg]) => `<div class="cc-r"><span class="sg">${sg}</span>${t}</div>${[0, 1].map(i => `<div class="cc-c">${['', '2'].map(s => `<input type="number" step="any" data-i="${i}" data-k="${k + s}" value="${esc(caja.v[i][k + s] ?? '')}" aria-label="${t} ${s ? 'meta' : 'actual'} ${esc(vn(i))}" placeholder="${s ? 'meta' : 'actual'}">`).join('')}</div>`).join('')}`).join('') +
      `<div class="cc-r tot">= Ciclo de conversión</div>${[0, 1].map(i => `<div class="cc-c tot" data-cy="${i}">—</div>`).join('')}`;
  };
  const paintCaja = () => {
    const S = rent.v.map(v => num(v.s));
    const A = [0, 1].map(i => cyc(caja.v[i], '')), B = [0, 1].map(i => cyc(caja.v[i], '2'));
    [0, 1].forEach(i => { const el = $(`[data-cy="${i}"]`); if (el) el.innerHTML = `${A[i] == null ? '—' : fmt(A[i], 0) + ' d'} <span>→</span> ${B[i] == null ? '—' : fmt(B[i], 0) + ' d'}`; });
    const w = S.every(x => x != null && x > 0) ? S : [1, 1];
    const wa = (arr) => arr.every(x => x != null) ? (arr[0] * w[0] + arr[1] * w[1]) / (w[0] + w[1]) : null;
    const ca = wa(A), cb = wa(B);
    let h = `<div><span>Ciclo consolidado actual</span><b>${ca == null ? '—' : fmt(ca, 0) + ' días'}</b></div><div><span>Ciclo consolidado meta</span><b>${cb == null ? '—' : fmt(cb, 0) + ' días'}</b></div>`;
    if (ca != null && cb != null) {
      const d = ca - cb; h += `<div><span>Días liberados</span><b class="${d >= 0 ? 'ok' : 'bad'}">${fmt(d, 0)}</b></div>`;
      if (S.every(x => x != null && x > 0)) { const cash = [0, 1].reduce((a, i) => a + (S[i] / 365) * (A[i] - B[i]), 0); h += `<div><span>Caja liberada aprox.</span><b class="ok">${fmt(cash, 1)}${rent.unit ? ' ' + esc(rent.unit) : ''}</b></div>`; }
    }
    $('#c-out').innerHTML = h + `<small class="muted" style="grid-column:1/-1">${S.every(x => x != null && x > 0) ? 'Consolidado ponderado por ventas. La caja liberada es una aproximación (ventas diarias × días); inventario y proveedores se calculan mejor sobre el costo de ventas.' : 'Sin ventas en el consolidador, el consolidado es un promedio simple.'}</small>`;
    return { A, B, ca, cb };
  };
  $('#caja').addEventListener('input', e => { const t = e.target; if (t.dataset.k) { caja.v[+t.dataset.i][t.dataset.k] = t.value; store.set('caja', caja); paintCaja(); paintDoc(); } });
  const cajaTxt = () => { const c = paintCaja(); return [0, 1].map(i => `${vn(i)}: ` + CC.map(([k, t]) => `${t.toLowerCase()} ${caja.v[i][k] || '—'} (meta ${caja.v[i][k + '2'] || '—'})`).join(' · ') + ` · ciclo ${c.A[i] == null ? '—' : fmt(c.A[i], 0)} → ${c.B[i] == null ? '—' : fmt(c.B[i], 0)} días`).join('\n'); };
  $('#c-copy').onclick = async () => { await copy(promptWith('palancas-caja', { '[PEGA AQUÍ LOS DÍAS POR VERTICAL]': cajaTxt() })); toast('Ciclo de caja copiado dentro del prompt'); };

  /* ---------- 2C · Constructor de hitos ---------- */
  const hitos = store.get('hitos', []);
  const ACT = /\b(avanzar|trabajar|impulsar|apoyar|fortalecer|promover|gestionar|mejorar|continuar|iniciar|explorar|buscar|procurar|intentar|revisar)\b/i;
  const fillSelects = () => {
    const keep = [$('#h-obj').value, $('#h-vert').value];
    $('#h-obj').innerHTML = [1, 2, 3, 4, 0].map(i => `<option value="${i}">${esc(on(i))}</option>`).join('');
    const kr = $('#h-risk').value; $('#h-risk').innerHTML = `<option value="">Ninguno o por definir</option>` + DEF_OBJ.map((t, o) => `<optgroup label="${esc(on(o))}">${RISKS.filter(r => r.o === o).map(r => `<option value="${r.n}">${r.n} · ${esc(r.t)}${r.d ? ' (priorizado)' : ''}</option>`).join('')}</optgroup>`).join(''); if (kr) $('#h-risk').value = kr;
    $('#h-vert').innerHTML = [`Ambas verticales`, vn(0), vn(1)].map(t => `<option>${esc(t)}</option>`).join('');
    if (keep[0]) $('#h-obj').value = keep[0];
  };
  const hData = () => ({ o: +$('#h-obj').value, v: $('#h-vert').value, d: $('#h-date').value.trim(), t: $('#h-txt').value.trim(), e: $('#h-ev').value.trim(), w: $('#h-own').value.trim(), n: $('#h-num').value.trim(), r: +$('#h-risk').value || 0 });
  const paintMegaHint = () => { const o = +$('#h-obj').value, t = (esc_[o + '-2027'] || '').trim(); $('#h-mega').innerHTML = t ? `<span>${I('corner-down-right')}Hito 2027 de la escalera (bloque 3): <b>${esc(t)}</b></span><button class="btn line sm" id="h-use">Usar este texto</button>` : `<span class="muted">${I('info')}Cuando la escalera del bloque 3 tenga el hito 2027 de este pilar, aparecerá aquí.</span>`; };
  $('#h-mega').onclick = e => { if (e.target.closest('#h-use')) { $('#h-txt').value = (esc_[$('#h-obj').value + '-2027'] || '').trim(); paintCheck(); } };
  $('#h-obj').addEventListener('change', paintMegaHint);
  const hCheck = h => [
    ['Describe un resultado, no una actividad', !!h.t && !ACT.test(h.t.split(/\s+/).slice(0, 3).join(' '))],
    ['Es concreto (6 palabras o más)', h.t.split(/\s+/).filter(Boolean).length >= 6],
    ['Tiene fecha', !!h.d],
    ['Tiene evidencia verificable', !!h.e],
    ['Tiene un dueño único', !!h.w && !/(,|\by\b|todos|todas|equipo directivo)/i.test(h.w)]
  ];
  const paintCheck = () => { const c = hCheck(hData()); const n = c.filter(x => x[1]).length; $('#h-chk').innerHTML = `<div class="hscore" style="--p:${n / 5}"><b>${n}/5</b></div>` + c.map(([t, ok]) => `<span class="${ok ? 'ok' : ''}">${I(ok ? 'circle-check' : 'circle')}${t}</span>`).join(''); };
  const paintHitos = () => {
    $('#h-list').innerHTML = hitos.length ? hitos.map((h, i) => { const n = hCheck(h).filter(x => x[1]).length; return `<div class="hi" style="--c:${OBJ[h.o].c}"><span class="hi-o">${esc(on(h.o))} · ${esc(h.v)}</span><b>${esc(h.t)}</b><small>${esc(h.d || 'sin fecha')} · Evidencia: ${esc(h.e || '—')} · Dueño: ${esc(h.w || '—')}${h.n ? ' · ' + esc(h.n) : ''}${h.r ? ' · Reduce el riesgo ' + h.r + ' ' + esc(rk(h.r).t) : ''}</small><span class="hi-s ${n === 5 ? 'ok' : ''}">${n}/5</span><button data-i="${i}" aria-label="Quitar hito">${I('x')}</button></div>`; }).join('') : '<p class="muted" style="margin:8px 0 0">Aún no hay hitos. Escriban uno y agréguenlo.</p>';
  };
  $('#hito').addEventListener('input', paintCheck); $('#hito').addEventListener('change', paintCheck);
  $('#h-add').onclick = () => { const h = hData(); if (!h.t) { toast('Escribe el hito'); return; } hitos.push(h); store.set('hitos', hitos); ['#h-txt', '#h-ev', '#h-num', '#h-date', '#h-own', '#h-risk'].forEach(s => $(s).value = ''); paintCheck(); paintHitos(); paintDoc(); toast('Hito agregado'); };
  $('#h-list').onclick = e => { const b = e.target.closest('button'); if (b) { hitos.splice(+b.dataset.i, 1); store.set('hitos', hitos); paintHitos(); paintDoc(); } };
  const hitosTxt = () => hitos.map(h => `- [${on(h.o)} · ${h.v}] ${h.t} · Fecha: ${h.d || '—'} · Evidencia: ${h.e || '—'} · Dueño: ${h.w || '—'}${h.n ? ' · Número de apoyo: ' + h.n : ''}${h.r ? ' · Riesgo que reduce: ' + h.r + ' ' + rk(h.r).t : ''}`).join('\n');
  $('#h-copy').onclick = async () => { if (!hitos.length) { toast('Agrega al menos un hito'); return; } await copy(promptWith('prueba-hito', { '[PEGA AQUÍ LOS HITOS]': hitosTxt() })); toast('Hitos copiados con la prueba de calidad'); };

  /* ---------- 3 · Constructor de ruta ---------- */
  const SHAPES = [
    ['lineal', 'Lineal', u => u, 'Igual avance cada año. Úsala solo si nada cambia en el ritmo del negocio.'],
    ['s', 'Curva S', u => { const f = z => 1 / (1 + Math.exp(-9 * (z - .5))); return (f(u) - f(0)) / (f(1) - f(0)); }, 'Arranque lento, aceleración y estabilización. Típica de frentes nuevos que maduran.'],
    ['j', 'Curva J', u => u * u - .6 * u * (1 - u), 'Primero baja (inversión, curva de aprendizaje) y luego acelera. Típica de sistemas y tecnología.'],
    ['esc', 'Escalones', u => u <= .3 ? .1 : u <= .8 ? .6 : 1, 'Saltos cuando se cumple un hito (un sistema en marcha, una planta, un canal nuevo).'],
    ['dec', 'Rendimientos decrecientes', u => 1 - Math.pow(1 - u, 2.5), 'Mucho avance al inicio con las palancas fáciles; después cuesta más cada punto.']
  ];
  window.DI_SHAPES = SHAPES;
  const FACT = ['Maduración de los frentes estratégicos', 'Inversiones previstas y su retorno', 'Curva de adopción de sistemas', 'Capacidad del equipo y del talento', 'Ciclo de mercado de cada vertical', 'Dependencias entre objetivos', 'Renuncias que liberan recursos', 'Estacionalidad y ciclo de caja'];
  const ruta = store.get('ruta', { ind: '', h: '2030', base: '', m27: '', fin: '', shape: 's', fac: FACT.slice(0, 4) });
  const rutas = store.get('rutas', []);
  ['ind', 'h', 'base', 'm27', 'fin'].forEach(k => { $('#u-' + ({ m27: '27' }[k] || k)).value = ruta[k]; });
  $('#u-shape').innerHTML = SHAPES.map(([k, t]) => `<button data-s="${k}" class="${ruta.shape === k ? 'on' : ''}">${t}</button>`).join('');
  $('#u-fac').innerHTML = FACT.map(t => `<label class="ck"><input type="checkbox" value="${esc(t)}" ${ruta.fac.includes(t) ? 'checked' : ''}> ${esc(t)}</label>`).join('');
  const rutaVals = (r = ruta) => {
    const H = +r.h, b = num(r.base), f = num(r.fin); if (b == null || f == null) return null;
    const sh = SHAPES.find(s => s[0] === r.shape) || SHAPES[0]; const n = H - 2026;
    const out = []; for (let y = 2026; y <= H; y++) out.push([y, b + (f - b) * sh[2]((y - 2026) / n)]);
    return out;
  };
  const drawRuta = () => {
    const c = $('#u-chart'), x = c.getContext('2d'), W = c.width, H = c.height; x.clearRect(0, 0, W, H);
    const v = rutaVals();
    if (!v) { x.fillStyle = '#6b8790'; x.font = '600 14px Montserrat, sans-serif'; x.textAlign = 'center'; x.fillText('Escribe la línea base 2026 y la MEGA', W / 2, H / 2); $('#u-tbl').innerHTML = ''; $('#u-note').innerHTML = 'La ruta parte de la línea base 2026 y llega a la MEGA. El valor de 2027 que resulta se compara con la meta 2027 que están considerando.'; return; }
    const lin = rutaVals({ ...ruta, shape: 'lineal' });
    const all = v.concat(lin).map(p => p[1]); let mn = Math.min(...all), mx = Math.max(...all); const pad = (mx - mn || 1) * .18; mn -= pad; mx += pad;
    const L = 54, R = W - 20, T = 20, B = H - 34, X0 = v[0][0], X1 = v[v.length - 1][0];
    const px = yr => L + (yr - X0) / (X1 - X0) * (R - L), py = val => B - (val - mn) / (mx - mn) * (B - T);
    x.strokeStyle = '#e3ebee'; x.fillStyle = '#6b8790'; x.font = '600 11px Montserrat, sans-serif'; x.textAlign = 'right';
    for (let k = 0; k <= 4; k++) { const val = mn + (mx - mn) * k / 4, yy = py(val); x.beginPath(); x.moveTo(L, yy); x.lineTo(R, yy); x.stroke(); x.fillText(fmt(val, 1), L - 8, yy + 4); }
    x.textAlign = 'center'; v.forEach(([yr]) => x.fillText(yr, px(yr), H - 12));
    x.setLineDash([5, 5]); x.strokeStyle = '#9fb3ba'; x.lineWidth = 1.5; x.beginPath(); lin.forEach(([yr, val], i) => i ? x.lineTo(px(yr), py(val)) : x.moveTo(px(yr), py(val))); x.stroke(); x.setLineDash([]);
    x.strokeStyle = '#1D6CB0'; x.lineWidth = 3; x.beginPath(); v.forEach(([yr, val], i) => i ? x.lineTo(px(yr), py(val)) : x.moveTo(px(yr), py(val))); x.stroke(); x.lineWidth = 1;
    const m27 = num(ruta.m27); if (m27 != null) { x.beginPath(); x.arc(px(2027), py(m27), 7, 0, 7); x.strokeStyle = '#c8102e'; x.lineWidth = 2.5; x.stroke(); x.lineWidth = 1; }
    v.forEach(([yr, val]) => { x.beginPath(); x.arc(px(yr), py(val), yr === 2027 || yr === X1 ? 6 : 4.5, 0, 7); x.fillStyle = yr === 2026 ? '#9fb3ba' : yr === 2027 || yr === X1 ? '#d99a00' : '#1D6CB0'; x.fill(); });
    x.fillStyle = '#0F3B49'; x.textAlign = 'left'; x.font = '600 11px Montserrat, sans-serif'; x.fillText('— — lineal (referencia)', L + 6, T + 6);
    const v27 = v.find(p => p[0] === 2027)[1];
    $('#u-note').innerHTML = `Con la forma <b>${esc(SHAPES.find(s => s[0] === ruta.shape)[1])}</b>, llegar a la MEGA de <b>${fmt(num(ruta.fin), 2)}</b> en ${ruta.h} pide <b>${fmt(v27, 2)}</b> a finales de 2027.` + (m27 == null ? ' Escriban la meta 2027 que están considerando para compararla.' : Math.abs(m27 - v27) < 1e-9 ? ' Coincide con la meta 2027 que están considerando.' : ` La meta 2027 que están considerando (${fmt(m27, 2)}, círculo rojo en la gráfica) queda <b>${m27 > v27 ? 'por encima' : 'por debajo'}</b> de lo que pide la ruta: ${m27 > v27 ? 'la ruta llega con holgura o la forma elegida es prudente.' : 'o se sube la meta 2027, o se elige una forma que acelere después, o se revisa la MEGA.'}`);
    $('#u-tbl').innerHTML = `<table><tr><th>Año</th><th>Valor</th><th>Cambio</th></tr>${v.map(([yr, val], i) => `<tr class="${yr === 2027 || yr === X1 ? 'k' : ''}"><td>${yr}</td><td>${fmt(val, 2)}</td><td>${i ? (val - v[i - 1][1] >= 0 ? '+' : '') + fmt(val - v[i - 1][1], 2) : ''}</td></tr>`).join('')}</table>`;
  };
  const saveRuta = () => { store.set('ruta', ruta); drawRuta(); renderEsc(); paintDoc(); };
  $('#ruta').addEventListener('input', e => { const t = e.target; const m = { 'u-ind': 'ind', 'u-h': 'h', 'u-base': 'base', 'u-27': 'm27', 'u-fin': 'fin' }[t.id]; if (m) { ruta[m] = t.value; saveRuta(); } if (t.type === 'checkbox') { ruta.fac = $$('#u-fac input:checked').map(i => i.value); saveRuta(); } });
  $('#u-h').onchange = () => { ruta.h = $('#u-h').value; saveRuta(); };
  $('#u-shape').onclick = e => { const b = e.target.closest('button'); if (!b) return; ruta.shape = b.dataset.s; $$('#u-shape button').forEach(x => x.classList.toggle('on', x === b)); saveRuta(); };
  const rutaTxt = r => (rutaVals(r) || []).map(([y, v]) => `${y}: ${fmt(v, 2)}`).join('\n') + (num(r.m27) != null ? `\nMeta 2027 que estamos considerando: ${fmt(num(r.m27), 2)}` : '');
  $('#u-copy').onclick = async () => { if (!rutaVals()) { toast('Escribe la línea base 2026 y la MEGA'); return; } const sh = SHAPES.find(s => s[0] === ruta.shape); await copy(promptWith('ruta-no-lineal', { '[INDICADOR]': ruta.ind || '[INDICADOR]', '[PEGA AQUÍ LA RUTA]': `Forma elegida: ${sh[1]}\n` + rutaTxt(ruta), '[PEGA AQUÍ LOS FACTORES]': ruta.fac.map(f => '- ' + f).join('\n') || '- [factores]' })); toast('Ruta copiada dentro del prompt'); };
  const paintSaved = () => { $('#u-saved').innerHTML = rutas.map((r, i) => `<li><span><b>${esc(r.ind || 'Indicador sin nombre')}</b> · ${esc(SHAPES.find(s => s[0] === r.shape)[1])} · ${esc((rutaVals(r) || []).map(([y, v]) => y + ': ' + fmt(v, 2)).join(' · '))}</span><button data-i="${i}" title="Quitar" aria-label="Quitar">${I('x')}</button></li>`).join(''); };
  $('#u-save').onclick = () => { if (!rutaVals()) { toast('Escribe la línea base 2026 y la MEGA'); return; } rutas.push({ ...ruta, fac: ruta.fac.slice() }); store.set('rutas', rutas); paintSaved(); paintDoc(); toast('Ruta guardada en el documento'); };
  $('#u-saved').onclick = e => { const b = e.target.closest('button'); if (b) { rutas.splice(+b.dataset.i, 1); store.set('rutas', rutas); paintSaved(); paintDoc(); } };

  /* ---------- 3 · Escalera de hitos ---------- */
  const esc_ = store.get('esc', {});
  const years = () => { const out = []; for (let y = 2027; y <= +ruta.h; y++) out.push(y); return out; };
  const backYears = () => years().slice(0, -1).reverse(); // del año anterior a la MEGA hasta 2027
  const PIL = [0, 1, 2, 3, 4];
  const renderEsc = () => {
    const ys = backYears();
    $('#e-grid').style.setProperty('--n', ys.length + 1);
    $('#e-grid').innerHTML = `<div></div><div class="pg-h mega">MEGA ${ruta.h}</div>${ys.map((y, i) => `<div class="pg-h">${i ? '← ' : '← '}${y}</div>`).join('')}` + PIL.map(o => { const np = RISKS.filter(r => r.o === o && r.d).length; return `<div class="pg-r" style="--c:${OBJ[o].c}">${esc(on(o))}<small>${np ? np + ' riesgo' + (np > 1 ? 's' : '') + ' priorizado' + (np > 1 ? 's' : '') : 'sin riesgos priorizados'}</small></div><textarea class="mega" data-k="${o}-mega" rows="3" aria-label="MEGA ${ruta.h} · ${esc(on(o))}" placeholder="MEGA ${ruta.h}: en una frase">${esc(esc_[o + '-mega'] || '')}</textarea>${ys.map(y => `<textarea data-k="${o}-${y}" rows="3" aria-label="${esc(on(o))}, ${y}" placeholder="¿Qué debe ser verdad a finales de ${y}?">${esc(esc_[o + '-' + y] || '')}</textarea>`).join('')}`; }).join('');
    const kp = $('#e-pil').value; $('#e-pil').innerHTML = PIL.map(o => `<option value="${o}">${esc(on(o))}</option>`).join(''); if (kp) $('#e-pil').value = kp;
  };
  const escPilTxt = o => [`MEGA ${ruta.h}: ${(esc_[o + '-mega'] || '').trim() || '[POR DEFINIR]'}`].concat(backYears().map(y => `${y}: ${(esc_[o + '-' + y] || '').trim() || '[VACÍO]'}`)).join('\n');
  $('#e-copy').onclick = async () => { const o = +$('#e-pil').value; await copy(promptWith('backcasting-mega', { '[PILAR]': on(o), '[2030 o 2031]': ruta.h, '[PEGA AQUÍ LA MEGA]': (esc_[o + '-mega'] || '').trim() || '[PEGA AQUÍ LA MEGA]' })); toast('Pilar copiado dentro del prompt'); };
  $('#e-copy2').onclick = async () => { const o = +$('#e-pil').value; await copy(promptWith('escalera-hitos', { '[PILAR]': on(o), '[PEGA AQUÍ LA ESCALERA]': escPilTxt(o) })); toast('Escalera copiada dentro del prompt'); };
  $('#e-grid').addEventListener('input', e => { if (e.target.dataset.k) { esc_[e.target.dataset.k] = e.target.value; store.set('esc', esc_); paintDoc(); paintMegaHint(); } });

  /* ---------- 4 · Matriz de contribución ---------- */
  const KEX = { areas: ['Gerencia general', 'Comercial', 'Operaciones', 'Compras y abastecimiento', 'Logística', 'Finanzas', 'Talento humano', 'Tecnología'], m: { 'Gerencia general': ['D', '', '', '', 'D'], 'Comercial': ['C', 'C', '', '', ''], 'Operaciones': ['C', 'C', 'C', '', ''], 'Compras y abastecimiento': ['C', 'C', '', '', ''], 'Logística': ['C', '', 'C', '', ''], 'Finanzas': ['C', 'D', 'C', '', ''], 'Talento humano': ['', '', '', 'D', 'C'], 'Tecnología': ['', '', 'D', '', ''] } };
  let casc = store.get('casc', JSON.parse(JSON.stringify(KEX)));
  const cycleV = v => v === '' ? 'C' : v === 'C' ? 'D' : '';
  const paintCasc = () => {
    $('#k-tbl').innerHTML = `<tr><th>Área o proceso</th>${[0, 1, 2, 3, 4].map(i => `<th>${esc(on(i))}</th>`).join('')}<th></th></tr>` +
      casc.areas.map((a, r) => { const row = casc.m[a] || ['', '', '', '', '']; const none = row.every(x => !x); return `<tr class="${none ? 'warn' : ''}"><td><b>${esc(a)}</b>${none ? '<small>No aporta a ningún objetivo</small>' : ''}</td>${row.map((v, c) => `<td><button class="kc ${v}" data-r="${r}" data-c="${c}" aria-label="${esc(a)} · ${esc(on(c))}: ${v === 'D' ? 'dueño' : v === 'C' ? 'contribuye' : 'sin marcar'}">${v || '·'}</button></td>`).join('')}<td><button class="kx" data-del="${r}" aria-label="Quitar ${esc(a)}">${I('x')}</button></td></tr>`; }).join('');
    const st = [0, 1, 2, 3, 4].map(c => { const col = casc.areas.map(a => (casc.m[a] || [])[c]); return { d: col.filter(v => v === 'D').length, cn: col.filter(v => v === 'C').length }; });
    $('#k-sum').innerHTML = st.map((s, c) => { const ok = s.d === 1 && s.cn >= 1; const msg = s.d === 0 ? 'Sin dueño' : s.d > 1 ? `${s.d} dueños: dejen uno` : s.cn === 0 ? 'Nadie contribuye' : 'Listo'; return `<div class="ks ${ok ? 'ok' : 'bad'}" style="--c:${OBJ[c].c}"><b>${esc(on(c))}</b><span>${s.d} dueño · ${s.cn} contribuyen</span><em>${I(ok ? 'circle-check' : 'triangle-alert')}${msg}</em></div>`; }).join('');
  };
  $('#k-tbl').onclick = e => {
    const b = e.target.closest('.kc'); if (b) { const a = casc.areas[+b.dataset.r]; casc.m[a] = casc.m[a] || ['', '', '', '', '']; casc.m[a][+b.dataset.c] = cycleV(casc.m[a][+b.dataset.c]); store.set('casc', casc); paintCasc(); paintDoc(); return; }
    const d = e.target.closest('[data-del]'); if (d) { const a = casc.areas.splice(+d.dataset.del, 1)[0]; delete casc.m[a]; store.set('casc', casc); paintCasc(); paintDoc(); }
  };
  $('#k-add').onclick = () => { const n = $('#k-name').value.trim(); if (!n) { toast('Escribe el nombre del área'); return; } if (casc.areas.includes(n)) { toast('Esa área ya está'); return; } casc.areas.push(n); casc.m[n] = ['', '', '', '', '']; $('#k-name').value = ''; store.set('casc', casc); paintCasc(); paintDoc(); };
  $('#k-name').onkeydown = e => { if (e.key === 'Enter') $('#k-add').click(); };
  $('#k-reset').onclick = () => { casc = JSON.parse(JSON.stringify(KEX)); store.set('casc', casc); paintCasc(); paintDoc(); toast('Ejemplo restaurado'); };
  const cascTxt = () => `Área | ${[0, 1, 2, 3, 4].map(on).join(' | ')}\n` + casc.areas.map(a => `${a} | ${(casc.m[a] || []).map(v => v || '-').join(' | ')}`).join('\n');
  $('#k-copy').onclick = async () => { await copy(promptWith('prueba-suficiencia', { '[PEGA AQUÍ LA MATRIZ]': cascTxt(), '[PEGA AQUÍ LAS METAS]': metasTxt() })); toast('Matriz copiada con la prueba de suficiencia'); };

  /* ---------- 5 · Documento de metas ---------- */
  const cm = store.get('cm', [{ a: '', r: '', f: '' }, { a: '', r: '', f: '' }, { a: '', r: '', f: '' }]);
  const renderCm = () => { $('#cm-grid').innerHTML = `<div class="cm-h">Compromiso</div><div class="cm-h">Responsable</div><div class="cm-h">Fecha</div><div></div>` + cm.map((c, i) => `<input data-i="${i}" data-f="a" value="${esc(c.a)}" aria-label="Compromiso ${i + 1}" placeholder="${i === 0 ? 'Ej.: Cerrar la línea base de caja por vertical' : 'Compromiso'}"><input data-i="${i}" data-f="r" value="${esc(c.r)}" aria-label="Responsable ${i + 1}" placeholder="Responsable"><input data-i="${i}" data-f="f" value="${esc(c.f)}" aria-label="Fecha ${i + 1}" placeholder="Fecha"><button data-x="${i}" aria-label="Quitar compromiso">${I('x')}</button>`).join(''); };
  $('#cm-grid').addEventListener('input', e => { const t = e.target; if (t.dataset.f) { cm[+t.dataset.i][t.dataset.f] = t.value; store.set('cm', cm); paintDoc(); } });
  $('#cm-grid').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { cm.splice(+b.dataset.x, 1); store.set('cm', cm); renderCm(); paintDoc(); } };
  $('#cm-add').onclick = () => { cm.push({ a: '', r: '', f: '' }); store.set('cm', cm); renderCm(); };
  const metasTxt = () => {
    const r = calcRent(), c = paintCaja();
    const hz = h => `${h.t} (${h.d || 'sin fecha'}; evidencia: ${h.e || '—'}; dueño: ${h.w || '—'}${h.n ? '; ' + h.n : ''}${h.r ? '; reduce el riesgo ' + h.r + ' ' + rk(h.r).t : ''})`;
    const L = [`1. ${on(0)}: utilidad operacional sobre ventas · meta ${rent.meta ? rent.meta + ' %' : '3 % (dato global, POR AFINAR)'}${r.ok ? ` · consolidado con los supuestos actuales: ${fmtP(r.cons)} (${vn(0)} ${fmtP(r.M[0])}, ${vn(1)} ${fmtP(r.M[1])})` : ''}`,
      `   Caja (riesgo de liquidez): conversión de caja operativa (flujo de caja operativo ÷ EBITDA) como indicador principal, POR CONFIRMAR · ciclo de conversión de efectivo consolidado ${c.ca == null ? '—' : fmt(c.ca, 0) + ' días'} → meta ${c.cb == null ? '—' : fmt(c.cb, 0) + ' días'}`];
    hitos.filter(h => h.o === 0).forEach(h => L.push('   Hito: ' + hz(h)));
    [1, 2, 3, 4].forEach(o => { const hs = hitos.filter(h => h.o === o), fromEsc = (esc_[o + '-2027'] || '').trim(); L.push(`${o + 1}. ${on(o)}: ` + (hs.length ? hs.map(hz).join(' / ') : fromEsc ? fromEsc + ' (de la escalera; POR PROBAR con el constructor de hitos)' : 'POR DEFINIR')); });
    return L.join('\n');
  };

  /* ---------- 5 · OKR de mi gerencia ---------- */
  const okr = store.get('okr', { g: '', objs: [] });
  const saveOkr = () => { store.set('okr', okr); paintDoc(); };
  const riskOpts = (first = 'Ninguno o por definir') => `<option value="">${first}</option>` + DEF_OBJ.map((t, o) => `<optgroup label="${esc(on(o))}">${RISKS.filter(r => r.o === o).map(r => `<option value="${r.n}">${r.n} · ${esc(r.t)}${r.d ? ' (priorizado)' : ''}</option>`).join('')}</optgroup>`).join('');
  const hitoOpts = o => {
    const hs = hitos.filter(h => h.o === o).map(h => h.t), e = (esc_[o + '-2027'] || '').trim(), m = (esc_[o + '-mega'] || '').trim();
    const L = [...new Set(hs.concat(e && !hs.includes(e) ? [e] : []))].map(t => [t, t]);
    if (m) L.push(['MEGA: ' + m, 'Aporta a la MEGA: ' + m]);
    return `<option value="">${L.length ? 'Elige un hito' : 'Aún no hay hitos de este pilar'}</option>` + L.map(([v, t]) => `<option value="${esc(v)}">${esc(t.length > 90 ? t.slice(0, 88) + '…' : t)}</option>`).join('');
  };
  const paintOkrForm = () => {
    const kp = $('#o-pil').value; $('#o-pil').innerHTML = [0, 1, 2, 3, 4].map(i => `<option value="${i}">${esc(on(i))}</option>`).join(''); if (kp !== '') $('#o-pil').value = kp;
    const kh = $('#o-hito').value; $('#o-hito').innerHTML = hitoOpts(+$('#o-pil').value); if (kh) $('#o-hito').value = kh;
    const kr = $('#o-risk').value; $('#o-risk').innerHTML = riskOpts(); if (kr) $('#o-risk').value = kr;
    $('#o-ger').value = okr.g;
  };
  $('#o-pil').addEventListener('change', () => { $('#o-hito').innerHTML = hitoOpts(+$('#o-pil').value); });
  $('#o-hito').addEventListener('focus', () => { const k = $('#o-hito').value; $('#o-hito').innerHTML = hitoOpts(+$('#o-pil').value); $('#o-hito').value = k; });
  $('#o-ger').addEventListener('input', () => { okr.g = $('#o-ger').value; store.set('okr', okr); paintOkrChk(); });
  $('#o-ger').addEventListener('change', saveOkr);
  const KR_EMPTY = { t: '', b: '', m: '', k: 'Comprometido', w: '', f: '' };
  const okrChecks = () => {
    const o = okr.objs, krs = o.flatMap(x => x.krs);
    return [
      ['Gerencia escrita', !!okr.g.trim()],
      ['Entre 1 y 3 objetivos', o.length >= 1 && o.length <= 3],
      ['2 a 4 resultados clave por objetivo', o.length > 0 && o.every(x => x.krs.length >= 2 && x.krs.length <= 4)],
      ['Línea base, meta y dueño en cada resultado clave', krs.length > 0 && krs.every(k => k.b.trim() && k.m.trim() && k.w.trim())],
      ['Cada objetivo aporta a un hito o reduce un riesgo', o.length > 0 && o.every(x => x.h || x.r)],
      ['Al menos un resultado clave comprometido', krs.some(k => k.k === 'Comprometido')]
    ];
  };
  const paintOkrChk = () => { const c = okrChecks(), n = c.filter(x => x[1]).length; $('#o-chk').innerHTML = `<div class="hscore" style="--p:${n / c.length}"><b>${n}/${c.length}</b></div>` + c.map(([t, ok]) => `<span class="${ok ? 'ok' : ''}">${I(ok ? 'circle-check' : 'circle')}${t}</span>`).join(''); };
  const paintOkr = () => {
    paintOkrForm();
    $('#o-list').innerHTML = okr.objs.length ? okr.objs.map((x, i) => `<div class="o-obj" style="--c:${OBJ[x.p].c}" data-i="${i}">
      <div class="o-obj-h"><span class="hi-o">Objetivo ${i + 1} · ${esc(on(x.p))}</span><b>${esc(x.t)}</b>
      <small>${x.h ? 'Hito: ' + esc(x.h) : 'Sin hito asociado'}${x.r ? ' · Reduce el riesgo ' + x.r + ' ' + esc(rk(x.r).t) : ''}</small>
      <button class="o-del" data-del="${i}" aria-label="Quitar objetivo">${I('x')}</button></div>
      ${x.krs.length ? `<div class="tblwrap"><table class="tbl o-kr"><tr><th>Resultado clave</th><th>Línea base</th><th>Meta 2027</th><th>Tipo</th><th>Dueño</th><th>Fecha</th><th></th></tr>${x.krs.map((k, j) => `<tr><td>${esc(k.t)}</td><td>${esc(k.b || '—')}</td><td>${esc(k.m || '—')}</td><td>${esc(k.k)}</td><td>${esc(k.w || '—')}</td><td>${esc(k.f || '—')}</td><td><button class="o-kdel" data-kdel="${i}-${j}" aria-label="Quitar resultado clave">${I('x')}</button></td></tr>`).join('')}</table></div>` : '<p class="muted o-empty">Agrega de 2 a 4 resultados clave.</p>'}
      ${x.krs.length < 4 ? `<div class="kr-form">
        <label>Resultado clave<input type="text" data-k="t" placeholder="Ej.: Reducir los días de cartera"></label>
        <label>Línea base<input type="text" data-k="b" placeholder="Ej.: 62 días"></label>
        <label>Meta 2027<input type="text" data-k="m" placeholder="Ej.: 50 días"></label>
        <label>Tipo<select data-k="k"><option>Comprometido</option><option>Aspiracional</option></select></label>
        <label>Dueño<input type="text" data-k="w" placeholder="Un responsable"></label>
        <label>Fecha<input type="text" data-k="f" placeholder="Ej.: dic. 2027"></label>
        <button class="btn primary sm" data-kadd="${i}">Agregar</button></div>` : ''}
    </div>`).join('') : '<p class="muted" style="margin:12px 0 0">Aún no hay objetivos. Escribe el primero arriba.</p>';
    paintOkrChk();
  };
  $('#o-add').onclick = () => {
    const t = $('#o-txt').value.trim(); if (!t) { toast('Escribe el objetivo'); return; }
    if (okr.objs.length >= 3) { toast('Máximo 3 objetivos por gerencia'); return; }
    let h = $('#o-hito').value; if (h.startsWith('MEGA: ')) h = 'Aporta a la MEGA: ' + h.slice(6);
    okr.objs.push({ p: +$('#o-pil').value, t, h, r: +$('#o-risk').value || 0, krs: [] });
    $('#o-txt').value = ''; $('#o-risk').value = ''; saveOkr(); paintOkr(); toast('Objetivo agregado. Ahora sus resultados clave.');
    const last = $('#o-list').querySelector(`.o-obj[data-i="${okr.objs.length - 1}"] [data-k="t"]`); if (last) last.focus();
  };
  $('#o-list').addEventListener('click', e => {
    const d = e.target.closest('[data-del]'), kd = e.target.closest('[data-kdel]'), ka = e.target.closest('[data-kadd]');
    if (d) { if (okr.objs[+d.dataset.del].krs.length && !confirm('¿Quitar este objetivo y sus resultados clave?')) return; okr.objs.splice(+d.dataset.del, 1); saveOkr(); paintOkr(); }
    else if (kd) { const [i, j] = kd.dataset.kdel.split('-').map(Number); okr.objs[i].krs.splice(j, 1); saveOkr(); paintOkr(); }
    else if (ka) {
      const i = +ka.dataset.kadd, f = ka.closest('.kr-form'), k = { ...KR_EMPTY };
      f.querySelectorAll('[data-k]').forEach(el => { k[el.dataset.k] = el.value.trim(); });
      if (!k.t) { toast('Escribe el resultado clave'); f.querySelector('[data-k="t"]').focus(); return; }
      okr.objs[i].krs.push(k); saveOkr(); paintOkr(); toast('Resultado clave agregado');
      const nf = $('#o-list').querySelector(`.o-obj[data-i="${i}"] [data-k="t"]`); if (nf) nf.focus();
    }
  });
  $('#o-list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('.kr-form') && e.target.tagName === 'INPUT') { e.preventDefault(); e.target.closest('.kr-form').querySelector('[data-kadd]').click(); } });
  $('#o-txt').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#o-add').click(); } });
  const okrTxt = () => okr.objs.length ? `OKR 2027 · ${okr.g.trim() || 'GERENCIA POR DEFINIR'}\n` + okr.objs.map((x, i) => `Objetivo ${i + 1} [${on(x.p)}]: ${x.t}\n  Aporta a: ${x.h || 'POR DEFINIR'}${x.r ? '\n  Riesgo que reduce: ' + x.r + ' ' + rk(x.r).t : ''}\n` + (x.krs.length ? x.krs.map((k, j) => `  RC ${i + 1}.${j + 1} (${k.k.toLowerCase()}): ${k.t} · Línea base: ${k.b || '[LÍNEA BASE]'} · Meta 2027: ${k.m || 'POR DEFINIR'} · Dueño: ${k.w || 'POR DEFINIR'} · Fecha: ${k.f || 'POR DEFINIR'}`).join('\n') : '  Resultados clave: POR DEFINIR')).join('\n') : '';
  const okrCheck = () => { if (!okr.objs.length) { toast('Agrega al menos un objetivo'); $('#o-txt').focus(); return false; } return true; };
  $('#o-copy').onclick = async () => { if (!okrCheck()) return; await copy(okrTxt()); toast('OKR copiados'); };
  $('#o-rev').onclick = async () => { if (!okrCheck()) return; await copy(promptWith('revisar-okr', { '[PEGA AQUÍ LOS OKR]': okrTxt(), '[PEGA AQUÍ LAS METAS]': `MEGA ${ruta.h} por pilar:\n` + PIL.map(o => `- ${on(o)}: ${(esc_[o + '-mega'] || '').trim() || 'POR DEFINIR'}`).join('\n') + '\n\nHitos y metas de finales de 2027:\n' + metasTxt() })); toast('OKR copiados dentro del prompt de revisión'); };
  $('#o-team').onclick = async () => { await copy(promptWith('sesion-okr-equipo', { '[ÁREA O GERENCIA]': okr.g.trim() || '[ÁREA O GERENCIA]', '[PEGA AQUÍ LOS ACUERDOS]': docTxt() })); toast('Prompt de la sesión con tu equipo copiado con los acuerdos'); };
  const docTxt = () => {
    const ys = years();
    const escRows = PIL.map(o => { const cells = ys.slice(0, -1).map(y => esc_[o + '-' + y] ? `${y}: ${esc_[o + '-' + y].trim()}` : null).filter(Boolean); return cells.length ? `- ${on(o)}: ${cells.join(' · ')}` : null; }).filter(Boolean);
    const megas = PIL.map(o => `- ${on(o)}: ${(esc_[o + '-mega'] || '').trim() || 'POR DEFINIR'}`).join('\n');
    const riskCover = PRIO.map(n => { const hs = hitos.filter(h => h.r === n); return `- ${n} ${rk(n).t}: ${hs.length ? hs.map(h => h.t).join(' / ') : 'SIN HITO ASOCIADO'}`; }).join('\n');
    return `DOCUMENTO DE ACUERDOS · MEGA ${ruta.h} E HITOS 2027 · BORRADOR DEL TALLER
${names.empresa ? 'Empresa: ' + names.empresa + '\n' : ''}Verticales: ${vn(0)} y ${vn(1)}

MEGA ${ruta.h} POR PILAR
${megas}

HITOS Y METAS DE FINALES DE 2027
${metasTxt()}

RIESGOS PRIORIZADOS Y LOS HITOS QUE LOS REDUCEN
${riskCover}

REGLA DE CONSOLIDACIÓN
Margen consolidado = (utilidad operacional de cada vertical − gastos corporativos no asignados) ÷ ventas totales.${rent.unit ? ' Cifras en ' + rent.unit + '.' : ''}
${rentTable()}

ESCALERA DE HITOS HACIA LA MEGA
${escRows.length ? escRows.join('\n') : '- POR DEFINIR (escalera del bloque 3)'}

RUTAS NUMÉRICAS HACIA LA MEGA
${rutas.length ? rutas.map(r => `- ${r.ind || 'Indicador'} (${SHAPES.find(s => s[0] === r.shape)[1]}): ${(rutaVals(r) || []).map(([y, v]) => y + ' ' + fmt(v, 2)).join(' · ')}\n  Factores: ${r.fac.join('; ') || '—'}`).join('\n') : '- Ninguna guardada'}

QUIÉN MUEVE CADA PILAR (D = dueño, C = contribuye)
${cascTxt()}

${okrTxt() ? 'OKR DE MI GERENCIA (BORRADOR)\n' + okrTxt() + '\n\n' : ''}COMPROMISOS
${cm.filter(c => c.a.trim()).map(c => `- ${c.a.trim()} · ${c.r.trim() || 'responsable por definir'} · ${c.f.trim() || 'fecha por definir'}`).join('\n') || '- POR DEFINIR'}

PROVISIONAL
- Todo lo marcado POR DEFINIR o POR CONFIRMAR se cierra después del taller, con responsable y fecha.
- La meta de ${on(0).toLowerCase()} parte del 3 % global y se afina con la línea base 2026 de cada vertical.
- Cada gerente define los OKR 2027 con su equipo a partir de estos acuerdos y de los riesgos de su área.`;
  };
  const paintDoc = () => { $('#doc-out').textContent = docTxt(); };
  $('#doc-copy').onclick = async () => { await copy(docTxt()); toast('Borrador copiado'); };
  $('#doc-ai').onclick = async () => { await copy(promptWith('documento-metas', { '[PEGA AQUÍ EL BORRADOR DEL DOCUMENTO DE METAS]': docTxt() })); toast('Borrador copiado dentro del prompt'); };
  $('#doc-print').onclick = () => { const w = open('', '_blank'); if (!w) { toast('Permite ventanas emergentes para imprimir'); return; } w.document.write(`<title>Documento de acuerdos</title><pre style="font:14px/1.6 Montserrat,Segoe UI,sans-serif;white-space:pre-wrap;padding:40px;color:#0F3B49">${esc(docTxt())}</pre>`); w.document.close(); w.print(); };

  /* ---------- Sesión: exportar, importar, borrar ---------- */
  const KEYS = ['ficha', 'names', 'rent', 'caja', 'hitos', 'ruta', 'rutas', 'esc', 'casc', 'cm', 'okr', 'done'];
  $('#ses-export').onclick = () => { const data = Object.fromEntries(KEYS.map(k => [k, store.get(k, null)])); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' })); a.download = 'sesion-taller-metas-tronex.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Sesión exportada'); };
  $('#ses-import').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); KEYS.forEach(k => { if (d[k] != null) store.set(k, d[k]); }); toast('Sesión importada'); setTimeout(() => location.reload(), 600); } catch { toast('El archivo no es una sesión válida'); } };
  $('#ses-clear').onclick = () => { if (!confirm('¿Borrar todo lo escrito en este navegador para el taller?')) return; KEYS.forEach(k => localStorage.removeItem(PFX + k)); location.reload(); };

  /* ---------- Kit ---------- */
  const MODS = { '00-apertura': 'Apertura', '01-punto-de-partida': 'Punto de partida', '02-riesgos': 'Riesgos', '03-mega-2030': 'MEGA 2030', '04-hitos-2027': 'Hitos 2027', '05-cascada': 'OKR', '06-cierre': 'Cierre' };
  let filt = 'all';
  $('#kit-filters').innerHTML = `<button class="on" data-f="all">Todos</button><button data-f="agente">Solo agentes</button>` + Object.entries(MODS).map(([k, v]) => `<button data-f="${k}">${v}</button>`).join('');
  const norm = s => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  const renderKit = () => { const q = norm($('#kit-search').value); const ids = Object.keys(P).filter(id => { const p = P[id]; return (!q || norm(p.titulo + ' ' + p.texto + ' ' + id).includes(q)) && (filt === 'all' || p.modulo === filt || p.tipo === filt); }); $('#kit-list').innerHTML = ids.length ? ids.map(promptCard).join('') : '<p class="muted">Sin resultados.</p>'; };
  $('#kit-search').oninput = renderKit;
  $('#kit-filters').onclick = e => { const b = e.target.closest('button'); if (!b) return; filt = b.dataset.f; $$('#kit-filters button').forEach(x => x.classList.toggle('on', x === b)); renderKit(); };
  renderKit();
  $('#nprompts').textContent = Object.keys(P).length;
  const FILES = [
    ['file-spreadsheet', 'Tablero de cascada (Excel)', 'herramientas/tablero-cascada-metas.xlsx', 'Metas, consolidación, matriz de contribución, OKR y tablero', true],
    ['printer', 'Canvas imprimibles (PDF)', 'plantillas/canvas-imprimibles.html', 'Ficha, consolidación, hitos, ruta, matriz y OKR', true],
    ['book-open-check', 'Guía del facilitador', 'plantillas/00-guia-del-facilitador.md', 'Agenda minuto a minuto, materiales y roles'],
    ['clipboard-list', 'Ficha de planeación', 'plantillas/01-ficha-de-planeacion.md'],
    ['target', 'Documento de acuerdos: MEGA e hitos 2027', 'plantillas/02-documento-de-metas.md'],
    ['flag', 'Hitos verificables', 'plantillas/03-hitos-verificables.md'],
    ['chart-line', 'MEGA 2030 y escalera hacia atrás', 'plantillas/04-ruta-al-largo-plazo.md'],
    ['shield-alert', 'Riesgos estratégicos y metas', 'plantillas/07-riesgos-y-metas.md'],
    ['list-tree', 'OKR por área', 'plantillas/05-okr-por-area.md'],
    ['network', 'Cascada y mapa de procesos', 'plantillas/06-cascada-y-mapa-de-procesos.md']
  ];
  $('#kit-files').innerHTML = FILES.map(([ic, t, p, d, local]) => `<a href="${local ? p : ghUrl(p)}" target="_blank" rel="noopener" ${p.endsWith('.xlsx') ? 'download' : ''}><span class="file-ic">${I(ic)}</span><span>${t}<small>${d || 'Plantilla en Markdown · GitHub'}</small></span></a>`).join('');

  /* ---------- Fundamentos y casos ---------- */
  const CASES = window.DI_CASES || [], GROUPS = window.DI_GROUPS || [];
  const ORIG = { publico: ['Caso público · con fuentes', 'Qué hicieron'], estudio: ['Investigación · con fuentes', 'Qué encontraron'] };
  const caseCard = c => { const g = GROUPS.find(x => x.k === c.etapa); const [ol, hl] = ORIG[c.origen] || ORIG.publico; return `<article class="case ${c.origen}" id="caso-${c.id}" style="--c:${g.c}">
    <header><span class="case-orig">${ol}</span><h4>${esc(c.org)} <small>${esc(c.anio)}</small></h4><span class="case-pasos">${esc(c.pasos)}</span></header>
    <div class="case-b"><h5>${hl}</h5><p>${esc(c.hicimos)}</p><h5>Evidencia</h5><ul>${c.evidencia.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="case-so"><h5>Qué sustenta en el taller</h5><p>${esc(c.demuestra)}</p><div class="case-tools">${c.herramientas.map(([t, h]) => `<a href="${h}">${I('arrow-right')}${esc(t)}</a>`).join('')}</div>
    <div class="case-src">Fuentes: ${c.fuentes.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</div></div></article>`; };
  $('#case-groups').innerHTML = GROUPS.map(g => { const cs = CASES.filter(c => c.etapa === g.k); return cs.length ? `<section class="case-group" style="--c:${g.c}"><div class="cg-head"><span class="cg-bar"></span><div><h3>${g.t}</h3><p>${g.q}</p></div></div><div class="grid g2">${cs.map(caseCard).join('')}</div></section>` : ''; }).join('');

  /* ---------- Temporizador ---------- */
  let tmr = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-timer]'); if (!b) return;
    const mins = +b.dataset.timer || 10; clearInterval(tmr); let left = mins * 60; $('#timer').hidden = false; $('#timer').classList.remove('end');
    const paintT = () => { $('#timer-t').textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; };
    paintT(); tmr = setInterval(() => { left--; paintT(); if (left <= 0) { clearInterval(tmr); $('#timer').classList.add('end'); $('#timer-t').textContent = '¡Tiempo!'; } }, 1000);
    toast(`Temporizador de ${mins} minutos en marcha`);
  });
  $('#timer-x').onclick = () => { clearInterval(tmr); $('#timer').hidden = true; };

  /* ---------- Render inicial ---------- */
  function renderAll() { renderObj(); paintRk(); paintRkPil(); fillSelects(); paintCheck(); paintHitos(); renderRentRows(); paintRent(); renderCaja(); paintCaja(); renderEsc(); paintCasc(); paintSaved(); drawRuta(); renderCm(); paintMegaHint(); paintOkr(); paintDoc(); document.dispatchEvent(new Event('di:names')); }
  renderAll();

  /* ---------- Progreso y navegación ---------- */
  const done = new Set(store.get('done', []));
  const total = $$('.mark').length;
  const paint = () => {
    $('#pfill').style.width = (done.size / total * 100) + '%';
    $('#ptext').textContent = `${done.size} de ${total} bloques completados`;
    $$('#nav a[data-mod]').forEach(a => a.classList.toggle('done', done.has(a.dataset.mod)));
    $$('.mark').forEach(b => { const d = done.has(b.dataset.mod); b.classList.toggle('done', d); b.textContent = d ? 'Bloque completado ✓' : 'Marcar bloque como completado ✓'; });
  };
  $$('.mark').forEach(b => b.onclick = () => { done.has(b.dataset.mod) ? done.delete(b.dataset.mod) : done.add(b.dataset.mod); store.set('done', [...done]); paint(); if (done.has(b.dataset.mod)) toast('¡Bien! Bloque completado'); });
  paint();

  const pages = $$('main > section, main > header');
  const order = $$('#nav a').map(a => a.getAttribute('href').slice(1)).filter(id => document.getElementById(id));
  const label = id => { const a = $(`#nav a[href="#${id}"]`); return a ? a.lastChild.textContent.trim() : id; };
  pages.forEach(pg => {
    const i = order.indexOf(pg.id); if (i < 0 || pg.id === 'inicio') return;
    const prev = order[i - 1], next = order[i + 1];
    const nav = document.createElement('nav'); nav.className = 'pager'; nav.setAttribute('aria-label', 'Navegación entre secciones');
    nav.innerHTML = `${prev ? `<a class="pv" href="#${prev}"><small>← Anterior</small><b>${label(prev)}</b></a>` : '<span></span>'}<span class="pg-n">${i + 1} / ${order.length}</span>${next ? `<a class="nx" href="#${next}"><small>Siguiente →</small><b>${label(next)}</b></a>` : '<span></span>'}`;
    (pg.querySelector('.wrap') || pg).appendChild(nav);
  });
  let lastPage = 'inicio';
  const showPage = id => {
    const changed = lastPage !== id || !document.body.classList.contains('paged');
    document.body.classList.add('paged');
    pages.forEach(p => { p.hidden = p.id !== id; });
    lastPage = id;
    $$('#nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    $$(`#${id} .reveal`).forEach(r => r.classList.add('in'));
    document.title = (id === 'inicio' ? '' : label(id) + ' · ') + 'Metas que se cumplen · Distilled Innovation';
    $('#tb-title').textContent = id === 'inicio' ? 'Metas que se cumplen' : label(id);
    if (changed) { scrollTo({ top: 0, behavior: 'instant' }); dispatchEvent(new Event('resize')); }
  };
  const route = () => {
    const id = decodeURIComponent(location.hash.slice(1)) || 'inicio';
    const el = document.getElementById(id) || document.getElementById('inicio');
    const pg = el.closest('main > section, main > header') || pages[0];
    showPage(pg.id);
    if (el !== pg) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30);
  };
  addEventListener('hashchange', route);
  $$('#nav a').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select, [contenteditable], dialog') || e.metaKey || e.ctrlKey || e.altKey) return;
    const i = order.indexOf(lastPage);
    if (e.key === 'ArrowRight' && order[i + 1]) location.hash = order[i + 1];
    if (e.key === 'ArrowLeft' && order[i - 1]) location.hash = order[i - 1];
  });
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .12 });
  $$('.card, .svc').forEach(el => { el.classList.add('reveal'); rv.observe(el); });
  route();
  icons();
  let iconT; new MutationObserver(() => { clearTimeout(iconT); iconT = setTimeout(() => { if (document.querySelector('i[data-lucide]')) icons(); }, 0); }).observe(document.body, { childList: true, subtree: true });
})();
