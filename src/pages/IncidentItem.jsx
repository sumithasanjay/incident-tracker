import React from "react";

function IncidentItem({ incident, onResolve }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      <strong>{incident.title}</strong> | Severity: {incident.severity} | Status: {incident.status}
      {incident.status === "Open" && (
        <button onClick={() => onResolve(incident.id)} style={{ marginLeft: "10px" , backgroundColor: "blue", color: "white"}}>
          Resolve
        </button>
      )}
    </li>
  );
}

export default IncidentItem;