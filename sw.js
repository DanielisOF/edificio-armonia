/* Edificio Armonia - guarda el juego en el telefono.
   Tras la primera visita funciona sin conexion.
   Al publicar una version nueva, sube el numero de VERSION. */
var VERSION = 'armonia-v1';
var ARCHIVOS = ["./index.html","./manifest.webmanifest","./icon/icon-192.png","./icon/icon-512.png","./icon/icon-maskable.png","./sprites/abuelita_camina.png","./sprites/abuelita_frente.png","./sprites/abuelita_habla.png","./sprites/abuelita_lado.png","./sprites/abuelita_ladohabla.png","./sprites/aseo_camina.png","./sprites/aseo_frente.png","./sprites/aseo_habla.png","./sprites/aseo_lado.png","./sprites/aseo_ladohabla.png","./sprites/conserja_camina.png","./sprites/conserja_frente.png","./sprites/conserja_habla.png","./sprites/conserja_lado.png","./sprites/conserja_ladohabla.png","./sprites/conserje_camina.png","./sprites/conserje_frente.png","./sprites/conserje_habla.png","./sprites/conserje_lado.png","./sprites/conserje_ladohabla.png","./sprites/joven_camina.png","./sprites/joven_frente.png","./sprites/joven_habla.png","./sprites/joven_lado.png","./sprites/joven_ladohabla.png","./sprites/mayordomo_camina.png","./sprites/mayordomo_frente.png","./sprites/mayordomo_habla.png","./sprites/mayordomo_lado.png","./sprites/mayordomo_ladohabla.png","./sprites/nino_camina.png","./sprites/nino_frente.png","./sprites/nino_habla.png","./sprites/nino_lado.png","./sprites/nino_ladohabla.png","./sprites/residente_camina.png","./sprites/residente_frente.png","./sprites/residente_habla.png","./sprites/residente_lado.png","./sprites/residente_ladohabla.png","./sprites/sospechoso_camina.png","./sprites/sospechoso_frente.png","./sprites/sospechoso_habla.png","./sprites/sospechoso_lado.png","./sprites/sospechoso_ladohabla.png","./sprites/visita_camina.png","./sprites/visita_frente.png","./sprites/visita_habla.png","./sprites/visita_lado.png","./sprites/visita_ladohabla.png","./fondos/01_fachada.jpg","./fondos/02_estacionamientos.jpg","./fondos/03_conserjeria.jpg","./fondos/04_pasillo.jpg","./fondos/05_departamento.jpg","./fondos/06_balcon.jpg","./fondos/07_zona_de_quinchos.jpg","./fondos/08_salon_de_eventos.jpg","./fondos/09_sala_de_maquinas.jpg","./fondos/10_sala_electrica.jpg","./fondos/11_sala_de_bombas.jpg","./fondos/12_escalera_de_emergencia.jpg","./fondos/13_fiesta.jpg"];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then(function(c){
    return Promise.all(ARCHIVOS.map(function(u){
      return c.add(new Request(u, {cache: 'reload'})).catch(function(){ /* un archivo suelto no bota la instalacion */ });
    }));
  }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k !== VERSION; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;  /* el contador sale a la red */
  e.respondWith(
    caches.match(e.request).then(function(r){
      return r || fetch(e.request).then(function(res){
        if (res && res.ok){
          var copia = res.clone();
          caches.open(VERSION).then(function(c){ c.put(e.request, copia); });
        }
        return res;
      }).catch(function(){ return caches.match('./index.html'); });
    })
  );
});
