"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";

export default function VisualExperience({ item, index, onIndex, lang }) {
  const zh = lang === "zh";
  const text = (en, cn) => (zh ? cn : en);
  const reduce = useReducedMotion();
  const [lens, setLens] = useState(false);
  const x = useMotionValue(50),
    y = useMotionValue(50);
  const left = useMotionTemplate`${x}%`,
    top = useMotionTemplate`${y}%`;
  const frame = useRef(null),
    photo = useRef(null);
  const positionSlider = useRef(null);
  useMotionValueEvent(x, "change", (value) => {
    if (positionSlider.current) positionSlider.current.value = String(value);
  });
  const frameW = useMotionValue(100),
    frameH = useMotionValue(100),
    drawW = useMotionValue(100),
    drawH = useMotionValue(100),
    lensSize = useMotionValue(150);
  const bx = useTransform(
    () =>
      -(
        ((x.get() / 100) * frameW.get() + (drawW.get() - frameW.get()) / 2) *
          2.5 -
        lensSize.get() / 2
      ),
  );
  const by = useTransform(
    () =>
      -(
        ((y.get() / 100) * frameH.get() + (drawH.get() - frameH.get()) / 2) *
          2.5 -
        lensSize.get() / 2
      ),
  );
  const bw = useTransform(drawW, (v) => v * 2.5),
    bh = useTransform(drawH, (v) => v * 2.5);
  const backgroundPosition = useMotionTemplate`${bx}px ${by}px`;
  const backgroundSize = useMotionTemplate`${bw}px ${bh}px`;
  const measure = () => {
    if (!frame.current || !photo.current?.naturalWidth) return;
    const r = frame.current.getBoundingClientRect(),
      im = photo.current;
    const scale = Math.max(
      r.width / im.naturalWidth,
      r.height / im.naturalHeight,
    );
    frameW.set(r.width);
    frameH.set(r.height);
    drawW.set(im.naturalWidth * scale);
    drawH.set(im.naturalHeight * scale);
    lensSize.set(
      frame.current.querySelector(".photo-lens")?.clientWidth || 150,
    );
  };
  useEffect(() => {
    if (!frame.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame.current);
    measure();
    return () => observer.disconnect();
  }, [item.id, index]);
  const swipe = useRef(null);
  const suppress = useRef(false);
  const next = () => onIndex((index + 1) % item.images.length);
  const src = item.images[index];
  if (item.id === "keyboard")
    return (
      <div className="photo-experience">
        <div
          ref={frame}
          className={`photo-viewfinder ${lens ? "lens-active" : ""}`}
          role="group"
          tabIndex={0}
          aria-label={text(
            "Photo detail viewer. Use arrow keys to move the magnifier.",
            "摄影细节取景框，使用方向键移动放大镜。",
          )}
          onPointerEnter={() => setLens(true)}
          onPointerLeave={() => setLens(false)}
          onFocus={() => setLens(true)}
          onBlur={() => setLens(false)}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            x.set(
              Math.max(5, Math.min(95, ((e.clientX - r.left) / r.width) * 100)),
            );
            y.set(
              Math.max(5, Math.min(95, ((e.clientY - r.top) / r.height) * 100)),
            );
          }}
          onKeyDown={(e) => {
            if (
              ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(
                e.key,
              )
            ) {
              e.preventDefault();
              e.stopPropagation();
              setLens(true);
              x.set(
                Math.max(
                  5,
                  Math.min(
                    95,
                    x.get() +
                      (e.key === "ArrowLeft"
                        ? -5
                        : e.key === "ArrowRight"
                          ? 5
                          : 0),
                  ),
                ),
              );
              y.set(
                Math.max(
                  5,
                  Math.min(
                    95,
                    y.get() +
                      (e.key === "ArrowUp"
                        ? -5
                        : e.key === "ArrowDown"
                          ? 5
                          : 0),
                  ),
                ),
              );
            }
          }}
        >
          <img
            ref={photo}
            onLoad={measure}
            src={src}
            alt={`${item.name} ${index + 1}`}
          />
          <motion.div
            className="photo-lens"
            style={{
              left,
              top,
              backgroundPosition,
              backgroundSize,
              backgroundImage: `url(${src})`,
            }}
            aria-hidden="true"
          />
        </div>
        <div className="experience-help">
          <p>
            {text(
              "Move across the photograph to inspect a detail.",
              "移动取景框，观察照片中的细节。",
            )}
          </p>
          <label>
            {text("Position", "观察位置")}
            <input
              ref={positionSlider}
              type="range"
              min="5"
              max="95"
              defaultValue="50"
              onChange={(e) => {
                setLens(true);
                x.set(Number(e.target.value));
              }}
              aria-label={text("Magnifier position", "放大镜位置")}
            />
          </label>
        </div>
      </div>
    );
  const folded = item.id === "silken";
  return (
    <div className={`book-experience ${folded ? "fold-experience" : ""}`}>
      <div className="experience-toolbar">
        <span>
          {folded
            ? text("An unfolding editorial study", "展开一份编辑设计")
            : text("A book to browse", "翻阅一本书")}
        </span>
        {folded && (
          <button
            aria-expanded={index > 0}
            onClick={() => onIndex(index === 0 ? 1 : 0)}
          >
            {index === 0
              ? text("Unfold the pages", "展开书页")
              : text("Close the book", "合上书页")}
            {index === 0 ? " +" : " −"}
          </button>
        )}
      </div>
      <button
        className={`book-page ${folded && index > 0 ? "is-unfolded" : ""}`}
        onClick={() => {
          if (suppress.current) {
            suppress.current = false;
            return;
          }
          next();
        }}
        aria-label={text("Turn to the next page", "翻到下一页")}
        onPointerDown={(e) => {
          swipe.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (
            swipe.current !== null &&
            Math.abs(e.clientX - swipe.current) > 35
          ) {
            suppress.current = true;
            onIndex(
              (index +
                (e.clientX < swipe.current ? 1 : -1) +
                item.images.length) %
                item.images.length,
            );
          }
          swipe.current = null;
        }}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={src}
            src={src}
            alt={`${item.name} ${index + 1}`}
            initial={reduce ? false : { opacity: 0, rotateY: -35, x: 12 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, rotateY: 35, x: -12 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          />
        </AnimatePresence>
        <span className="book-binding" aria-hidden="true" />
      </button>
      <p className="experience-help">
        {text(
          "Click or swipe to turn a page. The original artwork stays intact.",
          "点击或左右滑动翻页，查看原始作品。",
        )}
      </p>
    </div>
  );
}
