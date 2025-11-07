import React, { useState } from "react";
import SimulationCanvas from "./SimulationCanvas";

export default function SimulationForm() {
  const [v0, setV0] = useState(20);
  const [angle, setAngle] = useState(45);
  const [g, setG] = useState(9.8);
  const [running, setRunning] = useState(false);

  const handleSimulate = () => {
    setRunning(false);
    setTimeout(() => setRunning(true), 100); // reinicia animação
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
      <div style={{ display: "flex", gap: "10px" }}>
        <label>
          Velocidade inicial (m/s):
          <input type="number" value={v0} onChange={(e) => setV0(Number(e.target.value))} />
        </label>
        <label>
          Ângulo (°):
          <input type="number" value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
        </label>
        <label>
          Gravidade (m/s²):
          <input type="number" value={g} onChange={(e) => setG(Number(e.target.value))} />
        </label>
      </div>

      <button onClick={handleSimulate}>Simular</button>

      <SimulationCanvas data={{ v0, angle, g }} running={running} />
    </div>
  );
}
