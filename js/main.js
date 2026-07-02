/* ============================================================
   GET-BIKES — Main JavaScript
   Navigation, Animations, Scroll Effects, Particles
   ============================================================ */

import { getVehicles, getTestimonials } from './data-service.js';

// ── CONFIG ─────────────────────────────────────────────────────
const OWNER_WHATSAPP = '919876543210'; // Update with real number
const OWNER_EMAIL    = 'vlhnamte.11@gmail.com'; // Demo email

// Fallback mock data for homepage bikes
const MOCK_HOMEPAGE_VEHICLES = [
  {
    brand: "Honda",
    model: "CB Hornet 2.0",
    type: "petrol",
    category: "sport",
    price: 139000,
    featured: true,
    images: ["assets/bike1_sport.png"],
    specs: { Engine: "184cc", Power: "17 BHP", Mileage: "45 km/l", Weight: "142 kg" }
  },
  {
    brand: "Triumph",
    model: "Speed 400",
    type: "petrol",
    category: "cruiser",
    price: 233000,
    featured: true,
    images: ["assets/bike2_cruiser.png"],
    specs: { Engine: "398cc", Power: "40 BHP", Mileage: "35 km/l", Weight: "176 kg" }
  },
  {
    brand: "KTM",
    model: "Adventure 390",
    type: "petrol",
    category: "adventure",
    price: 338000,
    featured: true,
    images: ["assets/bike3_adventure.png"],
    specs: { Engine: "373cc", Power: "43 BHP", Mileage: "30 km/l", Weight: "177 kg" }
  },
  {
    brand: "Get-Bikes",
    model: "GB07 Electric",
    type: "electric",
    category: "electric",
    price: 95000,
    featured: true,
    images: ["assets/gb07-ev.jpg"],
    specs: { Motor: "5 kW", TopSpeed: "80 km/h", Range: "120 km", Weight: "145 kg" }
  },
  {
    brand: "TVS",
    model: "Apache RTR 200",
    type: "petrol",
    category: "sport",
    price: 145000,
    featured: true,
    images: ["assets/bike1_sport.png"],
    specs: { Engine: "197cc", Power: "20.8 BHP", Mileage: "38 km/l", Weight: "152 kg" }
  },
  {
    brand: "Hero",
    model: "Xpulse 200 4V",
    type: "petrol",
    category: "adventure",
    price: 146000,
    featured: true,
    images: ["assets/bike3_adventure.png"],
    specs: { Engine: "199cc", Power: "19 BHP", Mileage: "40 km/l", Weight: "158 kg" }
  }
];

// Fallback mock data for homepage testimonials
const MOCK_TESTIMONIALS = [
  {
    customerName: "Arjun S.",
    rating: 5,
    comment: "The best doorstep service ever. The manager called me back in 5 mins and assigned a technician for the same afternoon.",
    location: "Mysore"
  },
  {
    customerName: "Priya K.",
    rating: 5,
    comment: "Get-Bikes makes request tracking so easy. Used their Track Request page to monitor my EV scooter service status.",
    location: "Bangalore"
  },
  {
    customerName: "Rajesh M.",
    rating: 5,
    comment: "Very professional team. Transparent pricing, expert technicians. Highly recommended for any bike servicing!",
    location: "Mandya"
  }
];

// ── DOM READY ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initParticles();
  initProgressBar();
  initCounters();
  initFAB();
  initTicker();
  initBikeFilters();
  loadHomepageBikes();
  loadHomepageTestimonials();
});

// ── SCROLL REVEAL ──────────────────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (entry.target.dataset.delay || 0));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ── HERO PARTICLES ─────────────────────────────────────────────
function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;

  const count = 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 60}%;
      bottom: ${Math.random() * 30}%;
      animation-delay: ${Math.random() * 5}s;
      animation-duration: ${4 + Math.random() * 4}s;
    `;
    container.appendChild(p);
  }
}

// ── PROGRESS BAR ───────────────────────────────────────────────
function initProgressBar() {
  const bar = document.createElement('div');
  bar.className = 'progress-bar';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollTop / scrollHeight;
    bar.style.transform = `scaleX(${progress})`;
  });
}

// ── COUNTER ANIMATION ──────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString() + suffix;
  }, step);
}

// ── FAB BUTTONS ────────────────────────────────────────────────
function initFAB() {
  const fab = document.querySelector('.fab');
  const scrollTopBtn = document.querySelector('.fab-scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn?.classList.add('visible');
    } else {
      scrollTopBtn?.classList.remove('visible');
    }
  });

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── BIKE FILTERS ───────────────────────────────────────────────
function initBikeFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const bikeCards  = document.querySelectorAll('.bike-card');
      bikeCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ── TICKER DUPLICATION ─────────────────────────────────────────
function initTicker() {
  const inner = document.querySelector('.ticker-inner');
  if (!inner) return;
  // Duplicate for seamless loop
  inner.innerHTML += inner.innerHTML;
}

// ── TOAST NOTIFICATION ─────────────────────────────────────────
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toast');
  const icons = { success: '✅', error: '❌', info: '🔔' };

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastIn 0.4s ease reverse forwards';
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// ── WHATSAPP LINK BUILDER ──────────────────────────────────────
function buildWhatsAppUrl(message) {
  return `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

// ── LOAD HOMEPAGE FEATURED VEHICLES ────────────────────────────
async function loadHomepageBikes() {
  const grid = document.getElementById('bikes-grid');
  if (!grid) return;

  try {
    let vehicles = await getVehicles('featured');
    if (!vehicles || vehicles.length === 0) {
      vehicles = MOCK_HOMEPAGE_VEHICLES;
    }
    renderHomepageBikes(vehicles);
  } catch (error) {
    console.error("Error fetching homepage bikes:", error);
    renderHomepageBikes(MOCK_HOMEPAGE_VEHICLES);
  }
}

function renderHomepageBikes(vehicles) {
  const grid = document.getElementById('bikes-grid');
  if (!grid) return;

  grid.innerHTML = '';

  vehicles.forEach(veh => {
    const card = document.createElement('article');
    card.className = 'bike-card glass-card reveal';
    card.dataset.category = veh.category || (veh.type === 'electric' ? 'electric' : 'sport');

    const imageSrc = (veh.images && veh.images.length > 0) ? veh.images[0] : 'assets/hero_motorcycle.png';
    const tagHtml = veh.type === 'electric'
      ? `<span class="bike-tag bike-ev-highlight">⚡ Electric</span>`
      : `<span class="bike-tag">Featured</span>`;

    let specsHtml = '';
    if (veh.specs) {
      Object.entries(veh.specs).forEach(([key, val]) => {
        specsHtml += `
          <div class="bike-spec">
            <span class="bike-spec-val">${val}</span>
            <span class="bike-spec-key">${key}</span>
          </div>
        `;
      });
    }

    card.innerHTML = `
      <div class="bike-img-wrap">
        <img src="${imageSrc}" alt="${veh.brand} ${veh.model}" loading="lazy">
        ${tagHtml}
      </div>
      <div class="bike-info">
        <h3 class="bike-name">${veh.brand} ${veh.model}</h3>
        <div class="bike-category">${veh.type === 'electric' ? 'Electric Scooters & Bikes' : 'Petrol Motorcycle'}</div>
        <div class="bike-specs">
          ${specsHtml}
        </div>
        <div class="bike-footer">
          <div>
            <div class="bike-price-label">Starting from</div>
            <div class="bike-price">₹${veh.price.toLocaleString('en-IN')}</div>
          </div>
          <button class="btn btn-sm btn-primary" onclick="enquireVehicle('${veh.brand} ${veh.model}')">Enquire</button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('#bikes .reveal').forEach(el => el.classList.add('visible'));
  }, 100);
}

// ── LOAD HOMEPAGE TESTIMONIALS ─────────────────────────────────
async function loadHomepageTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;

  try {
    let testimonials = await getTestimonials();
    if (!testimonials || testimonials.length === 0) {
      testimonials = MOCK_TESTIMONIALS;
    }
    renderHomepageTestimonials(testimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    renderHomepageTestimonials(MOCK_TESTIMONIALS);
  }
}

function renderHomepageTestimonials(testimonials) {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;

  grid.innerHTML = '';

  testimonials.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'glass-card reveal';
    card.style.padding = '30px';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.gap = '16px';
    card.style.transitionDelay = `${i * 0.1}s`;

    let starsHtml = '';
    const rating = t.rating || 5;
    for (let s = 0; s < 5; s++) {
      starsHtml += s < rating ? '<span style="color:var(--clr-orange);">★</span>' : '<span style="color:var(--clr-muted);">★</span>';
    }

    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div style="font-family:var(--font-heading); font-weight:700; color:var(--clr-white); font-size:1.2rem;">
          ${t.customerName}
        </div>
        <div style="font-size:0.85rem; color:var(--clr-muted); background:rgba(255,255,255,0.05); padding:2px 8px; border-radius:10px;">
          📍 ${t.location || 'Karnataka'}
        </div>
      </div>
      <div style="font-size:1.1rem; letter-spacing:0.5px;">${starsHtml}</div>
      <p style="color:var(--clr-muted); font-size:0.95rem; line-height:1.6; font-style:italic;">
        "${t.comment}"
      </p>
    `;

    grid.appendChild(card);
  });

  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('#testimonials .reveal').forEach(el => el.classList.add('visible'));
  }, 100);
}

// ── SMOOTH SCROLL ──────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Export for use in other modules
window.OWNER_WHATSAPP = OWNER_WHATSAPP;
window.OWNER_EMAIL    = OWNER_EMAIL;
window.showToast      = showToast;
window.buildWhatsAppUrl = buildWhatsAppUrl;
window.enquireVehicle = function(vehicleName) {
  const msg = `Hi Get-Bikes! I would like to enquire about the *${vehicleName}*. Can you share more details?`;
  window.open(window.buildWhatsAppUrl(msg), '_blank');
};
