
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  import { getAuth, googleAuthprovider, signInWithPopup,} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-Auth.js";
  const firebaseConfig = { 
    apiKey: "AIzaSyA0cwkPPmC2zSr2havMh0Ml4UVfV3NOmKs",
    authDomain: "login-e4947.firebaseapp.com",
    projectId: "login-e4947",
    storageBucket: "login-e4947.firebasestorage.app",
    messagingSenderId: "746615805185",
    appId: "1:746615805185:web:6721a71ccfa9ea00fc3700"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
    const provider= new googleAuthprovider();
    import { getAuth } from "firebase/auth";

const auth = getAuth();
auth.languageCode = 'English';
// To apply the default browser preference instead of explicitly setting it.
// auth.useDeviceLanguage();
const googlelogin = document.getElementById("submit");
googlelogin.addEventListener("click", function(){
    alert(5);
})

alert("JavaScript is connected!");

