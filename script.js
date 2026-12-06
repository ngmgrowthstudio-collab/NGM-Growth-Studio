const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-nav');
const mobileLayout = window.matchMedia('(max-width: 780px)');

// SEO and hero copy
const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute('content', value);
document.title = 'Marketing Strategy for Hospitality & Wellness Brands | NGM Growth Studio';
setMeta('meta[name="description"]', 'NGM Growth Studio is a Cape Town marketing strategy studio for hospitality, wellness, beauty, fitness, lifestyle, and founder-led brands. Build clearer messaging, content systems, and campaigns that help people take action.');
setMeta('meta[property="og:title"]', 'Marketing Strategy for Hospitality & Wellness Brands | NGM Growth Studio');
setMeta('meta[property="og:description"]', 'A Cape Town marketing strategy studio helping hospitality, wellness, lifestyle, and founder-led brands clarify their message, content, and campaigns.');

const heroEyebrow = document.querySelector('.hero .eyebrow');
if (heroEyebrow) heroEyebrow.innerHTML = '<span class="orange-dot"></span> CAPE TOWN · MARKETING STRATEGY STUDIO';
const heroTitle = document.querySelector('#hero-title');
if (heroTitle) heroTitle.innerHTML = 'Marketing strategy for <em>hospitality, wellness, and lifestyle brands.</em>';
const heroIntro = document.querySelector('.hero-intro');
if (heroIntro) heroIntro.textContent = 'Clearer messaging, content systems, and campaign direction for brands built around memorable customer experiences.';
document.querySelector('.hero-outcomes')?.remove();
document.querySelector('.hero-figure figcaption')?.remove();

document.documentElement.setAttribute('lang', document.documentElement.getAttribute('lang') || 'en');
if (menu) menu.setAttribute('aria-label', menu.getAttribute('aria-label') || 'Main navigation');

// Header nav: Portfolio before About, no FAQ in header
if (menu) {
  menu.querySelector('a[href="#faq"]')?.remove();
  const aboutLink = menu.querySelector('a[href="#about"]');
  if (!menu.querySelector('a[href="#portfolio"]')) {
    const portfolioLink = document.createElement('a');
    portfolioLink.href = '#portfolio';
    portfolioLink.textContent = 'Portfolio';
    if (aboutLink) menu.insertBefore(portfolioLink, aboutLink);
    else menu.appendChild(portfolioLink);
  }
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
  menuToggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (event) => {
    if (mobileLayout.matches && event.target.closest('a')) setMenu(false);
  });
  document.querySelector('.site-header')?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileLayout.matches && !menu.hidden) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}

// Logo carousel near the top, directly under the hero
const heroSection = document.querySelector('.hero');
if (heroSection && !document.querySelector('.logo-carousel')) {
  const style = document.createElement('style');
  style.textContent = `
    .logo-carousel { border-block: 1px solid var(--border); background: #fff9f1; padding: 22px 0; overflow: hidden; }
    .logo-carousel-label { margin: 0 0 14px; text-align: center; color: var(--muted); font-size: .72rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
    .logo-carousel-track { overflow: hidden; width: 100%; -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
    .logo-carousel-row { display: flex; align-items: center; gap: clamp(28px, 5vw, 64px); width: max-content; animation: logo-scroll 34s linear infinite; }
    .logo-carousel-row img { width: auto; height: clamp(42px, 6vw, 72px); max-width: 170px; object-fit: contain; filter: saturate(.85) contrast(.96); opacity: .86; }
    .logo-carousel:hover .logo-carousel-row { animation-play-state: paused; }
    @keyframes logo-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @media (prefers-reduced-motion: reduce) { .logo-carousel-row { animation: none; flex-wrap: wrap; justify-content: center; width: auto; padding-inline: 20px; } }
  `;
  document.head.appendChild(style);

  const logos = [
    'brand%201.png', 'brand%202.jpg', 'brand%203.png', 'brand%204.jpg', 'brand%205.jpg',
    'brand%206.jpg', 'brand%207.png', 'brand%208.jpg', 'brand%209.png'
  ];
  const logoMarkup = [...logos, ...logos].map((src) => `<img src="${src}" alt="" loading="lazy">`).join('');

  const logoCarousel = document.createElement('section');
  logoCarousel.className = 'logo-carousel';
  logoCarousel.setAttribute('aria-label', 'Selected brand experience');
  logoCarousel.innerHTML = `
    <p class="logo-carousel-label">Selected brand experience</p>
    <div class="logo-carousel-track" aria-hidden="true">
      <div class="logo-carousel-row">${logoMarkup}</div>
    </div>
  `;
  heroSection.insertAdjacentElement('afterend', logoCarousel);
}

const aboutSection = document.querySelector('#about');
const contactSection = document.querySelector('.contact');

// Portfolio section: before About
if (aboutSection && !document.querySelector('#portfolio')) {
  const portfolioSection = document.createElement('section');
  portfolioSection.className = 'section wrap services';
  portfolioSection.id = 'portfolio';
  portfolioSection.setAttribute('aria-labelledby', 'portfolio-title');
  portfolioSection.innerHTML = `
    <div class="split-heading" data-reveal>
      <div><p class="eyebrow"><span class="section-no">07</span> SELECTED WORK</p><h2 id="portfolio-title">Portfolio <em>direction.</em></h2></div>
      <p>A snapshot of the strategic thinking NGM Growth Studio brings to experience-led brands: clearer positioning, practical content systems, and campaign ideas designed to move people from interest to action.</p>
    </div>
    <div class="services-grid" data-reveal>
      <article class="service"><p class="eyebrow"><span>01 / BRAND VOICE</span><svg class="icon"><use href="#compass"/></svg></p><h3>Brand voice & positioning</h3><p>Messaging that captures what makes your experience worth choosing, then turns that into clearer website copy, content themes, campaign angles, and calls to action.</p></article>
      <article class="service"><p class="eyebrow"><span>02 / CONTENT SYSTEMS</span><svg class="icon"><use href="#layers"/></svg></p><h3>Content systems</h3><p>A practical structure for showing up consistently without starting from scratch every time — including pillars, repeatable formats, prompts, and a rhythm your team can sustain.</p></article>
      <article class="service"><p class="eyebrow"><span>03 / CAMPAIGNS</span><svg class="icon"><use href="#flag"/></svg></p><h3>Campaign direction</h3><p>Focused campaign concepts for launches, quiet seasons, seasonal offers, partnerships, and promotions — built around one audience, one clear message, and one next step.</p></article>
    </div>`;
  aboutSection.parentNode.insertBefore(portfolioSection, aboutSection);
}

// FAQ section near bottom
if (contactSection && !document.querySelector('#faq')) {
  const faqSection = document.createElement('section');
  faqSection.className = 'section audience';
  faqSection.id = 'faq';
  faqSection.setAttribute('aria-labelledby', 'faq-title');
  faqSection.innerHTML = `
    <div class="wrap">
      <div class="center section-heading" data-reveal><p class="eyebrow"><span class="section-no">FAQ</span> COMMON QUESTIONS</p><h2 id="faq-title">Questions before we <em>begin?</em></h2><p>Here are the things founders usually want to know before booking a strategy call.</p></div>
      <div class="services-grid" data-reveal>
        <article class="service"><h3>Who is NGM Growth Studio for?</h3><p>NGM Growth Studio works with hospitality, wellness, beauty, fitness, lifestyle, and founder-led brands that care about the customer experience and want their marketing to reflect it more clearly.</p></article>
        <article class="service"><h3>What happens during a strategy call?</h3><p>We talk through your brand, current marketing, what you want to grow, and where people may be dropping off. The goal is to identify the clearest next step.</p></article>
        <article class="service"><h3>Which package should I start with?</h3><p>If your message feels unclear, start with the Voice & Growth Audit. If you struggle to show up consistently, start with the Content System. If you have something specific to promote, start with the Campaign Sprint.</p></article>
        <article class="service"><h3>Do you work outside South Africa?</h3><p>Yes. NGM Growth Studio is based in Cape Town and works in SAST / UTC+2, but can support brands in South Africa, Malaysia, Southeast Asia, and beyond.</p></article>
        <article class="service"><h3>Do you create content or only strategy?</h3><p>The main focus is marketing strategy, brand voice, content direction, and campaign planning. Where content creation is needed, we can help define what should be created and how it should be used.</p></article>
        <article class="service"><h3>Do you guarantee bookings, enquiries, or sales?</h3><p>No. Marketing can improve clarity, consistency, and conversion opportunities, but results depend on your offer, audience, implementation, market conditions, timing, and follow-through.</p></article>
      </div>
    </div>`;
  contactSection.parentNode.insertBefore(faqSection, contactSection);
}

// Disclaimer section before contact
if (contactSection && !document.querySelector('#disclaimer')) {
  const disclaimerSection = document.createElement('section');
  disclaimerSection.className = 'section wrap shift';
  disclaimerSection.id = 'disclaimer';
  disclaimerSection.setAttribute('aria-labelledby', 'disclaimer-title');
  disclaimerSection.innerHTML = `
    <div class="center section-heading" data-reveal><p class="eyebrow"><span class="section-no">NOTE</span> POLICIES</p><h2 id="disclaimer-title">Policies & <em>disclaimers.</em></h2></div>
    <div class="shift-grid" data-reveal>
      <article><p class="eyebrow">GENERAL GUIDANCE</p><h3>Marketing support, not legal or financial advice.</h3><ul><li>NGM Growth Studio provides marketing strategy, content direction, campaign planning, and related business support.</li><li>Guidance shared through this website, by email, or during a strategy call is for general marketing and business information only.</li><li>It should not be treated as legal, financial, accounting, or other professional advice.</li></ul></article>
      <article><p class="eyebrow">NO REFUND POLICY</p><h3>Booked and paid work is non-refundable.</h3><ul><li>Due to the strategic, time-based, and custom nature of the work, all payments are non-refundable once a service, strategy call, audit, content system, campaign sprint, or project has been booked, started, or delivered.</li><li>NGM Growth Studio does not guarantee specific revenue, bookings, enquiries, sales, audience growth, or return on investment.</li><li>Rescheduling may be considered at NGM Growth Studio’s discretion, subject to availability.</li></ul></article>
    </div>`;
  contactSection.parentNode.insertBefore(disclaimerSection, contactSection);
}

// Footer contact details
const footerWrap = document.querySelector('.footer .wrap');
const footerLocation = document.querySelector('.footer p');
if (footerLocation) footerLocation.textContent = 'Independent marketing studio · Cape Town, South Africa · SAST / UTC+2';
if (footerWrap && !document.querySelector('.footer-contact')) {
  const footerContact = document.createElement('div');
  footerContact.className = 'footer-contact';
  footerContact.innerHTML = `<a class="text-link" href="#faq">FAQ</a><a class="text-link" href="mailto:ngmgrowthstudio@gmail.com">ngmgrowthstudio@gmail.com</a><a class="text-link" href="tel:+27620787557">+27 (0)62 078 7557</a>`;
  footerWrap.appendChild(footerContact);
}

const stickyCta = document.querySelector('.sticky-cta');
if (stickyCta) {
  stickyCta.setAttribute('aria-label', 'Find Your Next Growth Move');
  if (!stickyCta.textContent.trim()) {
    const label = document.createElement('span');
    label.textContent = 'Find Your Next Growth Move';
    stickyCta.appendChild(label);
  }
}

for (const element of document.querySelectorAll('a, button')) {
  const hasText = element.textContent.trim().length > 0;
  const hasLabel = element.hasAttribute('aria-label') || element.hasAttribute('aria-labelledby');
  if (!hasText && !hasLabel) {
    const href = element.getAttribute('href');
    if (href === '#growth') element.setAttribute('aria-label', 'Find Your Next Growth Move');
    else if (href === '#main') element.setAttribute('aria-label', 'Skip to content');
  }
}

const growthPicker = document.querySelector('.growth-picker');
const growthStatus = document.querySelector('#growth-status');
if (growthPicker && growthStatus) {
  growthPicker.addEventListener('change', (event) => {
    const path = event.target.id.replace('path-', '');
    const heading = growthPicker.querySelector(`[data-path="${path}"] h3`);
    if (heading) growthStatus.textContent = `Recommended starting point: ${heading.textContent}.`;
  });
}

function openLinkedPackage() {
  const matchingPackage = document.querySelector('.service:target details');
  if (matchingPackage) matchingPackage.open = true;
}
window.addEventListener('hashchange', openLinkedPackage);
openLinkedPackage();
if (growthPicker) {
  growthPicker.addEventListener('click', (event) => {
    const link = event.target.closest('.recommendation a');
    if (link?.hash === window.location.hash) openLinkedPackage();
  });
}

const heroImage = document.querySelector('.hero-figure img');
if (heroImage) {
  function useLocalImage() { heroImage.parentElement?.querySelector('source')?.remove(); }
  heroImage.addEventListener('error', useLocalImage, { once: true });
  if (heroImage.complete && !heroImage.naturalWidth) useLocalImage();
}

if (stickyCta && 'IntersectionObserver' in window) {
  const hero = document.querySelector('.hero');
  const growth = document.querySelector('.growth');
  const contact = document.querySelector('.contact');
  const footerEl = document.querySelector('.footer');
  const sections = [hero, growth, contact, footerEl].filter(Boolean);
  const inView = new Set();
  if (hero && sections.length > 0) {
    const ctaObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) inView.add(target);
        else inView.delete(target);
      }
      stickyCta.hidden = inView.size > 0 || hero.getBoundingClientRect().bottom > 0;
    });
    for (const section of sections) ctaObserver.observe(section);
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
