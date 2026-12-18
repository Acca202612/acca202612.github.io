// accurata.cz – karta „Tipy z praxe“
// Data níže bude na hotovém webu generovat skript „Publikovat tipy“ ze zásobníku
// Tipy_zasobnik.xlsx (jen schválené a platné tipy) a z textů ve složce Delsi_verze.

const TIPY = [
  { id: 'jeden-doklad', druh: 'Technika', titulek: 'Jeden doklad, jeden soubor.',
    text: 'Když naskenujete několik faktur do jednoho PDF, musí se pak ručně rozdělovat a některá se snadno přehlédne. Každou fakturu proto ukládejte a posílejte jako samostatný soubor.',
    delsi: {
      lead: 'Vypadá to jako drobnost, ale soubor s pěti fakturami znamená pět ručních zásahů a riziko, že jedna faktura v účetnictví chybí.',
      casti: [
        ['Proč na tom záleží', '<p>Doklady dnes čte program, který z nich vytěží dodavatele, částky a data splatnosti. Z vícestránkového PDF obvykle pozná jen první doklad. Ostatní musí někdo najít, oddělit a nahrát znovu.</p>'],
        ['Jak na to', '<ol><li>Každou fakturu skenujte zvlášť.</li><li>Vícestránkovou fakturu nechte pohromadě, ta je jeden doklad.</li></ol>']
      ]
    } },
  { id: 'variabilni-symbol', druh: 'Provoz', titulek: 'Platba bez variabilního symbolu se hledá dlouho.',
    text: 'Při úhradě faktury vždy vyplňte variabilní symbol z faktury. Účetní program podle něj platbu sám spáruje. Bez něj ji musí někdo dohledávat podle částky, jména nebo čísla účtu.',
    delsi: {
      lead: 'Párování plateb je jedna z nejčastějších ručních prací v účetnictví. Správný variabilní symbol ji z velké části odstraní.',
      casti: [
        ['Co dělá potíže nejčastěji', '<ul><li>Jedna platba za více faktur najednou.</li><li>Variabilní symbol přepsaný ze staré faktury v uložené šabloně platby.</li><li>Chyby ve variabilních symbolech, vynechané nuly.</li><li>Rozdíly mezi zaplacenou částkou a hodnotou faktury, například o zaokrouhlení.</li></ul>'],
        ['Jak na to', '<ol><li>Každou fakturu plaťte zvlášť, pokud to jde.</li><li>Když platíte víc faktur jednou platbou, napište jejich čísla do zprávy pro příjemce.</li><li>Šablony plateb v bankovnictví pravidelně kontrolujte, hlavně u nájmů a paušálů.</li></ol>']
      ],
      navic: 'Totéž platí obráceně: na vydaných fakturách mějte variabilní symbol vždy vyplněný a viditelný. Ideálně použijte i QR kód, ať odběrateli usnadníte placení.'
    } },
  { id: 'datova-schranka', druh: 'Technika', titulek: 'Datovou schránku si propojte s e-mailem.',
    text: 'Zapněte si upozornění na nové zprávy do e-mailu. Zpráva se považuje za doručenou nejpozději 10. den po dodání, i když se do schránky vůbec nepřihlásíte.',
    delsi: {
      lead: 'Datová schránka nemá zvoneček. Kdo se do ní pravidelně nedívá, může se o výzvě z úřadu dozvědět až po lhůtě.',
      casti: [
        ['Co hlídat', '<ul><li><strong>Doručení fikcí.</strong> Desátým dnem od dodání je zpráva doručená a začínají běžet lhůty.</li><li><strong>Mazání zpráv.</strong> Doručené zprávy se ze schránky po 90 dnech mažou. Důležité si stáhněte nebo uložte do datového trezoru.</li></ul>'],
        ['Jak na to', '<ol><li>Přihlaste se do datové schránky a v nastavení zapněte notifikace na e-mail.</li><li>Zadejte adresu, kterou opravdu čtete.</li><li>Zvažte, jestli dát přístup i své účetní jako pověřené osobě. Uvidí výzvy úřadů včas.</li></ol>']
      ],
      navic: 'Upozornění přijde jen jako oznámení. Samotný obsah zprávy si vždy přečtěte v datové schránce.'
    } },
  { id: 'uctenky', druh: 'Provoz', titulek: 'Účtenky vyblednou dřív, než si myslíte.',
    text: 'Některé účtenky jsou tištěné na tepelném papíře a za pár měsíců z nich nemusí být nic čitelné. Vyfoťte je hned po nákupu a fotku pošlete spolu s ostatními doklady.' },
  { id: 'soukrome-platby', druh: 'Provoz', titulek: 'Soukromá platba z firemního účtu? Napište k ní poznámku.',
    text: 'Omyl se stane každému. Když u platby uvedete, že jde o soukromý výdaj, účetní ji správně zaúčtuje a nemusí se doptávat na každou položku z výpisu.' },
  { id: 'schranka-na-doklady', druh: 'Technika', titulek: 'Ať faktury chodí rovnou do schránky na doklady.',
    text: 'Většina dodavatelů umí posílat faktury e-mailem. Dejte jim místo své adresy adresu schránky na doklady a nemusíte nic přeposílat ani hlídat. Předem si ale ujasněte, kdo faktury schvaluje a kdy se platí. Jeden správný postup neexistuje, záleží na vaší firmě.',
    delsi: {
      lead: 'Přeposílání faktur je drobná práce, která se snadno odloží. Když faktury chodí rovnou na správné místo, nic se neztratí.',
      casti: [
        ['Kde začít', '<p>Projděte si pravidelné dodavatele: telefon, internet, energie, software, nájem. U nich se nastavení vyplatí nejvíc, protože faktura chodí každý měsíc.</p>'],
        ['Jak na to', '<ol><li>Ve svém účtu u dodavatele najděte nastavení fakturace nebo kontaktů.</li><li>Fakturační e-mail změňte na adresu schránky na doklady příslušného systému.</li><li>Kde jde zadat víc adres, nechte tam i svou, ať o fakturách víte.</li></ol>']
      ],
      navic: 'Kde to dodavatel neumí, nastavte si v e-mailu pravidlo, které faktury do schránky přepošle samo.'
    } },
  { id: 'zmena-uctu', druh: 'Provoz', titulek: 'Nový bankovní účet? Dejte vědět účetní.',
    text: 'Nový účet musíme znát kvůli výpisům a párování plateb. U plátců DPH se navíc nový účet hlásí finančnímu úřadu, aby byl zveřejněný v registru plátců.' },
  { id: 'vypisy-data', druh: 'Technika', titulek: 'Výpisy z banky chtějte i v datovém formátu.',
    text: 'Kromě PDF si nechte posílat výpis také jako datový soubor (GPC, ABO nebo XML). Účetní program ho načte a platby spáruje sám, bez přepisování. Ještě lepší je, když banka umí napojení přes API přímo do účetnictví.' }
];

(function () {
  const INTERVAL = 9000;
  const IKONA = { 'Technika': 'i-screen', 'Provoz': 'i-pencil' };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const body = document.getElementById('tipBody');
  if (!body) return;
  const counter = document.getElementById('tipCounter');
  const bar = document.getElementById('tipBar');
  const pauseBtn = document.getElementById('tipPause');
  const moreBtn = document.getElementById('tipMore');
  const card = document.querySelector('.tip-card');
  const dialog = document.getElementById('tipDialog');
  const article = document.getElementById('tipArticle');

  let seznam = TIPY.slice();
  let i = Math.floor(Math.random() * seznam.length);
  let zastaveno = reduce;
  let najeto = false;
  let ubehlo = 0;
  let posledni = performance.now();

  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function vykresli(smer) {
    const t = seznam[i];
    body.innerHTML =
      '<div class="tc-tip' + (smer < 0 ? ' back' : '') + '">' +
        '<div class="tc-top"><span class="tc-icon"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#' + IKONA[t.druh] + '"/></svg></span>' +
        '<span class="tc-tag">' + esc(t.druh) + '</span></div>' +
        '<h4>' + esc(t.titulek) + '</h4><p>' + esc(t.text) + '</p>' +
      '</div>';
    counter.textContent = (i + 1) + ' / ' + seznam.length;
    moreBtn.hidden = !t.delsi;
    ubehlo = 0;
    bar.style.width = '0%';
  }

  function tlacitkoPauzy() {
    pauseBtn.innerHTML = zastaveno
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 5v14l11-7z"/></svg>Pokračovat'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>Přečíst tip';
    pauseBtn.setAttribute('aria-label', zastaveno ? 'Pokračovat ve střídání tipů' : 'Zastavit střídání a přečíst tip');
  }

  function posun(krok) {
    i = (i + krok + seznam.length) % seznam.length;
    vykresli(krok);
  }

  function smycka(ted) {
    const dt = ted - posledni;
    posledni = ted;
    if (!zastaveno && !najeto && !document.hidden && !dialog.open) {
      ubehlo += dt;
      if (ubehlo >= INTERVAL) posun(1);
      else bar.style.width = (ubehlo / INTERVAL * 100) + '%';
    }
    requestAnimationFrame(smycka);
  }

  function otevriDelsi() {
    const t = seznam[i];
    if (!t.delsi) return;
    const d = t.delsi;
    article.innerHTML =
      '<button class="tip-close" type="button" id="tipClose" aria-label="Zavřít">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<span class="tc-tag">' + esc(t.druh) + '</span>' +
      '<h2 id="tipDialogTitle">' + esc(t.titulek) + '</h2>' +
      '<p class="lead">' + esc(d.lead) + '</p>' +
      d.casti.map(function (c) { return '<h3>' + esc(c[0]) + '</h3>' + c[1]; }).join('') +
      (d.navic ? '<div class="box"><span class="hand">Tip navíc</span>' + esc(d.navic) + '</div>' : '') +
      '<p class="url">Odkaz na tip: <a href="#tip-' + esc(t.id) + '">accurata.cz/#tip-' + esc(t.id) + '</a></p>';
    document.getElementById('tipClose').addEventListener('click', zavri);
    if (location.hash !== '#tip-' + t.id) history.replaceState(null, '', '#tip-' + t.id);
    dialog.showModal();
  }

  // Odkaz accurata.cz/#tip-<id> otevře rovnou delší verzi tipu
  function otevriZOdkazu() {
    const m = location.hash.match(/^#tip-(.+)$/);
    if (!m) return;
    const idx = TIPY.findIndex(function (t) { return t.id === m[1]; });
    if (idx < 0) return;
    seznam = TIPY.slice();
    i = idx;
    zastaveno = true;
    tlacitkoPauzy();
    vykresli(1);
    document.getElementById('tipy').scrollIntoView();
    if (TIPY[idx].delsi && !dialog.open) otevriDelsi();
  }

  function bezOdkazu() {
    if (location.hash.indexOf('#tip-') === 0) history.replaceState(null, '', location.pathname + location.search);
  }
  function zavri() { dialog.close(); bezOdkazu(); }
  dialog.addEventListener('close', bezOdkazu);
  dialog.addEventListener('cancel', bezOdkazu);
  window.addEventListener('hashchange', otevriZOdkazu);

  pauseBtn.addEventListener('click', function () { zastaveno = !zastaveno; tlacitkoPauzy(); });
  moreBtn.addEventListener('click', otevriDelsi);
  document.getElementById('tipNext').addEventListener('click', function () { posun(1); });
  document.getElementById('tipPrev').addEventListener('click', function () { posun(-1); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) zavri(); });

  card.addEventListener('mouseenter', function () { najeto = true; });
  card.addEventListener('mouseleave', function () { najeto = false; });
  card.addEventListener('focusin', function () { najeto = true; });
  card.addEventListener('focusout', function () { najeto = false; });

  let startX = null;
  body.addEventListener('pointerdown', function (e) { startX = e.clientX; });
  body.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) posun(dx < 0 ? 1 : -1);
  });

  document.querySelectorAll('.tc-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      const f = chip.dataset.f;
      document.querySelectorAll('.tc-chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      seznam = f === 'all' ? TIPY.slice() : TIPY.filter(function (t) { return t.druh === f; });
      i = 0;
      vykresli(1);
    });
  });

  tlacitkoPauzy();
  vykresli(1);
  otevriZOdkazu();
  requestAnimationFrame(smycka);
})();
