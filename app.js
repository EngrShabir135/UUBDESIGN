const USER_ID = "393";
const PIN = "852";

/* Splash */
setTimeout(() => {
  showScreen("login");
}, 2000);

/* Login */
function login() {
  if (userId.value === USER_ID && pin.value === PIN) {
    localStorage.setItem("uub_login", "true");
    showScreen("dashboard");
  } else {
    error.innerText = "Invalid User ID or PIN";
  }
}

/* Auto Login */
if (localStorage.getItem("uub_login")) {
  showScreen("dashboard");
}

/* Screen Control */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* Navigation */
function navigate(screen, el) {
  showScreen(screen);
  document.querySelectorAll(".bottom-nav span")
    .forEach(i => i.classList.remove("active"));
  if (el) el.classList.add("active");
}

/* Back Home */
function goHome() {
  navigate("dashboard", document.querySelector(".bottom-nav span"));
}

/* Balance Toggle */
let hide = false;
function toggleBalance() {
  hide = !hide;
  balance.innerText = hide ? "PKR ****" : "PKR 245,600.00";
}

/* Logout */
function logout() {
  localStorage.clear();
  location.reload();
}
