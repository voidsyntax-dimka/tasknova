(() => {
  'use strict';
  const searchInput = document.getElementById('service-search');
  const chips = [...document.querySelectorAll('.filter-chip')];
  const cards = [...document.querySelectorAll('.service-card')];
  const emptyState = document.getElementById('empty-state');
  const modal = document.getElementById('site-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalDescriptionDefault = "This preview isn't connected to accounts or a mailing list yet. No information has been collected or sent. The next step is to connect a secure sign-up system before inviting the public.";
  const toast = document.getElementById('toast');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('main-nav');
  let activeFilter = 'all';
  let previousFocus = null;
  let toastTimer;

  document.getElementById('year').textContent = new Date().getFullYear();

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function updateCards() {
    const term = searchInput.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
      const matchesSearch = !term || (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(term);
      const show = matchesCategory && matchesSearch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    emptyState.hidden = visible > 0;
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      chips.forEach(item => {
        const active = item === chip;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateCards();
    });
  });
  searchInput.addEventListener('input', updateCards);
  document.getElementById('reset-filters').addEventListener('click', () => {
    searchInput.value = '';
    activeFilter = 'all';
    chips.forEach(chip => {
      const active = chip.dataset.filter === 'all';
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    updateCards();
  });

  function openModal(kind) {
    previousFocus = document.activeElement;
    modalTitle.innerHTML = "We're getting<br><span class=\"gradient-text\">ready to launch.</span>";
    modalDescription.textContent = modalDescriptionDefault;
    if (kind === 'service') {
      modalTitle.innerHTML = 'A service worth<br><span class="gradient-text">bringing to life.</span>';
      modalDescription.textContent = 'This is an example service category. Creator profiles, direct enquiries, booking and payment features will be added after the marketplace backend and safety checks are ready.';
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }
  document.querySelectorAll('[data-open-modal]').forEach(button => {
    button.addEventListener('click', () => openModal(button.dataset.openModal));
  });
  document.querySelectorAll('[data-service]').forEach(button => {
    button.addEventListener('click', () => openModal('service'));
  });
  modal.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.querySelector('.modal-done').addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      searchInput.focus();
      document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
    }
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));
  document.getElementById('back-to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // This static preview deliberately does not collect personal data or claim to process orders.
  updateCards();
})();
