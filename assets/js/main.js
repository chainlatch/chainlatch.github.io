(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Sticky nav border
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = $('#burger');
  const links = $('#navLinks');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('a', links).forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }));
  }

  // Scroll reveal
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 3, 2) * 70}ms`; io.observe(el); });
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  // Hero guard-bot mini simulation
  const verify = $('#heroVerify');
  const spam = $('#heroSpam');
  const blocked = $('#heroBlocked');
  const status = $('#heroVerified');
  let busy = false;
  const reset = () => {
    if (!verify || !spam || !blocked || !status) return;
    verify.textContent = "✅ I'm human";
    verify.classList.remove('done');
    spam.classList.remove('strike', 'hidden');
    blocked.classList.add('hidden');
    status.textContent = 'Try it: tap “I\'m human”';
    busy = false;
  };
  if (verify && spam && blocked && status) {
    verify.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      verify.textContent = '✅ Verified';
      verify.classList.add('done');
      status.textContent = 'Verified — you can chat now';
      setTimeout(() => { spam.classList.add('strike'); }, 650);
      setTimeout(() => {
        blocked.classList.remove('hidden');
        status.textContent = 'Link deleted · warning 1/3 sent';
      }, 1250);
      setTimeout(reset, 5200);
    });
    reset();
  }

  // Keep only one FAQ item open at a time
  const faqs = $$('.faq details');
  faqs.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach(other => { if (other !== d) other.open = false; });
  }));

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
