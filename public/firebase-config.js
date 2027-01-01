// Replace the placeholder values below with your web app's config from:
// Firebase Console -> Project settings -> Your apps -> Web app (</>) -> SDK setup and configuration
//
// Note: Firebase web config values are public client identifiers (not secret passwords).
// Your users' data is protected by Google Authentication and firestore.rules.

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export function isFirebaseConfigured(config) {
  return Boolean(
    config &&
    config.apiKey &&
    config.projectId &&
    config.authDomain &&
    config.appId &&
    !String(config.apiKey).startsWith("YOUR_") &&
    !String(config.projectId).startsWith("YOUR_")
  );
}
