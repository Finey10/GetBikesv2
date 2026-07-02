// ============================================================
// GET-BIKES — Shared UI Components
// Dynamically injects futuristic Navbar & Footer
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  injectNavbar();
  injectFooter();
  initMobileMenu();
});

function injectNavbar() {
  const navContainer = document.getElementById('navbar');
  if (!navContainer) return;

  const currentPath = window.location.pathname;
  const isPageActive = (path) => currentPath.endsWith(path) ? 'active' : '';

  // Futuristic navbar HTML with glowing accents
  navContainer.innerHTML = `
    <div class="container">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo" aria-label="Get-Bikes Home">
          <img src="assets/logo1.jpg" alt="Get-Bikes Logo" class="nav-logo-img">
          <div class="nav-logo-text">Get-<span>Bikes</span></div>
        </a>

        <ul class="nav-links" id="nav-links" role="list">
          <li><a href="index.html" class="nav-link ${currentPath.endsWith('index.html') || currentPath.endsWith('/') ? 'active' : ''}">Home</a></li>
          <li><a href="services.html" class="nav-link ${isPageActive('services.html')}">Services</a></li>
          <li><a href="vehicles.html" class="nav-link ${isPageActive('vehicles.html')}">Vehicles</a></li>
          <li><a href="how-it-works.html" class="nav-link ${isPageActive('how-it-works.html')}">How It Works</a></li>
          <li><a href="riding-essentials.html" class="nav-link ${isPageActive('riding-essentials.html')}">Essentials</a></li>
          <li><a href="dealership.html" class="nav-link ${isPageActive('dealership.html')}">Dealership</a></li>
          <li><a href="track.html" class="nav-link ${isPageActive('track.html')}">Track Request</a></li>
          <li><a href="feedback.html" class="nav-link ${isPageActive('feedback.html')}">Feedback</a></li>
        </ul>

        <button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  `;

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navContainer.classList.add('scrolled');
    } else {
      navContainer.classList.remove('scrolled');
    }
  });
}

function injectFooter() {
  const footerContainer = document.getElementById('footer');
  if (!footerContainer) return;

  footerContainer.innerHTML = `
    <div class="container">
      <div class="footer-main">
        <!-- Brand -->
        <div class="footer-brand">
          <div class="nav-logo" style="margin-bottom: 20px;">
            <img src="assets/logo1.jpg" alt="Get-Bikes Logo" class="footer-logo-img" style="margin-bottom: 0;">
            <div class="nav-logo-text">Get-<span>Bikes</span></div>
          </div>
          <p class="footer-brand-desc">
            Karnataka's most trusted motorcycle dealership since 2012. Serving riders across Bangalore, Mysore, and Mandya with premium bikes, genuine parts, and expert service.
          </p>
          <div class="footer-socials">
            <a href="#" class="footer-social" id="footer-facebook" aria-label="Facebook">f</a>
            <a href="#" class="footer-social" id="footer-instagram" aria-label="Instagram">📸</a>
            <a href="#" class="footer-social" id="footer-youtube" aria-label="YouTube">▶</a>
            <a href="https://wa.me/919876543210" class="footer-social" id="footer-whatsapp" aria-label="WhatsApp" target="_blank" rel="noopener">💬</a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="footer-col-title">Quick Links</h3>
          <ul class="footer-links">
            <li><a href="index.html" class="footer-link">→ Home</a></li>
            <li><a href="services.html" class="footer-link">→ Services</a></li>
            <li><a href="vehicles.html" class="footer-link">→ Vehicles</a></li>
            <li><a href="how-it-works.html" class="footer-link">→ How It Works</a></li>
            <li><a href="riding-essentials.html" class="footer-link">→ Riding Essentials</a></li>
            <li><a href="dealership.html" class="footer-link">→ Dealership</a></li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="footer-col-title">Our Services</h3>
          <ul class="footer-links">
            <li><a href="services.html" class="footer-link">→ Doorstep Service</a></li>
            <li><a href="services.html" class="footer-link">→ Workshop Service</a></li>
            <li><a href="services.html" class="footer-link">→ General Servicing</a></li>
            <li><a href="services.html" class="footer-link">→ Engine Repairs</a></li>
            <li><a href="services.html" class="footer-link">→ EV Servicing</a></li>
            <li><a href="services.html" class="footer-link">→ Bike Wash</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="footer-col-title">Contact</h3>
          <div class="footer-contact-item">
            <span>📍</span>
            <span>Bangalore, Mysore & Mandya, Karnataka</span>
          </div>
          <div class="footer-contact-item">
            <span>📞</span>
            <span>+91 98765 00001 (Bangalore)<br>+91 98765 00002 (Mysore)<br>+91 98765 00003 (Mandya)</span>
          </div>
          <div class="footer-contact-item">
            <span>📧</span>
            <span>vlhnamte.11@gmail.com</span>
          </div>
          <div class="footer-contact-item">
            <span>🕘</span>
            <span>Mon–Sat: 9 AM – 8 PM<br>Sun: 10 AM – 6 PM</span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy">
          © 2025 <span>Get-Bikes</span>. All rights reserved. Built with ❤️ for Riders.
        </p>
        <p class="footer-copy" style="font-size:0.8rem;">
          Bangalore · Mysore · Mandya
        </p>
      </div>
    </div>
  `;
}

function initMobileMenu() {
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('mobile-open');
    document.body.style.overflow = navLinks.classList.contains('mobile-open') ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  });
}
