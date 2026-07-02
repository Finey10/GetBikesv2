import { getProducts } from '../data-service.js';

// Fallback mock data matching previous merchandise.js
const MOCK_PRODUCTS = [
  {
    name: "GB Pro Racing Jacket",
    price: 4999,
    category: "Apparel",
    badge: "Bestseller",
    emoji: "🧥",
    image: "assets/merch1_jacket.png",
    description: "Premium armored riding jacket with advanced ventilation and CE Level 2 protection."
  },
  {
    name: "Get-Bikes Classic T-Shirt",
    price: 899,
    category: "Apparel",
    badge: "New",
    emoji: "👕",
    image: "assets/merch2_tshirt.png",
    description: "100% cotton casual wear showcasing your rider pride."
  },
  {
    name: "Aero Stealth Helmet",
    price: 5499,
    category: "Safety",
    badge: "ISI Certified",
    emoji: "🪖",
    image: "assets/merch3_helmet.png",
    description: "Aerodynamic full-face helmet with anti-fog visor and pinlock ready."
  },
  {
    name: "Rider's Leather Wallet",
    price: 1299,
    category: "Accessories",
    emoji: "👛",
    image: "assets/merch4_wallet.png",
    description: "Genuine leather wallet with chain attachment and RFID blocking."
  }
];

document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('essentials-grid');
  if (!grid) return;

  grid.innerHTML = '<div class="merch-empty" style="grid-column: 1 / -1; min-height: 200px;"><p>Loading gear...</p></div>';

  try {
    let products = await getProducts();
    if (!products || products.length === 0) {
      products = MOCK_PRODUCTS;
    }
    
    grid.innerHTML = '';
    
    products.forEach((product, index) => {
      const delay = index * 0.1;
      const formattedPrice = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price);
      
      const badgeHtml = product.badge ? `<div class="merch-badge">${product.badge}</div>` : '';
      
      // Determine image display
      let imageHtml = '';
      if (product.image && product.image.startsWith('data:image')) {
        imageHtml = `<img src="${product.image}" alt="${product.name}" class="merch-img" loading="lazy">`;
      } else if (product.image && (product.image.includes('/') || product.image.includes('.'))) {
        imageHtml = `<img src="${product.image}" alt="${product.name}" class="merch-img" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                     <div class="merch-emoji-fallback" style="display:none; font-size:4rem; height:200px; align-items:center; justify-content:center;">${product.emoji || '🏍️'}</div>`;
      } else {
        imageHtml = `<div class="merch-emoji-fallback" style="font-size:4rem; height:200px; display:flex; align-items:center; justify-content:center;">${product.emoji || '🏍️'}</div>`;
      }

      const card = document.createElement('div');
      card.className = `merch-card glass-card reveal`;
      card.style.transitionDelay = `${delay}s`;
      card.innerHTML = `
        ${badgeHtml}
        <div class="merch-img-container">
          ${imageHtml}
        </div>
        <div class="merch-content">
          <div class="merch-category">${product.category}</div>
          <h3 class="merch-title">${product.name}</h3>
          <p class="merch-desc" style="color:var(--clr-muted); font-size:0.9rem; margin-bottom:15px; line-height:1.4;">
            ${product.description || ''}
          </p>
          <div class="merch-footer">
            <div class="merch-price">${formattedPrice}</div>
            <button class="btn btn-primary" onclick="enquireGear('${product.name}')" style="padding: 8px 16px; font-size: 0.9rem;">Enquire</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Trigger reveal animations
    setTimeout(() => {
      document.querySelectorAll('#essentials-grid .reveal').forEach(el => el.classList.add('visible'));
    }, 100);

  } catch (error) {
    console.error("Error loading products:", error);
    grid.innerHTML = '<div class="merch-empty" style="grid-column: 1 / -1;"><p>Error loading merchandise. Please try again later.</p></div>';
  }
});

window.enquireGear = function(itemName) {
  const msg = `Hi Get-Bikes! I would like to enquire about the *${itemName}*. Can you share more details on availability?`;
  if (window.buildWhatsAppUrl) {
    window.open(window.buildWhatsAppUrl(msg), '_blank');
  } else {
    // Fallback if main.js is not loaded yet
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
  }
};
