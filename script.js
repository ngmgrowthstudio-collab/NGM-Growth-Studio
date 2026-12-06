const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-nav');
const mobileLayout = window.matchMedia('(max-width: 780px)');

// Clean up repeated hero image overlays and improve visible homepage copy.
document.title = 'Marketing Strategy for Hospitality & Wellness Brands | NGM Growth Studio';
const metaDescription = document.querySelector('meta[name="description"]');
if (metaDescription) {
  metaDescription.setAttribute('content', 'NGM Growth Studio is a Cape Town marketing strategy studio for hospitality, wellness, beauty, fitness, lifestyle, and founder-led brands. Build clearer messaging, content systems, and campaigns that help people take action.');
}
const ogTitle = document.querySelector('meta[property="og:title"]');
if (ogTitle) {
  ogTitle.setAttribute('content', 'Marketing Strategy for Hospitality & Wellness Brands | NGM Growth Studio');
}
const ogDescription = document.querySelector('meta[property="og:description"]');
if (ogDescription) {
  ogDescription.setAttribute('content', 'A Cape Town marketing strategy studio helping hospitality, wellness, lifestyle, and founder-led brands clarify their message, content, and campaigns.');
}
const heroEyebrow = document.querySelector('.hero .eyebrow');
if (heroEyebrow) {
  heroEyebrow.innerHTML = '<span class="orange-dot"></span> CAPE TOWN · MARKETING STRATEGY STUDIO';
}
const heroTitle = document.querySelector('#hero-title');
if (heroTitle) {
  heroTitle.innerHTML = 'Marketing strategy for <em>hospitality, wellness, and lifestyle brands.</em>';
}
const heroIntro = document.querySelector('.hero-intro');
if (heroIntro) {
  heroIntro.textContent = 'Clearer messaging, content systems, and campaign direction for brands built around memorable customer experiences.';
}
document.querySelector('.hero-outcomes')?.remove();
document.querySelector('.hero-figure figcaption')?.remove();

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

// Add expanded website sections without changing the static layout structure.
const contactSection = document.querySelector('.contact');

if (menu && !menu.querySelector('a[href="#portfolio"]')) {
  const portfolioLink = document.createElement('a');
  portfolioLink.href = '#portfolio';
  portfolioLink.textContent = 'Portfolio';
  menu.appendChild(portfolioLink);

  const faqLink = document.createElement('a');
  faqLink.href = '#faq';
  faqLink.textContent = 'FAQ';
  menu.appendChild(faqLink);
}

if (contactSection && !document.querySelector('#portfolio')) {
  const portfolioSection = document.createElement('section');
  portfolioSection.className = 'section wrap services';
  portfolioSection.id = 'portfolio';
  portfolioSection.setAttribute('aria-labelledby', 'portfolio-title');
  portfolioSection.innerHTML = `
    <div class="split-heading" data-reveal>
      <div><p class="eyebrow"><span class="section-no">08</span> SELECTED WORK</p><h2 id="portfolio-title">Portfolio <em>direction.</em></h2></div>
      <p>A clear snapshot of the kind of thinking NGM Growth Studio brings to experience-led brands: sharper positioning, practical content systems and campaign ideas people can act on.</p>
    </div>
    <div class="services-grid" data-reveal>
      <article class="service">
        <p class="eyebrow"><span>01 / BRAND VOICE</span><svg class="icon"><use href="#compass"/></svg></p>
        <h3>Messaging that feels like the experience</h3>
        <p>Translating what makes a hospitality, wellness or lifestyle brand memorable into website copy, captions, campaign angles and calls to action.</p>
      </article>
      <article class="service">
        <p class="eyebrow"><span>02 / CONTENT SYSTEMS</span><svg class="icon"><use href="#layers"/></svg></p>
        <h3>Repeatable ideas your team can keep using</h3>
        <p>Building content pillars, formats and prompts so founders are not starting from a blank page every time they need to show up online.</p>
      </article>
      <article class="service">
        <p class="eyebrow"><span>03 / CAMPAIGNS</span><svg class="icon"><use href="#flag"/></svg></p>
        <h3>Focused campaigns with a next step</h3>
        <p>Shaping seasonal offers, launches, challenges and collaborations around one clear audience, one clear promise and one clear action.</p>
      </article>
    </div>
  `;

  contactSection.parentNode.insertBefore(portfolioSection, contactSection);
}

if (contactSection && !document.querySelector('#faq')) {
  const faqSection = document.createElement('section');
  faqSection.className = 'section audience';
  faqSection.id = 'faq';
  faqSection.setAttribute('aria-labelledby', 'faq-title');
  faqSection.innerHTML = `
    <div class="wrap">
      <div class="center section-heading" data-reveal>
        <p class="eyebrow"><span class="section-no">09</span> FAQ</p>
        <h2 id="faq-title">Questions before we <em>begin?</em></h2>
        <p>Here are the things founders usually want to know before booking a strategy call.</p>
      </div>
      <div class="services-grid" data-reveal>
        <article class="service"><h3>Who is NGM Growth Studio for?</h3><p>Hospitality, wellness, beauty, fitness, lifestyle and founder-led brands that already care about the customer experience and want their marketing to communicate it more clearly.</p></article>
        <article class="service"><h3>What happens during a strategy call?</h3><p>We talk through your brand, your current marketing, what you want to grow and where people may be dropping off. You leave with a clearer starting point, even if we do not work together.</p></article>
        <article class="service"><h3>Which package should I start with?</h3><p>If your message feels unclear, start with the Voice & Growth Audit. If you know what you stand for but struggle to post consistently, start with the Content System. If you have an offer to promote, start with the Campaign Sprint.</p></article>
        <article class="service"><h3>Do you work outside South Africa?</h3><p>Yes. NGM Growth Studio is based in Cape Town and works in SAST / UTC+2, but can support brands in South Africa, Malaysia, Southeast Asia and beyond.</p></article>
        <article class="service"><h3>Do you create content or only strategy?</h3><p>The focus is practical strategy, brand voice, content direction and campaign planning. If content creation is needed, we can define what should be created and how it should be used.</p></article>
        <article class="service"><h3>Do you guarantee bookings or sales?</h3><p>No. Marketing can improve clarity, consistency and conversion opportunities, but results depend on your offer, audience, implementation, market conditions and follow-through.</p></article>
      </div>
    </div>
  `;

  contactSection.parentNode.insertBefore(faqSection, contactSection);
}

if (contactSection && !document.querySelector('#disclaimer')) {
  const disclaimerSection = document.createElement('section');
  disclaimerSection.className = 'section wrap shift';
  disclaimerSection.id = 'disclaimer';
  disclaimerSection.setAttribute('aria-labelledby', 'disclaimer-title');
  disclaimerSection.innerHTML = `
    <div class="center section-heading" data-reveal>
      <p class="eyebrow"><span class="section-no">10</span> IMPORTANT NOTES</p>
      <h2 id="disclaimer-title">Policies & <em>disclaimers.</em></h2>
    </div>
    <div class="shift-grid" data-reveal>
      <article>
        <p class="eyebrow">GENERAL GUIDANCE</p>
        <h3>Marketing support, not legal or financial advice.</h3>
        <ul><li>NGM Growth Studio provides marketing strategy, content direction and campaign support.</li><li>Any guidance shared through this website or during a call is for general business and marketing purposes only.</li><li>It should not be treated as legal, financial or professional advice.</li></ul>
      </article>
      <article>
        <p class="eyebrow">NO REFUND POLICY</p>
        <h3>Booked and paid work is non-refundable.</h3>
        <ul><li>Due to the strategic and time-based nature of the work, payments are non-refundable once a service, strategy call, audit, content system or campaign sprint has been booked or started.</li><li>Results are not guaranteed and depend on your offer, audience, implementation, market conditions and consistency.</li><li>If a timing issue comes up, rescheduling may be considered at NGM Growth Studio’s discretion.</li></ul>
      </article>
    </div>
  `;

  contactSection.parentNode.insertBefore(disclaimerSection, contactSection);
}

const footerLocation = document.querySelector('.footer p');
if (footerLocation) {
  footerLocation.textContent = 'Independent marketing studio · Cape Town, South Africa · SAST / UTC+2';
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
