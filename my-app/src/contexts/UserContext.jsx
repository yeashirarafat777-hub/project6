import React, { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedReservations = localStorage.getItem("reservations");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
    if (storedReservations) {
      try {
        setReservations(JSON.parse(storedReservations));
      } catch {
        localStorage.removeItem("reservations");
      }
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const addReservation = (reservation) => {
    const updated = [...reservations, reservation];
    setReservations(updated);
    localStorage.setItem("reservations", JSON.stringify(updated));
  };

  return (
    <UserContext.Provider value={{ user, login, logout, reservations, addReservation }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};