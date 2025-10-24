export function getUser() {
  const stored = localStorage.getItem('lnnform_user');
  if (!stored) return null;
  return JSON.parse(stored);
}

export function setUser(user) {
  localStorage.setItem('lnnform_user', JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem('lnnform_user');
}

export function getAccessToken() {
  const stored = localStorage.getItem('lnnform_token');
  return stored || null;
}

export function setAccessToken(token) {
  localStorage.setItem('lnnform_token', token);
}

export function clearAccessToken() {
  localStorage.removeItem('lnnform_token');
}

export function isAuthenticated() {
  return !!getUser() && !!getAccessToken();
}

export function getAdminToken() {
  return localStorage.getItem('admin_token');
}

export function setAdminToken(token) {
  localStorage.setItem('admin_token', token);
}

export function clearAdminToken() {
  localStorage.removeItem('admin_token');
}

export function isAdminAuthenticated() {
  return !!getAdminToken();
}
