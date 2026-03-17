import { createContext, useState, useEffect, useContext } from "react";
import { fakeUser, fakeToken } from "../data/fakeData";

export const AuthContext = createContext();

// Custom hook for easy usage
export const useAuth = () => useContext(AuthContext);

// eslint-disable-next-line react/prop-types
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Auto-login fake user on startup — no backend needed
    localStorage.setItem("token", fakeToken);
    localStorage.setItem("user", JSON.stringify(fakeUser));
    setUser(fakeUser);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
