/* ============================================================
   GET-BIKES — Query / Support System
   Handles customer queries via FormSubmit (email) + WhatsApp
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initQueryChips();
  initQueryForm();
  initQueryTypePicker();
  initStationSelect();
});

// ── QUERY TYPE CHIPS ───────────────────────────────────────────
function initQueryChips() {
  const chips = document.querySelectorAll('.query-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const radio = chip.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      // Show/hide location field based on query type
      const queryType = chip.dataset.type;
      const locationGroup = document.getElementById('query-location-group');
      if (locationGroup) {
        if (queryType === 'home-delivery') {
          locationGroup.style.display = 'none';
          document.getElementById('query-address-group').style.display = 'flex';
        } else {
          locationGroup.style.display = 'flex';
          document.getElementById('query-address-group').style.display = 'none';
        }
      }
    });
  });

  // Activate pre-selected service if redirected from Services page
  const selectedService = localStorage.getItem('selected_service_query');
  if (selectedService) {
    const servicingChip = Array.from(chips).find(c => c.dataset.type === 'servicing');
    if (servicingChip) {
      servicingChip.click();
      const msgArea = document.getElementById('q-message');
      if (msgArea) {
        msgArea.value = `I would like to schedule: ${selectedService}. Please contact me to confirm.`;
      }
    }
    localStorage.removeItem('selected_service_query');
  } else if (chips.length > 0) {
    chips[0].click();
  }
}

// ── STATION SELECT ─────────────────────────────────────────────
function initStationSelect() {
  // Pre-populate with our 3 stations
}

// ── QUERY TYPE PICKER ──────────────────────────────────────────
function initQueryTypePicker() {
  // Map query type to message context
  window.getQueryContext = function() {
    const active = document.querySelector('.query-chip.active');
    if (!active) return { type: 'General Inquiry', label: 'general' };

    const map = {
      'servicing':     { type: 'Bike Servicing', label: 'servicing' },
      'home-delivery': { type: 'Home Delivery', label: 'home-delivery' },
      'station':       { type: 'On-Station Visit', label: 'station' },
      'test-ride':     { type: 'Test Ride Request', label: 'test-ride' },
      'general':       { type: 'General Inquiry', label: 'general' }
    };

    return map[active.dataset.type] || { type: 'General Inquiry', label: 'general' };
  };
}

// ── QUERY FORM HANDLER ─────────────────────────────────────────
function initQueryForm() {
  const form = document.getElementById('query-form');
  const successDiv = document.getElementById('query-success');
  const whatsappBtn = document.getElementById('whatsapp-query-btn');
  const newQueryBtn = document.getElementById('new-query-btn');

  if (!form) return;

  // WhatsApp button
  whatsappBtn?.addEventListener('click', () => {
    const formData = getFormData();
    if (!validateForm(formData)) return;

    const message = buildWhatsAppMessage(formData);
    window.open(window.buildWhatsAppUrl(message), '_blank');
    showSuccessState(successDiv, form);
  });

  // Form submit (email via FormSubmit)
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = getFormData();
    if (!validateForm(formData)) return;

    const submitBtn = form.querySelector('.btn-submit-email');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      // Using FormSubmit for email delivery
      const response = await fetch(`https://formsubmit.co/ajax/${window.OWNER_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[GetBikes] New ${formData.queryType} Query from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          query_type: formData.queryType,
          station: formData.station || 'N/A',
          delivery_address: formData.address || 'N/A',
          preferred_date: formData.date || 'Not specified',
          bike_model: formData.bikeModel || 'Not specified',
          message: formData.message,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const result = await response.json();

      if (result.success === 'true' || response.ok) {
        showSuccessState(successDiv, form);
        window.showToast('Query sent to our email! Our manager will contact you shortly. 📧', 'success');
      } else {
        throw new Error('Failed to send');
      }
    } catch (err) {
      // Fallback: offer WhatsApp
      window.showToast('Email failed. Use WhatsApp button to send your query!', 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send via Email';
    }
  });

  // New query button
  newQueryBtn?.addEventListener('click', () => {
    successDiv.classList.remove('visible');
    form.style.display = '';
    form.reset();
    document.querySelectorAll('.query-chip')[0]?.click();
  });
}

// ── HELPERS ────────────────────────────────────────────────────
function getFormData() {
  const context = window.getQueryContext ? window.getQueryContext() : { type: 'General', label: 'general' };

  return {
    name:       document.getElementById('q-name')?.value.trim() || '',
    email:      document.getElementById('q-email')?.value.trim() || '',
    phone:      document.getElementById('q-phone')?.value.trim() || '',
    queryType:  context.type,
    queryLabel: context.label,
    station:    document.getElementById('q-station')?.value || '',
    address:    document.getElementById('q-address')?.value.trim() || '',
    date:       document.getElementById('q-date')?.value || '',
    bikeModel:  document.getElementById('q-bike')?.value.trim() || '',
    message:    document.getElementById('q-message')?.value.trim() || ''
  };
}

function validateForm(data) {
  if (!data.name) {
    window.showToast('Please enter your name.', 'error');
    document.getElementById('q-name')?.focus();
    return false;
  }
  if (!data.phone || data.phone.length < 10) {
    window.showToast('Please enter a valid phone number.', 'error');
    document.getElementById('q-phone')?.focus();
    return false;
  }
  if (!data.message) {
    window.showToast('Please describe your query.', 'error');
    document.getElementById('q-message')?.focus();
    return false;
  }
  return true;
}

function buildWhatsAppMessage(data) {
  const stationInfo = data.queryLabel === 'home-delivery'
    ? `📦 *Delivery Address:* ${data.address || 'Not provided'}`
    : `📍 *Preferred Station:* ${data.station || 'Not specified'}`;

  return `
🏍️ *GET-BIKES — Customer Query*
━━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${data.name}
📞 *Phone:* ${data.phone}
📧 *Email:* ${data.email || 'Not provided'}
━━━━━━━━━━━━━━━━━━━━━
🔧 *Query Type:* ${data.queryType}
${stationInfo}
📅 *Preferred Date:* ${data.date || 'Flexible'}
🏍️ *Bike Model:* ${data.bikeModel || 'Not specified'}
━━━━━━━━━━━━━━━━━━━━━
💬 *Message:*
${data.message}
  `.trim();
}

function showSuccessState(successDiv, form) {
  form.style.display = 'none';
  successDiv.classList.add('visible');

  // Confetti-like effect
  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed;
      width: ${Math.random() * 10 + 4}px;
      height: ${Math.random() * 10 + 4}px;
      background: ${Math.random() > 0.5 ? '#ff6b1a' : '#f5a623'};
      border-radius: 50%;
      left: ${40 + Math.random() * 30}%;
      top: ${30 + Math.random() * 30}%;
      pointer-events: none;
      z-index: 9998;
      animation: particleFloat ${1 + Math.random() * 2}s ease forwards;
    `;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 3000);
  }
}
