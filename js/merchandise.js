/* ============================================================
   GET-BIKES — Riding Essentials / Merchandise
   Pulls products from Firestore via data-service.js
   ============================================================ */

import { getProducts } from './data-service.js';

document.addEventListener('DOMContentLoaded', () => {
  initMerch();
});

// ── INITIALIZE ─────────────────────────────────────────────────
async function initMerch() {
  const grid = document.getElementById('merch-grid');
  if (!grid) return;

  // Show loading skeleton
  grid.innerHTML = Array(4).fill(`
    <div class="merch-card skeleton" style="height: 380px;"></div>
  `).join('');

  try {
    const products = await getProducts();
    renderMerch(products);
  } catch (error) {
    console.error("Error loading merchandise:", error);
    grid.innerHTML = `
      <div class="merch-empty">
        <p>Failed to load riding essentials. Please try again later.</p>
      </div>
    `;
  }
}

// ── RENDER MERCH GRID ──────────────────────────────────────────
function renderMerch(items) {
  const grid = document.getElementById('merch-grid');
  if (!grid) return;

  grid.innerHTML = '';

  if (!items || items.length === 0) {
    grid.innerHTML = `
      <div class="merch-empty">
        <div class="merch-empty-icon">🏍️</div>
        <p>No riding essentials available at the moment. Check back soon!</p>
      </div>
    `;
    return;
  }

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'merch-card glass-card reveal';
    card.dataset.id = item.id;

    // Handle missing image gracefully
    const imageSrc = (item.images && item.images.length > 0) ? item.images[0] : null;
    const imgContent = imageSrc
      ? `<img src="${imageSrc}" alt="${item.name}" loading="lazy">`
      : `<div class="merch-img-placeholder">🏍️</div>`;

    const badgeHtml = item.badge
      ? `<span class="merch-badge">${item.badge}</span>`
      : '';

    card.innerHTML = `
      <div class="merch-img-wrap">
        ${imgContent}
        ${badgeHtml}
      </div>
      <div class="merch-info">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
          <span style="font-size:0.7rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--clr-orange);font-family:var(--font-heading);font-weight:600;">${item.category || 'General'}</span>
        </div>
        <div class="merch-name">${item.name}</div>
        <div class="merch-desc">${item.description || ''}</div>
        <div class="merch-footer">
          <span class="merch-price">₹${item.price}</span>
          <button class="btn btn-sm btn-outline" onclick="inquireMerch('${item.name}')">Enquire</button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Re-trigger scroll reveal for new cards
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      if (!el.classList.contains('visible')) {
        el.classList.add('visible');
      }
    });
  }, 100);
}

// ── INQUIRE ABOUT MERCH (WhatsApp) ────────────────────────────
window.inquireMerch = function(itemName) {
  const msg = `Hi Get-Bikes! I'm interested in the *${itemName}*. Could you please confirm availability?`;
  window.open(window.buildWhatsAppUrl(msg), '_blank');
};
