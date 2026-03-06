// context/AppContext.js
import React, { createContext, useContext, useState, useCallback } from "react";
import { theme } from "../theme";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [toast,    setToast]    = useState(null);
  const [selected, setSelected] = useState(null);

  const showToast = useCallback((msg, type = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const selectPatient = useCallback((patient) => {
    setSelected(prev => prev?.id === patient.id ? null : patient);
  }, []);

  return (
    <AppContext.Provider value={{ theme, toast, showToast, selected, selectPatient }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside <AppProvider>");
  return ctx;
};