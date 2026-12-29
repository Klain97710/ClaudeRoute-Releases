// ClaudeRoute site: section entrances, the line map and the ticket-check demo.
// Every part leaves the content readable when this file fails to load.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* Entrances: each marked element shows itself once it reaches the screen. */
  const targets = document.querySelectorAll('[data-reveal], .metro');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.01 });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('is-in'));
  }

  /* Ticket check: pick a case, its ticket is checked again and stamped. */
  const picks = [...document.querySelectorAll('.pick')];
  const cases = [...document.querySelectorAll('.case')];
  const narrow = matchMedia('(max-width: 1100px)');
  let active = 0;
  let timer = 0;

  function check(ticket) {
    clearTimeout(timer);
    cases.forEach((c) => c.classList.remove('is-checking', 'is-stamped-now'));
    if (reduce.matches) return;
    ticket.classList.add('is-checking');
    timer = setTimeout(() => {
      ticket.classList.remove('is-checking');
      void ticket.offsetWidth; // restart the stamp animation
      ticket.classList.add('is-stamped-now');
    }, 850);
  }
  function select(i) {
    active = i;
    cases.forEach((c, k) => c.classList.toggle('is-active', k === i));
    picks.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    check(cases[i]);
  }
  picks.forEach((b, i) => b.addEventListener('click', () => {
    select(i);
    if (narrow.matches) cases[i].scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' });
  }));
  cases.forEach((c, i) => c.addEventListener('click', () => select(i)));

  // check the first ticket once, when the section comes into view
  const row = document.querySelector('.cases');
  if (row && 'IntersectionObserver' in window) {
    const once = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { check(cases[active]); once.disconnect(); }
    }, { threshold: 0.4 });
    once.observe(row);
  }
})();
