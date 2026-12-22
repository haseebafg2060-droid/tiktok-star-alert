# TikTok Star Alert — starter project

A mobile-friendly web starter for following creator usernames and viewing alerts.

## Important limitation
This project does **not** automatically detect TikTok LIVE sessions, videos, or photo posts by itself. TikTok does not provide unrestricted public access to every account's activity. Automatic alerts require an approved TikTok API capability or a creator-authorized integration/data source. Do not scrape TikTok or use unofficial login/session tricks.

The app can:
- create/sign in to a Firebase email/password account;
- save followed creator usernames in Cloud Firestore;
- display alert records published to the `alerts` collection by a trusted backend.

## Setup
1. Create a Firebase project at https://console.firebase.google.com/
2. Add a **Web app** to the project and enable **Authentication → Email/Password**.
3. Create a **Cloud Firestore** database.
4. Copy `firebase-config.example.js` to `firebase-config.js`.
5. Paste the Web App config values into `firebase-config.js`.
6. In Firestore Rules, publish the contents of `firestore.rules`.
7. Upload the project files to a GitHub repository.

## GitHub Pages
GitHub Pages can host the front-end, but it does not run trusted server code. Because `firebase-config.js` is ignored by Git, create it in your local project before deploying. For a public repository, avoid committing configuration if you prefer; Firebase web config is not a server secret, but secure Firestore rules are essential.

## Alert data shape
A trusted backend can create documents in `alerts` such as:
```json
{
  "username": "creator_username",
  "type": "live",
  "message": "Creator started a LIVE",
  "createdAt": "Firestore server timestamp"
}
```
Allowed `type` values used by the UI: `live`, `video`, `photo`.

Never put a Firebase service-account private key in browser code or GitHub.
