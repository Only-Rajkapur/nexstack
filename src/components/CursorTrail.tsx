"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  alpha: number;
  size: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -100, y: -100, active: false };
    const ring = { x: -100, y: -100 };
    const trail: TrailPoint[] = [];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      trail.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 0.75,
        size: 3.5,
      });
      if (trail.length > 28) {
        trail.shift();
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        ring.x += (mouse.x - ring.x) * 0.16;
        ring.y += (mouse.y - ring.y) * 0.16;

        // Draw trailing particles
        for (let i = 0; i < trail.length; i++) {
          const p = trail[i];
          p.alpha *= 0.9;
          p.size *= 0.96;

          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(226, 194, 133, ${p.alpha * 0.45})`;
          ctx.fill();
        }

        // Draw outer luxury gold ring
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, 16, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(197, 160, 89, 0.55)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Draw inner precision dot
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#E2C285";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 hidden md:block"
      aria-hidden="true"
    />
  );
}
