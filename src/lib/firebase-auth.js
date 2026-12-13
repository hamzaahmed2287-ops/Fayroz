import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "./firebase";

export function subscribeToAuthState(callback) {
  if (!isFirebaseConfigured || !auth) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, (user) => {
    callback(user || null);
  });
}

export async function signInFayroz(email, password) {
  if (!isFirebaseConfigured || !auth) {
    throw new Error(
      "Firebase is not configured yet. Please add your environment variables first."
    );
  }

  const cleanEmail = String(email || "").trim();
  const cleanPassword = String(password || "");

  if (!cleanEmail || !cleanPassword) {
    throw new Error("Please enter both email and password.");
  }

  const credential = await signInWithEmailAndPassword(
    auth,
    cleanEmail,
    cleanPassword
  );
  return credential.user;
}

export async function signOutFayroz() {
  if (!isFirebaseConfigured || !auth) {
    return;
  }
  await signOut(auth);
}