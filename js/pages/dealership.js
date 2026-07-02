// ============================================================
// GET-BIKES — Dealership Page Logic Script
// Handles franchise application submissions
// ============================================================

import { submitDealershipApplication } from '../data-service.js';

document.addEventListener('DOMContentLoaded', () => {
  initDealershipForm();
  
  // Select tier button clicks to auto-select option in form
  document.querySelectorAll('.tier-card .btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.tier-card');
      const tierName = card.querySelector('.tier-name').textContent.toLowerCase();
      
      const select = document.getElementById('d-tier');
      if (select) {
        if (tierName.includes('service')) {
          select.value = 'service';
        } else if (tierName.includes('showroom')) {
          select.value = 'showroom';
        } else if (tierName.includes('flagship')) {
          select.value = 'flagship';
        }
      }
    });
  });

  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
});

function initDealershipForm() {
  const form = document.getElementById('dealership-form');
  const successDiv = document.getElementById('dealership-success');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('d-name').value.trim();
    const phone = document.getElementById('d-phone').value.trim();
    const email = document.getElementById('d-email').value.trim();
    const city = document.getElementById('d-city').value;
    const investmentTier = document.getElementById('d-tier').value;
    const message = document.getElementById('d-message').value.trim();

    if (!name || !phone || !email || !city || !investmentTier) {
      window.showToast('Please fill in all required fields.', 'error');
      return;
    }

    if (phone.length < 10) {
      window.showToast('Please enter a valid 10-digit phone number.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    const result = await submitDealershipApplication({
      name,
      phone,
      email,
      city,
      investmentTier,
      message
    });

    if (result.success) {
      form.style.display = 'none';
      successDiv.style.display = 'block';
      window.showToast('Franchise application submitted! 📋', 'success');
      
      // WhatsApp redirection choice (optional)
      const waMessage = `Hi Get-Bikes! I have submitted a franchise application for the *${city}* area under the *${investmentTier}* investment tier. My name is ${name}.`;
      setTimeout(() => {
        if (confirm("Would you also like to alert our manager via WhatsApp?")) {
          window.open(window.buildWhatsAppUrl(waMessage), '_blank');
        }
      }, 1000);
    } else {
      window.showToast('Submission failed. Please try again.', 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Franchise Application';
    }
  });
}
