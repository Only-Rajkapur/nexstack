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
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setSize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setSize();

    const mouse = { x: -200, y: -200, active: false, hovered: false };
    const ring = { x: -200, y: -200, radius: 18 };
    const trail: TrailPoint[] = [];

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      const target = e.target as HTMLElement | null;
      mouse.hovered = Boolean(
        target?.closest("a, button, input, select, textarea, [data-interactive='true']")
      );

      trail.push({
        x: e.clientX,
        y: e.clientY,
        alpha: mouse.hovered ? 0.9 : 0.72,
        size: mouse.hovered ? 3.2 : 2.6,
      });
      if (trail.length > 34) {
        trail.shift();
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", setSize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (mouse.active) {
        ring.x += (mouse.x - ring.x) * 0.14;
        ring.y += (mouse.y - ring.y) * 0.14;
        const targetRadius = mouse.hovered ? 30 : 17;
        ring.radius += (targetRadius - ring.radius) * 0.16;

        // Luminous silky gold-to-cyan comet ribbon
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const t = i / trail.length;
          p1.alpha *= 0.92;
          p1.size *= 0.97;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = mouse.hovered
            ? `rgba(240, 213, 156, ${t * p1.alpha * 0.55})`
            : `rgba(201, 162, 91, ${t * p1.alpha * 0.42})`;
          ctx.lineWidth = Math.max(0.5, t * 2.4);
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Subtle ambient halo around cursor
        const halo = ctx.createRadialGradient(
          ring.x,
          ring.y,
          0,
          ring.x,
          ring.y,
          ring.radius * 1.9
        );
        halo.addColorStop(0, mouse.hovered ? "rgba(240, 213, 156, 0.12)" : "rgba(201, 162, 91, 0.06)");
        halo.addColorStop(1, "rgba(201, 162, 91, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius * 1.9, 0, Math.PI * 2);
        ctx.fill();

        // Outer precision ring
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = mouse.hovered
          ? "rgba(240, 213, 156, 0.78)"
          : "rgba(201, 162, 91, 0.48)";
        ctx.lineWidth = mouse.hovered ? 1.4 : 1;
        ctx.stroke();

        // Tiny center diamond/dot
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.hovered ? 3.2 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = mouse.hovered ? "#FFF5DC" : "#F0D59C";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", setSize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
      aria-hidden="true"
    />
  );
}
