document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.hero, .about, .projects, .skills, .contact, .project');
  const hero = document.querySelector('.hero');
  const heroPhoto = document.querySelector('.profile-photo');
  const heroContent = document.querySelector('.hero-content');
  const contactForm = document.querySelector('#contact-form');

  revealElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(28px)';
    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    element.dataset.delay = `${Math.min(0.1 + index * 0.05, 0.45)}s`;
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      target.style.opacity = '1';
      target.style.transform = 'translateY(0)';
      target.style.transitionDelay = target.dataset.delay || '0s';
      observer.unobserve(target);
    });
  }, {
    threshold: 0.18,
    rootMargin: '0px 0px -80px 0px',
  });

  revealElements.forEach((element) => revealObserver.observe(element));

  if (hero && heroPhoto && heroContent) {
    hero.addEventListener('mousemove', (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroPhoto.style.transform = `translate3d(${x * 18}px, ${y * 18}px, 0) scale(1.01)`;
      heroContent.style.transform = `translate3d(${x * 10}px, ${y * 10}px, 0)`;
    });

    hero.addEventListener('mouseleave', () => {
      heroPhoto.style.transform = 'translate3d(0, 0, 0) scale(1)';
      heroContent.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const submitButton = contactForm.querySelector('button[type="submit"]');
      submitButton.textContent = 'Envoyé !';
      submitButton.disabled = true;
      submitButton.style.transform = 'scale(0.98)';

      setTimeout(() => {
        submitButton.textContent = 'Envoyer';
        submitButton.disabled = false;
        submitButton.style.transform = 'scale(1)';
      }, 1600);
    });
  }
});
