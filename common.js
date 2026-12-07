// ================= Gentle Hands shared logic =================
const USERS_KEY = "gh_users";
const SESSION_KEY = "gh_session";
const APPTS_KEY = "gh_appts";

// New sign-ups are regular users. Only the admin account below is ADMIN.
const NEW_ACCOUNT_ROLE = "USER";

const SERVICES = [
  { name: "Wellness Exam", desc: "Preventive advice and basic health assessment" },
  { name: "Grooming", desc: "Bath, trimming and coat care" },
  { name: "Pet Vaccination", desc: "Routine vaccines for dogs and cats" },
  { name: "General Check-up", desc: "Free check-up for your pets" }
];
const TIME_SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

// Your admin account. Log in with these to reach the admin dashboard.
const DEFAULT_ADMIN = { username: "admin", password: "admin123", role: "ADMIN", created: new Date().toISOString() };

// ---------- Storage ----------
function getUsers() {
  let u = JSON.parse(localStorage.getItem(USERS_KEY) || "null");
  if (!u) { u = [DEFAULT_ADMIN]; localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
  return u;
}
function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function getAppts() { return JSON.parse(localStorage.getItem(APPTS_KEY) || "[]"); }
function saveAppts(a) { localStorage.setItem(APPTS_KEY, JSON.stringify(a)); }
function getSession() { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
function setSession(s) { localStorage.setItem(SESSION_KEY, JSON.stringify(s)); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

// ---------- Routing by role ----------
function homeFor(role) { return role === "ADMIN" ? "admin.html" : "dashboard.html"; }

// Call at the top of protected pages. wantRole: "ADMIN" or "USER"
function guard(wantRole) {
  const s = getSession();
  if (!s) { window.location.replace("index.html"); return null; }
  if (s.role !== wantRole) { window.location.replace(homeFor(s.role)); return null; }
  return s;
}

// ---------- Booking helpers ----------
// A slot is taken when an active (not cancelled) booking has the same service, date and time
function isTaken(service, date, time) {
  return getAppts().some(a => a.service === service && a.date === date && a.time === time && a.status !== "Cancelled");
}

// ---------- Formatting ----------
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function fmtDate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
}
function fmtTime(t) {
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return h + ":" + String(m).padStart(2, "0") + " " + ap;
}

// ---------- Messages (Bootstrap alerts) ----------
function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "alert d-block mb-3 " + (type === "error" ? "alert-danger" : "alert-success");
}
function clearMsg(id) {
  const el = document.getElementById(id);
  el.className = "alert d-none mb-3";
  el.textContent = "";
}

// ---------- Header for protected pages ----------
function renderUserHeader(session) {
  const box = document.getElementById("headerRight");
  box.innerHTML = `
    <span class="small fw-semibold text-white me-2">Signed in as ${esc(session.username)}</span>
    <button class="btn btn-gh-outline btn-sm" id="logoutBtn">Log out</button>`;
  document.getElementById("logoutBtn").addEventListener("click", () => {
    clearSession();
    window.location.replace("index.html");
  });
}

// Seed the admin account on first load
getUsers();
