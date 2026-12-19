import React, { useEffect } from "react";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "motion/react";
import {
  ORN,
  Ornament,
  Corners,
  OrnamentFrame,
  OrnamentDivider,
} from "../components/Ornaments";
import SakuraBreeze from "../components/SakuraBreeze";
import HankoSeal from "../components/HankoSeal";

/* ================= CONFIG ================= */
const BG_URL =
  "https://res.cloudinary.com/fnwlsbqw/image/upload/v1792433069/Moonlit_Sakura_Valley_and_Temple.png";
const T = {
  midnight: "#07132D",
  blue: "#6689D8",
  ivory: "#F3E9D5",
  mist: "#A9B8D6",
  verm: "#D83A32",
};
const SERIF = { fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif" };
const SANS = { fontFamily: "'Noto Sans JP', 'DM Sans', sans-serif" };
const FONTS =
  "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600;700&family=Noto+Sans+JP:wght@300;400;500;700&display=swap";
const SAKURA = [
  "Sakura_1_afhgla",
  "Sakura_2_zvr61f",
  "Sakura_3_aanapp",
  "Sakura_4_il7dmw",
].map(
  (f, i) =>
    `https://res.cloudinary.com/db69ffwwa/image/upload/v17807588${[24, 24, 25, 26][i]}/${f}.svg`,
);
const HERO_COPY =
  "Harshtal is made possible by the generous support of our partners — visionary organisations who share our passion for celebrating culture and bringing communities together.";
const ENQUIRY = { href: "#contact", label: "Enquire Now" };
const EASE = [0.22, 1, 0.36, 1];

/* ================= DATA (add records here and they appear) ================= */
const sponsors = {
  platinum: [],
  gold: [],
  silver: [],
};
/* Presentation only: records whose own `category` is "Media Partner" get their own frame. Nothing is moved in the data above. */
const isMedia = (s) => /media partner/i.test(s.category || "");
const TIERS = [
  {
    id: "platinum",
    title: "Platinum Sponsors",
    size: "lg",
    wide: true,
    list: sponsors.platinum.filter((s) => !isMedia(s)),
  },
  {
    id: "gold",
    title: "Gold Sponsors",
    size: "md",
    wide: true,
    list: sponsors.gold.filter((s) => !isMedia(s)),
  },
  {
    id: "silver",
    title: "Silver Sponsors",
    size: "sm",
    list: sponsors.silver.filter((s) => !isMedia(s)),
  },
  {
    id: "media",
    title: "Media Partners",
    size: "sm",
    list: Object.values(sponsors).flat().filter(isMedia),
  },
];
/* The Media Partners panel only appears once there is at least one media partner.
   While it is hidden, Silver spans the full row so the grid stays balanced. */
const hasMedia = TIERS.find((t) => t.id === "media").list.length > 0;
const VISIBLE_TIERS = TIERS.filter((t) => t.id !== "media" || hasMedia).map(
  (t) => (t.id === "silver" && !hasMedia ? { ...t, wide: true } : t),
);

/* Flex-wrap + centred: one sponsor or twelve both lay out correctly. */
const SIZE = {
  lg: {
    pad: "p-6 sm:p-8",
    w: "w-full sm:w-[22rem]",
    name: "text-2xl",
    corners: ["tl", "tr", "bl", "br"],
    c: 46,
  },
  md: {
    pad: "p-5 sm:p-6",
    w: "w-full sm:w-[19rem]",
    name: "text-xl",
    corners: ["tl", "br"],
    c: 40,
  },
  sm: {
    pad: "p-5",
    w: "w-full sm:w-[17rem]",
    name: "text-lg",
    corners: ["tl", "br"],
    c: 36,
  },
};

/* ================= PIECES ================= */
const Reveal = ({ delay = 0, y = 20, className = "", children }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* Pointer tilt + lift for cards. Mouse only; spring motion values (no re-renders); also feeds --gx/--gy to the sheen. */
function Tilt({ max = 4, lift = 6, className = "", children }) {
  const reduce = useReducedMotion();
  const sp = { stiffness: 160, damping: 18 };
  const rx = useSpring(useMotionValue(0), sp),
    ry = useSpring(useMotionValue(0), sp),
    y = useSpring(useMotionValue(0), sp);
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
      className={className}
      style={{ rotateX: rx, rotateY: ry, y, transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

/* Open brush circle behind the tagline; draws itself once when scrolled into view. */
const Enso = ({ className = "" }) => (
  <svg
    viewBox="0 0 220 220"
    className={className}
    fill="none"
    aria-hidden="true"
  >
    <motion.path
      d="M169.1 39.5 A92 92 0 1 1 78.5 23.5"
      stroke="rgba(169,184,214,.4)"
      strokeWidth="5"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: "easeInOut" }}
    />
    <motion.path
      d="M172 52 A86 86 0 1 1 84 31"
      stroke="rgba(169,184,214,.22)"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2.2, delay: 0.2, ease: "easeInOut" }}
    />
  </svg>
);

/* ================= SPONSOR CARD (same props as before) ================= */
function SponsorCard({ name, desc, logo, category, size = "sm", i = 0 }) {
  const S = SIZE[size];
  return (
    <Reveal
      delay={0.15 + Math.min(i, 4) * 0.09}
      className={`${S.w} max-w-full`}
    >
      <Tilt className="h-full">
        {/* focusable so keyboard users get the same lift, border and sheen as hover */}
        <article
          tabIndex={0}
          aria-label={`${name}, ${category}`}
          className={`group relative flex h-full flex-col overflow-hidden border outline-none transition-[transform,border-color,box-shadow] duration-500 focus-visible:-translate-y-1.5 focus-visible:border-[rgba(102,137,216,.7)] focus-visible:shadow-[0_26px_50px_-22px_rgba(0,0,0,.75),0_0_0_2px_rgba(102,137,216,.7)] hover:border-[rgba(102,137,216,.55)] hover:shadow-[0_26px_50px_-22px_rgba(0,0,0,.75)] ${S.pad}`}
          style={{
            background:
              "linear-gradient(160deg, rgba(14,33,76,.88), rgba(7,19,45,.92))",
            borderColor: "rgba(243,233,213,.14)",
            boxShadow:
              "0 16px 34px -22px rgba(0,0,0,.7), inset 0 0 0 4px rgba(7,19,45,.9), inset 0 0 0 5px rgba(102,137,216,.14)",
          }}
        >
          {/* cobalt sheen follows the pointer; sits under the content so logos stay crisp */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{
              background:
                "radial-gradient(circle at var(--gx,50%) var(--gy,22%), rgba(70,110,230,.26), transparent 58%)",
            }}
          />
          <Corners a={ORN.card} size={S.c} at={S.corners} inset={7} hover />
          <div
            className="relative mb-6 aspect-[16/9] overflow-hidden border"
            style={{
              background: "rgba(7,19,45,.7)",
              borderColor: "rgba(243,233,213,.12)",
            }}
          >
            <img
              src={logo}
              alt={`${name} logo`}
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
            />
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
              style={{
                background: `linear-gradient(to right, transparent, ${T.verm}, transparent)`,
              }}
            />
          </div>
          <p
            className="relative mb-2 flex items-center justify-center gap-2 text-center text-[10px] uppercase tracking-[0.3em]"
            style={{ ...SANS, color: T.mist }}
          >
            <i
              aria-hidden
              className="h-1 w-1 rotate-45"
              style={{ background: T.verm }}
            />
            {category}
            <i
              aria-hidden
              className="h-1 w-1 rotate-45"
              style={{ background: T.verm }}
            />
          </p>
          <h3
            className={`relative mb-3 text-center font-semibold uppercase tracking-[0.06em] transition-[letter-spacing] duration-500 group-hover:tracking-[0.1em] group-focus-visible:tracking-[0.1em] ${S.name}`}
            style={{ ...SERIF, color: T.ivory }}
          >
            {name}
          </h3>
          <span
            aria-hidden
            className="relative mx-auto mb-3 block h-px w-10"
            style={{ background: "rgba(243,233,213,.3)" }}
          />
          <p
            className="relative text-center text-sm font-light leading-7"
            style={{ ...SANS, color: "rgba(243,233,213,.8)" }}
          >
            {desc}
          </p>
        </article>
      </Tilt>
    </Reveal>
  );
}

/* One ornamental frame per tier: title, then cards (or an intentional empty state). */
function TierPanel({ title, size, list, wide }) {
  const view = { once: true, margin: "-60px" };
  return (
    <div className={`${wide ? "lg:col-span-2" : ""}`}>
      <OrnamentFrame
        className="h-full"
        style={{ background: "rgba(7,19,45,.5)" }}
      >
        <section
          aria-label={title}
          className="relative px-6 pb-[calc(var(--s)*0.85)] pt-[calc(var(--s)*0.7)] sm:px-10"
        >
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-8 flex items-center justify-center gap-3 text-center text-[11px] font-medium uppercase tracking-[0.35em] sm:gap-4"
            style={{ ...SANS, color: T.ivory }}
          >
            <motion.span
              aria-hidden
              className="h-px w-6 origin-right sm:w-10"
              style={{ background: "rgba(243,233,213,.4)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={view}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            />
            {title}
            <motion.span
              aria-hidden
              className="h-px w-6 origin-left sm:w-10"
              style={{ background: "rgba(243,233,213,.4)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={view}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            />
          </motion.h2>
          {list.length ? (
            <div className="flex flex-wrap justify-center gap-6">
              {list.map((s, i) => (
                <SponsorCard
                  key={`${title}-${s.name}`}
                  {...s}
                  size={size}
                  i={i}
                />
              ))}
            </div>
          ) : (
            <Reveal delay={0.2}>
              <p
                className="mx-auto max-w-xs border border-dashed px-4 py-8 text-center text-xs font-light uppercase tracking-[0.3em]"
                style={{
                  ...SANS,
                  color: T.mist,
                  borderColor: "rgba(169,184,214,.3)",
                }}
              >
                Partnerships to be announced
              </p>
            </Reveal>
          )}
        </section>
      </OrnamentFrame>
    </div>
  );
}

/* ================= PAGE ================= */
export function SponsorsPage() {
  const reduce = useReducedMotion();

  /* Fonts: loaded once if the app doesn't already include them (better: move this <link> into index.html). */
  useEffect(() => {
    if (document.getElementById("sponsors-fonts")) return;
    document.head.appendChild(
      Object.assign(document.createElement("link"), {
        id: "sponsors-fonts",
        rel: "stylesheet",
        href: FONTS,
      }),
    );
  }, []);

  /* Backdrop depth: one fixed layer driven by one motion value; no scroll state in React. */
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 1200], reduce ? [0, 0] : [0, -26]);

  return (
    <MotionConfig reducedMotion="user">
      <style>{`.sp :is(a,button):focus-visible{outline:2px solid ${T.blue};outline-offset:3px}`}</style>
      <div
        className="sp relative min-h-screen overflow-x-clip [clip-path:inset(0)]"
        style={{ background: T.midnight, color: T.ivory, ...SANS }}
      >
        {/* Background artwork: one fixed full-viewport layer. bg-cover keeps the aspect ratio,
            anchored to the top so the moon and tree sit behind the hero while the navy lower
            area and corner florals stay behind the sponsor panels. Slightly oversized so the
            scroll drift never shows an edge. */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <motion.div
            className="absolute -inset-x-[2%] -inset-y-[4%] bg-cover bg-no-repeat bg-[position:30%_top] md:bg-[position:50%_top]"
            style={{ backgroundImage: `url('${BG_URL}')`, y: bgY }}
          />
          {/* very light overall tint so the corner florals stay visible */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(7,19,45,0), rgba(7,19,45,.12) 60%, rgba(7,19,45,.22))",
            }}
          />
          {/* left scrim behind the hero text only */}
          <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#07132D]/55 to-transparent md:w-[55%]" />
        </div>
        <SakuraBreeze images={SAKURA} />

        <div className="relative z-10">
          {/* ===== HERO ===== */}
          <header className="px-6 pb-12 pt-28 md:pb-16 md:pt-40">
            <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              <motion.div
                className="relative"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
                  },
                }}
              >
                <Ornament
                  a={ORN.panel}
                  size={64}
                  className="absolute -left-6 -top-8 hidden opacity-60 lg:block"
                />
                {[
                  <p
                    key="e"
                    className="mb-4 text-[11px] font-medium uppercase tracking-[0.4em]"
                    style={{ color: T.mist }}
                  >
                    — スポンサー | Sponsors —
                  </p>,
                  <h1
                    key="h"
                    className="mb-5 font-semibold leading-[1.08]"
                    style={{
                      ...SERIF,
                      color: T.ivory,
                      fontSize: "clamp(2.4rem, 6.2vw, 4.25rem)",
                      textWrap: "balance",
                    }}
                  >
                    Our Esteemed Sponsors
                  </h1>,
                  <span
                    key="u"
                    aria-hidden
                    className="mb-6 block h-0.5 w-14"
                    style={{ background: T.verm }}
                  />,
                  <p
                    key="p"
                    className="max-w-md text-[15px] font-light leading-8"
                    style={{ color: "rgba(243,233,213,.88)" }}
                  >
                    {HERO_COPY}
                  </p>,
                ].map((el) => (
                  <motion.div
                    key={el.key}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.8, ease: EASE },
                      },
                    }}
                  >
                    {el}
                  </motion.div>
                ))}
              </motion.div>

              <Reveal
                delay={0.35}
                className="relative mx-auto flex min-h-[15rem] w-full max-w-sm items-center justify-center gap-5 lg:justify-end"
              >
                <Enso className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 sm:h-64 sm:w-64 lg:-translate-x-[58%]" />

                <p
                  className="relative text-xl leading-snug sm:text-2xl"
                  style={SERIF}
                >
                  <span className="block" style={{ color: T.mist }}></span>
                  <span className="block"></span>
                  <span className="block"></span>
                </p>
                <div className="relative flex flex-col items-center gap-3">
                  <span
                    aria-hidden
                    className="text-lg tracking-[0.3em]"
                    style={{
                      ...SERIF,
                      writingMode: "vertical-rl",
                      color: T.verm,
                    }}
                  >
                    共に創る
                  </span>
                  <HankoSeal />
                </div>
              </Reveal>
            </div>
          </header>

          {/* ===== TIERS ===== */}
          <main className="px-6 pb-24">
            <div className="mx-auto max-w-5xl">
              <OrnamentDivider className="mb-12" />
              <div className="grid gap-8 lg:grid-cols-2">
                {VISIBLE_TIERS.map((t) => (
                  <TierPanel key={t.id} {...t} />
                ))}
              </div>

              <OrnamentDivider className="my-16" />

              {/* ===== ENQUIRY ===== */}
              <Reveal>
                <section
                  aria-labelledby="enquire-title"
                  className="relative border px-6 py-12 sm:px-12"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(14,33,76,.88), rgba(7,19,45,.92))",
                    borderColor: "rgba(102,137,216,.3)",
                    boxShadow: "0 24px 50px -26px rgba(0,0,0,.8)",
                  }}
                >
                  <Corners
                    a={ORN.panel}
                    size="clamp(48px, 9vw, 84px)"
                    at={["tl", "tr", "bl", "br"]}
                    inset={6}
                  />
                  <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
                    <div>
                      <p
                        className="mb-2 text-[10px] font-medium uppercase tracking-[0.35em]"
                        style={{ color: T.mist }}
                      >
                        Partner With Us
                      </p>
                      <h2
                        id="enquire-title"
                        className="mb-3 text-2xl font-semibold uppercase tracking-[0.06em] sm:text-[1.75rem]"
                        style={{ ...SERIF, color: T.ivory }}
                      >
                        Become a Sponsor
                      </h2>
                      <p
                        className="max-w-md text-sm font-light leading-7"
                        style={{ color: "rgba(243,233,213,.82)" }}
                      >
                        Reach thousands of passionate students and connect with
                        the vibrant community at IIT Dharwad.
                      </p>
                    </div>
                    <motion.a
                      href={ENQUIRY.href}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="group relative inline-flex min-h-12 shrink-0 items-center justify-center px-9 py-4 text-xs font-medium uppercase tracking-[0.25em] transition-[background-color,box-shadow] duration-300 hover:bg-[#e2453d] hover:shadow-[0_10px_26px_rgba(216,58,50,.4)]"
                      style={{ background: T.verm, color: T.ivory }}
                    >
                      {ENQUIRY.label}
                      <span
                        aria-hidden
                        className="absolute inset-x-6 bottom-2 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                        style={{ background: T.ivory }}
                      />
                    </motion.a>
                  </div>
                </section>
              </Reveal>

              {/* closing flourish */}
              <Reveal className="mt-16 flex items-end justify-center gap-4">
                <Ornament a={ORN.flourish} size={56} className="opacity-60" />
                <i
                  aria-hidden
                  className="mb-2 h-2 w-2 rotate-45"
                  style={{ background: T.verm }}
                />
                <Ornament
                  a={ORN.flourish}
                  at="br"
                  size={56}
                  className="opacity-60"
                />
              </Reveal>
            </div>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
