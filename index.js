// LOGIN: admin / admin

const loginBtn = document.getElementById("loginBtn");
const msg = document.getElementById("loginMsg");

function goDashboard() {
  window.location.href = "dashboard.html";
}

loginBtn.addEventListener("click", () => {
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value.trim();

  if (u === "admin" && p === "admin") {
    localStorage.setItem("loggedIn", "1");
    msg.style.color = "#03fe78";
    msg.textContent = "Connexion réussie ✅";
    setTimeout(goDashboard, 600);
  } else {
    msg.style.color = "#ff7782";
    msg.textContent = "Identifiants incorrects. Utilise admin / admin";
  }
});

