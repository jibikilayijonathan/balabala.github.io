/* ================================================================
   AFRO FEST BALABALA — script.js
   ================================================================ */

/* ──────────────────────────────────────────────
   PAGE ROUTING — navigation single-page (SPA-lite)
   ────────────────────────────────────────────── */
function showPage(id, linkEl) {
  // Masquer toutes les pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Afficher la page cible
  const target = document.getElementById(id);
  if (target) target.classList.add('active');

  // Mettre à jour les liens actifs dans la navbar
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });

  // Remonter en haut de page
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ──────────────────────────────────────────────
   MENU HAMBURGER (mobile)
   ────────────────────────────────────────────── */
function toggleMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileNav');
  const open = menu.classList.toggle('open');
  btn.classList.toggle('open', open);
  // Bloquer le scroll du body lorsque le menu est ouvert
  document.body.style.overflow = open ? 'hidden' : '';
  btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
}

/* ──────────────────────────────────────────────
   VALIDATION + ENVOI DU FORMULAIRE DE CONTACT
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {

  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // — Valider le nom —
    const nameVal = document.getElementById('inp-name').value.trim();
    const fgName  = document.getElementById('fg-name');
    fgName.classList.toggle('error', !nameVal);
    if (!nameVal) valid = false;

    // — Valider l'email —
    const emailVal = document.getElementById('inp-email').value.trim();
    const fgEmail  = document.getElementById('fg-email');
    const emailOk  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    fgEmail.classList.toggle('error', !emailOk);
    if (!emailOk) valid = false;

    // — Valider le message —
    const msgVal = document.getElementById('inp-message').value.trim();
    const fgMsg  = document.getElementById('fg-message');
    fgMsg.classList.toggle('error', !msgVal);
    if (!msgVal) valid = false;

    if (!valid) return;

    // — Simulation d'envoi (mode démo) —
    const banner = document.getElementById('form-success');
    banner.classList.add('show');
    form.reset();
    setTimeout(() => banner.classList.remove('show'), 6000);

    /*
     * ── ACTIVER FORMSPREE (vrai envoi d'email) ──
     * 1. Créez un compte sur https://formspree.io
     * 2. Créez un formulaire et copiez votre ID (ex : "xrgvknab")
     * 3. Dans index.html, ajoutez sur la balise <form> :
     *    action="https://formspree.io/f/VOTRE_ID"  method="POST"
     * 4. Supprimez les 3 lignes de simulation ci-dessus
     *    et décommentez le bloc suivant :
     *
     * fetch('https://formspree.io/f/VOTRE_ID', {
     *   method: 'POST',
     *   headers: { 'Accept': 'application/json' },
     *   body: new FormData(form)
     * }).then(r => {
     *   if (r.ok) { banner.classList.add('show'); form.reset(); }
     * });
     */
  });

  /* ──────────────────────────────────────────────
     SCROLL — légère ombre sur la navbar au scroll
     ────────────────────────────────────────────── */
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.boxShadow =
      window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,.5)' : 'none';
  });

});
