import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Box, Camera, Color, Mesh, Program, Renderer, Transform } from "ogl";
import "./pixel-entrance.css";
import PixelParticles from "./PixelParticles.jsx";

const vertex = `
  attribute vec3 position;
  attribute vec3 normal;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform mat3 normalMatrix;
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const fragment = `
  precision highp float;
  uniform vec3 uColor;
  varying vec3 vNormal;
  void main() {
    vec3 normal = normalize(vNormal);
    float light = max(dot(normal, normalize(vec3(-0.5, 0.9, 1.0))), 0.0);
    light = floor(light * 4.0) / 4.0;
    float rim = max(dot(normal, normalize(vec3(1.0, -0.2, -0.5))), 0.0);
    gl_FragColor = vec4(uColor * (0.43 + light * 0.65) + vec3(0.07) * rim, 1.0);
  }
`;

export default function PixelEntrance({ lang }) {
  const host = useRef(null);
  const entrance = useRef(null);
  const [morphed, setMorphed] = useState(false);
  const [navigationExpanded, setNavigationExpanded] = useState(false);
  const { scrollYProgress } = useScroll({
    target: entrance,
    offset: ["start start", "end start"],
  });
  const controls = useRef({
    yaw: 0.65,
    pitch: -0.38,
    expanded: false,
    paused: false,
    dragging: false,
    x: 0,
    y: 0,
    pointerX: 0,
    pointerY: 0,
    pointerActive: false,
    burst: 0,
    morph: 0,
    navReady: false,
    navigationForced: false,
  });
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const zh = lang === "zh";
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const c = controls.current;
    c.morph = Math.max(0, Math.min(1, (value - 0.04) / 0.23));
    const ready = value >= 0.2;
    if (ready !== c.navReady) {
      c.navReady = ready;
      setMorphed(ready);
    }
  });

  useEffect(() => {
    const node = host.current;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: false,
        dpr: 1,
        webgl: 1,
        powerPreference: "low-power",
      });
    } catch {
      setUnavailable(true);
      return;
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.setAttribute("aria-hidden", "true");
    node.appendChild(gl.canvas);
    const scene = new Transform();
    const sculpture = new Transform();
    sculpture.setParent(scene);
    const camera = new Camera(gl, { fov: 35 });
    camera.position.set(0, 0, 13.5);
    const geometry = new Box(gl, { width: 0.48, height: 0.48, depth: 0.48 });
    const programs = [
      "#ffffff",
      "#a0a0a0",
      "#e0e0e0",
      "#cccccc",
      "#ffffff",
    ].map(
      (color) =>
        new Program(gl, {
          vertex,
          fragment,
          uniforms: { uColor: { value: new Color(color) } },
        }),
    );
    const blocks = [];
    const add = (x, y, z, color, phase = 0) => {
      const mesh = new Mesh(gl, { geometry, program: programs[color] });
      mesh.setParent(sculpture);
      mesh.position.set(x, y, z);
      blocks.push({ mesh, x, y, z, phase });
    };
    // An open voxel cube. Every small cube is real geometry, not a flat sprite.
    for (let x = -3; x <= 3; x++)
      for (let y = -3; y <= 3; y++)
        for (let z = -3; z <= 3; z++) {
          const edge =
            Number(Math.abs(x) === 3) +
            Number(Math.abs(y) === 3) +
            Number(Math.abs(z) === 3);
          if (edge >= 2)
            add(
              x * 0.5,
              y * 0.5,
              z * 0.5,
              edge === 3 ? 2 : (x + y + z + 30) % 5 === 0 ? 1 : 0,
            );
        }
    // A bright grayscale core inside the hollow voxel structure.
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++)
        for (let z = -1; z <= 1; z++) {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) < 3)
            add(x * 0.5, y * 0.5, z * 0.5, y === 1 ? 4 : 3);
        }
    [
      [-2.4, 1.3, 0.7],
      [2.3, -0.7, -0.4],
      [-0.6, -2.5, 0.2],
      [0.5, 2.4, -0.8],
    ].forEach((p, i) => add(...p, i % 2 ? 2 : 3, i + 1));
    const forms = [[], [], []];
    // Three real voxel targets: gateway, open pages, and a letterform.
    for (let y = -3; y <= 3; y++)
      for (let x = -2; x <= 2; x++) {
        if (
          Math.abs(x) === 2 ||
          Math.abs(y) === 3 ||
          y === 1 ||
          (y === -1 && Math.abs(x) < 2)
        )
          forms[0].push([x * 0.27 - 2.65, y * 0.27, 0]);
      }
    for (let side of [-1, 1])
      for (let x = 0; x <= 3; x++)
        for (let y = -2; y <= 2; y++) {
          if (x === 0 || x === 3 || Math.abs(y) === 2)
            forms[1].push([
              side * x * 0.25,
              y * 0.25 + Math.abs(x) * 0.065,
              -Math.abs(x) * 0.07,
            ]);
        }
    const letter = [
      "01110",
      "11011",
      "11011",
      "11111",
      "11011",
      "11011",
      "11011",
    ];
    letter.forEach((row, y) =>
      [...row].forEach((cell, x) => {
        if (cell === "1")
          forms[2].push([(x - 2) * 0.27 + 2.65, (3 - y) * 0.27, 0]);
      }),
    );
    blocks.forEach((block, i) => {
      const group = i % 3;
      const points = forms[group];
      const j = Math.floor(i / 3);
      const target = points[j % points.length];
      block.target = [
        target[0],
        target[1],
        target[2] - Math.floor(j / points.length) * 0.24,
      ];
    });
    const resize = () => {
      const size = Math.max(1, Math.round(node.clientWidth / 3));
      renderer.setSize(size, size);
      // The low-resolution framebuffer is enlarged with nearest-neighbor pixels.
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";
      camera.perspective({ aspect: 1 });
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(node);
    resize();
    let visible = true,
      frame = 0,
      last = 0,
      time = 0,
      expansion = 0,
      morph = 0;
    let rotationY = controls.current.yaw,
      rotationX = controls.current.pitch;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "100px" },
    );
    visibilityObserver.observe(node.closest(".pixel-entrance"));
    const render = (now) => {
      frame = requestAnimationFrame(render);
      const delta = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      if (!visible || document.hidden) return;
      const c = controls.current;
      const moving = !c.paused && !reducedMotion.matches;
      if (moving) {
        time += delta;
        if (!c.dragging) c.yaw += delta * 0.15;
      }
      rotationY += (c.yaw - rotationY) * 0.12;
      rotationX += (c.pitch - rotationX) * 0.12;
      expansion +=
        ((c.expanded ? 1 : 0) - expansion) * (reducedMotion.matches ? 1 : 0.06);
      morph +=
        ((c.navigationForced ? 1 : c.morph) - morph) *
        (reducedMotion.matches ? 1 : 0.075);
      sculpture.rotation.set(
        rotationX * (1 - morph),
        rotationY * (1 - morph),
        Math.sin(time * 0.4) * 0.04 * (1 - morph),
      );
      sculpture.position.y = Math.sin(time * 0.9) * 0.18 * (1 - morph);
      blocks.forEach(({ mesh, x, y, z, phase, target }) => {
        const distance = 1 + expansion * 0.7;
        mesh.position.set(
          x * distance * (1 - morph) + target[0] * morph,
          (y * distance + (phase ? Math.sin(time + phase) * 0.13 : 0)) *
            (1 - morph) +
            target[1] * morph,
          z * distance * (1 - morph) + target[2] * morph,
        );
        const size = 1 - morph * 0.45;
        mesh.scale.set(size, size, size);
      });
      renderer.render({ scene, camera });
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      geometry.remove();
      programs.forEach((p) => p.remove());
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      gl.canvas.remove();
    };
  }, []);

  const release = () => {
    controls.current.dragging = false;
  };
  const toggleExpansion = () => {
    const next = !expanded;
    controls.current.expanded = next;
    setExpanded(next);
  };
  const togglePause = () => {
    const next = !paused;
    controls.current.paused = next;
    setPaused(next);
  };
  return (
    <section
      ref={entrance}
      id="entrance"
      className="pixel-entrance"
      aria-label={zh ? "互动像素入场" : "Interactive pixel entrance"}
    >
      <div
        className="pixel-stage"
        onPointerMove={(e) => {
          const c = controls.current;
          c.pointerX = e.clientX;
          c.pointerY = e.clientY;
          c.pointerActive = true;
        }}
        onPointerLeave={() => {
          controls.current.pointerActive = false;
        }}
        onPointerDown={() => {
          controls.current.burst += 1;
        }}
      >
        <PixelParticles controls={controls} />
        <div className="entrance-top">
          <span>SUZY YIFEI LIU</span>
          <a href="#portfolio">{zh ? "直接进入" : "Skip intro"} ↗</a>
        </div>
        <div className="pixel-center">
          <p className="pixel-title">
            {morphed || navigationExpanded
              ? zh
                ? "选择一个方向。"
                : "Choose a direction."
              : zh
                ? "从互动开始。"
                : "Start with an interaction."}
          </p>
          <div
            ref={host}
            className="voxel-canvas"
            role="group"
            tabIndex={0}
            aria-label={
              zh
                ? "可旋转的三维像素雕塑。拖动或按方向键旋转。"
                : "Interactive 3D voxel sculpture. Drag or use arrow keys to rotate."
            }
            onPointerDown={(e) => {
              const c = controls.current;
              c.dragging = true;
              c.x = e.clientX;
              c.y = e.clientY;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const c = controls.current;
              if (!c.dragging) return;
              c.yaw += (e.clientX - c.x) * 0.009;
              c.pitch = Math.max(
                -1.2,
                Math.min(1.2, c.pitch + (e.clientY - c.y) * 0.007),
              );
              c.x = e.clientX;
              c.y = e.clientY;
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onKeyDown={(e) => {
              const c = controls.current;
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                c.yaw += e.key === "ArrowLeft" ? -0.2 : 0.2;
              }
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                c.pitch = Math.max(
                  -1.2,
                  Math.min(1.2, c.pitch + (e.key === "ArrowUp" ? -0.15 : 0.15)),
                );
              }
            }}
          >
            {unavailable && (
              <div className="voxel-fallback" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            )}
          </div>
          <motion.nav
            className="pixel-work-nav"
            aria-hidden={!(morphed || navigationExpanded)}
            aria-label={zh ? "像素作品导航" : "Pixel work navigation"}
            style={{
              opacity: morphed || navigationExpanded ? 1 : 0,
              pointerEvents: morphed || navigationExpanded ? "auto" : "none",
            }}
            animate={{ opacity: morphed || navigationExpanded ? 1 : 0 }}
          >
            {[
              ["#work", "Systems", "系统与体验"],
              ["#visual-archive", "Visual work", "视觉作品"],
              ["#experiment-title", "Code", "代码探索"],
            ].map(([url, en, cn]) => (
              <a
                href={url}
                key={url}
                tabIndex={morphed || navigationExpanded ? 0 : -1}
              >
                {zh ? cn : en}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </motion.nav>
          <div className="pixel-interactions">
            <button
              aria-pressed={navigationExpanded}
              onClick={() => {
                const next = !navigationExpanded;
                controls.current.navigationForced = next;
                setNavigationExpanded(next);
              }}
            >
              {navigationExpanded
                ? zh
                  ? "返回装置"
                  : "Back to sculpture"
                : zh
                  ? "作品导航"
                  : "Work navigation"}
            </button>
            <span>{zh ? "拖动旋转" : "Drag to rotate"}</span>
            <button aria-pressed={expanded} onClick={toggleExpansion}>
              {zh
                ? expanded
                  ? "复原"
                  : "散开"
                : expanded
                  ? "Reassemble"
                  : "Explode"}
            </button>
            <button aria-pressed={paused} onClick={togglePause}>
              {zh ? (paused ? "继续" : "暂停") : paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
        <a className="enter-portfolio" href="#portfolio">
          <span className="enter-chevron" aria-hidden="true">
            ↑
          </span>
          <span>{zh ? "向上滑动，进入作品集" : "Swipe up to explore"}</span>
        </a>
      </div>
    </section>
  );
}
