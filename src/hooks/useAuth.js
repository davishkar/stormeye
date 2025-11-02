import { useState, useEffect } from "react";
import { auth, db } from "./firebase"; // Assuming firebase.js is in the same directory
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      return userCredential.user;
    } catch (error) {
      console.error("Error logging in:", error);
      throw error;
    }
  };

  const signup = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const newUser = userCredential.user;
      // Optional: Save user data to Firestore
      await setDoc(doc(db, "users", newUser.uid), {
        email: newUser.email,
        createdAt: new Date(),
      });
      return newUser;
    } catch (error) {
      console.error("Error signing up:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error logging out:", error);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const newUser = userCredential.user;
      // Optional: Save user data to Firestore if they are a new user
      const userDoc = doc(db, "users", newUser.uid);
      const userDocSnap = await getDoc(userDoc);
      if (!userDocSnap.exists()) {
        await setDoc(userDoc, {
          email: newUser.email,
          createdAt: new Date(),
        });
      }
      return newUser;
    } catch (error) {
      console.error("Error with Google login:", error);
      throw error;
    }
  };

  return { user, loading, login, signup, logout, loginWithGoogle };
};

export default useAuth;