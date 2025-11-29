// Utility functions for simple localStorage-based auth
export const USERS_KEY = 'sdp_users';
export const CURRENT_USER_KEY = 'sdp_current_user';

export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveUsers(users = []) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function addUser(user) {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
}

export function findUser(name, email, password) {
  const users = getUsers();
  return users.find(u => u.name === name && u.email === email && u.password === password);
}

export function findUserByEmail(email) {
  const users = getUsers();
  return users.find(u => u.email === email);
}

export function setCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}
