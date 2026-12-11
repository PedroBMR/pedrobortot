// Google Analytics do site: liga só com o Aceitar do aviso do contador (a.js dispara
// medicao:ligada) e desliga, apagando os cookies _ga, quando a pessoa recusa depois (medicao:desligada).
// Carregar no <head>, sem defer: o ouvinte tem que existir antes de o a.js rodar.
(function () {
  var ID = 'G-NVGNTF04MS';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  var carregado = false;

  document.addEventListener('medicao:ligada', function () {
    window['ga-disable-' + ID] = false;
    if (carregado) return;
    carregado = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  });

  document.addEventListener('medicao:desligada', function () {
    window['ga-disable-' + ID] = true;
    var dominio = '; domain=.' + location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var nome = c.split('=')[0].trim();
      if (!/^_ga/.test(nome)) return;
      document.cookie = nome + '=; Max-Age=0; path=/';
      document.cookie = nome + '=; Max-Age=0; path=/' + dominio;
    });
  });
})();
