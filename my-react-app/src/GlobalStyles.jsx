import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: "DM Sans", sans-serif;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    min-height: 100vh;
    transition: background 0.3s ease, color 0.3s ease;
  }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: ${({ theme }) => theme.surface}; }
  ::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.primary}; border-radius: 99px; }
  mark.hl { background: rgba(251,191,36,0.35); color: #fef9c3; border-radius: 3px; padding: 0 2px; }
  @keyframes fadeUp  { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  @keyframes cardIn  { from { opacity:0; transform:translateY(10px) scale(0.98); } to { opacity:1; transform:translateY(0) scale(1); } }
  @keyframes shimmer { 0% { background-position:200% 0; } 100% { background-position:-200% 0; } }
  @keyframes blink   { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
  @keyframes pulse   { 0%,100% { opacity:0.6; transform:scale(1); } 50% { opacity:0; transform:scale(1.3); } }
`;
export default GlobalStyles;