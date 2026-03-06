// pages/Dashboard.jsx
// HOOKS: useState | useEffect | useRef | useCallback | useMemo | useContext
// UI:    Semantic UI (Header+Menu) | Ant Design (Table) | React Bootstrap (Spinner/Alert)
// STYLES: Styled.js

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Semantic UI
import { Menu, Icon as SIcon, Statistic, Label, Divider } from "semantic-ui-react";
// Ant Design
import { Table, Tag, Tooltip, ConfigProvider } from "antd";
// React Bootstrap
import Container from "react-bootstrap/Container";
import Spinner   from "react-bootstrap/Spinner";
import Alert     from "react-bootstrap/Alert";

// Styles
import {
  Page, Header, Card, CardTitle, SearchBox, SearchInput,
  SortSelect, RefreshBtn, InfoPill, SelBanner, SelGrid, SelField,
  TableWrap, Toast,
} from "../styles/Styled";
import { useApp } from "../context/AppContext";

// Avatar gradients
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

// Search highlight helper
const Highlight = ({ text, query }) => {
  if (!query?.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return (
    <span>
      {text.split(regex).map((p, i) =>
        regex.test(p) ? <mark key={i} className="hl">{p}</mark> : <span key={i}>{p}</span>
      )}
    </span>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();

  // useContext
  const { theme, toast, showToast, selected, selectPatient } = useApp();

  // useState
  const [patients,    setPatients]    = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState(null);
  const [search,      setSearch]      = useState("");
  const [sortBy,      setSortBy]      = useState("name");
  const [lastRefresh, setLastRefresh] = useState(null);

  // useRef
  const searchRef   = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  // useEffect 1 — auto focus
  useEffect(() => { searchRef.current?.focus(); }, []);

  // useEffect 2 — fetch on mount
  useEffect(() => { fetchPatients(); }, []); // eslint-disable-line

  // useCallback — fetch API
  const fetchPatients = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const { data } = await axios.get("https://jsonplaceholder.typicode.com/users");
      setPatients(data);
      setLastRefresh(new Date());
      showToast("✅ Patients loaded!");
    } catch {
      setError("Failed to load. Check connection.");
      showToast("❌ Load failed", "err");
    } finally { setLoading(false); }
  }, [showToast]);

  // useCallback — select patient
  const handleSelect = useCallback((patient) => {
    selectPatient(patient);
    showToast(selected?.id === patient.id
      ? `Deselected ${patient.name}`
      : `👤 ${patient.name} selected`);
  }, [selectPatient, showToast, selected]);

  // useCallback — search
  const onSearch = useCallback((e) => setSearch(e.target.value), []);

  // useMemo — filter + sort
  const filteredPatients = useMemo(() => {
    const term = search.toLowerCase().trim();
    const result = term
      ? patients.filter(p =>
          p.name.toLowerCase().includes(term) ||
          p.email.toLowerCase().includes(term) ||
          p.company.name.toLowerCase().includes(term))
      : patients;
    return [...result].sort((a, b) =>
      sortBy === "id" ? a.id - b.id : a[sortBy]?.localeCompare(b[sortBy])
    );
  }, [patients, search, sortBy]);

  // useMemo — refresh time string
  const refreshTime = useMemo(() =>
    lastRefresh?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    [lastRefresh]);

  // useMemo — Ant Design table columns
  const columns = useMemo(() => [
    {
      title: "Patient",
      dataIndex: "name",
      key: "name",
      width: 200,
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%", background: pickGrad(name),
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.8rem", fontWeight: 800, color: "#fff", flexShrink: 0,
          }}>
            {name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: "#0f172a", fontSize: "0.88rem" }}>
              <Highlight text={name} query={search} />
            </div>
            <div style={{ fontSize: "0.7rem", color: "#94a3b8" }}>
              #{String(record.id).padStart(3, "0")}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 210,
      sorter: (a, b) => a.email.localeCompare(b.email),
      render: (email) => (
        <span style={{ color: "#4f46e5", fontSize: "0.83rem" }}>
          <Highlight text={email} query={search} />
        </span>
      ),
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 170,
      render: (phone) => <span style={{ color: "#475569", fontSize: "0.83rem" }}>{phone}</span>,
    },
    {
      title: "Hospital",
      key: "hospital",
      width: 190,
      sorter: (a, b) => a.company.name.localeCompare(b.company.name),
      render: (_, r) => (
        <span style={{ color: "#0891b2", fontSize: "0.83rem" }}>
          <Highlight text={r.company.name} query={search} />
        </span>
      ),
    },
    {
      title: "City",
      key: "city",
      width: 120,
      render: (_, r) => <span style={{ color: "#475569", fontSize: "0.83rem" }}>{r.address.city}</span>,
    },
    {
      title: "Status",
      key: "status",
      width: 90,
      render: () => <Tag color="green" style={{ borderRadius: 999 }}>Active</Tag>,
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      render: (_, record) => {
        const isSel = selected?.id === record.id;
        return (
          <div style={{ display: "flex", gap: 7 }}>
            <Tooltip title={isSel ? "Deselect" : "Select patient"}>
              <button onClick={() => handleSelect(record)} style={{
                padding: "5px 10px", borderRadius: 7, cursor: "pointer",
                border: `1px solid ${isSel ? "#05966970" : "#4f46e550"}`,
                background: isSel ? "#05966915" : "#4f46e510",
                color: isSel ? "#059669" : "#4f46e5",
                fontSize: "0.75rem", fontWeight: 600, fontFamily: "DM Sans,sans-serif",
              }}>
                {isSel ? "✓ Sel" : "Select"}
              </button>
            </Tooltip>
            <Tooltip title="View details">
              <button onClick={() => navigate(`/patient/${record.id}`)} style={{
                padding: "5px 10px", borderRadius: 7, cursor: "pointer",
                border: "1px solid #d9770650", background: "#d9770610",
                color: "#d97706", fontSize: "0.75rem", fontWeight: 600,
                fontFamily: "DM Sans,sans-serif",
              }}>
                View →
              </button>
            </Tooltip>
          </div>
        );
      },
    },
  ], [search, selected, handleSelect, navigate]);

  return (
    <Page>
      {/* Toast */}
      {toast && <Toast $t={toast.type}>{toast.msg}</Toast>}

      {/* ── Semantic UI Header ── */}
      <Header>
        <Container>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            {/* Title */}
            <div className="d-flex align-items-center gap-3">
              <div style={{
                width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem",
              }}>⚕️</div>
              <div>
                <h1 style={{ fontFamily: "DM Sans,sans-serif", fontWeight: 800, margin: 0, fontSize: "1.4rem", color: "#fff" }}>
                  Healthcare Patient Records
                </h1>
                <p style={{ fontSize: "0.77rem", color: "rgba(255,255,255,0.75)", margin: "2px 0 0" }}>
                  Live Dashboard · {patients.length} Patients
                </p>
              </div>
            </div>
            {/* Refresh time pill */}
            {refreshTime && (
              <div style={{
                background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 9, padding: "7px 14px", color: "#fff", fontSize: "0.8rem",
              }}>
                🕐 Updated {refreshTime}
              </div>
            )}
          </div>

          {/* Semantic UI Navigation Menu */}
          <Menu inverted secondary style={{ background: "transparent", borderBottom: "none", marginTop: 8, marginBottom: 0 }}>
            <Menu.Item active style={{ color: "#fff", fontWeight: 700 }}>
              <SIcon name="home" />Dashboard
            </Menu.Item>
            <Menu.Item style={{ color: "rgba(255,255,255,0.75)" }}>
              <SIcon name="users" />Patients
              <Label color="purple" size="mini" circular style={{ marginLeft: 6 }}>
                {patients.length}
              </Label>
            </Menu.Item>
            <Menu.Menu position="right">
             
            </Menu.Menu>
          </Menu>
        </Container>
      </Header>

      <Container className="py-4">

        {/* Semantic UI Statistics */}
        <Card $p="16px 20px">
          <Statistic.Group widths="four" style={{ margin: 0 }}>
            {[
              { label: "Total Patients", value: patients.length,           color: "#4f46e5" },
              { label: "Filtered",       value: filteredPatients.length,   color: "#0891b2" },
              { label: "Render Count",   value: renderCount.current,       color: "#d97706" },
              { label: "Selected",       value: selected ? 1 : 0,          color: "#059669" },
            ].map(({ label, value, color }) => (
              <Statistic key={label}>
                <Statistic.Value style={{ color, fontFamily: "DM Sans,sans-serif", fontSize: "1.8rem" }}>
                  {value}
                </Statistic.Value>
                <Statistic.Label style={{ color: "#475569", fontSize: "0.68rem", textTransform: "uppercase" }}>
                  {label}
                </Statistic.Label>
              </Statistic>
            ))}
          </Statistic.Group>
        </Card>

        {/* Controls */}
        <Card>
          <CardTitle>🔍 Search & Sort</CardTitle>
          <div className="d-flex gap-3 flex-wrap align-items-end">
            <SearchBox>
              <span style={{ position: "absolute", left: 12, pointerEvents: "none" }}>🔎</span>
              <SearchInput
                ref={searchRef}
                type="text"
                placeholder="Search name, email, hospital..."
                value={search}
                onChange={onSearch}
              />
              {search && (
                <button onClick={() => setSearch("")} style={{
                  position: "absolute", right: 10, background: "none",
                  border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "0.8rem",
                }}>✕</button>
              )}
            </SearchBox>
            <div>
              <div style={{ fontSize: "0.67rem", color: "#94a3b8", textTransform: "uppercase", marginBottom: 3 }}>Sort By</div>
              <SortSelect value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="id">By ID</option>
                <option value="name">By Name</option>
                <option value="email">By Email</option>
              </SortSelect>
            </div>
            <RefreshBtn onClick={fetchPatients} disabled={loading}>
              {loading ? <Spinner animation="border" size="sm" /> : <SIcon name="sync alternate" style={{ margin: 0 }} />}
              {loading ? "Loading..." : "Refresh"}
            </RefreshBtn>
          </div>

          {/* Info pills */}
          <div className="d-flex flex-wrap gap-2 mt-3">
            {search && (
              <InfoPill $bg="rgba(79,70,229,0.08)" $bd="rgba(79,70,229,0.25)" $c="#4f46e5">
                🔍 "{search}" → {filteredPatients.length} results
              </InfoPill>
            )}
          </div>
        </Card>

        {/* Error */}
        {error && (
          <Alert variant="danger" style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.3)", color: "#dc2626" }}>
            <SIcon name="warning sign" /> {error}{" "}
            <span onClick={fetchPatients} style={{ textDecoration: "underline", cursor: "pointer", marginLeft: 4 }}>Retry</span>
          </Alert>
        )}

        {/* Selected patient banner */}
        {selected && (
          <SelBanner>
            <div className="d-flex justify-content-between align-items-center">
              <CardTitle $mb="0" style={{ color: "#059669" }}>
                🩺 Selected: <strong>{selected.name}</strong>
              </CardTitle>
              <button onClick={() => selectPatient(selected)} style={{
                background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.3)",
                color: "#dc2626", padding: "4px 10px", borderRadius: 7,
                fontSize: "0.77rem", cursor: "pointer", fontFamily: "DM Sans,sans-serif",
              }}>✕ Deselect</button>
            </div>
            <SelGrid>
              {[
                ["👤 Name",    selected.name],
                ["✉️ Email",   selected.email],
                ["📞 Phone",   selected.phone],
                ["🏥 Hospital",selected.company.name],
                ["📍 City",    selected.address.city],
                ["🌐 Website", selected.website],
              ].map(([label, value]) => (
                <SelField key={label}>
                  <div style={{ fontSize: "0.62rem", color: "#94a3b8", textTransform: "uppercase", marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: "0.83rem", color: "#0f172a", fontWeight: 500, wordBreak: "break-word" }}>{value}</div>
                </SelField>
              ))}
            </SelGrid>
          </SelBanner>
        )}

        <Divider style={{ borderColor: "rgba(0,0,0,0.08)" }} />

        {/* ── Ant Design Table ── */}
        <Card>
          <CardTitle $mb="12px">📋 Patient Records — {filteredPatients.length} patients</CardTitle>
          <ConfigProvider theme={{ token: { colorPrimary: "#4f46e5", fontFamily: "DM Sans,sans-serif", borderRadius: 8 } }}>
            <TableWrap>
              <Table
                dataSource={filteredPatients}
                columns={columns}
                rowKey="id"
                loading={loading}
                pagination={{
                  pageSize: 8,
                  showSizeChanger: false,
                  showTotal: (total, range) => `${range[0]}–${range[1]} of ${total} patients`,
                }}
                rowClassName={(r) => selected?.id === r.id ? "ant-table-row-selected" : ""}
                onRow={(r) => ({ onClick: () => handleSelect(r), style: { cursor: "pointer" } })}
                scroll={{ x: 1000 }}
                size="middle"
              />
            </TableWrap>
          </ConfigProvider>
        </Card>

      </Container>
    </Page>
  );
}