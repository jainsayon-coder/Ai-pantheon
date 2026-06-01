// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-analytics.js";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVhTHUcXxOXvQh6gDSCOgce1CemFxoK3o",
  authDomain: "ai-pantheon-54288.firebaseapp.com",
  projectId: "ai-pantheon-54288",
  storageBucket: "ai-pantheon-54288.firebasestorage.app",
  messagingSenderId: "210925753759",
  appId: "1:210925753759:web:6715a91c7dfc00078ed9aa",
  measurementId: "G-NB67VR6QSE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Basic theme init from local storage so the login page matches the user's preference
(function initTheme() {
  const stored = window.localStorage.getItem("aiPantheonTheme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = stored || (prefersDark ? "dark" : "light");
  const body = document.body;
  const isDark = theme === "dark";
  body.classList.toggle("theme-dark", isDark);
  body.classList.toggle("theme-light", !isDark);
})();

const tabLogin = document.getElementById("tabLogin");
const tabSignup = document.getElementById("tabSignup");
const nameGroup = document.getElementById("nameGroup");
const authForm = document.getElementById("authForm");
const authSubmitBtn = document.querySelector(".auth-submit-btn");
const authError = document.getElementById("authError");
const authName = document.getElementById("authName");
const authUsername = document.getElementById("authUsername");
const authPassword = document.getElementById("authPassword");

let mode = "login"; // "login" | "signup"

// Check if already logged in
if (localStorage.getItem("aiPantheonActiveUser")) {
  window.location.href = "index.html";
}

function setMode(newMode) {
  mode = newMode;
  authError.textContent = "";
  if (mode === "login") {
    tabLogin.classList.add("active");
    tabSignup.classList.remove("active");
    nameGroup.style.display = "none";
    authSubmitBtn.textContent = "Enter Pantheon";
  } else {
    tabSignup.classList.add("active");
    tabLogin.classList.remove("active");
    nameGroup.style.display = "block";
    authSubmitBtn.textContent = "Forge Identity";
  }
}

tabLogin.addEventListener("click", () => setMode("login"));
tabSignup.addEventListener("click", () => setMode("signup"));

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  authError.textContent = "";

  const username = authUsername.value.trim();
  const password = authPassword.value.trim();
  const name = authName.value.trim();

  if (!username || !password) {
    authError.textContent = "Please provide both username and password.";
    return;
  }

  // Handle users DB
  const usersDB = JSON.parse(localStorage.getItem("aiPantheonUsersDB") || "{}");

  if (mode === "signup") {
    if (!name && nameGroup.style.display !== "none") {
      authError.textContent = "Please provide your full name.";
      return;
    }
    if (usersDB[username]) {
      authError.textContent = "Username already exists in the realm.";
      return;
    }
    // Save user
    usersDB[username] = { password, name };
    localStorage.setItem("aiPantheonUsersDB", JSON.stringify(usersDB));
    
    // Auto login
    localStorage.setItem("aiPantheonActiveUser", username);
    window.location.href = "index.html";
  } else {
    // Login Mode
    const user = usersDB[username];
    if (!user || user.password !== password) {
      authError.textContent = "Invalid username or passphrase.";
      return;
    }
    // Login Success
    localStorage.setItem("aiPantheonActiveUser", username);
    window.location.href = "index.html";
  }
});

// Google Sign-In Handler
const googleLoginBtn = document.getElementById("google-login");
if (googleLoginBtn) {
  googleLoginBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    authError.textContent = "";
    
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Save Google user to local DB
      const usersDB = JSON.parse(localStorage.getItem("aiPantheonUsersDB") || "{}");
      const username = user.email;
      
      if (!usersDB[username]) {
        // First time Google login - create user
        usersDB[username] = {
          password: "google_oauth",
          name: user.displayName || "Google User",
          email: user.email,
          googleAuth: true,
          uid: user.uid
        };
        localStorage.setItem("aiPantheonUsersDB", JSON.stringify(usersDB));
      }
      
      // Set active user and redirect
      localStorage.setItem("aiPantheonActiveUser", username);
      window.location.href = "index.html";
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      authError.textContent = "Google Sign-In failed. Please try again.";
    }
  });
}