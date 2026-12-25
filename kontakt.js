// Deine Angaben für Impressum und Datenschutz, nur hier eintragen (Webseite und App nutzen beide diese Datei).
// Die E-Mail steht absichtlich in zwei Teilen: So finden Spam-Roboter sie nicht im Quelltext. Menschen sehen sie normal.
window.KONTAKT = {
  name: 'Efe Sahin',
  anschrift: 'Gontermannstraße 8, 12101 Berlin',        // z. B. 'c/o Firma, Musterstraße 1, 12345 Berlin' (kein Postfach)
  mail: ['danno1915', 'gmail.com'],       // z. B. ['heimweg.app', 'gmail.com'], am besten eine eigene Adresse nur für die App
  telefon: '',          // freiwillig, leer = Zeile fehlt
};
window.kontaktFill = (root) => {
  const k = window.KONTAKT, mail = k.mail[0] && k.mail[1] ? k.mail.join('@') : '';
  for (const el of root.querySelectorAll('[data-k]')) {
    const was = el.dataset.k, wert = was === 'mail' ? mail : k[was];
    if (was === 'telefon') { el.hidden = !wert; el.textContent = wert ? 'Telefon: ' + wert : ''; continue; }
    el.textContent = wert || 'wird vor der Veröffentlichung ergänzt';
    if (was === 'mail' && wert) { const a = document.createElement('a'); a.href = 'mailto:' + wert; a.textContent = wert; el.replaceChildren(a); }
  }
};
window.kontaktFill(document);
