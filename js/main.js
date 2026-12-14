// Santa Truth — main.js

// Mobile nav toggle
(function () {
  var hamburger = document.querySelector('.nav-hamburger');
  var navLinks  = document.querySelector('.nav-links');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
})();

// Join form — prevent actual submission and show a deadpan confirmation
(function () {
  var form = document.querySelector('.join-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nameInput  = form.querySelector('#join-name');
    var emailInput = form.querySelector('#join-email');
    var name       = nameInput ? nameInput.value.trim() : 'Citizen';

    // Replace form with confirmation message
    var confirmEl = document.createElement('p');
    confirmEl.style.cssText = [
      'font-family: var(--font-body)',
      'font-style: italic',
      'font-size: 1.05rem',
      'color: rgba(245,240,232,0.85)',
      'max-width: 480px',
      'margin: 0 auto',
      'line-height: 1.8',
    ].join(';');
    confirmEl.textContent = '\u201c' + name + '\u201d has been added to the registry. You will be contacted. Do not reach out first. We already know how to find you.';

    form.replaceWith(confirmEl);
  });
})();
