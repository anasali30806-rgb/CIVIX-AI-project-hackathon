import * as React from "react";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { deleteObject, getStorage, ref, uploadBytes } from "firebase/storage";
import { getFunctions, httpsCallable } from "firebase/functions";

const requiredConfig = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_STORAGE_BUCKET",
  "VITE_FIREBASE_MESSAGING_SENDER_ID",
  "VITE_FIREBASE_APP_ID",
];

export function isFirebaseConfigured() {
  return requiredConfig.every((key) => Boolean(import.meta.env[key]));
}

export function getFirebaseServices() {
  const missing = requiredConfig.filter((key) => !import.meta.env[key]);
  if (missing.length) {
    throw new Error(`Firebase configuration is missing: ${missing.join(", ")}`);
  }

  const config = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  };
  const app = getApps().length ? getApp() : initializeApp(config);

  return {
    app,
    auth: getAuth(app),
    db: getFirestore(app),
    storage: getStorage(app),
  };
}

export function firebaseErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "That email already has an account. Sign in instead.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Wait a little and try again.",
    "auth/weak-password": "Choose a stronger password with at least 8 characters.",
    "auth/operation-not-allowed":
      "Email/password sign-in is disabled. Enable it in Firebase Authentication settings.",
    "auth/network-request-failed": "Network request failed. Check your connection and try again.",
    "permission-denied":
      "Firebase denied this action. Check that the latest Firestore and Storage rules are deployed.",
    "storage/unauthorized":
      "Firebase Storage denied this upload. Verify email and deploy the Storage rules.",
    "functions/permission-denied":
      "Admin setup is restricted to the configured, verified admin email address.",
    "functions/not-found":
      "The admin setup function is not deployed yet. Deploy Firebase Functions and try again.",
  };
  return messages[error?.code] ?? error?.message ?? "Firebase request failed. Please try again.";
}

export function subscribeToAuth(callback, onError) {
  const { auth } = getFirebaseServices();
  return onAuthStateChanged(auth, callback, onError);
}

export async function registerCitizen({ email, password, displayName }) {
  const { auth, db } = getFirebaseServices();
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const user = credential.user;

  try {
    await updateProfile(user, { displayName });
    await setDoc(doc(db, "profiles", user.uid), {
      uid: user.uid,
      email: user.email,
      displayName,
      role: "citizen",
      neighborhood: "",
      preferredLanguage: "English",
      productUpdates: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw new Error(
      `The Firebase account was created, but its profile could not be saved: ${firebaseErrorMessage(error)} Sign in again after setup is corrected.`,
    );
  }

  try {
    await sendEmailVerification(user);
  } catch (error) {
    throw new Error(
      `The account and profile were created, but the verification email was not sent: ${firebaseErrorMessage(error)}`,
    );
  }
  return user;
}

export async function signInCitizen({ email, password }) {
  const { auth } = getFirebaseServices();
  return signInWithEmailAndPassword(auth, email, password);
}

export async function requestPasswordReset(email) {
  const { auth } = getFirebaseServices();
  return sendPasswordResetEmail(auth, email);
}

export async function resendVerificationEmail(user) {
  return sendEmailVerification(user);
}

export function canBootstrapAdmin(user) {
  const configuredEmail = import.meta.env.VITE_FIREBASE_BOOTSTRAP_ADMIN_EMAIL;
  return Boolean(
    configuredEmail &&
    user?.emailVerified &&
    user.email?.toLowerCase() === configuredEmail.trim().toLowerCase(),
  );
}

export async function bootstrapAdminAccess(user) {
  if (!canBootstrapAdmin(user)) {
    throw new Error(
      "Only the configured, email-verified admin account can initialize admin access.",
    );
  }
  const { app } = getFirebaseServices();
  const bootstrap = httpsCallable(getFunctions(app, "us-central1"), "bootstrapAdmin");
  await bootstrap();
  await user.getIdToken(true);
  const token = await user.getIdTokenResult();
  if (token.claims.admin !== true) {
    throw new Error("Firebase did not return the expected admin permission.");
  }
}

export async function hasAdminClaim(user) {
  if (!user) return false;
  const token = await user.getIdTokenResult();
  return token.claims.admin === true;
}

export async function signOutCitizen() {
  const { auth } = getFirebaseServices();
  return signOut(auth);
}

export async function loadCitizenProfile(uid) {
  const { db } = getFirebaseServices();
  const profile = await getDoc(doc(db, "profiles", uid));
  return profile.exists() ? profile.data() : null;
}

export async function saveCitizenProfile(user, profile) {
  const { auth, db } = getFirebaseServices();
  if (auth.currentUser?.uid !== user.uid) {
    throw new Error("You need to sign in again before saving this profile.");
  }
  if (!profile.displayName.trim() || profile.displayName.length > 100) {
    throw new Error("Display name must be between 1 and 100 characters.");
  }
  if (profile.neighborhood.length > 120 || typeof profile.productUpdates !== "boolean") {
    throw new Error("Check the neighborhood and product update preference fields.");
  }
  if (!["English", "Urdu", "Roman Urdu"].includes(profile.preferredLanguage)) {
    throw new Error("Choose a supported preferred language.");
  }

  const profileRef = doc(db, "profiles", user.uid);
  const existingProfile = await getDoc(profileRef);
  const profileData = {
    uid: user.uid,
    email: user.email,
    displayName: profile.displayName.trim(),
    role: existingProfile.data()?.role ?? "citizen",
    neighborhood: profile.neighborhood.trim(),
    preferredLanguage: profile.preferredLanguage,
    productUpdates: profile.productUpdates,
    updatedAt: serverTimestamp(),
  };

  await setDoc(
    profileRef,
    {
      ...profileData,
      ...(!existingProfile.exists() && { createdAt: serverTimestamp() }),
    },
    { merge: true },
  );
  try {
    await updateProfile(user, { displayName: profileData.displayName });
  } catch (error) {
    throw new Error(
      `Profile saved to Firestore, but Firebase Auth display name did not update: ${firebaseErrorMessage(error)}`,
    );
  }
}

export function watchCitizenComplaints(uid, onChange, onError) {
  const { db } = getFirebaseServices();
  const complaints = query(collection(db, "complaints"), where("userId", "==", uid));
  return onSnapshot(
    complaints,
    (snapshot) => {
      const reports = snapshot.docs.map((item) => ({
        id: item.data().trackingId,
        documentId: item.id,
        ...item.data(),
        status: item.data().status ?? "Submitted",
        createdAt: item.data().createdAt?.toDate?.().toISOString() ?? null,
      }));
      reports.sort((left, right) => (right.createdAt ?? "").localeCompare(left.createdAt ?? ""));
      onChange(reports);
    },
    onError,
  );
}

export function watchAdminComplaints(onChange, onError) {
  const { db } = getFirebaseServices();
  return onSnapshot(
    collection(db, "complaints"),
    (snapshot) => {
      const reports = snapshot.docs.map((item) => ({
        id: item.data().trackingId,
        documentId: item.id,
        ...item.data(),
        status: item.data().status ?? "Submitted",
        createdAt: item.data().createdAt?.toDate?.().toISOString() ?? null,
      }));
      reports.sort((left, right) => (right.createdAt ?? "").localeCompare(left.createdAt ?? ""));
      onChange(reports);
    },
    onError,
  );
}

export async function createCitizenComplaint(user, report) {
  const { db, storage } = getFirebaseServices();
  if (!user?.emailVerified) {
    throw new Error("Verify your email address before submitting a report.");
  }

  const complaintRef = doc(collection(db, "complaints"));
  const trackingId = `CVX-${complaintRef.id.slice(0, 8).toUpperCase()}`;
  const uploadedRefs = [];
  const imagePaths = [];

  try {
    for (const [index, file] of report.images.entries()) {
      if (
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 5 * 1024 * 1024
      ) {
        throw new Error("Images must be JPG, PNG or WebP and no larger than 5 MB each.");
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/\.\.+/g, ".");
      const path = `complaint-images/${user.uid}/${complaintRef.id}/${index}-${safeName}`;
      const fileRef = ref(storage, path);
      await uploadBytes(fileRef, file, { contentType: file.type });
      uploadedRefs.push(fileRef);
      imagePaths.push({ path, name: file.name, contentType: file.type });
    }

    await setDoc(complaintRef, {
      userId: user.uid,
      trackingId,
      title: report.title.trim(),
      description: report.description.trim(),
      category: report.category,
      area: report.area.trim(),
      landmark: report.landmark.trim(),
      imagePaths,
      status: "Submitted",
      priority: "Normal",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return trackingId;
  } catch (error) {
    await Promise.all(
      uploadedRefs.map(async (fileRef) => {
        try {
          await deleteObject(fileRef);
        } catch (cleanupError) {
          console.error("Firebase upload cleanup failed.", cleanupError);
        }
      }),
    );
    throw error;
  }
}

export function useFirebaseSession() {
  const [session, setSession] = React.useState({
    user: null,
    loading: true,
    error: "",
  });

  React.useEffect(() => {
    try {
      return subscribeToAuth(
        (user) => setSession({ user, loading: false, error: "" }),
        (error) => setSession({ user: null, loading: false, error: firebaseErrorMessage(error) }),
      );
    } catch (error) {
      setSession({ user: null, loading: false, error: firebaseErrorMessage(error) });
      return undefined;
    }
  }, []);

  return session;
}
