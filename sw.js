/* Offline-Cache für die Lernseite.
   Online: immer frisch aus dem Netz (und Cache aktualisieren).
   Offline: aus dem Cache. Seeberghof (Videos/Fotos) und Fensterplatz werden nicht angefasst. */
var CACHE = "ilern-v1";
var FONTS = "ilern-fonts-v1";
var CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "./biochemie_quiz.html", "./biochemie_quiz1.html", "./biochemie_quiz2.html", "./biochemie_quiz3.html", "./biochemie_quiz_all.html"];
var FONT_CSS = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";

function skip(url){
  return /\/(seeberghof|fensterplatz|Schober|Seeblick|Schafberg|images)\//.test(url.pathname) || /\.(mp4|jpe?g)$/i.test(url.pathname);
}

self.addEventListener("install", function(e){
  e.waitUntil((async function(){
    var c = await caches.open(CACHE);
    await c.addAll(CORE.map(function(u){ return new Request(u, {cache: "reload"}); }));
    // alle Skripte, die index.html lädt (so muss diese Liste nie gepflegt werden)
    var html = await (await c.match("./index.html")).text();
    var srcs = [], re = /<script src="([^"]+)"/g, m;
    while((m = re.exec(html))) srcs.push(m[1]);
    await c.addAll(srcs.map(function(u){ return new Request(u, {cache: "reload"}); }));
    // Schriften (optional – ohne sie gibt's die Systemschrift)
    try{
      var f = await caches.open(FONTS);
      var css = await fetch(FONT_CSS);
      var txt = await css.clone().text();
      await f.put(FONT_CSS, css);
      var urls = txt.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g) || [];
      await f.addAll(urls);
    }catch(err){}
    self.skipWaiting();
  })());
});

self.addEventListener("activate", function(e){
  e.waitUntil((async function(){
    var keys = await caches.keys();
    await Promise.all(keys.filter(function(k){ return k !== CACHE && k !== FONTS; }).map(function(k){ return caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;
  var url = new URL(req.url);

  if(url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com"){
    e.respondWith(caches.open(FONTS).then(function(c){
      return c.match(req).then(function(hit){
        return hit || fetch(req).then(function(res){ if(res.ok || res.type === "opaque") c.put(req, res.clone()); return res; });
      });
    }));
    return;
  }
  if(url.origin !== location.origin || skip(url)) return;

  // Netz zuerst, bei Ausfall (oder nach 4 s ohne Antwort) Cache
  e.respondWith((async function(){
    var c = await caches.open(CACHE);
    var net = fetch(req).then(function(res){
      if(res.ok) c.put(req, res.clone());
      return res;
    });
    var cached = (await c.match(req)) ||
      (req.mode === "navigate" && /\/(index\.html)?$/.test(url.pathname) ? await c.match("./index.html") : undefined);
    if(!cached) return net;
    var timer = new Promise(function(r){ setTimeout(function(){ r(null); }, 4000); });
    var res = await Promise.race([net.catch(function(){ return null; }), timer]);
    return res || cached;
  })());
});
