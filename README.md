# CIVIX AI Brand Identity

Use the uploaded CIVIX AI logo as the official brand identity of the application. Add it to the landing page header, navigation sidebar, login page, admin dashboard, and footer. Maintain the original blue and teal brand colors and preserve the logo's proportions. Create a simplified icon-only version for the sidebar and browser favicon.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/09948f97-d9cf-4406-9101-af59659b9b07).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy on Vercel

Import the repository into Vercel and use the included `vercel.json` build settings. The
TanStack Start root route renders the document, so a separate root `index.html` would conflict
with the app and is not needed.

Add the Firebase `VITE_FIREBASE_*` variables from `.env.example` to Vercel's project
environment variables for each deployment environment. Deploy Firebase Functions and rules
separately using the steps in [FIREBASE_SETUP.md](./FIREBASE_SETUP.md).
