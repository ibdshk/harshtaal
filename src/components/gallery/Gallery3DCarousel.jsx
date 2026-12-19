import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import "./Gallery3DCarousel.css";

// Frame width (320) + gap (20). Keep in sync with Gallery3DCarousel.css
const CELL = 340;
const FONT_JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const FONT_SERIF = { fontFamily: "'Cormorant Garamond', serif" };

// One endless strip. The list is rendered twice and the track slides by -50%,
// so the loop never shows a seam.
function Strip({ items, speed, reverse, paused, className = "", onOpen }) {
  // Repeat short lists so one half of the track is always wider than the screen
  const base = useMemo(() => {
    let list = items;
    while (list.length * CELL < 2800) list = [...list, ...items];
    return list;
  }, [items]);

  const loop = useMemo(() => [...base, ...base], [base]);
  const duration = (base.length * CELL) / speed;

  return (
    <div className={`fs-strip ${className}`}>
      <div
        className="fs-track"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: paused ? "paused" : undefined,
        }}
      >
        {loop.map((item, i) => {
          const isCopy = i >= base.length;
          const src = item.img;
          if (!onOpen) {
            return (
              <div
                key={i}
                className="fs-frame"
                style={{ backgroundImage: `url('${src}')` }}
              />
            );
          }
          return (
            <button
              key={i}
              type="button"
              className="fs-frame"
              onClick={() => onOpen(items.indexOf(item))}
              aria-label={`Open ${item.title}`}
              aria-hidden={isCopy || undefined}
              tabIndex={isCopy ? -1 : 0}
            >
              <img
                src={src}
                alt={isCopy ? "" : item.title}
                loading="lazy"
                draggable="false"
              />
              <span className="fs-caption" style={FONT_JP}>
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function GalleryFilmStrip({
  images = [],
  onClose,
  title = "Festival Moments",
}) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(null); // index of the open image
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(true); // slideshow in the full-size view

  // Mouse-driven 3D tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-22, -6]);
  const rotateX = useTransform(sy, [-1, 1], [16, 2]);

  const onPointerMove = (e) => {
    if (reduceMotion) return;
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const step = (dir) =>
    setActive((i) =>
      i === null ? i : (i + dir + images.length) % images.length,
    );

  // Esc closes the lightbox first, then the overlay. Arrows flip images.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") active !== null ? setActive(null) : onClose?.();
      else if (active !== null && e.key === "ArrowRight") step(1);
      else if (active !== null && e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, onClose, images.length]);

  // Slideshow: advance every 3.5s while an image is open
  useEffect(() => {
    if (active === null || !playing || reduceMotion) return;
    const id = setInterval(() => step(1), 3500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, playing, reduceMotion, images.length]);

  // Lock page scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Back strip uses the same images in a different order so it reads as another reel
  const backItems = useMemo(
    () =>
      [
        ...images.slice(Math.floor(images.length / 2)),
        ...images.slice(0, Math.floor(images.length / 2)),
      ].reverse(),
    [images],
  );

  const current = active !== null ? images[active] : null;

  return createPortal(
    <motion.div
      className="fs-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, film strip gallery`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onPointerMove={onPointerMove}
    >
      <div className="fs-bg" aria-hidden />

      {/* Perspective stage */}
      <div className="fs-stage">
        <motion.div
          className="fs-scene"
          style={
            reduceMotion ? { rotateZ: -7 } : { rotateX, rotateY, rotateZ: -7 }
          }
          initial={reduceMotion ? false : { x: "40%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Strip
            items={backItems}
            speed={55}
            reverse
            paused={paused}
            className="fs-back"
          />
          <div
            className="fs-main-wrap"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
          >
            <Strip
              items={images}
              speed={95}
              paused={paused || active !== null}
              className="fs-front"
              onOpen={setActive}
            />
          </div>
        </motion.div>
      </div>

      <div className="fs-flare fs-flare-a" aria-hidden />
      <div className="fs-flare fs-flare-b" aria-hidden />

      {/* Heading + controls */}
      <div className="fs-head">
        <p style={FONT_JP}>フィルム | film reel</p>
        <h2 style={FONT_SERIF}>{title}</h2>
        <span style={FONT_JP}>Hover to pause. Click a frame to view it.</span>
      </div>

      <button
        type="button"
        className="fs-close"
        onClick={onClose}
        aria-label="Close gallery"
        style={FONT_JP}
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
        Close
      </button>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            className="fs-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
          >
            <motion.img
              key={current.id}
              src={current.url || current.img}
              alt={current.title}
              initial={reduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
            <p style={FONT_JP}>{current.title}</p>
            <button
              type="button"
              className="fs-nav fs-prev"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              ‹
            </button>
            <button
              type="button"
              className="fs-nav fs-next"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              ›
            </button>
            <button
              type="button"
              className="fs-close fs-play"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={(e) => {
                e.stopPropagation();
                setPlaying((p) => !p);
              }}
              style={FONT_JP}
            >
              {playing ? "Pause" : "Play"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body,
  );
}
