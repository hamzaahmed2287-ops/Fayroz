import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";

export const BIRTHDAY_MESSAGES_COLLECTION = "birthday_messages";
export const MAX_SENDER_NAME_LENGTH = 80;
export const MAX_MESSAGE_LENGTH = 3000;
const REQUEST_TIMEOUT_MS = 10000;

function withTimeout(promise, ms = REQUEST_TIMEOUT_MS) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(
        new Error(
          "Request timed out. Check that Firestore Database is created in Firebase Console and your connection is active."
        )
      );
    }, ms);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

function formatFirestoreError(err) {
  const code = err?.code || "";
  if (code === "permission-denied") {
    return "Firestore blocked the write (permission-denied). Check your Firestore Rules for birthday_messages create access.";
  }
  if (code === "unavailable") {
    return "Firestore service is temporarily unreachable. Check your internet connection.";
  }
  if (code === "failed-precondition") {
    return "Firestore database is not initialized yet. Create Firestore Database in Firebase Console.";
  }
  return err?.message || "Failed to send message.";
}

export function validatePublicMessageInput({ senderName, message }) {
  const cleanName = String(senderName || "").trim();
  const cleanMessage = String(message || "").trim();

  if (!cleanName) {
    return { valid: false, error: "Please write your name." };
  }
  if (cleanName.length > MAX_SENDER_NAME_LENGTH) {
    return {
      valid: false,
      error: `Name must be ${MAX_SENDER_NAME_LENGTH} characters or fewer.`,
    };
  }
  if (!cleanMessage) {
    return { valid: false, error: "Please write a birthday message." };
  }
  if (cleanMessage.length > MAX_MESSAGE_LENGTH) {
    return {
      valid: false,
      error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
    };
  }

  return {
    valid: true,
    data: {
      senderName: cleanName,
      message: cleanMessage,
    },
  };
}

export async function submitBirthdayMessage({ senderName, message }) {
  if (!isFirebaseConfigured || !db) {
    throw new Error(
      "Firebase is not configured yet. Add your Firebase keys to .env.local and restart npm run dev."
    );
  }

  const check = validatePublicMessageInput({ senderName, message });
  if (!check.valid) {
    throw new Error(check.error);
  }

  try {
    const colRef = collection(db, BIRTHDAY_MESSAGES_COLLECTION);
    const docRef = await withTimeout(
      addDoc(colRef, {
        senderName: check.data.senderName,
        message: check.data.message,
        createdAt: serverTimestamp(),
      })
    );

    return {
      id: docRef.id,
      senderName: check.data.senderName,
      message: check.data.message,
    };
  } catch (err) {
    throw new Error(formatFirestoreError(err));
  }
}

export async function fetchBirthdayMessages() {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured yet.");
  }

  try {
    const colRef = collection(db, BIRTHDAY_MESSAGES_COLLECTION);
    const q = query(colRef, orderBy("createdAt", "desc"));
    const snapshot = await withTimeout(getDocs(q));

    return snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (err) {
    throw new Error(formatFirestoreError(err));
  }
}

export async function deleteBirthdayMessage(messageId) {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured yet.");
  }
  if (!messageId) {
    throw new Error("Missing message ID.");
  }

  try {
    const docRef = doc(db, BIRTHDAY_MESSAGES_COLLECTION, messageId);
    await withTimeout(deleteDoc(docRef));
  } catch (err) {
    throw new Error(formatFirestoreError(err));
  }
}