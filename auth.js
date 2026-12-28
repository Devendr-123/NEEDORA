
let mode = "login";

const form = document.getElementById("loginForm");
const message = document.getElementById("authMessage");
const nameGroup = document.getElementById("nameGroup");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const switchBtn = document.getElementById("switchMode");

function showMessage(text, error = false) {
  message.textContent = text;
  message.style.color = error ? "#d93025" : "#24864a";
}

function setMode(newMode) {
  mode = newMode;

  const register = mode === "register";

  nameGroup.style.display = register ? "block" : "none";
  nameInput.required = register;

  document.getElementById("formTitle").textContent =
    register ? "Create Your Account" : "Welcome Back!";

  document.getElementById("authSubtitle").textContent =
    register
      ? "Join NEEDORA and start exploring."
      : "Login to continue your shopping journey.";

  document.getElementById("switchText").textContent =
    register ? "Already have an account?" : "New to NEEDORA?";

  switchBtn.textContent =
    register ? "Login to Account" : "Create New Account";

  submitBtn.innerHTML = register
    ? "Create Account →"
    : "Login to Account →";

  document.getElementById("loginExtra").style.display =
    register ? "none" : "flex";

  passwordInput.autocomplete =
    register ? "new-password" : "current-password";

  showMessage("");
}

switchBtn.addEventListener("click", () => {
  setMode(mode === "login" ? "register" : "login");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const name = nameInput.value.trim();

  submitBtn.disabled = true;
  showMessage("Please wait...");

  try {
    if (mode === "register") {
      if (!name) {
        throw new Error("Please enter your full name.");
      }

      const result = await auth.createUserWithEmailAndPassword(
        email,
        password
      );

      await result.user.updateProfile({
        displayName: name
      });

      showMessage("Account created successfully!");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);

    } else {
      const persistence =
        document.getElementById("rememberMe").checked
          ? firebase.auth.Auth.Persistence.LOCAL
          : firebase.auth.Auth.Persistence.SESSION;

      await auth.setPersistence(persistence);

      await auth.signInWithEmailAndPassword(email, password);

      showMessage("Login successful!");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 700);
    }

  } catch (error) {
    const errors = {
      "auth/email-already-in-use": "This email is already registered.",
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/weak-password": "Password must contain at least 6 characters.",
      "auth/user-not-found": "No account found with this email.",
      "auth/wrong-password": "Incorrect password.",
      "auth/invalid-credential": "Incorrect email or password.",
      "auth/too-many-requests": "Too many attempts. Try again later.",
      "auth/network-request-failed": "Network error. Check your internet."
    };

    showMessage(
      errors[error.code] || error.message || "Something went wrong.",
      true
    );

  } finally {
    submitBtn.disabled = false;
  }
});

// Keep existing NEEDORA pages compatible with Firebase login.
// Never store passwords in LocalStorage.
localStorage.removeItem("needoraUsers");

auth.onAuthStateChanged((user) => {
  if (user) {
    localStorage.setItem("needoraCurrentUser", JSON.stringify({
      name: user.displayName || "",
      email: user.email || "",
      uid: user.uid
    }));
  } else {
    localStorage.removeItem("needoraCurrentUser");
  }
});

// Start in login mode
setMode("login");
