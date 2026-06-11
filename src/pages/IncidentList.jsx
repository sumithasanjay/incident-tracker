import React from "react";
import IncidentItem from "./IncidentItem";

function IncidentList({ incidents, onResolve }) {
  return (
    <ul>
      {incidents.map((item) => (
        <IncidentItem key={item.id} incident={item} onResolve={onResolve} />
      ))}
    </ul>
  );
}

export default IncidentList;