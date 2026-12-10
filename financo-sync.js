/* Capa de conexión del Hub FINANCO con la hoja de cálculo (Google Apps Script).
   La comparten todas las herramientas. No hace falta editarla. */
(function () {
  var C = window.FINANCO || {};
  var KEY = 'financo_token', SK = 'financo_sesion', PORTAL = 'FINANCO_Hub_portal.html', MI = 'Mi_FINANCO.html';
  /* Sesión del ingreso único (código + PIN del integrante). La clave del equipo de antes queda como respaldo. */
  function ses() { try { var x = JSON.parse(localStorage.getItem(SK) || 'null'); return x && x.token && x.usuario ? x : null; } catch (e) { return null; } }
  function vieja() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  /* Sesión de Mi FINANCO (número de asociado + PIN) */
  var AK = 'financo_asociado';
  function aso() { try { var x = JSON.parse(localStorage.getItem(AK) || 'null'); return x && x.token && x.asociado ? x : null; } catch (e) { return null; } }
  function tk() { var x = ses(); if (x) return x.token; var v = vieja(); if (v) return v; var a = aso(); return a ? a.token : ''; }
  function aLogin(motivo) {
    var aqui = location.pathname.split('/').pop() || PORTAL;
    location.replace(PORTAL + '?volver=' + encodeURIComponent(aqui + location.search) + (motivo ? '&motivo=' + motivo : ''));
  }
  var Sync = {
    enabled: function () { return !!C.syncUrl; },
    status: 'local',
    setStatus: function (s) {
      Sync.status = s;
      var el = document.getElementById('syncchip');
      if (!el) return;
      var m = { local: ['Modo demo', 'sy-low'], ok: ['Conectado', 'sy-ok'], err: ['Sin conexión', 'sy-err'], wait: ['Sincronizando', 'sy-low'] }[s];
      el.textContent = m[0]; el.className = 'sy ' + m[1];
    },
    call: function (action, payload, pub, token) {
      var body = {}; for (var k in (payload || {})) body[k] = payload[k];
      body.action = action; body.token = token || tk();   // la sesión viaja siempre (también en lo público)
      var a = aso();
      return fetch(C.syncUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.ok) {
            if (j.error === 'unauthorized' && a && body.token === a.token && !ses() && !vieja()) {
              // Sesión de Mi FINANCO vencida o asociado dado de baja
              try { localStorage.removeItem(AK); } catch (e) {}
              location.replace(MI + '?motivo=vencida');
            } else if (j.error === 'unauthorized' && !pub && action !== 'login') {
              // Sesión vencida o clave del equipo cambiada: volver a ingresar
              try { localStorage.removeItem(SK); localStorage.removeItem(KEY); } catch (e) {}
              aLogin('vencida');
            }
            throw new Error(j.error || 'error');
          }
          Sync.setStatus('ok'); return j;
        })
        .catch(function (e) { if (e && e.message !== 'unauthorized' && e.message !== 'credenciales' && e.message !== 'bloqueado') Sync.setStatus('err'); throw e; });
    },
    /* ---- Ingreso único ---- */
    sesion: ses,
    usuario: function () { var x = ses(); return x ? x.usuario : null; },
    /** true si hay acceso al Hub interno (sesión o clave del equipo de antes) */
    adentro: function () { return !!ses() || !!vieja(); },
    ingresar: function (codigo, pin) {
      return Sync.call('login', { codigo: codigo, pin: pin }, true).then(function (j) {
        try { localStorage.setItem(SK, JSON.stringify({ token: j.token, usuario: j.usuario })); } catch (e) {}
        return j.usuario;
      });
    },
    salir: function () {
      var t = tk();
      try { localStorage.removeItem(SK); localStorage.removeItem(KEY); } catch (e) {}
      if (C.syncUrl && t) return Sync.call('salir', { token: t }, true).catch(function () {});
      return Promise.resolve();
    },
    /* ---- Mi FINANCO ---- */
    asociado: aso,
    ingresarAsociado: function (codigo, pin) {
      return Sync.call('login_asociado', { codigo: codigo, pin: pin }, true).then(function (j) {
        try { localStorage.setItem(AK, JSON.stringify({ token: j.token, asociado: j.asociado })); } catch (e) {}
        return j.asociado;
      });
    },
    salirAsociado: function () {
      var a = aso(); try { localStorage.removeItem(AK); } catch (e) {}
      if (C.syncUrl && a) return Sync.call('salir', {}, true, a.token).catch(function () {});
      return Promise.resolve();
    },
    /** Llamada con la sesión del asociado (estado de cuenta, inicio de Mi FINANCO) */
    callAso: function (action, payload) { var a = aso(); return Sync.call(action, payload, true, a ? a.token : ''); },
    list: function (tab, pub) { return Sync.call('list', { tab: tab }, pub).then(function (j) { return j.rows; }); },
    upsert: function (tab, rows) { return Sync.call('upsert', { tab: tab, rows: rows }); },
    remove: function (tab, ids) { return Sync.call('remove', { tab: tab, ids: ids }); },
    /* Compara el estado actual con lo último sincronizado y envía solo los cambios. */
    diff: function (tab, arr, snap) {
      if (!Sync.enabled()) return;
      var up = [], cur = {};
      arr.forEach(function (x) { var s = JSON.stringify(x); cur[x.id] = s; if (snap[x.id] !== s) up.push(x); });
      var del = Object.keys(snap).filter(function (id) { return !(id in cur); });
      if (!up.length && !del.length) return;
      Sync.setStatus('wait');
      var p = Promise.resolve();
      if (up.length) p = p.then(function () { return Sync.upsert(tab, up); }).then(function () { up.forEach(function (x) { snap[x.id] = cur[x.id]; }); });
      if (del.length) p = p.then(function () { return Sync.remove(tab, del); }).then(function () { del.forEach(function (id) { delete snap[id]; }); });
      p.catch(function () {});
    },
    snap: function (arr) { var s = {}; arr.forEach(function (x) { s[x.id] = JSON.stringify(x); }); return s; },
    /* Parámetros del plan (pestaña "config"), públicos */
    config: function () {
      if (!Sync.enabled()) return Promise.resolve({});
      if (!Sync._cfg) Sync._cfg = Sync.list('config', true).then(function (rows) {
        var o = {}; rows.forEach(function (r) { o[r.clave] = r.valor; }); return o;
      }).catch(function () { return {}; });
      return Sync._cfg;
    }
  };
  Sync.bool = function (v) { return v === true || v === 'true' || v === 'TRUE'; };
  Sync.nul = function (v) { return v === '' || v === undefined ? null : v; };
  Sync.num = function (v, d) { var n = parseFloat(v); return isNaN(n) ? d : n; };
  window.Sync = Sync;

  /* Acceso por página: <html data-acceso="equipo"> (vendedores, jefes y gerencia) o "gerencia".
     Sin ingreso, lleva al portal para entrar y después vuelve a esta pantalla. */
  var acceso = document.documentElement.getAttribute('data-acceso');
  if (acceso === 'asociado' && C.syncUrl) {
    // Pantallas de Mi FINANCO: asociado con sesión (o integrante del equipo)
    if (!aso() && !Sync.adentro()) location.replace(MI + '?volver=' + encodeURIComponent((location.pathname.split('/').pop() || '') + location.search));
  } else if (acceso && C.syncUrl) {
    var u = Sync.usuario();
    if (!Sync.adentro()) aLogin();
    else if (acceso === 'gerencia' && u && u.rol !== 'gerencia') location.replace(PORTAL + '?motivo=gerencia');
  }
  /* Las pantallas compartidas (modelos, preguntas, contacto…) vuelven a Mi FINANCO si se llegó desde ahí */
  var origen = ''; try { origen = sessionStorage.getItem('financo_origen') || ''; } catch (e) {}
  if (origen === 'mi') document.addEventListener('DOMContentLoaded', function () {
    var a = document.querySelectorAll('a[href="' + PORTAL + '"]');
    for (var i = 0; i < a.length; i++) { a[i].href = MI; a[i].setAttribute('aria-label', 'Volver a Mi FINANCO'); }
  });
})();
