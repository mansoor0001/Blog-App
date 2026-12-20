
import React, { useContext, useState } from "react";
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }) {
  const [user, setUserState] = useState(() => {
    try {
      const userDetails = localStorage.getItem("user");
      return userDetails ? JSON.parse(userDetails) : null;
    } catch (error) {
      console.error("Error reading user data:", error);
      localStorage.removeItem("user");
      return null;
    }
  });

  const setUser = (userDetails) => {
    if (userDetails?.access) {
      localStorage.setItem("user", JSON.stringify(userDetails));
      setUserState(userDetails);
    } else {
      localStorage.removeItem("user");
      setUserState(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthProvider;
