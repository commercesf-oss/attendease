/* AttendEase phone / Netlify version: talks to the Apps Script backend instead of google.script.run. */
window.AE_API = 'https://script.google.com/macros/s/AKfycbxTaBmqWeANiG0T_-emae63LLPXvEL9kHSDLWCYiIR0lOrwH1kASE7tJpTdQ_MieQp_bA/exec';
window.AE_LOGO = 'logo.jpg';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js'); });
}

// Install button (Android / desktop Chrome and Edge); iPhone gets a hint instead
var aeInstall = null;
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault(); aeInstall = e;
  document.getElementById('installBtn').classList.remove('hidden');
});
function installApp() {
  if (!aeInstall) return;
  aeInstall.prompt();
  aeInstall.userChoice.then(function () { aeInstall = null; document.getElementById('installBtn').classList.add('hidden'); });
}
(function () {
  var standalone = window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone) document.getElementById('iosHint').classList.remove('hidden');
})();