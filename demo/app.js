// Firebase Config (unchanged)
const firebaseConfig = {
  apiKey: "AIzaSyCoprbYe_VrwZWhtsuypO-SOqn6YSbPjJU",
  authDomain: "fir-37767.firebaseapp.com",
  projectId: "fir-37767",
  storageBucket: "fir-37767.firebasestorage.app",
  messagingSenderId: "178600389208",
  appId: "1:178600389208:web:a8a029f111e6bfb887b82d",
  measurementId: "G-T0YFSK28PQ"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// DOM Elements
const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("login");
const registerBtn = document.getElementById("register");
const message = document.getElementById("message");

// Show message helper
function showMessage(text, color = "red") {
  message.textContent = text;
  message.style.color = color;
  setTimeout(() => {
    message.textContent = "";
  }, 4000);
}

// Login (Redirect on success)
if (loginBtn) {
  loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    auth.signInWithEmailAndPassword(email.value, password.value)
      .then(userCredential => {
        window.location.href = "../index.html"; // ✅ Only login redirects
      })
      .catch(error => {
        showMessage(error.message, "red");
      });
  });
}

// Register (NO redirect on success)
if (registerBtn) {
  registerBtn.addEventListener("click", (e) => {
    e.preventDefault();
    auth.createUserWithEmailAndPassword(email.value, password.value)
      .then(userCredential => {
        showMessage("Registration successful! You can now log in.", "green");
      })
      .catch(error => {
        showMessage(error.message, "red");
      });
  });
}
