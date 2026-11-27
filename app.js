(() => {
  const menuButton = document.querySelector('#menu-open');
  const nav = document.querySelector('#primary-nav');
  const searchOverlay = document.querySelector('#search-overlay');
  const searchOpen = document.querySelector('#search-open');
  const searchClose = document.querySelector('#search-close');
  const searchInput = document.querySelector('#search-input');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const newsCards = [...document.querySelectorAll('#news-grid .news-card')];
  const emptyState = document.querySelector('#empty-state');
  let activeFilter = 'all';

  // Show a localized date in Tanzania time.
  const dateNode = document.querySelector('#current-date');
  if (dateNode) {
    dateNode.textContent = new Intl.DateTimeFormat('sw-TZ', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Dar_es_Salaam'
    }).format(new Date());
  }
  const yearNode = document.querySelector('#year');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  // Mobile navigation.
  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Funga menyu' : 'Fungua menyu');
  });
  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  // Category filters and search share the same filtering function.
  function filterNews() {
    const query = (searchInput?.value || '').trim().toLocaleLowerCase('sw');
    let visible = 0;
    newsCards.forEach((card) => {
      const category = card.dataset.category || '';
      const matchesCategory = activeFilter === 'all' || category === activeFilter;
      const matchesQuery = !query || card.textContent.toLocaleLowerCase('sw').includes(query);
      const show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (emptyState) emptyState.hidden = visible > 0;
  }
  filters.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';
      filters.forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle('active', selected);
        filter.setAttribute('aria-pressed', String(selected));
      });
      filterNews();
    });
  });

  // Search dialog controls.
  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => searchInput?.focus(), 30);
  }
  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.hidden = true;
    document.body.style.overflow = '';
    searchOpen?.focus();
  }
  searchOpen?.addEventListener('click', openSearch);
  searchClose?.addEventListener('click', closeSearch);
  searchOverlay?.addEventListener('click', (event) => {
    if (event.target === searchOverlay) closeSearch();
  });
  searchInput?.addEventListener('input', filterNews);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && searchOverlay && !searchOverlay.hidden) closeSearch();
  });
})();
