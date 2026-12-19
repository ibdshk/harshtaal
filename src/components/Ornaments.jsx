import React from "react";
import { motion } from "motion/react";

/* Team ornament assets (public/assets/ornaments/). `o` = the corner each file is drawn in, so flips are computed, not guessed. */
const DIR = "/assets/ornaments";
const asset = (name, o = "tl") => ({ src: `${DIR}/${name}.png`, o });
export const ORN = {
  card: asset("knot-card"), // bold knot corner: sponsor cards
  frame: asset("knot-frame"), // fine knot corner: tier frames (pairs with the rails below)
  panel: asset("knot-panel"), // fine, larger knot corner: feature panels
  accent: asset("knot-accent"), // mixed solid/outline knot corner
  vine: asset("floral-vine-01", "bl"),
  flourish: asset("flourish-01", "bl"),
  railH: `${DIR}/rail-h-thin.png`,
  railV: `${DIR}/rail-v-thin.png`,
};
const VERM = "#D83A32";
const AT = {
  bl: "bottom-0 left-0",
  br: "bottom-0 right-0",
  tl: "top-0 left-0",
  tr: "top-0 right-0",
};
/* Tailwind needs these class names written out in full. */
const flipClass = (o, at) => {
  const x = o[1] !== at[1],
    y = o[0] !== at[0];
  return x && y ? "scale-[-1]" : x ? "-scale-x-100" : y ? "-scale-y-100" : "";
};

/* One decorative image. `at` = the corner it should point into (defaults to its native corner). Pure decoration: aria-hidden, no pointer events. */
export function Ornament({ a, at, size, className = "", style }) {
  return (
    <img
      src={a.src}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none h-auto ${flipClass(a.o, at || a.o)} ${className}`}
      style={{ width: size, ...style }}
    />
  );
}

/* Corner ornaments for any `relative` parent. `hover` brightens them when a `group` ancestor is hovered or focused. */
export function Corners({
  a,
  size,
  at = ["tl", "br"],
  inset = 6,
  hover,
  className = "",
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {at.map((p) => (
        <Ornament
          key={p}
          a={a}
          at={p}
          size={size}
          className={`absolute opacity-70 transition duration-500 ${hover ? "group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:brightness-125 group-focus-visible:brightness-125" : ""} ${AT[p]}`}
          style={{ margin: inset }}
        />
      ))}
    </div>
  );
}

/* Full ornamental frame: four knot corners + tiling rails that draw in from the corners on scroll.
   Size comes from the CSS variable --s, so it can change per breakpoint: className="[--s:44px] sm:[--s:64px]". */
const RAIL_H = "calc(var(--s) * 0.3284)"; // rail art is 44px tall against a 134px corner
const edge = (url, vertical) => ({
  backgroundImage: `url(${url})`,
  backgroundRepeat: vertical ? "repeat-y" : "repeat-x",
  backgroundSize: vertical ? "100% auto" : "auto 100%",
});
export function OrnamentFrame({ className = "", children, ...rest }) {
  const view = { once: true, margin: "-40px" },
    t = { duration: 1.1, ease: [0.22, 1, 0.36, 1] };
  const rails = [
    {
      cls: "top-0",
      style: {
        left: "var(--s)",
        right: "var(--s)",
        height: RAIL_H,
        ...edge(ORN.railH, false),
      },
      from: { scaleX: 0 },
      to: { scaleX: 1 },
    },
    {
      cls: "bottom-0",
      style: {
        left: "var(--s)",
        right: "var(--s)",
        height: RAIL_H,
        scaleY: -1,
        ...edge(ORN.railH, false),
      },
      from: { scaleX: 0 },
      to: { scaleX: 1 },
    },
    {
      cls: "left-0",
      style: {
        top: "var(--s)",
        bottom: "var(--s)",
        width: RAIL_H,
        ...edge(ORN.railV, true),
      },
      from: { scaleY: 0 },
      to: { scaleY: 1 },
    },
    {
      cls: "right-0",
      style: {
        top: "var(--s)",
        bottom: "var(--s)",
        width: RAIL_H,
        scaleX: -1,
        ...edge(ORN.railV, true),
      },
      from: { scaleY: 0 },
      to: { scaleY: 1 },
    },
  ];
  return (
    <div
      className={`relative [--s:40px] sm:[--s:56px] lg:[--s:68px] ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
      >
        {["tl", "tr", "bl", "br"].map((p) => (
          <Ornament
            key={p}
            a={ORN.frame}
            at={p}
            size="var(--s)"
            className={`absolute ${AT[p]}`}
          />
        ))}
        {rails.map((r) => (
          <motion.span
            key={r.cls}
            className={`absolute ${r.cls}`}
            style={r.style}
            initial={r.from}
            whileInView={r.to}
            viewport={view}
            transition={t}
          />
        ))}
      </div>
      {children}
    </div>
  );
}

/* Section divider: two rails grow outward from a vermilion diamond when scrolled into view. */
export function OrnamentDivider({ className = "" }) {
  const view = { once: true, margin: "-40px" };
  const rail = (origin) => (
    <motion.span
      className="h-[18px] max-w-[18rem] flex-1 opacity-80"
      style={{ ...edge(ORN.railH, false), originX: origin }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={view}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    />
  );
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
      role="presentation"
    >
      {rail(1)}
      <motion.i
        className="h-2.5 w-2.5 rotate-45"
        style={{ background: VERM }}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={view}
        transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 16 }}
      />
      {rail(0)}
    </div>
  );
}
