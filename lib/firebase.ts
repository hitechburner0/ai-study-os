import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDCxIz9I7eb4c7uwBR7wwnOVoYRAZHn2fo",
  authDomain: "ai-study-os-4ee00.firebaseapp.com",
  projectId: "ai-study-os-4ee00",
  storageBucket: "ai-study-os-4ee00.firebasestorage.app",
  messagingSenderId: "688752540731",
  appId: "1:688752540731:web:9b39fd8073cbf0ba18b01e",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);