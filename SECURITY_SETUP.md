# DR One Firebase Security Setup

These rules are a starting security baseline for the current social.html schema. They protect profile writes, post ownership, comments, and user-scoped image uploads. They are not a substitute for production abuse prevention, moderation, quotas, or server-side validation. The client increments commentsCount separately from writing a comment; this is not atomic and can be manipulated. Never treat that counter as trusted billing, ranking, or analytics data.

## Apply in Firebase Console (Android-friendly)

1. Open https://console.firebase.google.com/project/dr-one-24-8caae/firestore/rules
2. Replace temporary Test Mode Firestore rules with contents of `firestore.rules` and Publish.
3. Open https://console.firebase.google.com/project/dr-one-24-8caae/storage/rules
4. Replace temporary Storage rules with contents of `storage.rules` and Publish.
5. Test signup, login, text/photo post, like and comment using two accounts.

## CLI (optional)

From repository root run `firebase deploy --only firestore:rules,storage` after installing and logging into Firebase CLI. Root `firebase.json` points to these rules.

## Production gaps

Private chat, expiring stories, reels/video, reporting/moderation, blocking, privacy controls, verified profiles, notifications and AI integrations are not implemented in the current frontend. Before public launch, add server-side validation/rate limits, abuse reporting, data-retention policy, privacy/terms pages, and proper access control for private data.
