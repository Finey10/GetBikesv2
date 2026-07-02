// ============================================================
// GET-BIKES — Feedback Page Script
// Interactive star rating & feedback submission
// ============================================================

import { submitFeedback } from '../data-service.js';

let selectedRating = 0;

document.addEventListener('DOMContentLoaded', () => {
  initStarRating();
  initFeedbackForm();

  // Trigger reveal animations
  setTimeout(() => {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
});

// ── STAR RATING ────────────────────────────────────────────────
function initStarRating() {
  const stars = document.querySelectorAll('.star-btn');
  if (!stars.length) return;

  stars.forEach(star => {
    // Hover: highlight all stars up to hovered one
    star.addEventListener('mouseenter', () => {
      const val = parseInt(star.dataset.value);
      stars.forEach(s => {
        s.classList.toggle('hover', parseInt(s.dataset.value) <= val);
      });
    });

    // Remove hover state on mouse leave, keep selected state
    star.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });

    // Click: set selected rating
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.dataset.value);
      stars.forEach(s => {
        s.classList.toggle('selected', parseInt(s.dataset.value) <= selectedRating);
      });
    });
  });
}

// ── FEEDBACK FORM ──────────────────────────────────────────────
function initFeedbackForm() {
  const form = document.getElementById('feedback-form');
  const successDiv = document.getElementById('feedback-success');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const requestId = document.getElementById('fb-req-id').value.trim();
    const customerName = document.getElementById('fb-name').value.trim();
    const comment = document.getElementById('fb-comment').value.trim();
    const rating = selectedRating;

    // Validate required fields
    if (!requestId || !customerName || !comment) {
      window.showToast('Please fill in all required fields.', 'error');
      return;
    }

    if (rating < 1) {
      window.showToast('Please select a star rating.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    const result = await submitFeedback({
      requestId,
      customerName,
      rating,
      comment
    });

    if (result.success) {
      form.style.display = 'none';
      successDiv.style.display = 'block';
      window.showToast('Feedback submitted! 🌟', 'success');
    } else {
      window.showToast('Submission failed. Please try again.', 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Rider Review';
    }
  });
}
