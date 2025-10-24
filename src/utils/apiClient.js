const API_BASE = import.meta.env.VITE_BACKEND_URL || '/api';

export async function createForm(accessToken, formId, questions) {
  const response = await fetch(`${API_BASE}/forms`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ accessToken, formId, questions }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create form');
  }

  return response.json();
}

export async function checkDelay(email) {
  const response = await fetch(`${API_BASE}/delay?email=${encodeURIComponent(email)}`);
  
  if (!response.ok) {
    throw new Error('Failed to check delay');
  }

  return response.json();
}

export async function incrementUsage(email) {
  const response = await fetch(`${API_BASE}/delay?email=${encodeURIComponent(email)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ action: 'increment' }),
  });

  if (!response.ok) {
    throw new Error('Failed to increment usage');
  }

  return response.json();
}

export async function upgradeToPremium(email) {
  const response = await fetch(`${API_BASE}/delay?email=${encodeURIComponent(email)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ action: 'upgrade' }),
  });

  if (!response.ok) {
    throw new Error('Failed to upgrade');
  }

  return response.json();
}

export async function adminLogin(email, password) {
  const response = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error('Invalid credentials');
  }

  return response.json();
}

export async function getDashboard(token) {
  const response = await fetch(`${API_BASE}/admin/dashboard`, {
    headers: {
      'Authorization': token,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch dashboard');
  }

  return response.json();
}

export async function updatePricing(token, tier, price) {
  const response = await fetch(`${API_BASE}/admin/pricing`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ tier, price }),
  });

  if (!response.ok) {
    throw new Error('Failed to update pricing');
  }

  return response.json();
}
