(() => {
  const header = document.querySelector('.site-header');
  const pages = [
    ['index.html', 'Home'],
    ['offerings.html', 'Offerings'],
    ['projects.html', 'Projects'],
    ['us.html', 'What Sets Us Apart'],
    ['about.html', 'Who We Are'],
    ['contact.html', 'Contact'],
  ];
  const file = location.pathname.split('/').pop() || 'index.html';
  const current = header.dataset.page || file;
  const links = pages.map(([href, label]) => {
    const active = href === current ? ' aria-current="page"' : '';
    return `<a href="${href}"${active}>${label}</a>`;
  });

  header.innerHTML = `
    <a class="site-logo" href="index.html" aria-label="Kudlow home">
      <img src="https://kudlowadvisory.com/images/logo.png" alt="Kudlow Advisory">
    </a>
    <button type="button" class="site-menu" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
    <nav id="site-nav" aria-label="Main navigation">${links.join('')}</nav>
  `;

  const toggle = header.querySelector('.site-menu');
  const mobile = window.matchMedia('(max-width: 1050px)');
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => setOpen(false));
  window.addEventListener('pageshow', () => setOpen(false));
})();
