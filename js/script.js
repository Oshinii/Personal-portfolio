// Mobile nav toggle and simple form handler
document.addEventListener('DOMContentLoaded', function () {
  // Elements
  const nav = document.getElementById('siteNav');
  const btn = document.getElementById('navToggle');
  const yearEl = document.getElementById('year');
  const form = document.getElementById('contactForm');

  // Mobile nav toggle with aria
  if (btn) {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  // Close mobile nav on link click
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }));

  // set year in footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact form - show success message and clear fields
  if (form) {
    const status = document.getElementById('formStatus');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        if (status) {
          status.textContent = 'Please complete all fields.';
          status.className = 'form-note form-success';
        }
        return;
      }

      form.reset();
      if (status) {
        status.textContent = 'Message sent successfully!';
        status.className = 'form-note form-success';
      }
    });
  }

  // Reveal on scroll using IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Animate skill bars when visible
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.bar > div').forEach(b => {
          const pct = b.style.getPropertyValue('--pct') || b.getAttribute('data-pct') || '75%';
          b.style.width = pct;
        });
        skillsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const skillsSection = document.querySelector('.skills');
  if (skillsSection) skillsObserver.observe(skillsSection);
});