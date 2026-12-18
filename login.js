// ======================================================
// FIREBASE LOGIN / REGISTER
// ======================================================

import { auth } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    updateProfile,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";


// ======================================================
// HTML ELEMENTS
// ======================================================

const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");
const message = document.getElementById("message");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");
const googleButton = document.getElementById("googleButton");


// ======================================================
// SHOW REGISTER FORM
// ======================================================

showRegister.addEventListener("click", function (event) {

    event.preventDefault();

    loginBox.style.display = "none";
    registerBox.style.display = "block";

    clearMessage();

});


// ======================================================
// SHOW LOGIN FORM
// ======================================================

showLogin.addEventListener("click", function (event) {

    event.preventDefault();

    registerBox.style.display = "none";
    loginBox.style.display = "block";

    clearMessage();

});


// ======================================================
// CREATE ACCOUNT
// ======================================================

registerButton.addEventListener("click", async function () {

    const name =
        document.getElementById("registerName").value.trim();

    const email =
        document.getElementById("registerEmail").value.trim();

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    // Check empty fields
    if (!name || !email || !password || !confirmPassword) {

        showMessage(
            "Please fill in all fields.",
            "error"
        );

        return;
    }


    // Check password length
    if (password.length < 6) {

        showMessage(
            "Password must contain at least 6 characters.",
            "error"
        );

        return;
    }


    // Check passwords match
    if (password !== confirmPassword) {

        showMessage(
            "Passwords do not match.",
            "error"
        );

        return;
    }


    try {

        showMessage(
            "Creating your account...",
            "success"
        );


        // Create Firebase account
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );


        // Add user's name
        await updateProfile(
            userCredential.user,
            {
                displayName: name
            }
        );


        showMessage(
            "Account created successfully!",
            "success"
        );


        // Go to Diet Planner
        window.location.href = "index.html";

    }

    catch (error) {

        handleFirebaseError(error);

    }

});


// ======================================================
// EMAIL + PASSWORD LOGIN
// ======================================================

loginButton.addEventListener("click", async function () {

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;


    if (!email || !password) {

        showMessage(
            "Please enter your email and password.",
            "error"
        );

        return;
    }


    try {

        showMessage(
            "Logging in...",
            "success"
        );


        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );


        window.location.href = "index.html";

    }

    catch (error) {

        handleFirebaseError(error);

    }

});


// ======================================================
// GOOGLE LOGIN
// ======================================================

googleButton.addEventListener("click", async function () {

    const provider = new GoogleAuthProvider();


    try {

        showMessage(
            "Opening Google Sign-In...",
            "success"
        );


        await signInWithPopup(
            auth,
            provider
        );


        window.location.href = "index.html";

    }

    catch (error) {

        handleFirebaseError(error);

    }

});


// ======================================================
// ALLOW ENTER KEY FOR LOGIN
// ======================================================

document
    .getElementById("loginPassword")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            loginButton.click();

        }

    });


// ======================================================
// ALLOW ENTER KEY FOR REGISTRATION
// ======================================================

document
    .getElementById("confirmPassword")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            registerButton.click();

        }

    });


// ======================================================
// CHECK IF USER IS ALREADY LOGGED IN
// ======================================================

onAuthStateChanged(auth, function (user) {

    if (user) {

        console.log(
            "User already logged in:",
            user.email
        );


        // Only redirect if currently on login page
        if (
            window.location.pathname.endsWith("login.html")
        ) {

            window.location.href = "index.html";

        }

    }

});


// ======================================================
// SHOW MESSAGE
// ======================================================

function showMessage(text, type) {

    message.textContent = text;

    message.className =
        "message " + type;

}


// ======================================================
// CLEAR MESSAGE
// ======================================================

function clearMessage() {

    message.textContent = "";

    message.className = "message";

}


// ======================================================
// FIREBASE ERROR HANDLING
// ======================================================

function handleFirebaseError(error) {

    // Show actual Firebase error in browser console
    console.error(
        "Firebase error:",
        error
    );

    console.error(
        "Firebase error code:",
        error.code
    );

    console.error(
        "Firebase error message:",
        error.message
    );


    let text =
        "Error: " + error.code;


    // Email already registered
    if (
        error.code ===
        "auth/email-already-in-use"
    ) {

        text =
            "An account with this email already exists.";

    }


    // Invalid email
    else if (
        error.code ===
        "auth/invalid-email"
    ) {

        text =
            "Please enter a valid email address.";

    }


    // Weak password
    else if (
        error.code ===
        "auth/weak-password"
    ) {

        text =
            "Password must contain at least 6 characters.";

    }


    // Wrong email/password
    else if (
        error.code ===
        "auth/invalid-credential"
    ) {

        text =
            "Incorrect email or password.";

    }


    // User disabled
    else if (
        error.code ===
        "auth/user-disabled"
    ) {

        text =
            "This account has been disabled.";

    }


    // Google popup cancelled
    else if (
        error.code ===
        "auth/popup-closed-by-user"
    ) {

        text =
            "Google Sign-In was cancelled.";

    }


    // Google popup blocked
    else if (
        error.code ===
        "auth/popup-blocked"
    ) {

        text =
            "Google Sign-In popup was blocked. Please allow popups.";

    }


    // Unauthorized domain
    else if (
        error.code ===
        "auth/unauthorized-domain"
    ) {

        text =
            "This website is not authorized in Firebase Authentication.";

    }


    // Network problem
    else if (
        error.code ===
        "auth/network-request-failed"
    ) {

        text =
            "Network error. Please check your internet connection.";

    }


    // Provider not enabled
    else if (
        error.code ===
        "auth/operation-not-allowed"
    ) {

        text =
            "This login method is not enabled in Firebase.";

    }


    // Too many attempts
    else if (
        error.code ===
        "auth/too-many-requests"
    ) {

        text =
            "Too many attempts. Please wait and try again.";

    }


    showMessage(
        text,
        "error"
    );

}