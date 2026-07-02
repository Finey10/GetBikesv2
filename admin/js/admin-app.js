// Shared admin utilities

document.addEventListener('DOMContentLoaded', () => {
  // Setup modal close buttons
  document.querySelectorAll('.admin-modal-close, [data-dismiss="modal"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.closest('.admin-modal-overlay').id;
      closeModal(modalId);
    });
  });

  // Highlight current nav item
  const currentPath = window.location.pathname.split('/').pop() || 'dashboard.html';
  document.querySelectorAll('.sidebar-nav .nav-item').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });
});

window.openModal = (modalId) => {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('visible');
};

window.closeModal = (modalId) => {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('visible');
};

window.showToast = (message, type = 'info') => {
  const toast = document.getElementById('toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.className = `toast-visible toast-${type}`;
  
  setTimeout(() => {
    toast.className = '';
  }, 3000);
};

// Format dates nicely
window.formatDate = (timestamp) => {
  if (!timestamp) return 'N/A';
  // Handle Firestore Timestamp
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};
