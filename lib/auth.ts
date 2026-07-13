import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

export function checkAuth(callback: (user: any) => void) {
  return onAuthStateChanged(auth, (user) => {
    callback(user);
  });
}