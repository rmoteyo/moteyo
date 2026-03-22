import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = { 
  apiKey: "AIzaSyA0cwkPPmC2zSr2havMh0Ml4UVfV3NOmKs",
  authDomain: "login-e4947.firebaseapp.com",
  projectId: "login-e4947",
  storageBucket: "login-e4947.appspot.com",
  messagingSenderId: "746615805185",
  appId: "1:746615805185:web:6721a71ccfa9ea00fc3700"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Handle Sign In button
const googleLogin = document.getElementById("submit");
googleLogin.addEventListener("click", (event) => {
  event.preventDefault();

  signInWithPopup(auth, provider)
    .then((result) => {
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;
      const user = result.user;
      console.log("User:", user);
      window.location.href = "../l.html";
    })
    .catch((error) => {
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
    });
});