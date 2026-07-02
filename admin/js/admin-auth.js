import { auth } from '../../js/firebase-config.js';
import { onAuthStateChanged, signOut, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

// If not on login page, redirect unauthenticated users to login
const isLoginPage = window.location.pathname.endsWith('admin/') || window.location.pathname.endsWith('admin/index.html');

onAuthStateChanged(auth, (user) => {
  if (user) {
    if (isLoginPage) {
      window.location.href = 'dashboard.html';
    }
    
    // Update admin user display if element exists
    const adminUserEl = document.getElementById('admin-user-email');
    if (adminUserEl) adminUserEl.textContent = user.email;
  } else {
    if (!isLoginPage) {
      window.location.href = 'index.html';
    }
  }
});

// Expose signout globally
window.adminSignOut = () => {
  signOut(auth).then(() => {
    window.location.href = 'index.html';
  }).catch((error) => {
    console.error("Sign out error:", error);
  });
};

// Expose sign in globally (for login page)
window.adminSignIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};
