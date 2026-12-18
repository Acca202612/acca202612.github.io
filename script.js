// accurata.cz – drobné interakce stránky (bez knihoven)

document.documentElement.classList.add('js');

// ---------- Tlačítko „Domluvit úvodní analýzu“ → e-mail s osnovou ----------
const EMAIL = 'petra.ungrova@accurata.cz';
const PREDMET = 'Úvodní analýza – [název firmy]';
const OSNOVA = [
  'Dobrý den,',
  '',
  'rád/a bych si domluvil/a úvodní analýzu. Posílám základní informace o firmě:',
  '',
  'Název firmy a IČ: ',
  'Obor činnosti: ',
  'Plátce DPH (ano/ne): ',
  'Počet dokladů měsíčně (přibližně): ',
  'Počet zaměstnanců: ',
  'Současný účetní software a nástroje: ',
  'Co od spolupráce očekávám: ',
  'Kdy se mi hodí schůzka: ',
  '',
  'Děkuji a přeji hezký den,',
  ''
].join('\r\n');

const mailtoOdkaz = 'mailto:' + EMAIL +
  '?subject=' + encodeURIComponent(PREDMET) +
  '&body=' + encodeURIComponent(OSNOVA);

document.querySelectorAll('.js-cta').forEach(function (btn) {
  btn.setAttribute('href', mailtoOdkaz);
});

// ---------- Mobilní menu ----------
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('hlavni-menu');

function zavritMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Otevřít menu');
}

toggle.addEventListener('click', function () {
  const otevreno = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(otevreno));
  toggle.setAttribute('aria-label', otevreno ? 'Zavřít menu' : 'Otevřít menu');
});

nav.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', zavritMenu);
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') zavritMenu();
});

// ---------- Plynulé zobrazení bloků při posunu ----------
const bloky = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (zaznamy) {
    zaznamy.forEach(function (z) {
      if (z.isIntersecting) {
        z.target.classList.add('visible');
        observer.unobserve(z.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  bloky.forEach(function (b) { observer.observe(b); });
} else {
  bloky.forEach(function (b) { b.classList.add('visible'); });
}

// ---------- Aktuální rok v patičce ----------
document.getElementById('rok').textContent = new Date().getFullYear();
