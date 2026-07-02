// ============================================================
// GET-BIKES — Vehicles Page Script
// Pulls vehicles from Firestore or falls back to mock
// ============================================================

import { getVehicles } from '../data-service.js';

const MOCK_VEHICLES = [
  {
    brand: "Get-Bikes",
    model: "GB07 Electric",
    type: "electric",
    price: 95000,
    featured: true,
    images: ["assets/gb07-ev.jpg"],
    specs: { Motor: "5 kW", TopSpeed: "80 km/h", Range: "120 km", Weight: "145 kg" },
    active: true
  },
  {
    brand: "Honda",
    model: "CB Hornet 2.0",
    type: "petrol",
    price: 139000,
    featured: true,
    images: ["assets/bike1_sport.png"],
    specs: { Engine: "184cc", Power: "17 BHP", Mileage: "45 km/l", Weight: "142 kg" },
    active: true
  },
  {
    brand: "TVS",
    model: "Apache RTR 200 4V",
    type: "petrol",
    price: 145000,
    featured: false,
    images: ["assets/bike1_sport.png"],
    specs: { Engine: "197cc", Power: "20.8 BHP", Mileage: "38 km/l", Weight: "152 kg" },
    active: true
  },
  {
    brand: "KTM",
    model: "Duke 390",
    type: "petrol",
    price: 298000,
    featured: true,
    images: ["assets/bike3_adventure.png"],
    specs: { Engine: "373cc", Power: "43.5 BHP", Mileage: "30 km/l", Weight: "171 kg" },
    active: true
  },
  {
    brand: "Triumph",
    model: "Speed 400",
    type: "petrol",
    price: 233000,
    featured: true,
    images: ["assets/bike2_cruiser.png"],
    specs: { Engine: "398cc", Power: "40 BHP", Mileage: "35 km/l", Weight: "176 kg" },
    active: true
  },
  {
    brand: "Hero",
    model: "Xpulse 200 4V",
    type: "petrol",
    price: 146000,
    featured: false,
    images: ["assets/bike3_adventure.png"],
    specs: { Engine: "199cc", Power: "19 BHP", Mileage: "40 km/l", Weight: "158 kg" },
    active: true
  }
];

let activeTypeFilter = 'all';
let activeBrandFilter = 'all';
let allVehicles = [];

document.addEventListener('DOMContentLoaded', () => {
  initVehiclesPage();
});

async function initVehiclesPage() {
  const grid = document.getElementById('vehicles-grid');
  if (!grid) return;

  // Show loading skeleton
  grid.innerHTML = Array(6).fill(`
    <div class="bike-card skeleton" style="height: 420px;"></div>
  `).join('');

  try {
    const data = await getVehicles();
    allVehicles = (data && data.length > 0) ? data : MOCK_VEHICLES;
  } catch (error) {
    console.error("Error loading vehicles:", error);
    allVehicles = MOCK_VEHICLES;
  }

  renderFilteredVehicles();
  setupFilterListeners();
}

function setupFilterListeners() {
  const typeBtns = document.querySelectorAll('.filter-btn');
  const brandChips = document.querySelectorAll('.brand-chip');

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTypeFilter = btn.dataset.filter;
      renderFilteredVehicles();
    });
  });

  brandChips.forEach(chip => {
    chip.addEventListener('click', () => {
      brandChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeBrandFilter = chip.dataset.brand;
      renderFilteredVehicles();
    });
  });
}

function renderFilteredVehicles() {
  const grid = document.getElementById('vehicles-grid');
  if (!grid) return;

  grid.innerHTML = '';

  const filtered = allVehicles.filter(veh => {
    // Check type filter
    const matchesType = 
      activeTypeFilter === 'all' || 
      (activeTypeFilter === 'featured' && veh.featured) ||
      (veh.type === activeTypeFilter);

    // Check brand filter
    const matchesBrand = 
      activeBrandFilter === 'all' || 
      (veh.brand && veh.brand.toLowerCase() === activeBrandFilter.toLowerCase());

    return matchesType && matchesBrand;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="merch-empty" style="grid-column: 1 / -1; min-height: 250px;">
        <div class="merch-empty-icon">🏍️</div>
        <p>No vehicles found matching the selected filters. Check back soon!</p>
      </div>
    `;
    return;
  }

  filtered.forEach(veh => {
    const card = document.createElement('article');
    card.className = 'bike-card glass-card reveal';

    const imageSrc = (veh.images && veh.images.length > 0) ? veh.images[0] : 'assets/hero_motorcycle.png';
    const tagHtml = veh.type === 'electric'
      ? `<span class="bike-tag bike-ev-highlight">⚡ Electric</span>`
      : (veh.featured ? `<span class="bike-tag">Featured</span>` : '');

    // Construct specs HTML dynamically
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
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 100);
}

// ── ENQUIRE VEHICLE (WhatsApp link or scroll to query on homepage) ───────────────────
window.enquireVehicle = function(vehicleName) {
  const msg = `Hi Get-Bikes! I would like to enquire about the *${vehicleName}*. Can you share more details?`;
  window.open(window.buildWhatsAppUrl(msg), '_blank');
};
