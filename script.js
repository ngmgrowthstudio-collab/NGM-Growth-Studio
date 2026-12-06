const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-nav');
const mobileLayout = window.matchMedia('(max-width: 780px)');

// Basic accessibility safeguards
document.documentElement.setAttribute('lang', document.documentElement.getAttribute('lang') || 'en');

if (menu) {
  menu.setAttribute('aria-label', menu.getAttribute('aria-label') || 'Main navigation');
}

if (menuToggle && menu) {
  menuToggle.hidden = false;
  menuToggle.setAttribute('type', 'button');
  menuToggle.setAttribute('aria-controls', 'main-nav');

  function setMenu(isOpen) {
    menu.hidden = mobileLayout.matches && !isOpen;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  setMenu(false);

  mobileLayout.addEventListener('change', () => setMenu(false));

  menuToggle.addEventListener('click', () => {
    setMenu(menu.hidden);
  });

  menu.addEventListener('click', (event) => {
    if (mobileLayout.matches && event.target.closest('a')) {
      setMenu(false);
    }
  });

  document.querySelector('.site-header')?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileLayout.matches && !menu.hidden) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}

// Fix empty / unclear sticky CTA link
const stickyCta = document.querySelector('.sticky-cta');

if (stickyCta) {
  stickyCta.setAttribute('aria-label', 'Find Your Next Growth Move');

  const hasReadableText = stickyCta.textContent.trim().length > 0;

  if (!hasReadableText) {
    const label = document.createElement('span');
    label.textContent = 'Find Your Next Growth Move';
    stickyCta.appendChild(label);
  }
}

// Ensure icon-only links/buttons have usable labels where possible
for (const element of document.querySelectorAll('a, button')) {
  const hasText = element.textContent.trim().length > 0;
  const hasLabel = element.hasAttribute('aria-label') || element.hasAttribute('aria-labelledby');

  if (!hasText && !hasLabel) {
    const href = element.getAttribute('href');

    if (href === '#growth') {
      element.setAttribute('aria-label', 'Find Your Next Growth Move');
    } else if (href === '#main') {
      element.setAttribute('aria-label', 'Skip to content');
    }
  }
}

// Growth picker status updates
const growthPicker = document.querySelector('.growth-picker');
const growthStatus = document.querySelector('#growth-status');

if (growthPicker && growthStatus) {
  growthPicker.addEventListener('change', (event) => {
    const path = event.target.id.replace('path-', '');
    const heading = growthPicker.querySelector(`[data-path="${path}"] h3`);

    if (heading) {
      growthStatus.textContent = `Recommended starting point: ${heading.textContent}.`;
    }
  });
}

function openLinkedPackage() {
  const matchingPackage = document.querySelector('.service:target details');

  if (matchingPackage) {
    matchingPackage.open = true;
  }
}

window.addEventListener('hashchange', openLinkedPackage);
openLinkedPackage();

if (growthPicker) {
  growthPicker.addEventListener('click', (event) => {
    const link = event.target.closest('.recommendation a');

    if (link?.hash === window.location.hash) {
      openLinkedPackage();
    }
  });
}

// Hero image fallback
const heroImage = document.querySelector('.hero-figure img');

if (heroImage) {
  function useLocalImage() {
    heroImage.parentElement?.querySelector('source')?.remove();
  }

  heroImage.addEventListener('error', useLocalImage, { once: true });

  if (heroImage.complete && !heroImage.naturalWidth) {
    useLocalImage();
  }
}

// Sticky CTA behavior
if (stickyCta && 'IntersectionObserver' in window) {
  const hero = document.querySelector('.hero');
  const growth = document.querySelector('.growth');
  const contact = document.querySelector('.contact');
  const footer = document.querySelector('.footer');
  const sections = [hero, growth, contact, footer].filter(Boolean);
  const inView = new Set();

  if (hero && sections.length > 0) {
    const ctaObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          inView.add(target);
        } else {
          inView.delete(target);
        }
      }

      stickyCta.hidden = inView.size > 0 || hero.getBoundingClientRect().bottom > 0;
    });

    for (const section of sections) {
      ctaObserver.observe(section);
    }
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;

        target.classList.remove('awaiting-reveal');
        observer.unobserve(target);
      }
    });

    for (const element of document.querySelectorAll('[data-reveal]')) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;

      element.classList.add('awaiting-reveal');
      revealObserver.observe(element);
    }
  }
} else if (stickyCta) {
  stickyCta.hidden = false;
}
