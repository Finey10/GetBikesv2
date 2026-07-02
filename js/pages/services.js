// ============================================================
// GET-BIKES — Services Page Script
// Pulls service catalog from Firestore or falls back to mock
// ============================================================

import { getServices } from '../data-service.js';

// Static fallbacks for seed/offline demo consistency
const MOCK_SERVICES = [
  {
    name: "Doorstep Service",
    description: "Our certified technician comes to your home or office. Full inspection, oil change, filter clean, brake adjustments and lubrication.",
    icon: "🛵",
    priceText: "Starts ₹599"
  },
  {
    name: "Workshop Service",
    description: "Comprehensive maintenance at our state-of-the-art showrooms in Mysore, Bangalore or Mandya. Advanced tuning, wheel alignment and diagnostic tests.",
    icon: "🔧",
    priceText: "Starts ₹999"
  },
  {
    name: "Engine Overhaul & Repair",
    description: "Deep repairs, piston rings replacement, gear adjustment, and performance tuning by master motorcycle mechanics.",
    icon: "⚙️",
    priceText: "Estimate on Inspection"
  },
  {
    name: "EV Battery & Motor Diagnostic",
    description: "Specialized service for electric scooters. Diagnostics on cell balance, battery health management, controller programming and motor calibration.",
    icon: "⚡",
    priceText: "Starts ₹799"
  },
  {
    name: "Superwash & Polish",
    description: "High-pressure wash, foam cleaning, chain cleaning, degreasing, matte polish or wax coat for a showroom finish.",
    icon: "🧼",
    priceText: "Starts ₹299"
  },
  {
    name: "Insurance Claim & Assistance",
    description: "Accident towing, surveyor coordinate, cash-less repair setup and documentation assistance for hassle-free claims.",
    icon: "📄",
    priceText: "Free Support"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  loadServicesList();
});

async function loadServicesList() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  try {
    let services = await getServices();
    
    // Fallback to static mock if Firestore yields nothing
    if (!services || services.length === 0) {
      console.log("No services found in Firestore, using seed fallbacks.");
      services = MOCK_SERVICES;
    }
    
    renderServices(services);
  } catch (error) {
    console.error("Error loading services:", error);
    renderServices(MOCK_SERVICES);
  }
}

function renderServices(services) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  grid.innerHTML = '';

  services.forEach(svc => {
    const card = document.createElement('div');
    card.className = 'service-card glass-card reveal';
    
    card.innerHTML = `
      <div class="service-icon">${svc.icon || '🛠️'}</div>
      <h3 class="service-title">${svc.name}</h3>
      <p class="service-desc">${svc.description}</p>
      <div class="service-footer">
        <span class="service-price">${svc.priceText || 'Request Quote'}</span>
        <a href="index.html#support" class="btn btn-sm btn-primary">Schedule Service</a>
      </div>
    `;

    grid.appendChild(card);
  });

  // Wire up Schedule buttons to carry service name to home form
  grid.querySelectorAll('a[href="index.html#support"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.service-card');
      const serviceName = card.querySelector('.service-title').textContent;
      localStorage.setItem('selected_service_query', serviceName);
    });
  });

  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 100);
}
