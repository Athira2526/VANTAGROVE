/* ============================================================
   SERENITY – firebase-config.js
   Firebase project configuration & Firestore initialisation.

   HOW TO USE:
   1. Go to https://console.firebase.google.com
   2. Create a new project (or use an existing one)
   3. Add a Web App to get the config object below
   4. Replace every placeholder value with your actual values
   5. Enable Firestore Database in the Firebase console
   ============================================================ */

// ── STEP 1: Replace these values with your Firebase project config ──
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
};

// ── STEP 2: Replace with your deployed Firebase Function URL ──
// Leave as empty string ("") until you deploy the function.
window.FIREBASE_FUNCTION_URL = "";
// Example after deployment:
// window.FIREBASE_FUNCTION_URL = "https://us-central1-serenity-12345.cloudfunctions.net/sendBookingEmail";

// ── Firebase SDK initialisation (using CDN) ──────────────────
// NOTE: The script tags below are injected at runtime only when config is valid.
(function initFirebase() {
    if (firebaseConfig.apiKey === "YOUR_API_KEY") {
        console.info(
            "[SERENITY] Firebase not yet configured.\n" +
            "Edit firebase-config.js and replace the placeholder values.\n" +
            "The booking form will fall back to opening your email client (mailto)."
        );
        return; // Skip SDK loading — fallback (mailto) in script.js will be used
    }

    // Dynamically load Firebase SDKs
    const loadScript = (src) => new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.type = 'module';
        s.src = src;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
    });

    const SDKBase = 'https://www.gstatic.com/firebasejs/10.12.0';
    const appSrc = `${SDKBase}/firebase-app.js`;
    const firestoreSrc = `${SDKBase}/firebase-firestore.js`;

    // Use an inline module script to initialise
    const initScript = document.createElement('script');
    initScript.type = 'module';
    initScript.textContent = `
    import { initializeApp }   from '${SDKBase}/firebase-app.js';
    import { getFirestore }    from '${SDKBase}/firebase-firestore.js';
    const app = initializeApp(${JSON.stringify(firebaseConfig)});
    window.db = getFirestore(app);
    console.info('[SERENITY] Firebase & Firestore initialised successfully.');
  `;
    document.head.appendChild(initScript);
})();
