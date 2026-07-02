// ============================================================
// GET-BIKES — Request Tracking Page Logic
// Queries request ID and maps status visually
// ============================================================

import { trackRequest } from '../data-service.js';

document.addEventListener('DOMContentLoaded', () => {
  initTracking();
  
  // Auto-fill from URL query param if present (?id=GB-XXXXXX-XXXX)
  const urlParams = new URLSearchParams(window.location.search);
  const reqIdParam = urlParams.get('id');
  if (reqIdParam) {
    const input = document.getElementById('track-id');
    if (input) {
      input.value = reqIdParam;
      document.getElementById('track-form').dispatchEvent(new Event('submit'));
    }
  }

  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 100);
});

function initTracking() {
  const form = document.getElementById('track-form');
  const resultsDiv = document.getElementById('track-results');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const requestId = document.getElementById('track-id').value.trim();
    if (!requestId) {
      window.showToast('Please enter a Request ID.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Searching...';

    const request = await trackRequest(requestId);

    submitBtn.disabled = false;
    submitBtn.textContent = 'Track Request';

    if (!request) {
      resultsDiv.style.display = 'none';
      window.showToast('Request ID not found. Verify formatting (GB-YYMMDD-####).', 'error');
      return;
    }

    renderStatus(request);
  });
}

function renderStatus(request) {
  const resultsDiv = document.getElementById('track-results');
  resultsDiv.style.display = 'block';

  // Helper to format timestamps
  const formatTime = (ts) => {
    if (!ts) return 'Pending';
    const date = ts.toDate ? ts.toDate() : new Date(ts);
    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Set details
  document.getElementById('val-cust-name').textContent = request.customerName || 'N/A';
  document.getElementById('val-service-type').textContent = request.service || 'N/A';
  document.getElementById('val-location').textContent = request.location || request.address || 'N/A';
  document.getElementById('val-bike-model').textContent = request.bikeModel || 'N/A';

  // Map status states
  const statuses = ['received', 'manager_contacted', 'scheduled', 'completed'];
  const currentStatusIndex = statuses.indexOf(request.status || 'received');

  // Reset steps
  const steps = [
    { id: 'step-received', timeId: 'time-received', labelIndex: 0 },
    { id: 'step-contacted', timeId: 'time-contacted', labelIndex: 1 },
    { id: 'step-scheduled', timeId: 'time-scheduled', labelIndex: 2 },
    { id: 'step-completed', timeId: 'time-completed', labelIndex: 3 }
  ];

  steps.forEach(step => {
    const el = document.getElementById(step.id);
    const timeEl = document.getElementById(step.timeId);
    
    el.classList.remove('completed', 'active');
    
    if (step.labelIndex < currentStatusIndex) {
      el.classList.add('completed');
      timeEl.textContent = 'Completed';
    } else if (step.labelIndex === currentStatusIndex) {
      el.classList.add('active');
      timeEl.textContent = 'In Progress';
    } else {
      timeEl.textContent = 'Pending';
    }
  });

  // Specifically show creation time for received step if exists
  if (request.createdAt) {
    document.getElementById('time-received').textContent = formatTime(request.createdAt);
  }
  
  // Show updated timestamp for active or last milestone if appropriate
  if (request.updatedAt && currentStatusIndex > 0) {
    const activeStep = steps[currentStatusIndex];
    if (activeStep) {
      document.getElementById(activeStep.timeId).textContent = formatTime(request.updatedAt);
    }
  }

  // Smooth scroll to results
  resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
