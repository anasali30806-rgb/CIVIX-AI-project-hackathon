import { getAuth } from "firebase-admin/auth";
import { initializeApp } from "firebase-admin/app";
import { defineString } from "firebase-functions/params";
import { HttpsError, onCall } from "firebase-functions/v2/https";

initializeApp();

const bootstrapAdminEmail = defineString("BOOTSTRAP_ADMIN_EMAIL");

export const bootstrapAdmin = onCall({ region: "us-central1" }, async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in before requesting admin access.");
  }

  const identity = await getAuth().getUser(request.auth.uid);
  const expectedEmail = bootstrapAdminEmail.value().trim().toLowerCase();
  if (
    !identity.emailVerified ||
    !identity.email ||
    identity.email.trim().toLowerCase() !== expectedEmail
  ) {
    throw new HttpsError("permission-denied", "This verified account is not the bootstrap admin.");
  }

  await getAuth().setCustomUserClaims(identity.uid, {
    ...identity.customClaims,
    admin: true,
  });
  return { admin: true };
});
