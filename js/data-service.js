// ============================================================
// GET-BIKES — Data Service
// Centralized Firestore operations
// ============================================================

import { db } from './firebase-config.js';
import { 
  collection, getDocs, addDoc, serverTimestamp, 
  query, where, orderBy, doc, getDoc, updateDoc 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// --- Helper: Generate Request ID (e.g. GB-240702-1023) ---
function generateRequestId() {
  const date = new Date();
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `GB-${yy}${mm}${dd}-${random}`;
}

// --- Vehicles ---
export async function getVehicles(filter = 'all') {
  try {
    let q;
    const vehiclesRef = collection(db, 'vehicles');
    
    if (filter === 'featured') {
      q = query(vehiclesRef, where('featured', '==', true), where('active', '==', true));
    } else if (filter === 'petrol' || filter === 'electric') {
      q = query(vehiclesRef, where('type', '==', filter), where('active', '==', true));
    } else {
      q = query(vehiclesRef, where('active', '==', true));
    }
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    return [];
  }
}

// --- Products (Riding Essentials) ---
export async function getProducts() {
  try {
    const q = query(collection(db, 'products'), where('active', '==', true));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// --- Services ---
export async function getServices() {
  try {
    const q = query(collection(db, 'services'), where('active', '==', true), orderBy('order'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
}

// --- Testimonials (Approved Feedback) ---
export async function getTestimonials() {
  try {
    const q = query(collection(db, 'feedback'), where('approved', '==', true), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
}

// --- Service Requests ---
export async function submitServiceRequest(data) {
  try {
    const requestId = generateRequestId();
    const docRef = await addDoc(collection(db, 'service_requests'), {
      ...data,
      requestId,
      status: 'received',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    
    // Trigger n8n webhook (TODO: add real URL)
    triggerWebhook('service_request', { ...data, requestId });
    
    return { success: true, requestId };
  } catch (error) {
    console.error("Error submitting service request:", error);
    return { success: false, error: error.message };
  }
}

export async function trackRequest(requestId) {
  try {
    const q = query(collection(db, 'service_requests'), where('requestId', '==', requestId));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) return null;
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
  } catch (error) {
    console.error("Error tracking request:", error);
    return null;
  }
}

// --- Dealership Applications ---
export async function submitDealershipApplication(data) {
  try {
    await addDoc(collection(db, 'dealership_applications'), {
      ...data,
      status: 'new',
      createdAt: serverTimestamp()
    });
    
    // Trigger n8n webhook
    triggerWebhook('dealership', data);
    
    return { success: true };
  } catch (error) {
    console.error("Error submitting dealership application:", error);
    return { success: false, error: error.message };
  }
}

// --- Feedback ---
export async function submitFeedback(data) {
  try {
    await addDoc(collection(db, 'feedback'), {
      ...data,
      approved: false,
      createdAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return { success: false, error: error.message };
  }
}

// --- Webhook Helper ---
async function triggerWebhook(type, payload) {
  const webhookUrl = 'TODO_N8N_WEBHOOK_URL'; // To be updated
  if (webhookUrl === 'TODO_N8N_WEBHOOK_URL') {
    console.log(`[Webhook Stub] Triggered ${type} with`, payload);
    return;
  }
  
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, payload })
    });
  } catch (error) {
    console.error("Error triggering webhook:", error);
  }
}
