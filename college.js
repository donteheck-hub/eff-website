/* CFF navigation is intentionally independent from Main League's API and script. */
(() => {
  'use strict';
  const pages = [...document.querySelectorAll('#college-home > .page')];
  const nav = document.getElementById('cff-main-nav');
  const links = [...nav.querySelectorAll('[data-page]')];
  const menu = document.querySelector('.mobile-menu-toggle');
  const pageIds = new Set(pages.map(page => page.id));

  function setMenu(open) {
    nav.classList.toggle('mobile-nav-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  function currentPage() {
    const requested = location.hash.slice(1);
    return pageIds.has(requested) ? requested : 'home';
  }

  function showPage(scroll = false) {
    const selected = currentPage();
    pages.forEach(page => {
      const active = page.id === selected;
      page.hidden = !active;
      page.classList.toggle('active-page', active);
    });
    links.forEach(link => {
      const active = link.dataset.page === selected;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    setMenu(false);
    if (scroll) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  menu.addEventListener('click', () => {
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 1321px)').addEventListener('change', () => setMenu(false));
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('hashchange', () => showPage(true));

  const award = document.getElementById('cffAwardPosition');
  const awardList = document.querySelector('#cffAwardWatchList .home-dashboard-loading');
  award.addEventListener('change', () => {
    awardList.textContent = (award.value === 'heisman' ? 'Heisman' : award.value.toUpperCase()) + ' leaderboard — Under Construction.';
  });

  document.getElementById('cffCurrentYear').textContent = new Date().getFullYear();
  showPage();
})();
