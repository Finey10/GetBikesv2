/* ============================================================
   THUNDER MOTORS — Merchandise Manager
   Owner panel: add/remove items, stored in localStorage
   ============================================================ */

const MERCH_STORAGE_KEY = 'tm_merchandise';

// Default merchandise items
const DEFAULT_MERCH = [
  {
    id: 'default-1',
    name: 'GetBikes Riding Jacket',
    description: 'Premium leather riding jacket with CE armour inserts. Available in Black & Brown.',
    price: '₹4,999',
    category: 'Apparel',
    emoji: '🧥',
    badge: 'Bestseller',
    image: 'assets/jacket.jpg'
  },
  {
    id: 'default-2',
    name: 'GetBikes Helmet Pro',
    description: 'DOT & ISI certified full-face helmet with anti-fog visor and ventilation system.',
    price: '₹2,499',
    category: 'Safety',
    emoji: '🪖',
    badge: 'New',
    image: 'assets/jacket2.jpg'
  },
  {
    id: 'default-3',
    name: 'Biker Graphic Tee',
    description: 'Premium 100% cotton oversized t-shirt with bold GetBikes artwork.',
    price: '₹699',
    category: 'Apparel',
    emoji: '👕',
    badge: null,
    image: 'assets/tshirt.jpg'
  },
  {
    id: 'default-4',
    name: 'Riding Gloves',
    description: 'Knuckle-protected riding gloves with touch-screen fingertips. Sizes S–XXL.',
    price: '₹899',
    category: 'Safety',
    emoji: '🧤',
    badge: null,
    image: 'assets/wallet.jpg'
  },
  {
    id: 'default-5',
    name: 'GetBikes Snapback Cap',
    description: 'Adjustable snapback cap with embroidered GetBikes logo.',
    price: '₹499',
    category: 'Accessories',
    emoji: '🧢',
    badge: null,
    image: 'assets/cap.jpg'
  },
  {
    id: 'default-6',
    name: 'Saddlebag Set',
    description: 'Waterproof universal saddlebags, fits most cruiser and adventure bikes.',
    price: '₹1,799',
    category: 'Accessories',
    emoji: '🎒',
    badge: 'Hot',
    image: null
  }
];

// ── LOAD / SAVE ────────────────────────────────────────────────
function loadMerch() {
  const stored = localStorage.getItem(MERCH_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [...DEFAULT_MERCH];
    }
  }
  return [...DEFAULT_MERCH];
}

function saveMerch(items) {
  localStorage.setItem(MERCH_STORAGE_KEY, JSON.stringify(items));
}

// ── RENDER MERCH GRID ──────────────────────────────────────────
function renderMerch(items, isOwner = false) {
  const grid = document.getElementById('merch-grid');
  if (!grid) return;

  grid.innerHTML = '';

  if (!items || items.length === 0) {
    grid.innerHTML = `
      <div class="merch-empty">
        <div class="merch-empty-icon">🏍️</div>
        <p>No merchandise items yet. Check back soon!</p>
      </div>
    `;
    return;
  }

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'merch-card reveal';
    card.dataset.id = item.id;

    const imgContent = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy">`
      : `<div class="merch-img-placeholder">${item.emoji || '🏍️'}</div>`;

    const badgeHtml = item.badge
      ? `<span class="merch-badge">${item.badge}</span>`
      : '';

    const deleteBtn = isOwner
      ? `<button class="merch-delete-btn" onclick="deleteMerchItem('${item.id}')" title="Delete item">✕</button>`
      : '';

    card.innerHTML = `
      <div class="merch-img-wrap">
        ${imgContent}
        ${badgeHtml}
        ${deleteBtn}
      </div>
      <div class="merch-info">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
          <span style="font-size:0.7rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--clr-orange);font-family:var(--font-heading);font-weight:600;">${item.category || 'General'}</span>
        </div>
        <div class="merch-name">${item.name}</div>
        <div class="merch-desc">${item.description}</div>
        <div class="merch-footer">
          <span class="merch-price">${item.price}</span>
          <button class="btn btn-sm btn-outline" onclick="inquireMerch('${item.name}', '${item.price}')">Enquire</button>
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
function inquireMerch(itemName, itemPrice) {
  const msg = `Hi GetBikes! I'm interested in buying *${itemName}* (${itemPrice}). Could you please confirm availability and details?`;
  window.open(window.buildWhatsAppUrl(msg), '_blank');
}

// ── DELETE MERCH ITEM ──────────────────────────────────────────
function deleteMerchItem(id) {
  if (!confirm('Delete this merchandise item?')) return;
  let items = loadMerch();
  items = items.filter(i => i.id !== id);
  saveMerch(items);
  renderMerch(items, true);
  window.showToast('Item removed successfully.', 'info');
}

// ── OWNER PANEL ────────────────────────────────────────────────
let ownerAuthenticated = false;

function initOwnerPanel() {
  const toggleBtn = document.getElementById('owner-panel-btn');
  const panel     = document.getElementById('owner-panel');
  const form      = document.getElementById('owner-merch-form');
  const pinModal  = document.getElementById('pin-modal');
  const pinOverlay = document.getElementById('pin-modal-overlay');

  toggleBtn?.addEventListener('click', () => {
    if (ownerAuthenticated) {
      panel.classList.toggle('visible');
    } else {
      pinOverlay.classList.add('visible');
      document.getElementById('pin-input').focus();
    }
  });

  // PIN submit
  document.getElementById('pin-submit')?.addEventListener('click', verifyPin);
  document.getElementById('pin-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') verifyPin();
  });

  document.getElementById('pin-cancel')?.addEventListener('click', () => {
    pinOverlay.classList.remove('visible');
    document.getElementById('pin-error').classList.remove('visible');
    document.getElementById('pin-input').value = '';
  });

  // Close modal on overlay click
  pinOverlay?.addEventListener('click', e => {
    if (e.target === pinOverlay) {
      pinOverlay.classList.remove('visible');
      document.getElementById('pin-input').value = '';
    }
  });

  // Add new merch form
  form?.addEventListener('submit', handleAddMerch);

  // Image preview
  document.getElementById('merch-image-input')?.addEventListener('change', handleImagePreview);
}

function verifyPin() {
  const input = document.getElementById('pin-input');
  const error = document.getElementById('pin-error');

  if (input.value === window.OWNER_PIN) {
    ownerAuthenticated = true;
    document.getElementById('pin-modal-overlay').classList.remove('visible');
    document.getElementById('owner-panel').classList.add('visible');
    input.value = '';
    error.classList.remove('visible');

    // Re-render with delete buttons
    renderMerch(loadMerch(), true);
    window.showToast('Welcome back, Owner! 👋', 'success');
  } else {
    error.classList.add('visible');
    input.value = '';
    input.focus();
    // Shake animation
    document.querySelector('.modal').style.animation = 'shake 0.4s ease';
    setTimeout(() => {
      document.querySelector('.modal').style.animation = '';
    }, 400);
  }
}

function handleImagePreview(e) {
  const file = e.target.files[0];
  const preview = document.getElementById('merch-image-preview');
  if (!file || !preview) return;

  if (!file.type.startsWith('image/')) {
    window.showToast('Please select a valid image file.', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    preview.src = ev.target.result;
    preview.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

function handleAddMerch(e) {
  e.preventDefault();

  const name        = document.getElementById('merch-name').value.trim();
  const description = document.getElementById('merch-description').value.trim();
  const price       = document.getElementById('merch-price').value.trim();
  const category    = document.getElementById('merch-category').value;
  const badge       = document.getElementById('merch-badge').value.trim();
  const emoji       = document.getElementById('merch-emoji').value.trim() || '🏍️';
  const imageInput  = document.getElementById('merch-image-input');

  if (!name || !price || !category) {
    window.showToast('Please fill in all required fields.', 'error');
    return;
  }

  const addItem = (imageDataUrl) => {
    const newItem = {
      id: 'merch-' + Date.now(),
      name,
      description,
      price: price.startsWith('₹') ? price : '₹' + price,
      category,
      badge: badge || null,
      emoji,
      image: imageDataUrl || null
    };

    const items = loadMerch();
    items.unshift(newItem);
    saveMerch(items);
    renderMerch(items, true);

    e.target.reset();
    document.getElementById('merch-image-preview').style.display = 'none';
    window.showToast(`"${name}" added to merchandise! 🎉`, 'success');

    // Scroll to merch grid
    document.getElementById('merch-grid').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // Handle image if selected
  if (imageInput.files[0]) {
    const reader = new FileReader();
    reader.onload = (ev) => addItem(ev.target.result);
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    addItem(null);
  }
}

// ── INIT ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMerch(loadMerch(), false);
  initOwnerPanel();
});

// Expose globals
window.deleteMerchItem = deleteMerchItem;
window.inquireMerch    = inquireMerch;
