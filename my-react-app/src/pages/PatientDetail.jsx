// pages/PatientDetail.jsx
// HOOKS: useParams | useNavigate | useEffect | useState | useRef | useCallback | useContext

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import Container from "react-bootstrap/Container";
import Spinner   from "react-bootstrap/Spinner";
import { Icon, Label } from "semantic-ui-react";
import { Tag, Tooltip } from "antd";

import { Page, Header, BackBtn, DetailCard, InfoGrid, InfoBox, ActionBtn } from "../styles/Styled";
import { useApp } from "../context/AppContext";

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

export default function PatientDetail() {
  const { id }   = useParams();    // useParams — URL :id read
  const navigate = useNavigate();  // useNavigate — navigation
  const { showToast } = useApp();  // useContext

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const renders = useRef(0);
  renders.current += 1;

  const fetchPatient = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
      setPatient(data);
      showToast(`✅ Loaded: ${data.name}`);
    } catch {
      setError("Patient not found.");
      showToast("❌ Load failed", "err");
    } finally { setLoading(false); }
  }, [id, showToast]);

  useEffect(() => { fetchPatient(); }, [fetchPatient]);

  const initials = patient?.name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase() || "??";

  const fields = patient ? [
    ["✉️ Email",    patient.email,               "#4f46e5"],
    ["📞 Phone",    patient.phone,               "#0891b2"],
    ["🌐 Website",  patient.website,             "#7c3aed"],
    ["🏥 Hospital", patient.company.name,        "#059669"],
    ["💬 Tagline",  patient.company.catchPhrase, "#d97706"],
    ["📍 Street",   patient.address.street,      "#dc2626"],
    ["🏙️ City",     patient.address.city,        "#0891b2"],
    ["📮 Zipcode",  patient.address.zipcode,     "#7c3aed"],
  ] : [];

  return (
    <Page>
      {/* Header */}
      <Header>
        <Container>
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <div className="d-flex align-items-center gap-3">
              <BackBtn onClick={() => navigate(-1)}>
                <Icon name="arrow left" style={{ margin: 0 }} /> Back
              </BackBtn>
              <div>
                <h1 style={{ fontFamily: "DM Sans,sans-serif", fontSize: "1.2rem", fontWeight: 800, margin: 0, color: "#fff" }}>
                  Patient Detail
                </h1>
                <p style={{ fontSize: "0.73rem", color: "rgba(255,255,255,0.7)", margin: "2px 0 0" }}>
                  ID #{String(id).padStart(3, "0")} · Renders: {renders.current}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Header>

      <Container>
        {loading && (
          <div className="text-center py-5">
            <Spinner animation="border" style={{ color: "#4f46e5", width: 44, height: 44 }} />
            <p style={{ color: "#475569", marginTop: 14 }}>Loading patient...</p>
          </div>
        )}

        {error && !loading && (
          <DetailCard style={{ textAlign: "center", padding: "44px" }}>
            <div style={{ fontSize: "2rem", marginBottom: 10 }}>⚠️</div>
            <h4 style={{ color: "#dc2626" }}>{error}</h4>
            <ActionBtn style={{ marginTop: 16 }} onClick={() => navigate("/")}>← Dashboard</ActionBtn>
          </DetailCard>
        )}

        {patient && !loading && (
          <DetailCard>
            {/* Avatar + Name + Tags */}
            <div className="d-flex align-items-center gap-4 flex-wrap mb-3">
              <div style={{
                width: 72, height: 72, borderRadius: "50%", background: pickGrad(patient.name),
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.6rem", fontWeight: 800, color: "#fff", flexShrink: 0,
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
              }}>
                {initials}
              </div>
              <div>
                <h2 style={{ fontFamily: "DM Sans,sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
                  {patient.name}
                </h2>
                <div className="d-flex gap-2 mt-2 flex-wrap align-items-center">
                  {/* Ant Design Tags */}
                  <Tag color="green"  style={{ borderRadius: 999, margin: 0 }}>● Active</Tag>
                  <Tag color="purple" style={{ borderRadius: 999, margin: 0 }}>Patient</Tag>
                  {/* Semantic UI Label + Ant Design Tooltip */}
                  <Tooltip title="Verified patient record">
                    <Label color="teal" size="small" style={{ cursor: "pointer" }}>✓ Verified</Label>
                  </Tooltip>
                </div>
              </div>
            </div>

            {/* Info Grid */}
            <InfoGrid>
              {fields.map(([label, value, color]) => (
                <InfoBox key={label} $c={color}>
                  <div style={{ fontSize: "0.62rem", textTransform: "uppercase", letterSpacing: "0.7px", color: "#94a3b8", marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: "0.87rem", color: "#0f172a", fontWeight: 500, wordBreak: "break-word" }}>
                    {value}
                  </div>
                </InfoBox>
              ))}
            </InfoGrid>

            {/* Actions */}
            <div className="d-flex gap-3 mt-4 flex-wrap">
              <ActionBtn onClick={() => navigate(-1)}>← Back</ActionBtn>
              <ActionBtn $sec onClick={() => navigate("/")}>🏠 Dashboard</ActionBtn>
            </div>
          </DetailCard>
        )}
      </Container>
    </Page>
  );
}