import React, { useRef, useEffect } from "react";

export default function SimulationCanvas({ data, running }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let { v0, angle, g } = data;
    const rad = (angle * Math.PI) / 180;
    let t = 0;
    const dt = 0.05;

    const vx = v0 * Math.cos(rad);
    const vy = v0 * Math.sin(rad);

    const scale = 5; // escala visual
    const groundY = canvas.height - 50;

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const x = vx * t;
      const y = vy * t - 0.5 * g * t * t;
      const canvasX = 50 + x * scale;
      const canvasY = groundY - y * scale;

      // chão
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(canvas.width, groundY);
      ctx.strokeStyle = "#aaa";
      ctx.stroke();

      // projétil
      ctx.beginPath();
      ctx.arc(canvasX, canvasY, 8, 0, 2 * Math.PI);
      ctx.fillStyle = "#f54291";
      ctx.fill();

      t += dt;
      if (y >= 0) requestAnimationFrame(draw);
    }

    draw();
  }, [data, running]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={400}
      style={{ border: "1px solid #ccc", borderRadius: "8px" }}
    />
  );
}
