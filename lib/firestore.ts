import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
  } from "firebase/firestore";
  
  import { db } from "./firebase";
  
  const notesCollection = collection(db, "notes");
  
  // Add Note
  export async function addNote(title: string, content: string) {
    return await addDoc(notesCollection, {
      title,
      content,
      createdAt: serverTimestamp(),
    });
  }
  
  // Get Notes
  export async function getNotes() {
    const q = query(notesCollection, orderBy("createdAt", "desc"));
  
    const snapshot = await getDocs(q);
  
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  }
  
  // Update Note
  export async function updateNote(
    id: string,
    title: string,
    content: string
  ) {
    return await updateDoc(doc(db, "notes", id), {
      title,
      content,
    });
  }
  
  // Delete Note
  export async function deleteNote(id: string) {
    return await deleteDoc(doc(db, "notes", id));
  }