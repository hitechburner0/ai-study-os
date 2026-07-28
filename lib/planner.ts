import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    serverTimestamp,
  } from "firebase/firestore";
  
  import { db } from "./firebase";
  
  const plannerRef = collection(db, "planner");
  
  export const addTask = async (
    title: string,
    subject: string,
    date: string,
    priority: string
  ) => {
    await addDoc(plannerRef, {
      title,
      subject,
      date,
      priority,
      completed: false,
      createdAt: serverTimestamp(),
    });
  };
  
  export const getTasks = async () => {
    const snapshot = await getDocs(plannerRef);
  
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  };
  
  export const deleteTask = async (id: string) => {
    await deleteDoc(doc(db, "planner", id));
  };