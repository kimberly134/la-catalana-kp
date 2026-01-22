const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");

const sesion = localStorage.getItem("sesion");

if (sesion) {
  if (loginLink) loginLink.style.display = "none";
  if (logoutLink) logoutLink.style.display = "inline";
} else {
  if (loginLink) loginLink.style.display = "inline";
  if (logoutLink) logoutLink.style.display = "none";
}

if (logoutLink) {
  logoutLink.addEventListener("click", () => {
    localStorage.removeItem("sesion");
    localStorage.removeItem("rol");
    window.location.href = "index.html";
  });
}
