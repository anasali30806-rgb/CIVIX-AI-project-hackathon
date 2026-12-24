# Firebase setup

The client uses Firebase Authentication for citizen accounts, Cloud Firestore for citizen profiles and complaints, and Cloud Storage for complaint photos.

## Project setup

1. In Firebase Console, enable **Authentication → Email/Password**.
2. Create a Cloud Firestore database.
3. Enable Cloud Storage for the project.
4. Deploy the repository's rules and admin bootstrap function with Firebase CLI:

   ```sh
   firebase deploy --only firestore:rules,storage,functions:bootstrapAdmin
   ```

   During deployment, set `BOOTSTRAP_ADMIN_EMAIL` to the same verified admin email as
   `VITE_FIREBASE_BOOTSTRAP_ADMIN_EMAIL` in `.env.local`.

5. Restart the Vite dev server after changing `.env.local`.

The web app configuration is in the ignored `.env.local`; `.env.example` lists the required variable names. Firebase web configuration is public client configuration, not an admin credential. Restrict its API key to the project's allowed APIs and domains in Google Cloud.

## Data and access

- `profiles/{uid}` stores the citizen's display name, email, neighborhood, language, product-update preference, and timestamps.
- `complaints/{id}` stores a citizen report, its generated tracking ID, category, area, status, image paths, and timestamps.
- `complaint-images/{uid}/{complaintId}/{fileName}` stores validated JPG, PNG, or WebP evidence (maximum 5 MB per file).
- Citizens can read only their own profile and reports. Complaint submission and image uploads require a verified email.
- Admin access in the rules requires a trusted Firebase Authentication custom claim (`admin: true`). The deployed `bootstrapAdmin` callable grants it only to the configured email after Firebase verifies that the signed-in account owns that email. A user cannot set the claim or change their profile role from this app.
- The admin dashboard reads all reports from Firestore after that claim is present. Sign in with the verified admin account, open `/admin`, and use **Initialize admin access** once if prompted.

The map has no submitted coordinates yet because the current report form records neighborhood and landmark text only. AI assistant, officer operations, persistent notifications, and broader city-wide analytics remain previews and do not write to Firebase. Do not treat preview records as real city reports.
