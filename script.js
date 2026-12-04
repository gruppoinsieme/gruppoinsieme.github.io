/* Gruppo Insieme — interazioni */
document.documentElement.classList.remove('no-js');
{
  /* menu su telefono */
  const btn = document.querySelector('.burger');
  const nav = document.getElementById('menu');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.querySelector('b').textContent = open ? 'Chiudi' : 'Menu';
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.querySelector('b').textContent = 'Menu'; btn.focus(); }
    });
  }

  /* comparsa allo scorrimento */
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  /* pulsanti "Copia" (codice fiscale, IBAN, email) */
  document.querySelectorAll('.copy').forEach(b => {
    const label = b.textContent;
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copiato ✓'; }
      catch (_) { b.textContent = 'Seleziona e copia'; }
      setTimeout(() => { b.textContent = label; }, 2200);
    });
  });

  /* galleria a schermo intero */
  const lb = document.getElementById('lb');
  if (lb) {
    const img = lb.querySelector('img'), cap = lb.querySelector('p');
    document.querySelectorAll('.gallery button').forEach(b => b.addEventListener('click', () => {
      const i = b.querySelector('img');
      img.src = i.src; img.alt = i.alt; const fc = b.closest('figure').querySelector('figcaption'); cap.textContent = fc ? fc.textContent : '';
      lb.showModal();
    }));
    lb.querySelector('.x').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }
}
