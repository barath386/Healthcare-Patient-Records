// src/components/PatientCard.jsx
// HOOKS: React.memo + useNavigate
// STYLES: from src/styles/Styled.js
// UI LIB: React Bootstrap (Badge) + Semantic UI (Label)

import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import { Label } from "semantic-ui-react";
import {
  PCard, PCardTop, PCardBody, PCardFoot,
  Avatar, PatientName, InfoRow, InfoText,
  CardBtn, Ribbon,
} from "../styles/Styled";

const GRADS = [
  "linear-gradient(135deg,#667eea,#764ba2)",
  "linear-gradient(135deg,#f093fb,#f5576c)",
  "linear-gradient(135deg,#4facfe,#00f2fe)",
  "linear-gradient(135deg,#43e97b,#38f9d7)",
  "linear-gradient(135deg,#fa709a,#fee140)",
  "linear-gradient(135deg,#a18cd1,#fbc2eb)",
  "linear-gradient(135deg,#fccb90,#d57eeb)",
  "linear-gradient(135deg,#fd7043,#ff8a65)",
  "linear-gradient(135deg,#26c6da,#00acc1)",
  "linear-gradient(135deg,#a1c4fd,#c2e9fb)",
];
const pickGrad = (name) => GRADS[name.charCodeAt(0) % GRADS.length];

const Highlight = ({ text, query }) => {
  if (!query?.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return (
    <span>
      {text.split(regex).map((part, i) =>
        regex.test(part) ? <mark key={i} className="hl">{part}</mark> : <span key={i}>{part}</span>
      )}
    </span>
  );
};

const PatientCard = memo(({ patient, onSelect, isSelected, searchQuery, index }) => {
  const navigate = useNavigate();
  const initials = patient.name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <PCard $sel={isSelected} $delay={`${index * 0.05}s`} onClick={() => onSelect(patient)}>
      {isSelected && <Ribbon>✓ Selected</Ribbon>}

      <PCardTop>
        <Avatar $g={pickGrad(patient.name)}>{initials}</Avatar>
        <div className="d-flex align-items-center gap-2">
          <Badge style={{ background:"rgba(255,255,255,0.07)", color:"#94a3b8", fontSize:"0.67rem", padding:"3px 8px", borderRadius:999 }}>
            #{String(patient.id).padStart(3,"0")}
          </Badge>
          <Label color="violet" size="mini" style={{ margin:0 }}>Active</Label>
        </div>
      </PCardTop>

      <PCardBody>
        <PatientName><Highlight text={patient.name} query={searchQuery} /></PatientName>
        <InfoRow><span>✉️</span><InfoText $type="email"><Highlight text={patient.email} query={searchQuery} /></InfoText></InfoRow>
        <InfoRow><span>📞</span><InfoText>{patient.phone}</InfoText></InfoRow>
        <InfoRow><span>🏥</span><InfoText $type="hosp"><Highlight text={patient.company.name} query={searchQuery} /></InfoText></InfoRow>
        <InfoRow><span>📍</span><InfoText>{patient.address.city}</InfoText></InfoRow>
      </PCardBody>

      <PCardFoot>
        <CardBtn $sel={isSelected} onClick={e => { e.stopPropagation(); onSelect(patient); }}>
          {isSelected ? "✓ Deselect" : "Select"}
        </CardBtn>
        <CardBtn $view onClick={e => { e.stopPropagation(); navigate(`/patient/${patient.id}`); }}>
          View →
        </CardBtn>
      </PCardFoot>
    </PCard>
  );
});

export default PatientCard;