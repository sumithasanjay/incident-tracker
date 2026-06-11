import React, { useState, useEffect } from "react";
import SearchBar from "./pages/SearchBar";
import Summary from "./pages/Summary";
import IncidentList from "./pages/IncidentList";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setIncidents([
        { id: 1, title: "Server Down", severity: "High", status: "Open" },
        { id: 2, title: "Login Issue", severity: "Medium", status: "Open" },
        { id: 3, title: "Payment Failure", severity: "High", status: "Resolved" },
        { id: 4, title: "UI Bug", severity: "Low", status: "Open" }
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const handleResolve = (id) => {
    setIncidents(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: "Resolved" } : item
      )
    );
  };

  const filtered = incidents.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const total = incidents.length;
  const open = incidents.filter(i => i.status === "Open").length;
  const resolved = incidents.filter(i => i.status === "Resolved").length;

  useEffect(() => {
    document.title = `Open Incidents (${open})`;
  }, [open]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Incident Tracker Dashboard</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <Summary total={total} open={open} resolved={resolved} />

      {loading ? (
        <p>Loading incidents...</p>
      ) : (
        <IncidentList incidents={filtered} onResolve={handleResolve} />
      )}
    </div>
  );
}

export default App;