import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

export async function saveReport(userId, product, country, report) {
  await addDoc(collection(db, "reports"), {
    userId,
    product,
    country,
    report,
    createdAt: serverTimestamp(),
  });
}

export async function getReports(userId) {
  const q = query(
    collection(db, "reports"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
}