/* ARC 기업정보 앱: 화면은 저장해 두고, 자료는 인터넷 먼저, 안 되면 전에 받은 것 */
var V='arc-app-5240e50a44',DATA='https://raw.githubusercontent.com/arcresearchkr/arc-data/main/';
var SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('arc-app-')===0&&k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var same=r.url.indexOf(self.registration.scope)===0,data=r.url.indexOf(DATA)===0;
 if(!same&&!data)return;
 var key=data?r.url:(r.mode==='navigate'?'index.html':r);
 e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(data?'arc-data':V).then(function(c){c.put(key,cp)})}return res}).catch(function(){return caches.match(key,{ignoreSearch:!data}).then(function(m){return m||Response.error()})}));
});
