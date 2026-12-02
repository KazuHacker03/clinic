// Ini-inject ang header at footer sa bawat page.
// Ang active link ay galing sa data-page ng <body>.
(function () {
  const page = document.body.dataset.page || '';

  const navItems = [
    { key: 'home',      label: 'Home',      href: 'index.html' },
    { key: 'services',  label: 'Services',  href: 'request-service.html' },
    { key: 'about',     label: 'About Us',  href: 'index.html#about' },
    { key: 'locations', label: 'Locations', href: 'index.html#locations' },
  ];

  const navLinks = navItems.map(i =>
    `<li class="nav-item">
       <a class="nav-link ${page === i.key ? 'active' : ''}" href="${i.href}">${i.label}</a>
     </li>`
  ).join('');

  const header = `
  <header class="site-header">
    <nav class="navbar navbar-expand-lg navbar-dark">
      <div class="container-fluid px-4 px-lg-5">
        <a class="navbar-brand brand" href="index.html">
          ${paw()}
          <span class="brand-text">
            <strong>GENTLE HANDS</strong>
            <small>ANIMAL CLINIC AND SHELTER</small>
          </span>
        </a>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#mainNav" aria-controls="mainNav"
                aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav mx-auto gap-lg-4">
            ${navLinks}
          </ul>
          <a class="btn btn-light header-cta" href="https://web.facebook.com/profile.php?id=100007697833749">Contact Us</a>
        </div>
      </div>
    </nav>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="row gy-4">
        <div class="col-md-4">
          <a class="brand" href="index.html">
            ${paw()}
            <span class="brand-text"><strong>GENTLE HANDS</strong><small>ANIMAL CLINIC AND SHELTER</small></span>
          </a>
        </div>
        <div class="col-6 col-md-4">
          <h6>Quick Links</h6>
          <a href="index.html">Home</a>
          <a href="services.html">Services</a>
          <a href="index.html#locations">Locations</a>
        </div>
        <div class="col-6 col-md-4">
          <h6>Services</h6>
          <a href="services.html">Consultation &amp; Check-Up</a>
          <a href="services.html">Pet Grooming</a>
          <a href="services.html">Vaccination &amp; Deworming</a>
          <a href="services.html">Wellness Check-Up</a>
        </div>
      </div>
      <p class="copyright">© 2026 Gentle Hands Animal Clinic and Shelter. Made with care for pets.</p>
    </div>
  </footer>`;

  function paw() {
    return `<svg class="brand-mark" width="40" height="40" viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="14" cy="26" rx="6" ry="8" fill="#b8e6d9"/>
      <ellipse cx="26" cy="14" rx="6" ry="8" fill="#b8e6d9"/>
      <ellipse cx="40" cy="14" rx="6" ry="8" fill="#b8e6d9"/>
      <ellipse cx="52" cy="26" rx="6" ry="8" fill="#b8e6d9"/>
      <path d="M32 30c-8 0-14 10-14 16 0 5 4 7 8 6 3-1 4-2 6-2s3 1 6 2c4 1 8-1 8-6 0-6-6-16-14-16z" fill="#7fd0bd"/>
    </svg>`;
  }

  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if (h) h.innerHTML = header;
  if (f) f.innerHTML = footer;
})();