import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    where,
    orderBy,
    serverTimestamp,
  } from "firebase/firestore";
  
  import { db } from "./firebase";
  
  // Add Note
  export async function addNote(
    uid: string,
    title: string,
    content: string
  ) {
    await addDoc(collection(db, "notes"), {
      uid,
      title,
      content,
      createdAt: serverTimestamp(),
    });
  }
  
  // Get Notes
  export async function getNotes(uid: string) {
    const q = query(
      collection(db, "notes"),
      where("uid", "==", uid),
      orderBy("createdAt", "desc")
    );
  
    const snapshot = await getDocs(q);
  
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  }
  
  // Delete Note
  export async function deleteNote(id: string) {
    await deleteDoc(doc(db, "notes", id));
  }