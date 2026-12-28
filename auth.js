
let mode = "login";

const form = document.getElementById("loginForm");

document.getElementById("switchMode").onclick = () => {
  mode = mode === "login" ? "register" : "login";

  document.getElementById("formTitle").textContent =
    mode === "login" ? "Login" : "Create Account";

  document.getElementById("name").style.display =
    mode === "login" ? "none" : "block";

  document.getElementById("submitBtn").textContent =
    mode === "login" ? "Login" : "Sign Up";

  document.getElementById("switchMode").textContent =
    mode === "login" ? "Create New Account" : "Already Registered? Login";
};

form.onsubmit = (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const name = document.getElementById("name").value.trim();

  let users = JSON.parse(localStorage.getItem("needoraUsers") || "[]");

  if (mode === "register") {
    if (!name) {
      authMessage.textContent = "Enter your name.";
      return;
    }

    if (users.some(u => u.email === email)) {
      authMessage.textContent = "Email already registered.";
      return;
    }

    users.push({name,email,password});
    localStorage.setItem("needoraUsers", JSON.stringify(users));
    authMessage.textContent = "Account created. Please login.";

    mode = "login";
    form.reset();
    document.getElementById("formTitle").textContent = "Login";
    document.getElementById("name").style.display = "none";
    document.getElementById("submitBtn").textContent = "Login";
    return;
  }

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    authMessage.textContent = "Incorrect email or password.";
    return;
  }

  localStorage.setItem("needoraCurrentUser", JSON.stringify({
    name:user.name,
    email:user.email
  }));

  authMessage.textContent = "Login successful!";
  setTimeout(() => location.href = "index.html", 700);
};
