/* OneStep V2.1: progressive enhancement, no storage or tracking. */
(() => {
  'use strict';
  const body = document.body;
  const ar = document.documentElement.lang === 'ar';
  const menu = document.querySelector('.menu');
  const links = document.querySelector('.links');
  const disclosure = document.querySelector('.service-menu');
  const mobileNav = matchMedia('(max-width:1180px)');
  function closeNav(restoreFocus = false) {
    disclosure?.removeAttribute('open');
    links?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) menu?.focus();
  }
  menu?.addEventListener('click', () => {
    const open = links?.classList.toggle('open') ?? false;
    menu.setAttribute('aria-expanded', String(open));
    if (!open) disclosure?.removeAttribute('open');
  });
  links?.addEventListener('click', e => {
    if (e.target instanceof Element && e.target.closest('a')) closeNav();
  });
  document.addEventListener('click', e => {
    if (e.target instanceof Node && disclosure && !disclosure.contains(e.target)) disclosure.removeAttribute('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (disclosure?.open) { disclosure.open = false; disclosure.querySelector('summary')?.focus(); }
    else if (links?.classList.contains('open')) closeNav(true);
  });
  mobileNav.addEventListener('change', () => closeNav());
  // Preserve the inquiry flow. Service pages deep-link to a preselected service.
  const form = document.querySelector('form.form');
  if (form) {
    const select = form.querySelector('select[name="service"]');
    const preview = form.querySelector('.preview');
    const wa = form.querySelector('#wa');
    const submit = form.querySelector('button[type="submit"]');
    const requested = new URLSearchParams(location.search).get('service');
    if (requested && select) {
      const option = Array.from(select.options).find(o => o.dataset.slug === requested);
      if (option) select.value = option.value;
    }
    submit?.removeAttribute('disabled');
    const hidePreview = () => { if (preview) preview.hidden = true; if (wa) wa.hidden = true; };
    for (const name of ['name','company']) {
      const input = form.querySelector(`input[name="${name}"]`);
      input?.addEventListener('input', () => input.setCustomValidity(''));
    }
    form.addEventListener('input', hidePreview);
    form.addEventListener('change', hidePreview);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity() || !preview || !wa) return;
      const d = new FormData(form);
      const get = name => String(d.get(name) ?? '').trim();
      for (const name of ['name','company']) {
        if (!get(name)) {
          const input = form.querySelector(`input[name="${name}"]`);
          input?.setCustomValidity(ar ? 'يرجى إدخال قيمة صحيحة.' : 'Please enter a valid value.');
          input?.reportValidity();
          return;
        }
      }
      const msg = ar
        ? `السلام عليكم فريق OneStep، أرغب في طلب جلسة تقييم أولية.\nالاسم: ${get('name')}\nالشركة: ${get('company')}\nالخدمة: ${get('service')}\nالاحتياج: ${get('need') || 'يحدد لاحقًا'}`
        : `Hello OneStep, I would like an initial assessment.\nName: ${get('name')}\nCompany: ${get('company')}\nService: ${get('service')}\nNeeds: ${get('need') || 'To be discussed'}`;
      preview.textContent = msg;
      preview.hidden = false;
      wa.href = 'https://wa.me/966557792614?text=' + encodeURIComponent(msg);
      wa.hidden = false;
      wa.focus();
    });
  }
  // Subtle one-shot reveals: all content stays visible without JavaScript.
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const desktop = matchMedia('(min-width:851px)');
  const hero = document.querySelector('.hero');
  let observer = null;
  let raf = 0;
  function updateScroll() {
    raf = 0;
    if (reduced.matches) return;
    const height = document.documentElement.scrollHeight - innerHeight;
    const progress = height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0;
    body.style.setProperty('--scroll-progress', String(progress));
    if (hero && desktop.matches) {
      const r = hero.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const amount = Math.max(-12, Math.min(12, -r.top * 0.035));
        hero.style.setProperty('--hero-drift', `${amount.toFixed(2)}px`);
      }
    } else if (hero) hero.style.removeProperty('--hero-drift');
  }
  const schedule = () => { if (!raf && !reduced.matches) raf = requestAnimationFrame(updateScroll); };
  function enableMotion() {
    if (reduced.matches) return;
    body.classList.add('motion-ready');
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          observer?.unobserve(el);
          if (el.matches(':focus-within') || reduced.matches) continue;
          el.classList.add('motion-in');
          el.addEventListener('animationend', () => el.classList.remove('motion-in'), {once:true});
        }
      }, {threshold:0.12, rootMargin:'0px 0px -4% 0px'});
      const selectors = 'main section .eyebrow, main section h2, .service, .panel, .sectors>div, .step, .expertise>div, .challenge-card, .offer-card, .directory-card, .responsibility-note, #assessment .form';
      const elements = [...document.querySelectorAll(selectors)];
      for (const el of elements) {
        if (el.getBoundingClientRect().top < innerHeight * .9) continue;
        if (el.matches('.service,.panel,.sectors>div,.step,.expertise>div,.challenge-card,.offer-card,.directory-card')) {
          const index = Array.from(el.parentElement.children).indexOf(el);
          el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 65}ms`);
        }
        observer.observe(el);
      }
    }
    schedule();
  }
  function disableMotion() {
    observer?.disconnect();
    observer = null;
    body.classList.remove('motion-ready');
    document.querySelectorAll('.motion-in').forEach(el => el.classList.remove('motion-in'));
    hero?.style.removeProperty('--hero-drift');
    body.style.removeProperty('--scroll-progress');
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  reduced.addEventListener('change', () => reduced.matches ? disableMotion() : enableMotion());
  enableMotion();
})();
