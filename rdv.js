/* =========================================================
   POPUP DE PRISE DE RENDEZ-VOUS (commune à toutes les pages)
   Un bouton l'ouvre avec : data-rdv="Nom du process" data-rdv-from="Contexte" (et, au besoin, data-rdv-title="Titre de la popup")
   ========================================================= */
window.RDV = {
  /* À PERSONNALISER : le lien de votre type d'événement Calendly */
  calendly: 'https://calendly.com/sophiane-ammour/rendez-vous'
  /* Questions actuelles de cet événement, remplies dans cet ordre :
       a1. Le nom de votre entreprise      -> rempli par la popup
       a2. Votre numéro de téléphone       -> laissé au visiteur
       a3. Vous seriez intéressé par ?     -> choix de la liste, voir data-rdv-topic (texte identique à Calendly)
       a4. Process repéré sur le site      -> à ajouter en dernier dans Calendly (texte, facultatif)
     Si vous changez l'ordre des questions dans Calendly, adaptez a1, a3 et a4 plus bas. */
};
(() => {
  const ready = () => !RDV.calendly.includes('votre-lien');
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  document.head.insertAdjacentHTML('beforeend', `<style>
.rdv-btn{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:44px;padding:10px 19px;border-radius:999px;border:1px solid var(--ink);background:var(--surface);color:var(--ink);font:600 .9rem/1.2 var(--sans);text-align:center;cursor:pointer;transition:background .3s,color .3s}
.rdv-btn:hover{background:var(--ink);color:var(--bg)}
.rdv-link{display:inline-flex;align-items:center;min-height:32px;margin-top:4px;padding:0;border:0;background:none;color:var(--accent-ink);font:600 .88rem/1.3 var(--sans);text-align:left;text-decoration:underline;text-decoration-color:var(--accent-line);text-underline-offset:4px;cursor:pointer}
.rdv-link:hover{text-decoration-color:currentColor}
html.rdv-on{overflow:hidden;scrollbar-gutter:stable}
.rdv{width:min(540px,calc(100vw - 32px));max-width:none;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);margin:auto;padding:0;border:0;border-radius:22px;background:var(--surface);color:var(--ink);font-family:var(--sans);overflow:auto;overscroll-behavior:contain;box-shadow:0 30px 80px -20px rgba(31,30,28,.5)}
.rdv.wide{width:min(980px,calc(100vw - 32px))}
.rdv::backdrop{background:rgba(31,30,28,.55)}
.rdv[open]{animation:rdv-in .35s var(--ease)}
@keyframes rdv-in{from{opacity:0;transform:translateY(14px)}}
.rdv-in{padding:26px 30px 28px}
.rdv-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.rdv h2{margin:0;font-family:var(--serif);font-weight:400;font-size:clamp(1.5rem,4vw,1.9rem);line-height:1.15;letter-spacing:-.02em;text-wrap:balance;outline:none}
.rdv-x{flex:none;width:44px;height:44px;margin:-8px -10px 0 0;display:grid;place-items:center;border:0;border-radius:50%;background:none;cursor:pointer}
.rdv-x:hover{background:var(--bg)}
.rdv-x svg{width:20px;height:20px}
.rdv-pick{margin:18px 0 0;padding:14px 16px;border-radius:14px;background:var(--accent-soft)}
.rdv-pick span{display:block;font-size:.84rem;color:var(--ink-2)}
.rdv-pick b{display:block;margin-top:2px;font-weight:600;font-size:1.04rem;line-height:1.35}
.rdv-pick .tools{margin:10px 0 0}
.rdv form{display:grid;grid-template-columns:1fr 1fr;gap:16px 14px;margin-top:20px}
.rdv .f{min-width:0}
.rdv .full{grid-column:1/-1}
.rdv label{display:block;margin-bottom:6px;font-size:.9rem;font-weight:600}
.rdv input{width:100%;height:48px;padding:0 14px;border:1px solid #8F897E;border-radius:11px;background:#fff;color:var(--ink);font:400 1rem var(--sans)}
.rdv input:focus{outline:2px solid var(--accent);outline-offset:1px;border-color:var(--accent)}
.rdv input[aria-invalid=true]{border-color:#A8231A}
.rdv .err{margin:5px 0 0;font-size:.84rem;color:#A8231A}
.rdv-go{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;border:0;border-radius:999px;background:var(--accent);color:#fff;font:600 1rem/1 var(--sans);cursor:pointer;text-decoration:none}
.rdv-go:hover{background:var(--accent-ink)}
.rdv-go svg{width:17px;height:17px}
.rdv small{display:block;margin-top:10px;font-size:.82rem;line-height:1.45;color:var(--ink-2)}
.rdv-sub{display:flex;flex-wrap:wrap;align-items:center;gap:2px 18px;margin:8px 0 0;font-size:.94rem;color:var(--ink-2)}
.rdv-sub b{color:var(--ink);font-weight:600}
.rdv-cal{position:relative;margin-top:16px;border-radius:14px;overflow:hidden;background:#fff;border:1px solid var(--line)}
.rdv-cal .box{min-width:0;height:min(680px,calc(100dvh - 210px));min-height:420px}
.rdv-cal iframe{display:block;width:100%;height:100%;border:0}
.rdv-wait{position:absolute;inset:0;display:grid;place-items:center;padding:20px;text-align:center;line-height:1.7;color:var(--ink-2);pointer-events:none}
.rdv-wait a{pointer-events:auto;color:var(--accent-ink);font-weight:600}
.rdv-cal .calendly-spinner{display:none}
.rdv-msg{display:grid;place-items:center;align-content:center;gap:14px;min-height:300px;padding:28px 22px;text-align:center;color:var(--ink-2)}
.rdv-msg p{margin:0;max-width:30em}
.rdv-msg .rdv-go{width:auto;padding:0 24px}
.rdv-done{margin:14px 0 22px;color:var(--ink-2);line-height:1.55}
@media (max-width:599px){
  .rdv,.rdv.wide{width:100vw;max-height:94dvh;margin:auto 0 0;border-radius:22px 22px 0 0}
  .rdv-in{padding:20px 18px 22px}
  .rdv-cal{margin-inline:-8px}
}
@media (prefers-reduced-motion:reduce){ .rdv[open]{animation:none} }
</style>`);

  const field = (id, label, type, auto, cls = '') => `<div class="f ${cls}"><label for="rdv-${id}">${label}</label><input id="rdv-${id}" name="${id}" type="${type}" autocomplete="${auto}" required aria-describedby="rdv-${id}-e"><p class="err" id="rdv-${id}-e" hidden></p></div>`;
  const d = document.createElement('dialog');
  d.className = 'rdv'; d.setAttribute('aria-labelledby', 'rdv-t');
  d.innerHTML = `<div class="rdv-in">
    <div class="rdv-top"><h2 id="rdv-t" tabindex="-1"></h2><button class="rdv-x" type="button" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div data-rdv-step="1">
      <div class="rdv-pick"><span class="from"></span><b class="what"></b><div class="logos"></div></div>
      <form novalidate>
        ${field('prenom', 'Prénom', 'text', 'given-name')}${field('nom', 'Nom', 'text', 'family-name')}
        ${field('email', 'E-mail professionnel', 'email', 'email', 'full')}${field('entreprise', 'Entreprise', 'text', 'organization', 'full')}
        <div class="full"><button class="rdv-go" type="submit">Choisir un créneau ${ARROW}</button>
        <small>Ces informations sont transmises à Calendly, qui gère la réservation.</small></div>
      </form>
    </div>
    <div data-rdv-step="2" hidden>
      <p class="rdv-sub"><span>À propos de : <b class="what"></b></span><button class="rdv-link back" type="button">Modifier mes informations</button></p>
      <div class="rdv-cal"></div>
    </div>
    <div data-rdv-step="3" hidden>
      <p class="rdv-done">Nous parlerons de « <b class="what"></b> ». La confirmation est envoyée à <b class="mail"></b>.</p>
      <button class="rdv-go rdv-end" type="button">Revenir à la page</button>
    </div>
  </div>`;
  document.body.appendChild(d);

  const $ = s => d.querySelector(s), form = $('form'), cal = $('.rdv-cal'), title = $('#rdv-t');
  const TITLES = { 1: 'Parlons de ce process dans votre entreprise', 2: 'Choisissez votre créneau', 3: 'Votre rendez-vous est réservé' };
  let step = 1, pick = {}, run = 0;

  const show = n => {
    step = n; run++;
    d.querySelectorAll('[data-rdv-step]').forEach(e => e.hidden = +e.dataset.rdvStep !== n);
    d.classList.toggle('wide', n === 2);
    title.textContent = n === 1 ? pick.title : TITLES[n]; d.scrollTop = 0;
    if (n !== 2) cal.innerHTML = '';
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-rdv]'); if (!b) return;
    pick = { what: b.dataset.rdv, from: b.dataset.rdvFrom || '', topic: b.dataset.rdvTopic || 'Automatisation de vos processus', title: b.dataset.rdvTitle || TITLES[1] };
    d.querySelectorAll('.what').forEach(x => x.textContent = pick.what);
    $('.from').textContent = pick.from;
    const card = b.closest('.card'), logos = card && card.querySelector('.tools');
    $('.logos').replaceChildren(...(logos ? [logos.cloneNode(true)] : []));
    show(1);
    document.documentElement.classList.add('rdv-on');
    d.showModal(); title.focus();
  });
  const clean = () => { document.documentElement.classList.remove('rdv-on'); run++; cal.innerHTML = ''; };
  const close = () => { d.close(); clean(); };
  d.addEventListener('close', () => { if (!d.open) clean(); });
  $('.rdv-x').addEventListener('click', close); $('.rdv-end').addEventListener('click', close);
  // Clic à côté : ferme, sauf pendant le choix du créneau
  d.addEventListener('mousedown', e => { if (e.target === d && step !== 2) close(); });
  $('.back').addEventListener('click', () => { show(1); $('#rdv-prenom').focus(); });

  /* ---------- Formulaire ---------- */
  const EMPTY = { prenom: 'Indiquez votre prénom.', nom: 'Indiquez votre nom.', email: 'Indiquez votre e-mail.', entreprise: 'Indiquez le nom de votre entreprise.' };
  const check = i => {
    const v = i.value.trim(), err = document.getElementById(i.id + '-e');
    const bad = !v ? EMPTY[i.name] : i.type === 'email' && !/^\S+@\S+\.\S{2,}$/.test(v) ? 'Vérifiez l’adresse, par exemple prenom@entreprise.fr.' : '';
    err.textContent = bad; err.hidden = !bad; i.setAttribute('aria-invalid', !!bad);
    return !bad;
  };
  const inputs = [...form.querySelectorAll('input')];
  inputs.forEach(i => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') check(i); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const wrong = inputs.filter(i => !check(i));
    if (wrong.length) return wrong[0].focus();
    show(2); title.focus(); calendar();
  });

  /* ---------- Calendrier Calendly ---------- */
  let lib, prefill = null;
  const load = () => lib = lib || new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.onload = ok; s.onerror = () => { lib = null; s.remove(); ko(); };
    document.head.appendChild(s);
  });
  const message = html => { cal.innerHTML = `<div class="rdv-msg">${html}</div>`; };

  async function calendar() {
    const mine = run, v = Object.fromEntries(inputs.map(i => [i.name, i.value.trim()]));
    if (!ready()) return message('<p><b>Le calendrier Calendly s’affichera ici.</b></p><p>Il reste à renseigner votre lien Calendly en haut du fichier rdv.js.</p>');
    message('<p role="status">Chargement du calendrier…</p>');
    try { await load(); } catch (e) {
      if (mine === run) message(`<p>Le calendrier ne s’est pas chargé. Vous pouvez réserver directement sur Calendly.</p><a class="rdv-go" href="${RDV.calendly}" target="_blank" rel="noopener">Ouvrir Calendly</a>`);
      return;
    }
    if (mine !== run) return;                          // popup fermée entre-temps
    cal.innerHTML = '<div class="box"></div><div class="rdv-wait" role="status"><p>Chargement du calendrier…</p></div>';
    setTimeout(() => {                                 // attente trop longue : accès direct
      const w = mine === run && $('.rdv-wait');
      if (w) w.innerHTML = `<p>Le calendrier met du temps à s’afficher.<br><a href="${RDV.calendly}" target="_blank" rel="noopener">Ouvrir Calendly dans un nouvel onglet</a></p>`;
    }, 15000);
    const url = new URL(RDV.calendly);
    url.searchParams.set('hide_event_type_details', '1');
    url.searchParams.set('primary_color', 'b8492a');   // pris en compte à partir du forfait payant
    prefill = {
      name: `${v.prenom} ${v.nom}`, firstName: v.prenom, lastName: v.nom, email: v.email,
      customAnswers: { a1: v.entreprise, a3: pick.topic, a4: pick.from ? `${pick.what} (${pick.from})` : pick.what }
    };
    Calendly.initInlineWidget({
      url: url.href, parentElement: cal.firstChild, prefill,
      utm: { utmSource: 'site', utmContent: pick.what }   // le process apparaît aussi dans le suivi Calendly
    });
  }
  addEventListener('message', e => {
    if (e.origin !== 'https://calendly.com' || !e.data || step !== 2 || !d.open) return;
    if (e.data.event === 'calendly.event_type_viewed') {
      const w = $('.rdv-wait'), f = cal.querySelector('iframe');
      if (w) w.remove();
      // Calendly envoie le préremplissage au chargement, parfois avant que son formulaire soit prêt : on le renvoie ici
      const { customAnswers, ...who } = prefill;
      if (f) f.contentWindow.postMessage({ event: 'calendly.prefill', payload: { ...who, ...customAnswers } }, 'https://calendly.com');
    }
    if (e.data.event !== 'calendly.event_scheduled') return;
    $('.mail').textContent = form.email.value.trim();
    show(3); title.focus();
  });
})();
