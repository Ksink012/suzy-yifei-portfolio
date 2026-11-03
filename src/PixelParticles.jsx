import { useEffect, useRef } from "react";

// A low-resolution, monochrome particle field. No post-processing or color tint.
export default function PixelParticles({ controls }) {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext("2d");
    if (!context) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1,
      height = 1,
      particles = [],
      visible = true;
    let frame = 0,
      previous = 0,
      time = 0,
      lastBurst = 0;
    let seed = 7103;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const resize = () => {
      width = element.clientWidth;
      height = element.clientHeight;
      element.width = Math.max(1, Math.ceil(width / 2));
      element.height = Math.max(1, Math.ceil(height / 2));
      context.setTransform(0.5, 0, 0, 0.5, 0, 0);
      const count = Math.min(
        500,
        Math.max(150, Math.floor((width * height) / 2500)),
      );
      const radius = Math.min(width, height);
      particles = Array.from({ length: count }, () => {
        const angle = random() * Math.PI * 2;
        const orbit = radius * (0.17 + random() * 0.6);
        const depth = random();
        return {
          angle,
          orbit,
          depth,
          speed: 0.025 + random() * 0.045,
          x: width / 2 + Math.cos(angle) * orbit,
          y: height * 0.47 + Math.sin(angle) * orbit * 0.65,
          vx: 0,
          vy: 0,
          size: depth > 0.85 ? 4 : 2,
          alpha: 0.18 + depth * 0.65,
          phase: random() * 6.28,
        };
      });
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibility.observe(element.closest(".pixel-entrance"));
    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      const delta = Math.min((now - previous) / 1000 || 0, 0.04);
      previous = now;
      if (!visible || document.hidden) return;
      const c = controls.current;
      const moving = !c.paused && !reducedMotion.matches;
      if (moving) time += delta;
      const burst = lastBurst !== c.burst;
      lastBurst = c.burst;
      context.clearRect(0, 0, width, height);
      const scale = c.expanded ? 1.28 : 1;
      for (const p of particles) {
        const angle = p.angle + time * p.speed;
        const orbit = p.orbit * scale;
        const tx = width / 2 + Math.cos(angle) * orbit * (0.9 + p.depth * 0.25);
        const ty =
          height * 0.47 +
          Math.sin(angle) * orbit * 0.65 +
          Math.sin(time * 0.3 + p.phase) * 14;
        let fx = 0,
          fy = 0;
        if (c.pointerActive && !reducedMotion.matches) {
          const dx = p.x - c.pointerX,
            dy = p.y - c.pointerY;
          const distance = Math.max(1, Math.hypot(dx, dy));
          const force = Math.max(0, 1 - distance / 170) * (burst ? 28 : 2.3);
          fx = (dx / distance) * force;
          fy = (dy / distance) * force;
        }
        p.vx = (p.vx + (tx - p.x) * 0.003 + fx) * 0.89;
        p.vy = (p.vy + (ty - p.y) * 0.003 + fy) * 0.89;
        const oldX = p.x,
          oldY = p.y;
        if (moving || c.pointerActive || c.expanded) {
          p.x += p.vx;
          p.y += p.vy;
        } else if (reducedMotion.matches) {
          p.x = tx;
          p.y = ty;
        }
        context.fillStyle = `rgba(255,255,255,${p.alpha})`;
        context.fillRect(
          Math.round(p.x / 2) * 2,
          Math.round(p.y / 2) * 2,
          p.size,
          p.size,
        );
        if (moving && Math.hypot(p.vx, p.vy) > 0.7) {
          context.strokeStyle = `rgba(255,255,255,${p.alpha * 0.22})`;
          context.lineWidth = 2;
          context.beginPath();
          context.moveTo(Math.round(oldX / 2) * 2, Math.round(oldY / 2) * 2);
          context.lineTo(Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2);
          context.stroke();
        }
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
    };
  }, [controls]);
  return <canvas ref={canvas} className="pixel-particles" aria-hidden="true" />;
}
