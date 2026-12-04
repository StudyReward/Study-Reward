// Den gamla marknadssidan ligger på "/" och appen på /app.html.
// Skriptet bevarar gamla länkar som /app och /#/start utan att röra appen.
(function () {
  var path = location.pathname;
  if (/\/app\.html$/.test(path)) return;
  var isRoot = path === '/' || path === '/index.html';
  if (isRoot && !/^#\//.test(location.hash)) return;
  location.replace('/app.html' + location.search + location.hash);
})();
