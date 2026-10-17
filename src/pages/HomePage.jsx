import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "motion/react";
import {
  MessageCircle,
  Instagram,
  Twitter,
  Youtube,
  Home,
  Calendar,
  PhoneCall,
  UserCheck,
  Mail,
  Phone,
  Menu,
  X,
} from "lucide-react";
import ImageTrail from "../components/ImageTrail";
import ClickSpark from "../components/ClickSpark";
import Counter from "../components/Counter";
import { DragonEgg, SummonSeal, EGG_T } from "../components/FireDragon";

/* ================= TOKENS (sampled from Harshtal_demo_design.jpg) ================= */
const C = {
  ink: "#0B0F1A",
  cobalt: "#2B47D8",
  wave: "#3B57B8",
  deep: "#172466",
  night: "#101A4D",
  cream: "#F3E8DE",
  sky: "#A9BBF5",
  verm: "#C8402F",
};
const rgba = (c, a) => `rgba(${c},${a})`;
const COBALT_RGB = "43,71,216",
  CREAM_RGB = "243,232,222",
  DEEP_RGB = "23,36,102",
  SKY_RGB = "169,187,245";
const JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const JOSEFIN = { fontFamily: "'Josefin Sans', sans-serif" };
/* The artwork is 1920x1080 (16:9). The hero is always that exact box: no cropping, no offsets. */
const HERO_IMAGE =
  "https://res.cloudinary.com/fnwlsbqw/image/upload/v1791881716/Moonlit_HARSHTAL_Landscape.png";

const ITEM = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
};
const STAGGER = {
  hidden: {},
  show: { transition: { delayChildren: 0.9, staggerChildren: 0.14 } },
};
const SPRING = { stiffness: 150, damping: 18 };
const WASHI = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
};
const EXT = { target: "_blank", rel: "noopener noreferrer" };

/* ================= DATA (add a route/section here and it appears in the menu) ================= */
const SAKURA_URLS = [
  "Sakura_1_afhgla",
  "Sakura_2_zvr61f",
  "Sakura_3_aanapp",
  "Sakura_4_il7dmw",
].map(
  (f, i) =>
    `https://res.cloudinary.com/db69ffwwa/image/upload/v17807588${[24, 24, 25, 26][i]}/${f}.svg`,
);
const TRAIL_ITEMS = Array.from({ length: 24 }, (_, i) => SAKURA_URLS[i % 4]);
const NAV = [
  { Icon: Home, href: "#home", label: "Home", jp: "ホーム" },
  { Icon: Calendar, href: "#events", label: "Events", jp: "イベント" },
  { Icon: UserCheck, href: "#about", label: "About", jp: "について" },
  { Icon: PhoneCall, href: "#contact", label: "Contact", jp: "お問い合わせ" },
];
const SOCIAL = [
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    href: "https://whatsapp.com/channel/0029Vb91K2n8vd1Iugoafu32",
  },
  { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com" },
  { Icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { Icon: Youtube, label: "YouTube", href: "https://www.youtube.com" },
];
const HERO_META = [
  { label: "Date & Time", value: "To be announced" },
  { label: "Venue", value: "IIT Dharwad Permanent Campus" },
];
const STATS = [
  { num: 7, label: "Clubs", places: [1] },
  { num: 20, label: "Events" },
  { num: 500, label: "Participants" },
];
const CLUB_IMG = "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758";
const CLUBS = [
  [
    "Music Club",
    "Harmony in every note.",
    "834/music_club_ic6ysc.jpg",
    "music",
  ],
  [
    "Dance Club",
    "Move. Express. Perform.",
    "840/dance_club_akmvhn.jpg",
    "dance",
  ],
  [
    "Drama Club",
    "Performance, expression, and storytelling.",
    "831/drama_club_o0jx1o.jpg",
    "drama",
  ],
  [
    "Photography Club",
    "Moments captured through a unique lens.",
    "836/photography_club_gdmuid.jpg",
    "photography",
  ],
  [
    "Design Club",
    "Ideas shaped into visual experiences.",
    "847/design_club_nprwde.jpg",
    "design",
  ],
  [
    "Literary Club",
    "Poetry, prose, and powerful expression.",
    "836/literary_club_xlpyna.jpg",
    "literary",
  ],
].map(([text, description, file, slug]) => ({
  text,
  description,
  image: CLUB_IMG + file,
  link: `/events#${slug}`,
}));
const CONTACTS = [
  {
    Icon: Mail,
    role: "Outreach & Enquiries",
    value: "outreach.harshtal@iitdh.ac.in",
    href: "mailto:outreach.harshtal@iitdh.ac.in",
  },
  {
    Icon: Phone,
    role: "Mayank Mishra (Overall Coordinator)",
    value: "+91 95487 01496",
    href: "https://wa.me/919548701496",
  },
];
/* Annotation hotspots over the artwork: [left, top, w, h] in %, card side, label, text, seal?, round? */
const SPOTS = [
  [
    1,
    22,
    37,
    64,
    "right",
    "松 — Pine",
    "Rooted in tradition, reaching toward the new.",
  ],
  [
    23,
    14,
    10,
    13,
    "right",
    "月 — Moon",
    "Every celebration begins with a first light.",
    null,
    1,
  ],
  [
    66,
    13,
    30,
    32,
    "left",
    "桜 — Sakura",
    "Fleeting, and all the more worth celebrating.",
  ],
  [4, 77, 52, 23, "top", "波 — Waves", "Rhythm, rolling in."],
  [
    60,
    71,
    40,
    29,
    "left",
    "雲 — Clouds",
    "Culture drifts from one hand to the next.",
  ],
];
/* Independent foreground petals above the (single, flat) artwork: [left%, top%, px, parallax vw] */
const FG_PETALS = [
  [3, 60, 34, -6],
  [93, 46, 26, -10],
  [47, 78, 22, -14],
];

/* ================= SMALL PIECES ================= */
const Stamp = ({ char, className = "" }) => (
  <span
    aria-hidden="true"
    className={`inline-flex items-center justify-center w-9 h-9 text-sm font-bold rounded-[3px] ${className}`}
    style={{
      ...JP,
      background: C.verm,
      color: C.cream,
      boxShadow: `inset 0 0 0 1px ${rgba(CREAM_RGB, 0.5)}`,
    }}
  >
    {char}
  </span>
);
const Tip = ({ label, children }) => (
  <span className="group/tip relative inline-block">
    {children}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-0 -top-8 whitespace-nowrap border px-2 py-1 text-[10px] font-normal tracking-widest opacity-0 translate-y-1 transition duration-300 group-hover/tip:opacity-100 group-hover/tip:translate-y-0"
      style={{
        ...JP,
        background: C.cream,
        color: C.verm,
        borderColor: C.cobalt,
      }}
    >
      {label}
    </span>
  </span>
);
const Eyebrow = ({ children, color = C.sky, className = "" }) => (
  <p
    className={`tracking-[0.5em] uppercase text-xs ${className}`}
    style={{ ...JP, color }}
  >
    {children}
  </p>
);
const Title = ({
  children,
  size = "clamp(2.25rem, 5vw, 4rem)",
  color = C.cream,
  className = "",
  stamp,
}) => (
  <h2
    className={`group relative inline-block align-top font-light leading-tight ${className}`}
    style={{ ...JOSEFIN, fontSize: size, color }}
  >
    {children}
    <span
      aria-hidden="true"
      className="absolute -bottom-2 left-1/2 h-px w-0 -translate-x-1/2 transition-all duration-500 group-hover:w-full"
      style={{
        background: `linear-gradient(to right, transparent, ${C.verm}, transparent)`,
      }}
    />
    {stamp && (
      <Stamp
        char={stamp}
        className="absolute -right-12 -top-3 max-sm:hidden opacity-0 scale-50 -rotate-12 transition duration-300 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-6"
      />
    )}
  </h2>
);
const Reveal = ({ x = 0, y = 20, delay = 0, className = "", children }) => (
  <motion.div
    initial={{ opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay }}
    className={className}
  >
    {children}
  </motion.div>
);
const Section = ({ id, bg, className = "", plain, children }) => (
  <section
    id={id}
    className={`relative overflow-hidden ${className}`}
    style={{ backgroundColor: bg }}
  >
    {!plain && (
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
        style={WASHI}
      />
    )}
    {children}
  </section>
);
/* Wave edge at the top of a section; `fill` is the colour of the section above. */
const Edge = ({ fill, className = "" }) => (
  <svg
    viewBox="0 0 1440 160"
    preserveAspectRatio="none"
    className={`absolute top-0 left-0 w-full h-14 md:h-24 z-20 pointer-events-none ${className}`}
    style={{ transform: "scaleY(-1)" }}
    aria-hidden="true"
  >
    <path
      d="M0,120 C120,60 200,150 320,110 C420,78 470,40 560,55 C660,72 690,130 800,120 C910,110 940,50 1040,60 C1150,71 1180,140 1300,118 C1360,107 1400,95 1440,100 L1440,160 L0,160 Z"
      fill={fill}
    />
    <path
      d="M120,140 C170,120 210,150 260,132 M420,110 C460,95 500,118 545,104 M760,132 C815,112 860,140 915,122 M1080,110 C1130,92 1175,118 1225,100"
      stroke={rgba(SKY_RGB, 0.35)}
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

/* Pointer tilt + lift (+ optional glare). Mouse only, spring motion values (no re-renders), inert for reduced motion. */
function Tilt({ max = 5, lift = 0, glare, className = "", children }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), SPRING),
    ry = useSpring(useMotionValue(0), SPRING),
    y = useSpring(useMotionValue(0), SPRING);
  const mouse = (e) => !reduce && e.pointerType === "mouse";
  const move = (e) => {
    if (!mouse(e)) return;
    const r = e.currentTarget.getBoundingClientRect(),
      px = (e.clientX - r.left) / r.width,
      py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * max);
    rx.set(-(py - 0.5) * 2 * max);
    e.currentTarget.style.setProperty("--gx", `${px * 100}%`);
    e.currentTarget.style.setProperty("--gy", `${py * 100}%`);
  };
  return (
    <motion.div
      onPointerEnter={(e) => mouse(e) && y.set(-lift)}
      onPointerMove={move}
      onPointerLeave={() => (rx.set(0), ry.set(0), y.set(0))}
      className={`group/tilt relative ${className}`}
      style={{ rotateX: rx, rotateY: ry, y, transformPerspective: 900 }}
    >
      {children}
      {glare && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          style={{
            background:
              "radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.2), transparent 55%)",
          }}
        />
      )}
    </motion.div>
  );
}

/* ================= FLOATING MENU (replaces the fixed bar and the in-artwork nav) ================= */
function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const btn = useRef(null),
    panel = useRef(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const links = () => [...panel.current.querySelectorAll("a")];
    links()[0]?.focus();
    const key = (e) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      const f = [btn.current, ...links()],
        i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) (e.preventDefault(), f.at(-1).focus());
      else if (!e.shiftKey && i === f.length - 1)
        (e.preventDefault(), f[0].focus());
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", key);
      btn.current?.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <div className="fixed z-[70] left-[max(0.75rem,env(safe-area-inset-left))] top-[max(0.75rem,env(safe-area-inset-top))]">
      <button
        ref={btn}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
        className="grid h-11 w-11 place-items-center rounded-full border transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(23,36,102,.35)]"
        style={{
          background: rgba(CREAM_RGB, 0.92),
          borderColor: C.cobalt,
          color: C.deep,
          backdropFilter: "blur(6px)",
          boxShadow: `0 4px 14px ${rgba(DEEP_RGB, 0.25)}`,
        }}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              className="fixed inset-0 -z-10 cursor-default"
              style={{ background: rgba(DEEP_RGB, 0.5) }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              ref={panel}
              id="site-menu"
              aria-label="Site"
              className="absolute left-0 top-14 w-[min(20rem,calc(100vw-1.5rem))] origin-top-left border p-2"
              style={{
                background: C.cream,
                borderColor: rgba(COBALT_RGB, 0.5),
                boxShadow: `0 24px 50px -16px ${rgba(DEEP_RGB, 0.6)}, inset 0 0 0 3px ${C.cream}, inset 0 0 0 4px ${rgba(COBALT_RGB, 0.25)}`,
              }}
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="px-1 pt-1">
                {NAV.map(({ Icon, href, label, jp }) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      className="group relative flex min-h-12 items-center justify-between gap-4 px-4 transition-colors duration-300 hover:bg-[rgba(43,71,216,0.08)]"
                      style={{
                        borderBottom: `1px solid ${rgba(COBALT_RGB, 0.15)}`,
                      }}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-y-2.5 left-0 w-0.5 origin-center scale-y-0 transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100"
                        style={{ background: C.verm }}
                      />
                      <span
                        className="flex items-center gap-3 text-sm uppercase tracking-[0.2em] transition-transform duration-300 group-hover:translate-x-1"
                        style={{ ...JP, color: C.deep }}
                      >
                        <Icon
                          aria-hidden
                          className="h-4 w-4"
                          style={{ color: C.cobalt }}
                        />
                        {label}
                      </span>
                      <span
                        aria-hidden
                        className="text-[11px]"
                        style={{ ...JP, color: rgba(DEEP_RGB, 0.6) }}
                      >
                        {jp}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="flex gap-1 px-2 py-2">
                {SOCIAL.map(({ Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...EXT}
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center transition-all duration-300 hover:-translate-y-0.5 hover:text-[#2B47D8]"
                      style={{ color: C.deep }}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ================= ARTWORK ANNOTATIONS (hover/focus on desktop, tap on touch, Esc/outside closes) ================= */
function useSpot() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const off = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const toggle = () => setOpen((o) => !o);
  return {
    ref,
    open,
    bind: {
      role: "button",
      tabIndex: 0,
      "aria-expanded": open,
      onClick: toggle,
      onKeyDown: (e) =>
        (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle()),
    },
  };
}
const CARD_SIDE = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  right: "left-full top-0 ml-2",
  left: "right-full top-0 mr-2",
};
function Spot({ s: [l, t, w, h, side, label, text, seal, round] }) {
  const { ref, open, bind } = useSpot();
  return (
    <span
      ref={ref}
      {...bind}
      aria-label={`${label}: ${text}`}
      className={`group/spot absolute cursor-help outline-none transition-colors duration-300 hover:bg-[rgba(43,71,216,0.07)] focus-visible:bg-[rgba(43,71,216,0.1)] ${round ? "rounded-full" : "rounded-sm"}`}
      style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }}
    >
      {/* interactivity cue: a small seal dot (shape + position, not colour alone) */}
      <i
        aria-hidden
        className={`absolute left-1/2 top-1/2 h-[2.2cqw] w-[2.2cqw] min-h-2 min-w-2 max-h-3 max-w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F3E8DE] bg-[#C8402F] opacity-75 shadow transition-transform duration-300 group-hover/spot:scale-150 ${open ? "scale-150" : ""}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute z-30 w-[11.5rem] max-w-[calc(100vw-1.5rem)] translate-y-1 border px-3 py-2 text-left opacity-0 transition duration-300 group-hover/spot:translate-y-0 group-hover/spot:opacity-100 ${open ? "!translate-y-0 !opacity-100" : ""} ${CARD_SIDE[side]}`}
        style={{
          background: rgba(DEEP_RGB, 0.95),
          borderColor: rgba(SKY_RGB, 0.5),
          boxShadow: "0 6px 18px rgba(0,0,0,.3)",
        }}
      >
        <span
          className="mb-1 flex items-center gap-1.5 text-[11px] tracking-widest"
          style={{ ...JP, color: C.sky }}
        >
          <i className="h-1.5 w-1.5" style={{ background: C.verm }} />
          {label}
        </span>
        <span
          className="block whitespace-normal text-[11px] font-light normal-case leading-snug tracking-normal"
          style={{ ...JOSEFIN, color: C.cream }}
        >
          {text}
        </span>
        {seal && (
          <Stamp
            char={seal}
            className="absolute -right-2 -top-2 !h-5 !w-5 text-[10px]"
          />
        )}
      </span>
    </span>
  );
}

/* ================= AMBIENT PETALS ================= */
const PETALS = Array.from({ length: 12 }, (_, i) => ({
  left: (i * 37 + 11) % 95,
  size: 16 + ((i * 5) % 16),
  dur: 16 + ((i * 7) % 12),
  delay: (i * 2.3) % 11,
  o: 0.7 + ((i * 3) % 5) / 20,
  sway: (30 + ((i * 13) % 70)) * (i % 2 ? 1 : -1),
  spin: 180 + ((i * 47) % 260),
  src: SAKURA_URLS[i % 4],
}));
/* Page-wide drift: transform/opacity only, pointer-events-none, fewer on mobile, off for reduced motion. */
function PetalField() {
  if (useReducedMotion()) return null;
  const run = (duration, delay, ease) => ({
    duration,
    delay,
    ease,
    repeat: Infinity,
  });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-40 overflow-hidden pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 2 }}
    >
      {PETALS.map((p, i) => (
        <motion.img
          key={i}
          src={p.src}
          alt=""
          loading="lazy"
          className={`absolute top-0 ${i >= 5 ? "max-md:hidden" : ""}`}
          style={{ left: `${p.left}%`, width: p.size, opacity: p.o }}
          initial={{ y: "-8vh" }}
          animate={{
            y: "108vh",
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.8, 0],
            rotate: [0, p.spin, 0],
          }}
          transition={{
            y: run(p.dur, p.delay, "linear"),
            x: run(p.dur * 0.45, p.delay, "easeInOut"),
            rotate: run(p.dur * 0.7, p.delay, "easeInOut"),
          }}
        />
      ))}
    </motion.div>
  );
}
const FgPetal = ({ p, i, x, y, s, k }) => {
  const t = useTransform(p, [0, 1], ["0vw", `${k}vw`]);
  return (
    <motion.img
      src={SAKURA_URLS[i]}
      alt=""
      aria-hidden
      className="absolute z-20 opacity-80 pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: s, y: t }}
    />
  );
};
/* Hero foreground layer: genuinely separate elements that scroll faster than the artwork (desktop/tablet only). */
const HeroPetals = ({ p }) =>
  useReducedMotion() ? null : (
    <div className="max-md:hidden">
      {FG_PETALS.map(([x, y, s, k], i) => (
        <FgPetal key={i} {...{ p, i, x, y, s, k }} />
      ))}
    </div>
  );

/* ================= HERO TEXT (em-sized: the parent's font-size sets the scale) ================= */
function MagBtn({ href, solid, children }) {
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const [sx, sy] = [
    useSpring(x, { stiffness: 200, damping: 15 }),
    useSpring(y, { stiffness: 200, damping: 15 }),
  ];
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.1);
    y.set((e.clientY - r.top - r.height / 2) * 0.18);
  };
  return (
    <motion.a
      href={href}
      onPointerMove={move}
      onPointerLeave={() => (x.set(0), y.set(0))}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`group relative min-h-11 inline-flex items-center justify-center px-[2em] py-[0.9em] tracking-widest uppercase text-[0.8em] text-center border transition-colors duration-300 ${solid ? "hover:!bg-[#172466]" : "hover:!bg-[#2B47D8]/10 hover:!border-[#2B47D8]"}`}
      style={{
        x: sx,
        y: sy,
        background: solid ? C.cobalt : "transparent",
        color: solid ? C.cream : C.ink,
        borderColor: solid ? C.cobalt : C.ink,
        fontWeight: 500,
        boxShadow: solid ? `0 6px 16px ${rgba(COBALT_RGB, 0.3)}` : "none",
      }}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"
        style={{ background: C.verm }}
      />
    </motion.a>
  );
}
const useStagger = () => ({
  variants: STAGGER,
  initial: useReducedMotion() ? "show" : "hidden",
  animate: "show",
});
function HeroHead({ className = "", style }) {
  return (
    <motion.div
      {...useStagger()}
      className={className}
      style={{ ...JP, color: C.ink, ...style }}
    >
      <motion.p
        variants={ITEM}
        className="tracking-[0.42em] uppercase text-[0.8em] font-bold"
        style={{ color: C.verm }}
      >
        
      </motion.p>
      <motion.h2
        variants={ITEM}
        className="tracking-[0.24em] font-extrabold text-[1.5em] leading-tight"
        style={{ color: C.deep }}
      >
        <Tip label=""></Tip>
      </motion.h2>
    </motion.div>
  );
}
function HeroBody({ className = "", style }) {
  return (
    <motion.div
      {...useStagger()}
      className={className}
      style={{ ...JP, color: C.ink, ...style }}
    >
      <motion.p
        variants={ITEM}
        className="mb-[1.4em] leading-relaxed font-normal max-w-[46em]"
        style={{ color: rgba("11,15,26", 0.88) }}
      >
        A convergence of art, rhythm, frame, and design. Experience the pulse of
        culture in a space inspired by minimalist harmony and negative space.
      </motion.p>
      <motion.div
        variants={ITEM}
        className="flex flex-wrap items-center gap-x-[2em] gap-y-[1.2em]"
      >
        <div className="flex flex-wrap gap-[1em]">
          <MagBtn href="#tickets" solid>
            Register Now
          </MagBtn>
          <MagBtn href="#about">Discover More</MagBtn>
        </div>
        <dl className="flex flex-col gap-[0.7em]">
          {HERO_META.map(({ label, value }) => (
            <div
              key={label}
              className="pl-[1em] border-l-2"
              style={{ borderColor: C.verm }}
            >
              <dt
                className="tracking-widest uppercase text-[0.72em] mb-[0.2em] font-bold"
                style={{ color: C.verm }}
              >
                {label}
              </dt>
              <dd
                className="tracking-wide"
                style={{
                  ...JOSEFIN,
                  fontSize: "1.1em",
                  fontWeight: 500,
                  color: C.deep,
                }}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.div>
  );
}

/* ================= EVENT / CLUB CARD ================= */
const ClubCard = ({ text, description, image, link, i }) => (
  <Reveal
    delay={(i % 3) * 0.08}
    className="shrink-0 w-[72%] sm:w-[44%] lg:w-auto snap-start"
  >
    <Tilt max={6} lift={4} glare className="h-full">
      <a
        href={link}
        className="group relative block aspect-[4/5] overflow-hidden border transition-shadow duration-500 hover:shadow-[0_28px_44px_-20px_rgba(23,36,102,.7)] focus-visible:shadow-[0_28px_44px_-20px_rgba(23,36,102,.7)]"
        style={{
          borderColor: rgba(DEEP_RGB, 0.3),
          boxShadow: `0 14px 28px -20px ${rgba(DEEP_RGB, 0.55)}`,
          background: C.deep,
        }}
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover saturate-[.85] scale-[1.06] transition duration-700 ease-out group-hover:scale-100 group-hover:saturate-100 group-focus-visible:scale-100"
        />
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${rgba(DEEP_RGB, 0.95)} 8%, ${rgba(DEEP_RGB, 0.35)} 45%, transparent 70%)`,
          }}
        />
        <span className="absolute inset-x-0 bottom-0 block p-5">
          <span
            aria-hidden
            className="mb-3 block h-px w-8 transition-all duration-500 group-hover:w-16"
            style={{ background: C.verm }}
          />
          <span
            className="block text-2xl font-light leading-tight"
            style={{ ...JOSEFIN, color: C.cream }}
          >
            {text}
          </span>
          <span
            className="mt-1 block text-sm font-light leading-snug"
            style={{ ...JP, color: rgba(CREAM_RGB, 0.85) }}
          >
            {description}
          </span>
        </span>
      </a>
    </Tilt>
  </Reveal>
);

/* ================= PAGE ================= */
export function HomePage() {
  const [fontSize, setFontSize] = useState(48);
  const [egg, setEgg] = useState(false); // true while the dragon sequence runs; guards against re-triggering
  const heroRef = useRef(null),
    statsRef = useRef(null),
    aboutImgRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!egg) return;
    const t = setTimeout(() => setEgg(false), EGG_T * 1000);
    return () => clearTimeout(t);
  }, [egg]);

  /* Thin page progress line. */
  const prog = useSpring(useScroll().scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  /* Hero parallax: the flat artwork drifts a little slower than the page; copy lifts slightly and fades. */
  const { scrollYProgress: hp } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const artY = useTransform(
    hp,
    [0, 1],
    reduce ? ["0vw", "0vw"] : ["0vw", "3vw"],
  );
  const textY = useTransform(
    hp,
    [0, 1],
    reduce ? ["0vw", "0vw"] : ["0vw", "-2vw"],
  );
  const textO = useTransform(hp, [0, 0.7], [1, 0]);
  /* Pointer depth (fine pointers, xl+): the artwork and its overlays tilt a hair together, so hotspots never drift. */
  const mx = useMotionValue(0),
    my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 20 }),
    sy = useSpring(my, { stiffness: 40, damping: 20 });
  const rotY = useTransform(sx, (n) => n * 1.2),
    rotX = useTransform(sy, (n) => n * -0.9);
  /* About image rises into place with a scroll-driven tilt. */
  const { scrollYProgress: ip } = useScroll({
    target: aboutImgRef,
    offset: ["start end", "center center"],
  });
  const imgRX = useTransform(ip, [0, 1], [reduce ? 0 : 16, 0]);
  const imgO = useTransform(ip, [0, 0.6], [0.2, 1]);

  useEffect(() => {
    const onResize = () =>
      setFontSize(
        window.innerWidth < 640 ? 36 : window.innerWidth < 1024 ? 44 : 48,
      );
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect(() => {
    if (
      reduce ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine) and (min-width: 1280px)",
      ).matches
    )
      return;
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  return (
    <MotionConfig reducedMotion="user">
      <style>{`html{scroll-behavior:smooth}.hp :is(a,button,[role=button]):focus-visible{outline:2px solid ${C.cobalt};outline-offset:3px}@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`}</style>
      <ClickSpark
        sparkColor={C.verm}
        sparkSize={10}
        sparkRadius={15}
        sparkCount={8}
        duration={300}
      >
        <ImageTrail items={TRAIL_ITEMS} variant={5} size={15} />
        <PetalField />
        <motion.div
          aria-hidden
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left pointer-events-none"
          style={{ scaleX: prog, background: C.verm }}
        />
        <main className="hp">
          <FloatingMenu />

          {/* ===== HERO: the artwork at its natural 16:9, text/hotspots/dragon placed in % of the artwork ===== */}
          <Section id="home" bg={C.cream} plain>
            <h1 className="sr-only">Harshtal</h1>
            <div ref={heroRef}>
              <div
                className="relative aspect-video overflow-hidden"
                style={{ containerType: "inline-size" }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    y: artY,
                    rotateX: rotX,
                    rotateY: rotY,
                    transformPerspective: 1600,
                  }}
                  initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={HERO_IMAGE}
                    width={1920}
                    height={1080}
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full select-none"
                    alt="Harshtal — ink-blue illustration of a black bonsai pine before a cobalt moon, a blossom branch, and rolling indigo waves on cream paper"
                  />
                  <div className="absolute inset-0 z-10">
                    {SPOTS.map((s) => (
                      <Spot key={s[5]} s={s} />
                    ))}
                  </div>
                  <HeroHead
                    className="hidden xl:flex absolute z-20 items-baseline gap-[1.4em]"
                    style={{
                      left: "48.8%",
                      top: "35.6%",
                      fontSize: "clamp(10px, 0.85cqw, 16px)",
                    }}
                  />
                  <motion.div
                    className="hidden xl:block absolute z-20"
                    style={{
                      left: "48.8%",
                      top: "55%",
                      width: "40%",
                      fontSize: "clamp(11px, 0.88cqw, 17px)",
                      y: textY,
                      opacity: textO,
                    }}
                  >
                    <HeroBody />
                  </motion.div>
                  {egg && <DragonEgg reduce={reduce} />}
                </motion.div>
                <HeroPetals p={hp} />
                <SummonSeal
                  disabled={egg}
                  onClick={() => !egg && setEgg(true)}
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 hidden h-[8%] pointer-events-none xl:block"
                  style={{
                    background: `linear-gradient(to top, ${C.deep}, transparent)`,
                  }}
                />
              </div>
              {/* below xl the copy rests on the same cream as the artwork */}
              <div
                className="xl:hidden px-6 md:px-12 pt-8 pb-16 max-w-3xl"
                style={{ fontSize: "clamp(14px, 3.9vw, 16px)" }}
              >
                <HeroHead className="mb-4" />
                <HeroBody />
              </div>
            </div>
          </Section>

          {/* ===== ABOUT ===== */}
          <Section id="about" bg={C.deep} className="py-24 md:py-32 px-6">
            <Edge fill={C.cream} className="xl:hidden" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(ellipse at 15% 10%, ${rgba(COBALT_RGB, 0.28)}, transparent 55%), radial-gradient(ellipse at 90% 95%, ${rgba(COBALT_RGB, 0.18)}, transparent 55%)`,
              }}
            />
            <div className="max-w-6xl mx-auto relative z-10 pt-6 xl:pt-0">
              <Reveal className="flex justify-center mb-10">
                <Eyebrow>について | About</Eyebrow>
              </Reveal>
              <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                <Reveal x={-30} y={0}>
                  <Title className="mb-8" stamp="和">
                    About Harshtal
                  </Title>
                  <p
                    className="leading-relaxed mb-6 font-light text-base sm:text-lg"
                    style={{ ...JP, color: rgba(CREAM_RGB, 0.92) }}
                  >
                    Harshtal is the annual cultural festival of IIT Dharwad,
                    bringing together students, artists, performers, and
                    enthusiasts from across the country for a celebration of
                    creativity, talent, and community.
                  </p>
                  <p
                    className="leading-relaxed mb-10 text-sm font-light"
                    style={{ ...JP, color: rgba(SKY_RGB, 0.88) }}
                  >
                    Hosted on the campus of IIT Dharwad, Harshtal reflects the
                    spirit of innovation, inclusivity, and artistic excellence.
                    Whether through electrifying performances, engaging
                    competitions, interactive workshops, or unforgettable
                    cultural nights, the festival aims to inspire, connect, and
                    celebrate the many forms of human expression.
                  </p>
                  <div
                    ref={statsRef}
                    className="grid grid-cols-3 gap-3 sm:gap-6"
                  >
                    {STATS.map(({ num, label, places }) => (
                      <motion.div
                        key={label}
                        whileHover={{ borderColor: C.verm }}
                        className="pl-3 sm:pl-4 group transition-colors duration-300"
                        style={{
                          borderLeft: `2px solid ${rgba(CREAM_RGB, 0.2)}`,
                        }}
                      >
                        <div
                          className="flex items-center"
                          style={{ color: C.cream }}
                        >
                          <Counter
                            value={statsInView ? num : 0}
                            places={places}
                            fontSize={fontSize}
                            padding={5}
                            gap={2}
                            textColor="inherit"
                            fontWeight={300}
                            containerStyle={{
                              display: "inline-flex",
                              alignItems: "center",
                            }}
                            counterStyle={{
                              ...JOSEFIN,
                              paddingLeft: 0,
                              paddingRight: 0,
                              lineHeight: 1,
                            }}
                            gradientHeight={fontSize * 0.15}
                            gradientFrom={C.deep}
                            gradientTo="transparent"
                          />
                          <span
                            className="font-light ml-0.5 transition-transform duration-300 group-hover:scale-110"
                            style={{
                              ...JOSEFIN,
                              fontSize: `${fontSize * 0.75}px`,
                              lineHeight: 1,
                              color: C.sky,
                            }}
                          >
                            +
                          </span>
                        </div>
                        <p
                          className="text-[10px] tracking-widest uppercase font-medium mt-2"
                          style={{ ...JP, color: C.sky }}
                        >
                          {label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </Reveal>
                <motion.div
                  ref={aboutImgRef}
                  style={{
                    rotateX: imgRX,
                    opacity: imgO,
                    transformPerspective: 1000,
                  }}
                >
                  <Tilt
                    max={4}
                    className="group mx-auto max-w-md lg:max-w-none"
                  >
                    <div
                      className="relative aspect-[4/5] overflow-hidden p-2 border"
                      style={{
                        backgroundColor: C.night,
                        borderColor: rgba(CREAM_RGB, 0.25),
                        boxShadow: "0 28px 50px -22px rgba(0,0,0,.6)",
                      }}
                    >
                      <img
                        src="https://res.cloudinary.com/db69ffwwa/image/upload/v1780759028/background_about_vx62m0.png"
                        alt="Minimal Japanese Architecture"
                        loading="lazy"
                        className="w-full h-full object-cover"
                        style={{ filter: "saturate(105%) contrast(1.05)" }}
                      />
                      <div
                        className="absolute inset-2 pointer-events-none"
                        style={{
                          background: `linear-gradient(to top, ${rgba(DEEP_RGB, 0.35)}, transparent)`,
                        }}
                      />
                    </div>
                    <Stamp
                      char="和"
                      className="absolute bottom-5 right-5 z-10 !w-11 !h-11 text-lg -rotate-6 transition-transform duration-300 group-hover:rotate-0"
                    />
                    <div
                      className="absolute -bottom-6 -left-6 w-32 h-32 -z-10 border max-sm:hidden group-hover:-bottom-8 group-hover:-left-8 transition-all duration-500"
                      style={{ borderColor: rgba(CREAM_RGB, 0.25) }}
                    />
                    <div
                      className="absolute -top-6 -right-6 w-32 h-32 -z-10 border max-sm:hidden group-hover:-top-8 group-hover:-right-8 transition-all duration-500"
                      style={{ borderColor: rgba(SKY_RGB, 0.5) }}
                    />
                  </Tilt>
                </motion.div>
              </div>
            </div>
          </Section>

          {/* ===== EVENTS / CLUBS: swipeable snap rail on touch, 3-up grid on desktop ===== */}
          <Section
            id="events"
            bg={C.cream}
            className="pt-28 pb-20 md:pt-40 md:pb-32 px-6"
          >
            <Edge fill={C.deep} />
            <div className="max-w-7xl mx-auto relative z-10">
              <Reveal className="relative text-center mb-12 md:mb-20">
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full pointer-events-none"
                  style={{ background: C.cobalt, opacity: 0.14 }}
                />
                <Eyebrow color={C.cobalt} className="mb-4">
                  文化クラブ
                </Eyebrow>
                <Title
                  size="clamp(2.25rem, 5vw, 3.5rem)"
                  color={C.deep}
                  stamp="楽"
                >
                  Cultural Clubs
                </Title>
              </Reveal>
              <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0">
                {CLUBS.map((c, i) => (
                  <ClubCard key={c.text} {...c} i={i} />
                ))}
              </div>
              <Reveal delay={0.2} className="text-center mt-12">
                <h3
                  className="text-base font-light"
                  style={{ ...JP, color: rgba(DEEP_RGB, 0.8) }}
                >
                  <Tip label="✦ まだまだ · and more">
                    And many more clubs...
                  </Tip>
                </h3>
              </Reveal>
            </div>
          </Section>

          {/* ===== CONTACT ===== */}
          <Section
            id="contact"
            bg={C.night}
            plain
            className="pt-32 pb-24 md:py-40 px-6 min-h-[90svh] flex items-center"
          >
            <Edge fill={C.cream} />
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="w-full h-full opacity-70"
                style={{
                  backgroundImage:
                    "url('https://res.cloudinary.com/db69ffwwa/image/upload/v1780758917/ContactPage_jmrhei.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div
                className="absolute inset-0 hidden md:block"
                style={{
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                  backgroundColor: rgba(DEEP_RGB, 0.35),
                  maskImage:
                    "linear-gradient(to left, black 0%, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.3) 50%, transparent 80%)",
                  WebkitMaskImage:
                    "linear-gradient(to left, black 0%, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.3) 50%, transparent 80%)",
                }}
              />
              <div
                className="absolute inset-0 md:hidden"
                style={{
                  backgroundColor: rgba(DEEP_RGB, 0.72),
                  backdropFilter: "blur(2px)",
                }}
              />
              <div
                className="absolute inset-0 z-10"
                style={{
                  background: `linear-gradient(to bottom, ${C.night} 0%, transparent 30%, transparent 75%, ${C.night} 100%)`,
                }}
              />
              <div
                className="absolute inset-0 z-10"
                style={{
                  backgroundImage: `radial-gradient(ellipse at 85% 85%, ${rgba(COBALT_RGB, 0.3)}, transparent 55%)`,
                }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex text-sm tracking-widest pointer-events-none select-none"
              style={{
                ...JP,
                writingMode: "vertical-rl",
                color: rgba(SKY_RGB, 0.45),
              }}
            >
              つながりましょう | Let's Connect
            </div>
            <div className="w-full relative z-20 flex justify-center md:justify-end md:pr-16 lg:pr-24 xl:pr-36 md:pl-12">
              <div className="w-full max-w-lg text-center md:text-right flex flex-col items-center md:items-end">
                <Reveal className="flex flex-col items-center md:items-end mb-12 md:mb-14">
                  <Eyebrow className="mb-4 font-bold">
                    お問い合わせ | Contact
                  </Eyebrow>
                  <Title className="mb-6" stamp="縁">
                    Get in Touch
                  </Title>
                  <div
                    className="w-16 h-0.5"
                    style={{ backgroundColor: C.verm }}
                  />
                </Reveal>
                <Reveal
                  delay={0.2}
                  className="flex flex-col gap-6 md:gap-8 w-full items-center md:items-end"
                >
                  {CONTACTS.map(({ Icon, role, value, href }) => (
                    <Tilt key={role} max={3} className="w-full">
                      <a
                        href={href}
                        {...(href.startsWith("http") && EXT)}
                        className="group relative flex flex-col items-center md:items-end w-full py-5 min-h-12"
                      >
                        <Stamp
                          char="連"
                          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 hidden md:inline-flex"
                        />
                        <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 mb-3 relative z-10">
                          <span
                            aria-hidden
                            className="text-[10px] group-hover:rotate-180 transition-transform duration-500"
                            style={{ color: C.verm }}
                          >
                            ✦
                          </span>
                          <span
                            className="text-sm sm:text-base uppercase tracking-widest font-semibold"
                            style={{ ...JP, color: C.sky }}
                          >
                            {role}
                          </span>
                          <Icon
                            aria-hidden
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-12"
                            style={{ color: C.sky }}
                          />
                        </div>
                        <span
                          className="text-base sm:text-lg md:text-xl font-light tracking-wide break-all relative z-10"
                          style={{ ...JOSEFIN, color: C.cream }}
                        >
                          {value}
                        </span>
                        <span
                          aria-hidden
                          className="absolute bottom-0 right-0 w-0 h-px group-hover:w-full transition-all duration-700"
                          style={{ backgroundColor: C.verm }}
                        />
                      </a>
                    </Tilt>
                  ))}
                  <p
                    className="text-xs sm:text-sm mt-4 leading-relaxed text-center md:text-right max-w-md font-light"
                    style={{ ...JP, color: rgba(SKY_RGB, 0.92) }}
                  >
                    For sponsorship enquiries, participation details,
                    collaborations, or general information regarding Harshtal at
                    IIT Dharwad, feel free to reach out directly via email or
                    WhatsApp.
                  </p>
                </Reveal>
              </div>
            </div>
          </Section>

          {/* ===== FOOTER: only facts already on the page ===== */}
          <footer
            className="px-6 pt-10 pb-[max(2rem,env(safe-area-inset-bottom))] text-center"
            style={{
              background: C.night,
              borderTop: `1px solid ${rgba(SKY_RGB, 0.2)}`,
            }}
          >
            <p
              className="text-lg font-light tracking-[0.3em]"
              style={{ ...JOSEFIN, color: C.cream }}
            >
              HarSHtAL ’27
            </p>
            <p
              className="mt-1 text-xs tracking-widest"
              style={{ ...JP, color: rgba(SKY_RGB, 0.8) }}
            >
              IIT Dharwad · ハルシュタール
            </p>
            <ul className="mt-4 flex justify-center gap-1">
              {SOCIAL.map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...EXT}
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
                    style={{ color: C.sky }}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </footer>
        </main>
      </ClickSpark>
    </MotionConfig>
  );
}