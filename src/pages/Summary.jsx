import React from "react";

function Summary({ total, open, resolved }) {
  return (
    <div style={
        { marginBottom: "20px"
         }}>
      <h3>Summary</h3>
      <p>Total Incidents: {total}</p>
      <p>Open Incidents: {open}</p>
      <p>Resolved Incidents: {resolved}</p>
    </div>
  );
}

export default Summary;