(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const top = $('.top');
  const onS = () => top.classList.toggle('solid', scrollY > 40 || !top.classList.contains('top--over'));
  addEventListener('scroll', onS, { passive: true }); onS();
  let lang = 'sr';
  try { lang = localStorage.getItem('ve-lang') || 'sr'; } catch (e) {}
  const setLang = l => {
    lang = l; document.documentElement.lang = l;
    $$('[data-sr]').forEach(el => { el.textContent = el.dataset[l]; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    try { localStorage.setItem('ve-lang', l); } catch (e) {}
  };
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  if (lang !== 'sr') setLang(lang);
  const tabs = $$('.tab');
  tabs.forEach(t => t.addEventListener('click', () => {
    const f = t.dataset.f;
    tabs.forEach(x => x.setAttribute('aria-pressed', String(x === t)));
    $$('.g').forEach(g => { g.hidden = !(f === 'sve' || g.dataset.cat === f); });
  }));
  const lb = $('#lb'), img = $('#lbImg'); let set = [], i = 0;
  const show = k => { i = (k + set.length) % set.length; img.src = set[i].dataset.full; img.alt = $('img', set[i]).alt; };
  $$('.ph').forEach(b => b.addEventListener('click', () => { set = $$('.g:not([hidden]) .ph'); show(set.indexOf(b)); lb.showModal(); }));
  $('.lb-x').addEventListener('click', () => lb.close());
  $('.lb-p').addEventListener('click', () => show(i - 1));
  $('.lb-n').addEventListener('click', () => show(i + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target === img) lb.close(); });
  addEventListener('keydown', e => { if (!lb.open) return; if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  const f = $('#f');
  const iso = d => d.toISOString().slice(0, 10);
  f.in.min = iso(new Date());
  f.in.addEventListener('change', () => {
    if (!f.in.value) return;
    const n = new Date(f.in.value); n.setDate(n.getDate() + 1);
    f.out.min = iso(n);
    if (!f.out.value || f.out.value <= f.in.value) f.out.value = iso(n);
  });
  const fmt = v => v.split('-').reverse().join('.') + '.';
  f.addEventListener('submit', e => {
    e.preventDefault();
    const err = $('#err');
    if (!f.in.value || !f.out.value || f.out.value <= f.in.value) { err.hidden = false; return; }
    err.hidden = true;
    const n = Math.round((new Date(f.out.value) - new Date(f.in.value)) / 864e5);
    const extra = $$('[data-q]', f).filter(el => el.value).map(el => `\n${el.dataset['q' + (lang === 'en' ? 'en' : 'sr')]}: ${el.selectedOptions ? el.selectedOptions[0].textContent : el.value}`).join('');
    const t = lang === 'en'
      ? `Hello! I am interested in Apartman Vesta.\nCheck-in: ${fmt(f.in.value)}\nCheck-out: ${fmt(f.out.value)} (${n} ${n === 1 ? 'night' : 'nights'})\nGuests: ${f.g.value}` + extra
      : `Dobar dan! Zanima me smeštaj Apartman Vesta.\nDolazak: ${fmt(f.in.value)}\nOdlazak: ${fmt(f.out.value)} (noćenja: ${n})\nBroj gostiju: ${f.g.value}` + extra;
    window.open('https://wa.me/381607551313?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });
  $('#yr').textContent = new Date().getFullYear();
})();
