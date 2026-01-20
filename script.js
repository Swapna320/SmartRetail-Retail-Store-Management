const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

if (localStorage.getItem("loggedIn")) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
} 
else {
    logoutBtn.style.display = "none";
  }

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
  }

