// App.js
// public/index.html <head>-ல add பண்ணு:
// <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { AppProvider } from "./context/AppContext";
import { GlobalStyle } from "./styles/Styled";
import { theme } from "./theme";
import Dashboard     from "./pages/Dashboard";
import PatientDetail from "./pages/PatientDetail";

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ThemeProvider theme={theme}>
          <GlobalStyle />
          <Routes>
            <Route path="/"            element={<Dashboard />}     />
            <Route path="/patient/:id" element={<PatientDetail />} />
          </Routes>
        </ThemeProvider>
      </AppProvider>
    </BrowserRouter>
  );
}