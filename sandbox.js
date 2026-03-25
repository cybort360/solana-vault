'use strict';

// Navigation
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav__link');
const connectWallet = document.getElementById('connectWallet');

// Sections
const allSections = document.querySelectorAll('.section');

// Token Slider
const tokenTrack = document.getElementById('tokenTrack');
const tokenLeft = document.getElementById('tokenLeft');
const tokenRight = document.getElementById('tokenRight');
const tokenCards = document.querySelectorAll('.token-card');

// Tabs
const tabsHeader = document.getElementById('tabsHeader');
const tabBtns = document.querySelectorAll('.tabs__btn');
const tabContents = document.querySelectorAll('.tabs__content');

// Testimonials
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialDots = document.getElementById('testimonialDots');

// NFT Gallery
const nftSlides = document.querySelectorAll('.nft-slide');
const nftThumbs = document.querySelectorAll('.nft-thumb');
const nftLeft = document.getElementById('nftLeft');
const nftRight = document.getElementById('nftRight');

// Cookie Banner
const cookieBanner = document.getElementById('cookieBanner');
const cookieAccept = document.getElementById('cookieAccept');
const cookieDecline = document.getElementById('cookieDecline');

// ============================================
// STATE VARIABLES
// ============================================

// Token Slider
let tokenPosition = 0;
const tokenCardWidth = 280 + 20;
const tokenVisibleCards = 3;
const tokenMaxPosition =
  (tokenCards.length - tokenVisibleCards) * tokenCardWidth;

// Testimonials
let testimonialCurrent = 0;
const testimonialMax = testimonialSlides.length - 1;

// NFT Gallery
let nftCurrent = 0;
const nftMax = nftSlides.length - 1;

navLinks.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    console.log(link);

    const refLink = link.getAttribute('href');
    document.querySelector(refLink).scrollIntoView({ behavior: 'smooth' });
  });
});

const solanaCookieChoice = localStorage.getItem('solanaCookieConsent');

if (solanaCookieChoice) {
  cookieBanner.classList.add('hidden');
} else {
  cookieAccept.addEventListener('click', function () {
    cookieBanner.classList.add('hidden');
    localStorage.setItem('solanaCookieConsent', 'accept');
  });

  cookieDecline.addEventListener('click', function () {
    cookieBanner.classList.add('hidden');
    localStorage.setItem('solanaCookieConsent', 'decline');
  });
}

const revealSection = function (entries, observer) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;

    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});

const nextToken = function () {
  if (tokenPosition < tokenMaxPosition) {
    tokenPosition += tokenCardWidth;
    tokenTrack.style.transform = `translateX(-${tokenPosition}px)`;
  }
};

const prevToken = function () {
  if (tokenPosition > 0) {
    tokenPosition -= tokenCardWidth;
    tokenTrack.style.transform = `translateX(-${tokenPosition}px)`;
  }
};

tokenRight.addEventListener('click', nextToken);
tokenLeft.addEventListener('click', prevToken);

tabsHeader.addEventListener('click', function (e) {
  const clicked = e.target;

  if (!clicked.classList.contains('tabs__btn')) return;

  tabBtns.forEach(function (tab) {
    tab.classList.remove('active');
  });
  clicked.classList.add('active');

  tabContents.forEach(function (content) {
    content.classList.remove('active');
  });
  const tabNumber = clicked.dataset.tab;
  document
    .querySelector(`.tabs__content[data-content="${tabNumber}"]`)
    .classList.add('active');
});

const goToTestimonial = function (slideNum) {
  testimonialSlides.forEach(function (slide) {
    slide.classList.remove('active');
  });
  testimonialSlides[slideNum].classList.add('active');
};

const nextTestimonial = function () {
  if (testimonialCurrent === testimonialMax) {
    testimonialCurrent = 0;
  } else {
    testimonialCurrent++;
  }
  goToTestimonial(testimonialCurrent);
  updateTestimonialDots();
};

const createTestimonialDots = function () {
  testimonialSlides.forEach(function (_, i) {
    testimonialDots.insertAdjacentHTML(
      'beforeend',
      `<button class = "slider-dot" data-slide="${i}"></button>`,
    );
  });
};

const updateTestimonialDots = function () {
  testimonialDots.querySelectorAll('.slider-dot').forEach(function (dot) {
    dot.classList.remove('active');
  });

  testimonialDots
    .querySelector(`.slider-dot[data-slide="${testimonialCurrent}"]`)
    .classList.add('active');
};

testimonialDots.addEventListener('click', function (e) {
  if (e.target.classList.contains('slider-dot')) {
    testimonialCurrent = Number(e.target.dataset.slide);
    goToTestimonial(testimonialCurrent);
    updateTestimonialDots();
  }
});

let testimonialInterval;

const startTestimonialAutoPlay = function () {
  testimonialInterval = setInterval(nextTestimonial, 5000);
};

const initNftSlider = function () {
  goToNftSlide(0);
  updateNftThumbs(nftCurrent);
};

const goToNftSlide = function (slideNum) {
  nftSlides.forEach(function (slide, i) {
    slide.style.transform = `translateX(${100 * (i - slideNum)}%)`;
  });
};

const updateNftThumbs = function () {
  nftThumbs.forEach(function (thumb) {
    thumb.classList.remove('active');
  });
  nftThumbs[nftCurrent].classList.add('active');
};

const nextNft = function () {
  if (nftCurrent === nftMax) {
    nftCurrent = 0;
  } else {
    nftCurrent++;
  }
  goToNftSlide(nftCurrent);
  updateNftThumbs();
};

const prevNft = function () {
  if (nftCurrent === 0) {
    nftCurrent = nftMax;
  } else {
    nftCurrent--;
  }
  goToNftSlide(nftCurrent);
  updateNftThumbs();
};

nftRight.addEventListener('click', nextNft);
nftLeft.addEventListener('click', prevNft);

nftThumbs.forEach(function (thumb) {
  thumb.addEventListener('click', function () {
    nftCurrent = Number(thumb.dataset.slide);
    goToNftSlide(nftCurrent);
    updateNftThumbs();
  });
});

initNftSlider();

connectWallet.addEventListener('click', function (e) {
  e.preventDefault();
  connectWallet.textContent = 'Connected';
  connectWallet.style.background = 'var(--success)';
});

document.addEventListener('keydown', function (e) {
  e.key === 'ArrowRight' && nextNft();
  e.key === 'ArrowLeft' && prevNft();
});

const initTestimonials = function () {
  goToTestimonial(0);
  createTestimonialDots();
  updateTestimonialDots();
  startTestimonialAutoPlay();
};

initTestimonials();
