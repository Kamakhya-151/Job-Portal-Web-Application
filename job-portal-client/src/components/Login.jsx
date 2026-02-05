import React, { useState, useEffect } from "react";
import { GoogleAuthProvider, getAuth, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import app from "../firebase/firebase.config";

const Login = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const auth = getAuth();
  const googleProvider = new GoogleAuthProvider();
  const navigate = useNavigate();

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedInUser = result.user;

      const displayName =
        loggedInUser.displayName || loggedInUser.email.split("@")[0];

      setCurrentUser(loggedInUser);
      navigate("/", { replace: true });

      Swal.fire({
        icon: "success",
        title: `Hello, ${displayName}!`,
        text: "You are now signed in.",
      });
    } catch (error) {
      console.error("Authentication Error:", error.message);
    }
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
      navigate("/", { replace: true });

      Swal.fire({
        icon: "info",
        title: "Signed Out",
        text: "You have logged out successfully.",
      });
    } catch (error) {
      console.error("Logout Error:", error.message);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
      }
    });

    return () => unsubscribe();
  }, [auth]);

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-50">
      {currentUser ? (
        <div className="flex flex-col items-center bg-white shadow-md p-6 rounded-lg">
          <p className="text-2xl font-semibold mb-4 text-center">
            Signed in as: {currentUser.displayName || currentUser.email.split("@")[0]}
          </p>

          <button
            className="bg-red-600 hover:bg-red-800 text-white font-semibold py-2 px-5 rounded-lg transition-all"
            onClick={logoutUser}
          >
            Sign Out
          </button>
        </div>
      ) : (
        <button
          className="bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg transition-all"
          onClick={loginWithGoogle}
        >
          Continue with Google
        </button>
      )}
    </div>
  );
};

export default Login;
