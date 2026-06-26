function signup() {
  const u = document.getElementById("username").value.trim().toLowerCase();
  const p = document.getElementById("password").value.trim();

  if (!u || !p) return alert("Enter username & password");

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[u]) return alert("User already exists");

  users[u] = {
    password: p,
    favorites: []
  };

  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful");
}

function login() {
  const u = document.getElementById("username").value.trim().toLowerCase();
  const p = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (!users[u] || users[u].password !== p) {
    alert("Invalid username or password");
    return;
  }

  localStorage.setItem("currentUser", u);

  alert("Login successful");
  window.location.href = "./style.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "./login.html";
}


function changePassword() {
  const user = localStorage.getItem("currentUser");

  if (!user) {
    window.location.href = "./login.html";
    return;
  }

  const oldPass = document.getElementById("oldPassword").value.trim();
  const newPass = document.getElementById("newPassword").value.trim();

  if (!oldPass || !newPass) return alert("Fill all fields");

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (!users[user]) return alert("User not found");

  if (users[user].password !== oldPass) {
    alert("Old password is wrong");
    return;
  }

  users[user].password = newPass;

  localStorage.setItem("users", JSON.stringify(users));

  alert("Password changed successfully");

  localStorage.removeItem("currentUser");

  window.location.href = "./login.html";
}


function protectAppPage() {
  const user = localStorage.getItem("currentUser");

  if (!user && window.location.pathname.includes("style.html")) {
    window.location.href = "./login.html";
  }
}

document.addEventListener("DOMContentLoaded", protectAppPage);