# My Money Tracker (Firebase Edition)

Personal expense tracker with **Google Sign-In** and real-time **Cloud Firestore** sync.

## Project Structure

- `public/index.html` — Complete frontend (HTML, CSS, JS + Firebase Modular Web SDK)
- `public/firebase-config.js` — Paste your Firebase web app configuration here
- `firestore.rules` — Per-user Firestore Security Rules with strict field validation
- `firestore.indexes.json` — Firestore index configuration (no composite indexes required)
- `firebase.json` — Firebase Hosting + Firestore deployment config
- `.firebaserc.example` — Rename/copy to `.firebaserc` with your Firebase Project ID

## 1. Firebase Project Configuration

1. Open the Firebase Console and click **Add project** (or select an existing project).
2. Enter a project name (e.g., `my-money-tracker`) and finish creating it.
3. In Project Overview, click the **Web (`</>`)** icon to register a web app.
4. Copy the generated `firebaseConfig` object into `public/firebase-config.js`.
5. In the left sidebar, go to **Build → Firestore Database → Create database**.
   - Choose a region close to you.
   - Start in **production mode** (you will deploy `firestore.rules` in step 3).

## 2. Google Authentication Setup

1. In Firebase Console, go to **Build → Authentication → Get started**.
2. Open the **Sign-in method** tab.
3. Click **Google**, toggle **Enable**, select a **Project support email**, and click **Save**.
4. Open the **Settings** tab → **Authorized domains**.
   - `localhost`, `<project-id>.web.app`, and `<project-id>.firebaseapp.com` are added automatically.
   - If you use a custom domain, add it here.

## 3. Deploy Firestore Security Rules

Either paste the contents of `firestore.rules` into **Firestore Database → Rules** and click **Publish**, or deploy via Firebase CLI in step 4.

## 4. Push to GitHub

```bash
cd my-money-tracker-firebase
git init
git add .
git commit -m "Initial commit: My Money Tracker with Firebase Auth & Firestore"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

## 5. Deploy to Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
cp .firebaserc.example .firebaserc
# Edit .firebaserc and replace YOUR_PROJECT_ID with your real Firebase Project ID
firebase deploy --only firestore:rules,hosting
```

Your live URL will be:
- `https://<YOUR_PROJECT_ID>.web.app`
- `https://<YOUR_PROJECT_ID>.firebaseapp.com`

## 6. Production Verification Checklist

After deploying, open your live `.web.app` URL and verify:
1. Click **Continue with Google** and sign in.
2. Set a monthly budget and switch currency — refresh the page and confirm both persist.
3. Add expenses in multiple categories — confirm totals, category breakdown, and bar chart update.
4. Exceed your budget — confirm the budget card turns red.
5. Delete an expense and test **Undo**.
6. Sign out and sign in with a second Google account — confirm each user only sees their own data.
