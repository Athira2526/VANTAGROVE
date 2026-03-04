<<<<<<< HEAD
# VANTAGROVE
=======
# SERENITY – Athira Jagadeeswaran | Consultant Psychologist

A beautiful, fully responsive psychologist website built with **HTML, CSS & JavaScript**, with optional **Firebase** integration for booking notifications.

---

## 📁 Project Structure

```
SERENITY/
├── index.html          ← Main website (all sections)
├── style.css           ← Pastel design system + responsive layout
├── script.js           ← Form validation, price display, booking logic
├── firebase-config.js  ← Firebase project config (edit before deploying)
└── README.md           ← This file
```

---

## 🚀 Part 1 – GitHub Pages Deployment

### Step-by-step

1. **Create a GitHub account** if you don't have one: [github.com](https://github.com)
2. **Create a new repository** — name it `serenity` (or any name you like)
3. Upload all files from this folder to the repo (drag & drop in the GitHub UI)
4. Go to **Settings → Pages**
5. Under "Source", choose **Deploy from a branch** → branch: `main`, folder: `/ (root)`
6. Click **Save** — your site will be live at:

```
https://<your-github-username>.github.io/serenity/
```

> **Tip:** It may take 1–2 minutes for the site to go live after you push.

---

## 🔥 Part 2 – Firebase Setup (for Booking Email Notifications)

### 2a. Create a Firebase Project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → give it a name like `serenity-psych`
3. Disable Google Analytics (optional) → click **Create project**

### 2b. Add a Web App & Get Config

1. In the project dashboard, click the **`</>`** (web) icon
2. Register your app with nickname `SERENITY`
3. Copy the `firebaseConfig` object that appears
4. Open **`firebase-config.js`** in this folder and replace all the placeholder values:

```js
const firebaseConfig = {
  apiKey           : "PASTE_YOUR_KEY_HERE",
  authDomain       : "your-project.firebaseapp.com",
  projectId        : "your-project-id",
  storageBucket    : "your-project.appspot.com",
  messagingSenderId: "1234567890",
  appId            : "1:12345:web:abcdef",
};
```

### 2c. Enable Firestore Database

1. In Firebase Console → **Firestore Database** → **Create database**
2. Start in **Test mode** (you can tighten rules later)
3. Choose a region close to India (e.g. `asia-south1`)

Bookings will now be saved to Firestore automatically each time someone submits the form.

### 2d. Deploy a Firebase Function to Send Email (Optional)

This sends an email to `athirajagadeeswaran@gmail.com` whenever a booking is submitted.

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialise Functions in this project directory
firebase init functions
# Choose: JavaScript · no ESLint · yes install dependencies
```

Create `functions/index.js`:

```js
const functions = require("firebase-functions");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "athirajagadeeswaran@gmail.com",
    pass: "YOUR_APP_PASSWORD",  // Use a Gmail App Password, not your real password
  },
});

exports.sendBookingEmail = functions.https.onRequest(async (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  if (req.method === "OPTIONS") { res.status(204).send(""); return; }

  const d = req.body;
  const mailOptions = {
    from   : `"SERENITY Bookings" <athirajagadeeswaran@gmail.com>`,
    to     : "athirajagadeeswaran@gmail.com",
    subject: `New Appointment Request – ${d.name}`,
    html   : `
      <h2>New Booking Request</h2>
      <p><b>Name:</b> ${d.name}</p>
      <p><b>Email:</b> ${d.email}</p>
      <p><b>Phone:</b> ${d.phone || 'N/A'}</p>
      <p><b>Therapy:</b> ${d.therapyType}</p>
      <p><b>Fee:</b> ${d.price}</p>
      <p><b>Date:</b> ${d.date}</p>
      <p><b>Time:</b> ${d.time}</p>
      <p><b>Notes:</b> ${d.message || 'None'}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
```

Install nodemailer:
```bash
cd functions
npm install nodemailer
```

Deploy:
```bash
firebase deploy --only functions
```

After deployment, copy the Function URL printed in the terminal and paste it into `firebase-config.js`:

```js
window.FIREBASE_FUNCTION_URL = "https://us-central1-YOUR_PROJECT.cloudfunctions.net/sendBookingEmail";
```

> **Gmail App Password:** Go to your Google Account → Security → 2-Step Verification → App passwords → generate one for "Mail".

---

## 📧 Without Firebase (Quick Start)

The booking form works **out of the box without any Firebase setup**. When `firebase-config.js` has placeholder values, clicking **Request Appointment** will:
1. Validate all form fields
2. Open your default email app pre-filled with the booking details

---

## 🎨 Customisation Tips

| What to change | Where |
|---|---|
| Profile photo | Replace the placeholder `div` in `index.html` with `<img src="your-photo.jpg">` |
| Prices | Edit the `PRICES` object at the top of `script.js` |
| Session duration / availability | Edit the `.info-list` in `index.html` |
| Colors | Edit CSS variables at the top of `style.css` |
| Contact info | Search for `9567971968` / `athirajagadeeswaran@gmail.com` in `index.html` |
>>>>>>> f65177f (Initial commit)
