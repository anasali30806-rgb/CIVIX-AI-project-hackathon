import { useEffect, useRef } from "react";

const latitudes = [-1.15, -0.78, -0.4, 0, 0.4, 0.78, 1.15];
const nodes = [
  [-0.72, -0.2],
  [-0.45, 0.5],
  [-0.12, -0.62],
  [0.18, 0.32],
  [0.46, -0.38],
  [0.72, 0.12],
];

export function HeroMotion() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId;

    function render(time) {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) {
        if (!reducedMotion) frameId = window.requestAnimationFrame(render);
        return;
      }

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const radius = Math.min(width * 0.27, height * 0.48, 285);
      const centerX = width * (width > 820 ? 0.64 : 0.82);
      const centerY = height * 0.48;
      const rotation = reducedMotion ? 0.7 : time * 0.00014;
      const tilt = -0.32;
      const project = (longitude, latitude) => {
        const x = Math.cos(latitude) * Math.cos(longitude);
        const y = Math.sin(latitude);
        const z = Math.cos(latitude) * Math.sin(longitude);
        const rotatedX = x * Math.cos(rotation) - z * Math.sin(rotation);
        const rotatedZ = x * Math.sin(rotation) + z * Math.cos(rotation);
        const rotatedY = y * Math.cos(tilt) - rotatedZ * Math.sin(tilt);
        const depth = y * Math.sin(tilt) + rotatedZ * Math.cos(tilt);
        const perspective = 1 / (1.3 - depth * 0.22);
        return {
          x: centerX + rotatedX * radius * perspective,
          y: centerY + rotatedY * radius * perspective,
          depth,
        };
      };

      const glow = context.createRadialGradient(
        centerX,
        centerY,
        radius * 0.18,
        centerX,
        centerY,
        radius * 1.15,
      );
      glow.addColorStop(0, "rgba(37, 91, 174, 0.2)");
      glow.addColorStop(0.68, "rgba(10, 146, 158, 0.12)");
      glow.addColorStop(1, "rgba(10, 146, 158, 0)");
      context.fillStyle = glow;
      context.beginPath();
      context.arc(centerX, centerY, radius * 1.15, 0, Math.PI * 2);
      context.fill();

      context.lineWidth = 1.9;
      context.beginPath();
      context.ellipse(centerX, centerY, radius * 1.05, radius * 0.72, -0.32, 0, Math.PI * 2);
      context.setLineDash([12, 10]);
      context.lineDashOffset = -rotation * 24;
      context.strokeStyle = "rgba(24, 67, 151, 0.43)";
      context.stroke();
      context.setLineDash([]);
      for (const latitude of latitudes) {
        context.beginPath();
        for (let step = 0; step <= 96; step += 1) {
          const point = project((step / 96) * Math.PI * 2, latitude);
          if (step === 0) context.moveTo(point.x, point.y);
          else context.lineTo(point.x, point.y);
        }
        context.strokeStyle = `rgba(24, 67, 151, ${latitude === 0 ? 0.72 : 0.48})`;
        context.stroke();
      }

      for (let meridian = 0; meridian < 12; meridian += 1) {
        const longitude = (meridian / 12) * Math.PI;
        context.beginPath();
        for (let step = 0; step <= 72; step += 1) {
          const latitude = (step / 72) * Math.PI - Math.PI / 2;
          const point = project(longitude, latitude);
          if (step === 0) context.moveTo(point.x, point.y);
          else context.lineTo(point.x, point.y);
        }
        context.strokeStyle = "rgba(5, 128, 141, 0.55)";
        context.stroke();
      }

      for (const [longitude, latitude] of nodes) {
        const point = project(longitude + rotation, latitude);
        const size = point.depth > -0.15 ? 4 : 2.5;
        context.beginPath();
        context.arc(point.x, point.y, size, 0, Math.PI * 2);
        context.fillStyle =
          point.depth > -0.15 ? "rgba(5, 147, 158, 0.95)" : "rgba(32, 83, 194, 0.48)";
        context.shadowBlur = point.depth > -0.15 ? 16 : 6;
        context.shadowColor = point.depth > -0.15 ? "rgba(5, 147, 158, 0.5)" : "transparent";
        context.fill();
        context.shadowBlur = 0;
      }

      const particleColumns = Math.max(20, Math.min(44, Math.floor(width / 22)));
      const particleRows = 6;
      const particleStartX = width * 0.42;
      const particleSpanX = width * 0.63;
      const particleGapX = particleSpanX / (particleColumns - 1);
      const waveTime = reducedMotion ? 0 : time * 0.0015;

      for (let row = 0; row < particleRows; row += 1) {
        const depth = row / (particleRows - 1);
        for (let column = 0; column < particleColumns; column += 1) {
          const phase = column * 0.31 + row * 0.64 - waveTime;
          const wave = Math.sin(phase) * 11 + Math.cos(phase * 0.52) * 5;
          const x = particleStartX + column * particleGapX + (row - 2.5) * 2;
          const y = height * 0.82 + row * 13 + wave;
          const pulse = (Math.sin(phase + row) + 1) / 2;
          const size = 1.15 + depth * 1.05 + pulse * 0.5;
          const opacity = 0.2 + depth * 0.3 + pulse * 0.12;

          context.beginPath();
          context.arc(x, y, size, 0, Math.PI * 2);
          context.fillStyle =
            (column + row) % 4 === 0
              ? `rgba(5, 128, 141, ${opacity})`
              : `rgba(24, 67, 151, ${opacity})`;
          context.fill();
        }
      }

      if (!reducedMotion) frameId = window.requestAnimationFrame(render);
    }

    render(0);
    const observer = new ResizeObserver(() => {
      if (reducedMotion) render(0);
    });
    observer.observe(canvas);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-motion__canvas" aria-hidden="true" />;
}
