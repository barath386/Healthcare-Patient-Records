// styles/Styled.js — Light theme, Table view 

import styled, { createGlobalStyle } from "styled-components";

/* ─────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────── */
export const GlobalStyle = createGlobalStyle`

  /* Reset */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* Base */
  body {
    font-family: "DM Sans", sans-serif;
    background: #f0f4ff;
    color: #0f172a;
  }

  /* Scrollbar */
  ::-webkit-scrollbar       { width: 5px; }
  ::-webkit-scrollbar-thumb { background: #4f46e5; border-radius: 99px; }

  /* Highlight */
  mark.hl {
    background: rgba(251, 191, 36, 0.4);
    border-radius: 3px;
    padding: 0 2px;
  }

  /* Animation */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0);   }
  }

  /* ── Ant Design Light Overrides ── */
  .ant-table {
    background: #ffffff !important;
    color: #0f172a !important;
  }

  .ant-table-thead > tr > th {
    background: #f1f5fb !important;
    color: #475569 !important;
    border-bottom: 1px solid rgba(0, 0, 0, 0.09) !important;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .ant-table-tbody > tr > td {
    background: #ffffff !important;
    color: #0f172a !important;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06) !important;
    font-size: 0.85rem;
  }

  .ant-table-tbody > tr:hover > td {
    background: #f1f5fb !important;
  }

  .ant-pagination .ant-pagination-item-active {
    background: #4f46e5 !important;
    border-color: #4f46e5 !important;
  }

  .ant-pagination .ant-pagination-item-active a {
    color: #fff !important;
  }
`;


/* ─────────────────────────────────────────
   LAYOUT
───────────────────────────────────────── */
export const Page = styled.div`
  min-height: 100vh;
  background: #f0f4ff;
`;

export const Header = styled.header`
  background: linear-gradient(135deg, #4f46e5, #6366f1, #0891b2);
  padding: 18px 0;
  box-shadow: 0 2px 16px rgba(79, 70, 229, 0.2);
`;


/* ─────────────────────────────────────────
   CARD
───────────────────────────────────────── */
export const Card = styled.div`
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.09);
  border-radius: 12px;
  padding: ${({ $p }) => $p || "20px"};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  margin-bottom: 18px;
`;

export const CardTitle = styled.div`
  font-size: 0.83rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #0f172a;
  margin-bottom: ${({ $mb }) => $mb || "14px"};
`;


/* ─────────────────────────────────────────
   SEARCH & FILTER BAR
───────────────────────────────────────── */
export const SearchBox = styled.div`
  flex: 1;
  min-width: 220px;
  position: relative;
  display: flex;
  align-items: center;
`;

export const SearchInput = styled.input`
  width: 100%;
  background: #f1f5fb;
  border: 1.5px solid rgba(0, 0, 0, 0.09);
  border-radius: 9px;
  padding: 10px 36px 10px 40px;
  font-size: 0.9rem;
  color: #0f172a;
  font-family: "DM Sans", sans-serif;
  outline: none;

  &::placeholder { color: #94a3b8; }

  &:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
  }
`;

export const SortSelect = styled.select`
  background: #f1f5fb;
  border: 1.5px solid rgba(0, 0, 0, 0.09);
  border-radius: 9px;
  padding: 10px 13px;
  font-size: 0.85rem;
  color: #0f172a;
  font-family: "DM Sans", sans-serif;
  cursor: pointer;
  outline: none;

  &:focus { border-color: #4f46e5; }
`;


/* ─────────────────────────────────────────
   BUTTONS
───────────────────────────────────────── */
export const RefreshBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px 20px;
  border: none;
  border-radius: 9px;
  font-size: 0.86rem;
  font-weight: 600;
  font-family: "DM Sans", sans-serif;
  cursor: pointer;
  white-space: nowrap;
  background: linear-gradient(135deg, #4f46e5, #0891b2);
  color: #fff;
  box-shadow: 0 3px 10px rgba(79, 70, 229, 0.3);
  transition: all 0.2s;

  &:hover:not(:disabled) { transform: translateY(-2px); }
  &:disabled             { opacity: 0.55; cursor: not-allowed; }
`;

export const BackBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 15px;
  border-radius: 9px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  font-family: "DM Sans", sans-serif;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff;
  transition: all 0.2s;

  &:hover { background: rgba(255, 255, 255, 0.25); }
`;

export const ActionBtn = styled.button`
  padding: 10px 22px;
  border-radius: 9px;
  font-size: 0.87rem;
  font-weight: 600;
  font-family: "DM Sans", sans-serif;
  cursor: pointer;
  transition: all 0.2s;

  background: ${({ $sec }) => $sec
    ? "#f1f5fb"
    : "linear-gradient(135deg, #4f46e5, #0891b2)"
  };
  color:      ${({ $sec }) => $sec ? "#475569" : "#fff"};
  border:     ${({ $sec }) => $sec ? "1px solid rgba(0,0,0,0.09)" : "none"};
  box-shadow: ${({ $sec }) => $sec ? "none" : "0 3px 10px rgba(79,70,229,0.3)"};

  &:hover { transform: translateY(-2px); }
`;


/* ─────────────────────────────────────────
   BADGES & PILLS
───────────────────────────────────────── */
export const InfoPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 500;
  background: ${({ $bg }) => $bg};
  border: 1px solid ${({ $bd }) => $bd};
  color: ${({ $c }) => $c};
`;


/* ─────────────────────────────────────────
   SELECTION BANNER
───────────────────────────────────────── */
export const SelBanner = styled.div`
  background: rgba(5, 150, 105, 0.07);
  border: 1px solid rgba(5, 150, 105, 0.3);
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 18px;
  animation: fadeUp 0.3s ease;
`;

export const SelGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 10px;
  margin-top: 10px;
`;

export const SelField = styled.div`
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.09);
  border-radius: 8px;
  padding: 9px 13px;
`;


/* ─────────────────────────────────────────
   TABLE
───────────────────────────────────────── */
export const TableWrap = styled.div`
  .ant-table-wrapper        { border-radius: 12px; overflow: hidden; }
  .ant-table-tbody > tr > td { padding: 12px 16px; }
  .ant-table-thead > tr > th { padding: 10px 16px; }
`;


/* ─────────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────────── */
export const Toast = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 0.87rem;
  font-weight: 500;
  min-width: 220px;
  animation: fadeUp 0.3s ease;

  background: ${({ $t }) => $t === "err"
    ? "rgba(220, 38, 38, 0.1)"
    : "rgba(5, 150, 105, 0.1)"
  };
  border: 1px solid ${({ $t }) => $t === "err"
    ? "rgba(220, 38, 38, 0.4)"
    : "rgba(5, 150, 105, 0.4)"
  };
  color: ${({ $t }) => $t === "err" ? "#dc2626" : "#059669"};
`;


/* ─────────────────────────────────────────
   PATIENT DETAIL
───────────────────────────────────────── */
export const DetailCard = styled.div`
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.09);
  border-radius: 12px;
  padding: 26px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-top: 24px;
  animation: fadeUp 0.3s ease;
  position: relative;
  overflow: hidden;

  /* Top accent bar */
  &::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #4f46e5, #0891b2, #6366f1);
  }
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 12px;
  margin-top: 20px;
`;

export const InfoBox = styled.div`
  background: #f1f5fb;
  border: 1px solid rgba(0, 0, 0, 0.09);
  border-radius: 9px;
  padding: 12px 15px;
  border-left: 3px solid ${({ $c }) => $c};
`;