import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

/* "Summon the Fire Dragon" Easter egg. Drop at src/components/FireDragon.jsx.
   Overlay is a 200x100 SVG laid over the 16:9 artwork, so everything stays artwork-relative.
   The dragon is clipped by the wave line, so it genuinely rises from behind the waves. */

export const EGG_T = 5.2; // total seconds; the parent then unmounts the overlay and nothing keeps running
const LIFT = 0.4; // anticipation before the dragon starts to rise
const FLY = 3.2; // flight duration
const FIRE = 1.5; // breath starts
const S = 0.18; // dragon scale in artwork units
const PATH = "M56 84 C62 58 78 36 102 28 C130 18 152 26 174 16 S208 2 234 -6";
/* Everything above this line is "sky"; below it the waves stay in front of the dragon. */
const SKY =
  "-60,-60 260,-60 260,70 200,68 176,64 150,71 130,86 118,76 100,71 86,74 76,79 56,75 40,76 24,79 8,86 -60,88";

const CHAR = "#14171F",
  DARK_RED = "#8C2318",
  VERM = "#C8402F",
  GOLD = "#C5A15A",
  BONE = "#F7F0DF";

const TAIL = [
  "M64 64 C42 80 30 54 10 68 S-22 90 -44 74",
  "M64 64 C44 70 28 78 8 66 S-24 74 -46 90",
];
const WING =
  "M105 50 L46 -6 Q60 14 64 27 L82 -22 Q93 8 98 22 L126 -14 Q130 12 128 28 L154 6 Q148 30 130 48 Z";
const BONES = "M105 50 L46 -6 M105 50 L82 -22 M105 50 L126 -14 M105 50 L154 6";
const BODY =
  "M58 58C84 66 112 50 140 46C158 42 168 34 178 32L180 50C166 54 160 60 140 64C112 70 84 80 58 70Z";
const SPIKES =
  "M73 62L70 51L79 61Z M87 60L84 49L93 59Z M101 57L98 46L107 56Z M115 53L112 42L121 52Z M129 50L126 39L135 49Z M149 44L146 33L155 43Z";
const LEGS = "M146 62C148 72 142 78 136 82M88 72C90 82 84 88 78 92";
const CLAWS =
  "M136 82l-6 3M136 82l1 6M136 82l6 3M78 92l-6 3M78 92l1 6M78 92l6 3";
const MANE = "M172 34L152 22L162 35L145 35L160 43L147 48L168 50Z";
const HORNS =
  "M176 28C168 12 154 5 136 4C150 12 156 22 163 36Z M184 26C180 10 171 2 158 -3C168 7 171 18 173 31Z";
const WHISKERS = "M228 38C243 40 251 51 246 64M224 36C237 30 249 34 253 45";
const FLAME = "M0 -3 Q30 -14 62 -9 Q92 -4 100 1 Q88 8 60 12 Q28 15 0 4 Z";
/* [rotation, length, colour, delay]: dark red → vermilion → orange → cream core */
const TONGUES = [
  [-7, 150, DARK_RED, 0],
  [0, 170, VERM, 0.03],
  [6, 130, "#E86A20", 0.06],
  [-2, 105, "#FF9D3D", 0.09],
  [0, 70, "#FFF3C4", 0.12],
];

const BOX = { transformBox: "fill-box", transformOrigin: "55% 100%" };
const hinge = (o) => ({ transformBox: "fill-box", transformOrigin: o });
const loop = (duration, extra) => ({
  duration,
  repeat: Infinity,
  ease: "easeInOut",
  ...extra,
});

function Wing({ delay, still, far }) {
  const unfold = still
    ? {}
    : {
        initial: { scaleY: 0.1, rotate: 50, opacity: 0 },
        animate: { scaleY: 1, rotate: 0, opacity: 1 },
        transition: { delay, duration: 0.9, ease: "easeOut" },
      };
  const flap = still
    ? {}
    : {
        animate: { rotate: [10, -26, 10], scaleY: [1, 0.9, 1] },
        transition: loop(0.85, { delay: delay + 0.9 }),
      };
  return (
    <g
      transform={far ? "translate(18 10) scale(.88)" : undefined}
      opacity={far ? 0.85 : 1}
    >
      <motion.g style={BOX} {...unfold}>
        <motion.g style={BOX} {...flap}>
          <path
            d={WING}
            fill="url(#egw)"
            stroke={CHAR}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d={BONES}
            stroke={CHAR}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>
      </motion.g>
    </g>
  );
}

/* Local coordinates (≈ -46..250 wide), facing right; the breath is attached at the mouth. */
function Dragon({ mouth, still }) {
  const bob = still
    ? {}
    : { animate: { y: [0, -3, 0] }, transition: loop(0.85) };
  const tail = still
    ? {}
    : {
        animate: { d: [TAIL[0], TAIL[1], TAIL[0]] },
        transition: loop(1.7, { delay: 0.2 }),
      };
  return (
    <motion.g {...bob}>
      <Wing far delay={0.5} still={still} />
      <motion.path
        d={TAIL[0]}
        fill="none"
        stroke={CHAR}
        strokeWidth="9"
        strokeLinecap="round"
        {...tail}
      />
      <path
        d={LEGS}
        fill="none"
        stroke={CHAR}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d={CLAWS}
        fill="none"
        stroke={GOLD}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d={BODY} fill={CHAR} />
      <path
        d="M62 70C88 78 114 64 142 60C162 56 170 52 178 48"
        fill="none"
        stroke="#5A1A20"
        strokeWidth="3"
      />
      <path
        d="M62 64C86 72 112 58 140 54C160 50 168 46 176 42"
        fill="none"
        stroke="#2E3440"
        strokeWidth="1.2"
        strokeDasharray="2 3"
      />
      <path d={SPIKES} fill={VERM} />
      <Wing delay={0.85} still={still} />
      <motion.g
        style={hinge("0% 80%")}
        animate={{ rotate: mouth ? -3 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <path d={MANE} fill={VERM} />
        <path
          d={HORNS}
          fill={GOLD}
          stroke={CHAR}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d={WHISKERS}
          fill="none"
          stroke={GOLD}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M164 46C164 28 178 20 192 22C206 22 220 26 232 32C236 35 234 39 229 40L222 41C206 38 194 42 184 48C174 52 164 50 164 44Z"
          fill={CHAR}
        />
        <path d="M180 29L198 21L214 28L198 28Z" fill="#0E1016" />
        <path
          d="M180 28Q196 22 212 28"
          fill="none"
          stroke={VERM}
          strokeWidth="1.4"
        />
        <path d="M189 31Q196 26 204 31Q197 34 189 31Z" fill="#FFC24A" />
        <rect x="195.6" y="28.6" width="1.2" height="4" rx=".6" fill={CHAR} />
        <circle cx="227" cy="33" r="1.3" fill={VERM} />
        <path
          d="M200 40L202.5 49L205 40Z M212 39L214.5 47L217 39Z M222 38L224.5 45L227 37Z"
          fill={BONE}
        />
        <motion.g
          style={hinge("0% 0%")}
          animate={{ rotate: mouth ? 18 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <path
            d="M168 46Q196 52 226 43L220 52Q206 60 192 58Q178 58 172 52Z"
            fill="#0E1016"
          />
          <path d="M206 46L208 39L210 46Z M216 45L218 39L220 45Z" fill={BONE} />
          <path d="M178 54Q174 66 164 71Q177 66 186 58Z" fill={DARK_RED} />
        </motion.g>
        {mouth && (
          <motion.circle
            cx="214"
            cy="47"
            r="6"
            fill="url(#ege)"
            style={hinge("50% 50%")}
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1, 1.4] }}
            transition={{ duration: 0.4 }}
          />
        )}
      </motion.g>
      <g transform="translate(222 48)">
        <motion.circle
          cx="30"
          r="26"
          fill="url(#ege)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 0.9, delay: FIRE }}
        />
        {TONGUES.map(([r, len, c, dl], i) => (
          <g key={i} transform={`rotate(${r}) scale(${len / 100} 1)`}>
            <motion.path
              d={FLAME}
              fill={c}
              style={hinge("0% 50%")}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scaleX: [0, 1, 0.85, 1],
                scaleY: [0.6, 1.1, 0.9, 0.5],
              }}
              transition={{ duration: 0.75, delay: FIRE + dl, ease: "easeOut" }}
            />
          </g>
        ))}
        {[...Array(8)].map((_, i) => (
          <motion.circle
            key={i}
            r={1.2 + (i % 3) * 0.5}
            fill={i % 2 ? "#FFD27A" : VERM}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              x: [10, 70 + i * 13],
              y: [0, (i % 2 ? -1 : 1) * (5 + i * 2.5)],
            }}
            transition={{
              duration: 0.65,
              delay: FIRE + 0.1 + i * 0.04,
              ease: "easeOut",
            }}
          />
        ))}
      </g>
    </motion.g>
  );
}

/* The overlay: mount it to start the sequence, unmount it after EGG_T. pointer-events-none, aria-hidden. */
export function DragonEgg({ reduce }) {
  const [mouth, setMouth] = useState(false);
  useEffect(() => {
    const t = [
      setTimeout(() => setMouth(true), (FIRE - 0.3) * 1000),
      setTimeout(() => setMouth(false), (FIRE + 0.8) * 1000),
    ];
    return () => t.forEach(clearTimeout);
  }, []);
  return (
    <div
      className="absolute inset-0 z-30 pointer-events-none"
      aria-hidden="true"
    >
      {/* anticipation: warm glow where the dragon rises, and faint edge darkening */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 0.5, 0] }}
        transition={{ duration: EGG_T, times: [0, 0.08, 0.3, 0.8, 1] }}
        style={{
          background:
            "radial-gradient(ellipse at 28% 78%, rgba(200,64,47,.32), transparent 42%), radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(23,36,102,.22))",
        }}
      />
      <svg
        viewBox="0 0 200 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="egw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={CHAR} />
            <stop offset=".55" stopColor="#3A1218" />
            <stop offset="1" stopColor={VERM} />
          </linearGradient>
          <radialGradient id="ege">
            <stop offset="0" stopColor="#FFF2A3" />
            <stop offset=".45" stopColor="#FF9D3D" />
            <stop offset="1" stopColor={VERM} stopOpacity="0" />
          </radialGradient>
          <clipPath id="egg-sky">
            <polygon points={SKY} />
          </clipPath>
        </defs>
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={i}
            cx={54 + i * 2.4}
            cy="78"
            r="0.5"
            fill="#FFB23C"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0], y: reduce ? 0 : -10 - i * 2 }}
            transition={{ duration: 0.9, delay: i * 0.06 }}
          />
        ))}
        <g clipPath="url(#egg-sky)">
          <g transform={reduce ? "translate(120 26)" : undefined}>
            {!reduce && (
              <animateMotion
                dur={`${FLY}s`}
                begin={`${LIFT}s`}
                fill="freeze"
                path={PATH}
                rotate="auto"
                calcMode="spline"
                keyTimes="0;0.34;0.5;1"
                keyPoints="0;0.22;0.3;1"
                keySplines=".3 0 .5 1;0 0 1 1;.5 0 .7 1"
              />
            )}
            <g transform={`scale(${S} ${S}) translate(-100 -45)`}>
              <Dragon mouth={mouth} still={reduce} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* Trigger: cream plate, cobalt rule, vermilion hanko. Icon-only on small screens, full plate on xl. */
export function SummonSeal({ onClick, disabled }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Summon the fire dragon"
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { y: 1, scale: 0.97 }}
      className="group absolute bottom-[4%] right-[3%] z-30 flex h-11 items-center gap-3 border p-1.5 text-left transition-shadow duration-300 hover:shadow-[0_6px_18px_rgba(200,64,47,.45)] disabled:opacity-60 xl:h-12 xl:w-[11.5rem] xl:pl-2.5 xl:pr-3"
      style={{
        background:
          "linear-gradient(135deg, rgba(243,232,222,.96), rgba(233,221,208,.96))",
        borderColor: "rgba(43,71,216,.6)",
        boxShadow: "0 4px 14px rgba(23,36,102,.35)",
      }}
    >
      <span
        className="grid h-8 w-8 shrink-0 place-items-center rounded-[3px] text-base font-bold"
        style={{
          fontFamily: "'Noto Sans JP', sans-serif",
          background: VERM,
          color: "#F3E8DE",
          boxShadow: "inset 0 0 0 1px rgba(243,232,222,.5)",
        }}
      >
        龍
      </span>
      <span className="hidden leading-none xl:block">
        <span
          className="mb-1 block text-[9px] tracking-[0.35em]"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", color: "#2B47D8" }}
        >
          召喚
        </span>
        <span
          className="block text-[10px] font-semibold uppercase tracking-[0.12em]"
          style={{ fontFamily: "'Josefin Sans', sans-serif", color: "#172466" }}
        >
          Summon the fire
        </span>
      </span>
    </motion.button>
  );
}