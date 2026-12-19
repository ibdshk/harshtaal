import React from "react";
import { motion, useReducedMotion } from "motion/react";

/* A handful of petals on a slow breeze. Fixed, behind content, pointer-events-none, transform/opacity only.
   [left %, size px, fall seconds, start delay s, sway vw (3 stops), spin deg, peak opacity, keep on mobile] */
const PETALS = [
  [8, 18, 36, 0, [5, -3, 8], 200, 0.5, 1], [24, 14, 44, 9, [-5, 4, -2], -160, 0.38, 1],
  [41, 22, 40, 17, [7, 2, 10], 240, 0.45, 0], [58, 16, 48, 5, [-6, 5, -4], 180, 0.4, 1],
  [72, 20, 38, 23, [8, -2, 6], -220, 0.5, 0], [88, 14, 46, 12, [-4, 6, -7], 160, 0.36, 1],
  [96, 18, 42, 29, [-9, -4, -8], -190, 0.42, 0],
];
const ease = (duration, extra) => ({ duration, repeat: Infinity, ease: "easeInOut", ...extra });

export default function SakuraBreeze({ images }) {
  if (useReducedMotion()) return null; // no motion at all for reduced-motion users
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {PETALS.map(([left, size, dur, delay, sway, spin, o, mobile], i) => (
        <motion.img key={i} src={images[i % images.length]} alt="" draggable={false} loading="lazy" decoding="async"
          className={`absolute top-0 ${mobile ? "" : "max-md:hidden"}`} style={{ left: `${left}%`, width: size, opacity: 0, transformPerspective: 400 }}
          animate={{
            y: ["-8vh", "108vh"], opacity: [0, o, o, 0],
            x: [0, `${sway[0]}vw`, `${sway[1]}vw`, `${sway[2]}vw`],
            rotate: [0, spin], rotateX: [0, 55], rotateY: [0, -35],
          }}
          transition={{
            y: { duration: dur, delay, repeat: Infinity, ease: "linear" },
            opacity: { duration: dur, delay, repeat: Infinity, ease: "linear", times: [0, 0.08, 0.9, 1] },
            x: ease(dur * 0.7, { delay, repeatType: "mirror" }), rotate: ease(dur * 0.6, { delay, repeatType: "mirror" }),
            rotateX: ease(7 + (i % 3), { repeatType: "mirror" }), rotateY: ease(9 + (i % 4), { repeatType: "mirror" }),
          }} />
      ))}
    </div>
  );
}
