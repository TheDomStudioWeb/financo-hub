/* Navegación común del Hub FINANCO y de Mi FINANCO.
   Celular: barra inferior con 4 accesos + «Más». PC (desde 960 px): menú lateral fijo.
   Hub: buscador de leads y asociados (también con «/» o Ctrl+K en la PC).
   Se monta solo cuando hay sesión. Desarrollado por The DOM Studio Web. */
(function () {
  if (window.FinancoNav) return;
  var IC = {shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3 3 0 010 6M21 20c0-2.6-1.6-4.8-4-5.6"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',folder:'<path d="M3 6h6l2 2h10v11H3z"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18l4.5 3-1.5-7.5"/>',wallet:'<path d="M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M3 7l12-3v3M17 14h2"/>',gavel:'<path d="M14 4l6 6-3 3-6-6zM10 8L4 14l3 3 6-6M3 21h10"/>',hammer:'<path d="M14 4l6 6-2 2-6-6zM12 8L4 16l4 4 8-8"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.7-2.5 2-2.5 4M12 17h0"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'};
  IC.home2 = '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>';
  IC.club = '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2.2-5 5-5 1.6 0 3 .6 4 1.7 1-1.1 2.4-1.7 4-1.7 2.8 0 5 2 5 5"/>';
  IC.scan = '<path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>';
  IC.search = '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>';
  IC.more = '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>';
  IC.out = '<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/>';
  var HUB = 'FINANCO_Hub_portal.html', MI = 'Mi_FINANCO.html';
  var pagina = location.pathname.split('/').pop() || HUB;
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var svg = function (i) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IC[i] || '') + '</svg>'; };

  function app() {
    if (pagina === MI || document.documentElement.getAttribute('data-acceso') === 'asociado') return 'mi';
    if (pagina === HUB || document.documentElement.getAttribute('data-acceso')) return 'hub';
    var o = ''; try { o = sessionStorage.getItem('financo_origen') || ''; } catch (e) {}
    return o === 'mi' ? 'mi' : 'hub';
  }
  function items(a) {
    if (a === 'mi') return {
      bar: [['Inicio', MI, 'home2'], ['Mi cuenta', 'FINANCO_Mi_estado_de_cuenta.html', 'wallet'], ['Obra', 'FINANCO_Avance_de_obra.html', 'hammer'], ['Licitaciones', 'FINANCO_Licitaciones.html', 'gavel']],
      mas: [['Mis padrinazgos', 'FINANCO_Mis_padrinazgos.html', 'club'], ['Mis documentos', 'FINANCO_Mis_documentos.html', 'doc'], ['Modelos de vivienda', 'FINANCO_Modelos_de_vivienda.html', 'home'], ['Preguntas frecuentes', 'FINANCO_Preguntas_frecuentes.html', 'help'], ['Contacto', 'FINANCO_Contacto.html', 'phone']]
    };
    var u = window.Sync && Sync.usuario(), ger = !u || u.rol === 'gerencia';
    var mas = [['Simulador de cuotas', 'FINANCO_Simulador_cuotas.html', 'calc'], ['Material de venta', 'FINANCO_Material_de_venta.html', 'folder'], ['Escáner de documentos', 'escaner/index.html', 'scan'], ['Escalas y comisiones', 'FINANCO_Escalas_y_comisiones.html', 'award'], ['Club de Padrinos', 'FINANCO_Club_de_padrinos.html', 'club']];
    if (ger) mas.unshift(['Gerencia', 'FINANCO_Gerencia.html', 'shield']);
    mas = mas.concat([['Modelos de vivienda', 'FINANCO_Modelos_de_vivienda.html', 'home'], ['Preguntas frecuentes', 'FINANCO_Preguntas_frecuentes.html', 'help'], ['Contacto', 'FINANCO_Contacto.html', 'phone']]);
    return { bar: [['Inicio', HUB, 'home2'], ['CRM', 'FINANCO_CRM_comercial.html', 'users'], ['Consultas', 'FINANCO_Consultas_DOMINO.html', 'chat'], ['Buscar', '#buscar', 'search']], mas: mas };
  }
  function adentro(a) { if (!window.Sync || !Sync.enabled()) return false; return a === 'mi' ? !!(Sync.asociado() || Sync.adentro()) : Sync.adentro(); }

  var CSS = [
    '.fnav-bar{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;background:#fff;border-top:1px solid #DDD6C3;padding-bottom:env(safe-area-inset-bottom)}',
    '.fnav-bar a,.fnav-bar button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:60px;background:none;border:0;color:#56604E;font:700 11px "Nunito Sans",sans-serif;text-decoration:none;cursor:pointer;position:relative}',
    '.fnav-bar svg,.fnav-side svg,.fnav-sheet svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.fnav-bar [aria-current=page]{color:#14391F}',
    '.fnav-bar [aria-current=page]:before{content:"";position:absolute;top:0;left:28%;right:28%;height:3px;background:#14391F}',
    '.fnav-bar a:focus-visible,.fnav-bar button:focus-visible{outline:2px solid #14391F;outline-offset:-4px}',
    'body.fnav-on{padding-bottom:calc(64px + env(safe-area-inset-bottom))}',
    'body.fnav-on .fab{bottom:calc(78px + env(safe-area-inset-bottom))}',
    'body.fnav-on .toast{bottom:calc(84px + env(safe-area-inset-bottom))}',
    '.fnav-side{display:none}',
    '.fnav-sheet{position:fixed;inset:0;z-index:60;background:rgba(20,30,18,.45);display:flex;align-items:flex-end}',
    '.fnav-sheet[hidden]{display:none}',
    '.fnav-sheet .in{width:100%;background:#F8F4EE;padding:10px 12px calc(14px + env(safe-area-inset-bottom));max-height:80vh;overflow:auto;border-top:4px solid #14391F}',
    '.fnav-sheet h2{font:800 16px Montserrat,sans-serif;color:#14391F;margin:8px 6px 10px}',
    '.fnav-sheet a,.fnav-sheet button{display:flex;align-items:center;gap:14px;width:100%;min-height:52px;padding:0 10px;background:none;border:0;border-bottom:1px solid #E8E1CF;color:#1F2A1C;font:700 15px "Nunito Sans",sans-serif;text-decoration:none;text-align:left;cursor:pointer}',
    '.fnav-sheet a svg,.fnav-sheet button svg{color:#4F6330}',
    '.fnav-busca{position:fixed;inset:0;z-index:70;background:#F8F4EE;display:flex;flex-direction:column}',
    '.fnav-busca[hidden]{display:none}',
    '.fnav-busca .h{display:flex;gap:8px;padding:max(12px,env(safe-area-inset-top)) 12px 12px;background:#14391F}',
    '.fnav-busca input{flex:1;min-width:0;height:48px;padding:0 14px;border:0;font:600 16px "Nunito Sans",sans-serif;color:#1F2A1C;background:#fff}',
    '.fnav-busca input:focus{outline:3px solid #A9B98D}',
    '.fnav-busca .h button{height:48px;padding:0 14px;border:1.5px solid rgba(255,255,255,.6);background:none;color:#fff;font:700 14px "Nunito Sans",sans-serif;cursor:pointer}',
    '.fnav-busca .r{flex:1;overflow:auto;padding:8px 16px 24px;max-width:760px;width:100%;margin:0 auto}',
    '.fnav-busca h3{font:700 13px "Nunito Sans",sans-serif;color:#4F6330;margin:16px 0 4px}',
    '.fnav-busca a{display:block;padding:12px 4px;border-bottom:1px solid #E8E1CF;color:#1F2A1C;text-decoration:none}',
    '.fnav-busca a b{display:block;font-size:15px}.fnav-busca a span{display:block;font-size:13px;color:#56604E}',
    '.fnav-busca a:hover,.fnav-busca a:focus-visible{background:#E4EBD6;outline:none}',
    '.fnav-busca .n{color:#56604E;font-size:14px;padding:20px 4px}',
    '@media(min-width:960px){',
    ' .fnav-bar{display:none}body.fnav-on{padding-bottom:0;padding-left:236px}body.fnav-on .fab{bottom:24px}body.fnav-on .toast{bottom:24px;margin-left:118px}',
    ' .fnav-side{display:flex;flex-direction:column;position:fixed;top:0;bottom:0;left:0;width:236px;z-index:40;background:#14391F;color:#fff;padding:22px 12px 16px;overflow-y:auto}',
    ' .fnav-side .marca{font:800 18px Montserrat,sans-serif;letter-spacing:.02em;padding:0 10px 2px}.fnav-side .sub{font:600 12px "Nunito Sans",sans-serif;color:#A9B98D;padding:0 10px 16px}',
    ' .fnav-side a,.fnav-side button{display:flex;align-items:center;gap:12px;min-height:42px;padding:0 10px;color:#E4EBD6;background:none;border:0;font:700 14px "Nunito Sans",sans-serif;text-decoration:none;text-align:left;cursor:pointer;width:100%}',
    ' .fnav-side a:hover,.fnav-side button:hover{background:rgba(255,255,255,.08)}',
    ' .fnav-side a:focus-visible,.fnav-side button:focus-visible{outline:2px solid #A9B98D;outline-offset:-2px}',
    ' .fnav-side [aria-current=page]{background:#F8F4EE;color:#14391F}',
    ' .fnav-side hr{border:0;border-top:1px solid rgba(255,255,255,.14);margin:10px 6px}',
    ' .fnav-side .kb{margin-left:auto;font-size:11px;color:#A9B98D;border:1px solid rgba(169,185,141,.5);padding:0 5px}',
    ' .fnav-side .pie{margin-top:auto}',
    ' .fnav-sheet{display:none}',
    '}',
    '@media print{.fnav-bar,.fnav-side{display:none}body.fnav-on{padding:0}}'
  ].join('\n');

  var montado = false, el = {};
  function link(x, cls) {
    var cur = x[1] === pagina ? ' aria-current="page"' : '';
    if (x[1] === '#buscar') return '<button type="button" data-fnav="buscar"' + (cls || '') + '>' + svg(x[2]) + '<span>' + esc(x[0]) + '</span>' + (cls === ' data-kb' ? '<span class="kb">/</span>' : '') + '</button>';
    return '<a href="' + x[1] + '"' + cur + '>' + svg(x[2]) + '<span>' + esc(x[0]) + '</span></a>';
  }
  function montar() {
    var a = app();
    quitar();
    if (!adentro(a)) return;
    if (!montado) { var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); montado = true; }
    var it = items(a), u = window.Sync && Sync.usuario(), so = window.Sync && Sync.asociado && Sync.asociado();
    var soloPc = document.documentElement.getAttribute('data-nav') === 'pc';   // pantallas con barra propia (CRM)
    if (!soloPc) {
      el.bar = document.createElement('nav'); el.bar.className = 'fnav-bar'; el.bar.setAttribute('aria-label', 'Navegación principal');
      el.bar.innerHTML = it.bar.map(function (x) { return link(x); }).join('') + '<button type="button" data-fnav="mas" aria-haspopup="dialog">' + svg('more') + '<span>Más</span></button>';
      document.body.appendChild(el.bar);
      document.body.classList.add('fnav-on');
    }
    el.side = document.createElement('nav'); el.side.className = 'fnav-side'; el.side.setAttribute('aria-label', 'Menú');
    var quien = a === 'mi' ? (so ? 'Asociado N° ' + so.asociado.codigo : 'Mi FINANCO') : (u ? u.nombre : 'Equipo');
    el.side.innerHTML = '<div class="marca">FINANCO</div><div class="sub">' + (a === 'mi' ? 'Mi FINANCO' : 'Hub del equipo') + ' · ' + esc(quien) + '</div>'
      + it.bar.map(function (x) { return link(x, x[1] === '#buscar' ? ' data-kb' : ''); }).join('') + '<hr>' + it.mas.map(function (x) { return link(x); }).join('')
      + '<div class="pie"><hr><button type="button" data-fnav="salir">' + svg('out') + '<span>Salir</span></button></div>';
    document.body.appendChild(el.side);
    document.body.classList.add('fnav-on');
    el.sheet = document.createElement('div'); el.sheet.className = 'fnav-sheet'; el.sheet.hidden = true; el.sheet.setAttribute('role', 'dialog'); el.sheet.setAttribute('aria-modal', 'true'); el.sheet.setAttribute('aria-label', 'Más opciones');
    el.sheet.innerHTML = '<div class="in"><h2>Más</h2>' + it.mas.map(function (x) { return link(x); }).join('') + '<button type="button" data-fnav="salir">' + svg('out') + '<span>Salir</span></button></div>';
    document.body.appendChild(el.sheet);
    document.addEventListener('click', clic);
  }
  function quitar() {
    ['bar', 'side', 'sheet', 'busca'].forEach(function (k) { if (el[k]) { el[k].remove(); el[k] = null; } });
    document.body.classList.remove('fnav-on');
    document.removeEventListener('click', clic);
  }
  function clic(e) {
    var b = e.target.closest('[data-fnav]');
    if (el.sheet && e.target === el.sheet) { el.sheet.hidden = true; return; }
    if (!b) return;
    var k = b.getAttribute('data-fnav');
    if (k === 'mas') { el.sheet.hidden = false; var f = el.sheet.querySelector('a,button'); if (f) f.focus(); }
    if (k === 'buscar') buscar();
    if (k === 'salir') {
      var a = app();
      (a === 'mi' && Sync.asociado() ? Sync.salirAsociado() : Sync.salir()).then(function () { location.href = a === 'mi' ? MI : HUB; });
    }
  }

  /* ---- Buscador del Hub ---- */
  var tm = null, ultimo = '';
  function buscar() {
    if (app() !== 'hub') return;
    if (el.sheet) el.sheet.hidden = true;
    if (!el.busca) {
      el.busca = document.createElement('div'); el.busca.className = 'fnav-busca'; el.busca.setAttribute('role', 'dialog'); el.busca.setAttribute('aria-modal', 'true'); el.busca.setAttribute('aria-label', 'Buscar');
      el.busca.innerHTML = '<div class="h"><input type="search" placeholder="Nombre, teléfono o N° de asociado" aria-label="Buscar" autocomplete="off" enterkeyhint="search"><button type="button">Cerrar</button></div><div class="r" aria-live="polite"><p class="n">Escribí al menos dos letras del nombre o tres números del teléfono.</p></div>';
      document.body.appendChild(el.busca);
      var inp = el.busca.querySelector('input');
      el.busca.querySelector('.h button').onclick = cerrarBusca;
      inp.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { consultar(inp.value); }, 300); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var r = el.busca.querySelector('.r a'); if (r) location.href = r.href; } });
    }
    el.busca.hidden = false; el.busca.querySelector('input').focus();
  }
  function cerrarBusca() { if (el.busca) el.busca.hidden = true; }
  function consultar(q) {
    var r = el.busca.querySelector('.r'); q = q.trim(); ultimo = q;
    var t = q.replace(/\D/g, '');
    if (q.length < 2 && t.length < 3) { r.innerHTML = '<p class="n">Escribí al menos dos letras del nombre o tres números del teléfono.</p>'; return; }
    r.innerHTML = '<p class="n">Buscando…</p>';
    Sync.call('buscar', { q: q }).then(function (j) {
      if (q !== ultimo) return;
      var h = '';
      if (j.leads.length) h += '<h3>Leads</h3>' + j.leads.map(function (l) { return '<a href="FINANCO_CRM_comercial.html?lead=' + encodeURIComponent(l.id) + '"><b>' + esc(l.cliente || 'Sin nombre') + '</b><span>' + esc([l.telefono, l.interes, l.asesor || 'Sin asesor', l.estado].filter(Boolean).join(' · ')) + '</span></a>'; }).join('');
      if (j.asociados.length) h += '<h3>Asociados</h3>' + j.asociados.map(function (x) { return '<a href="FINANCO_Gerencia.html?asociado=' + encodeURIComponent(x.codigo) + '"><b>' + esc(x.nombre || 'Sin nombre') + '</b><span>N° ' + esc(x.codigo) + ' · ' + x.cuotas_pagas + ' cuotas pagas' + (x.vendedor ? ' · ' + esc(x.vendedor) : '') + '</span></a>'; }).join('');
      r.innerHTML = h || '<p class="n">No encontramos nada con eso. Probá con otra parte del nombre o con el teléfono sin el 0 ni el 15.</p>';
    }).catch(function () { if (q === ultimo) r.innerHTML = '<p class="n">No pudimos buscar. Revisá la conexión.</p>'; });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { cerrarBusca(); if (el.sheet) el.sheet.hidden = true; return; }
    var campo = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '');
    if (el.side && app() === 'hub' && ((e.key === '/' && !campo) || ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)))) { e.preventDefault(); buscar(); }
  });

  window.FinancoNav = { montar: montar, quitar: quitar, buscar: buscar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
