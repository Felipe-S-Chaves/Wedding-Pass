const API_BASE_URL = window.location.origin;

function getToken() {
  return localStorage.getItem("wp_token");
}

function getUser() {
  return {
    role: localStorage.getItem("wp_role"),
    full_name: localStorage.getItem("wp_full_name"),
  };
}

function setSession({ token, role, full_name }) {
  localStorage.setItem("wp_token", token);
  localStorage.setItem("wp_role", role);
  localStorage.setItem("wp_full_name", full_name);
}

function clearSession() {
  localStorage.removeItem("wp_token");
  localStorage.removeItem("wp_role");
  localStorage.removeItem("wp_full_name");
}

function requireAuth() {
  if (!getToken()) {
    window.location.href = "login.html";
  }
}

async function apiFetch(path, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if ((response.status === 401 || response.status === 403) && path !== "/login") {
    clearSession();
    window.location.href = "login.html";
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Erro na requisição.");
  }

  return data;
}

function fillUserArea() {
  const { role, full_name } = getUser();
  const avatarEl = document.querySelector(".user-avatar");
  const nameEl = document.querySelector(".uname");
  const roleEl = document.querySelector(".urole");

  if (full_name && avatarEl) avatarEl.textContent = full_name.charAt(0).toUpperCase();
  if (full_name && nameEl) nameEl.textContent = full_name;
  if (role && roleEl) roleEl.textContent = role === "admin" ? "Admin" : "Cerimonialista";

  const userArea = document.querySelector(".user-area");
  if (userArea) {
    userArea.style.cursor = "pointer";
    userArea.addEventListener("click", () => {
      if (confirm("Deseja sair?")) {
        clearSession();
        window.location.href = "login.html";
      }
    });
  }
}

// ── Recent check-ins (localStorage, enquanto a API não tem timestamp) ──
function pushRecentCheckin({ name, table }) {
  const list = JSON.parse(localStorage.getItem("wp_recent_checkins") || "[]");
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  const time = `${h12}:${m} ${ampm}`;

  list.unshift({ name, table, time });
  localStorage.setItem("wp_recent_checkins", JSON.stringify(list.slice(0, 10)));
  return time;
}

function getRecentCheckins() {
  return JSON.parse(localStorage.getItem("wp_recent_checkins") || "[]");
}