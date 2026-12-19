import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import ImageTrail from "../components/ImageTrail";

/* ------------------------------------------------------------------ */
/* Assets & tokens                                                   */
/* ------------------------------------------------------------------ */

const BG_URL =
  "https://res.cloudinary.com/fnwlsbqw/image/upload/v1792401474/Spectral_Dragon_Over_the_Misty_Shrine.png";

const TRAIL_ITEMS = [
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_1_afhgla.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_2_zvr61f.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758825/Sakura_3_aanapp.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758826/Sakura_4_il7dmw.svg",
];

const FONT_JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const FONT_DISPLAY = { fontFamily: "'Josefin Sans', sans-serif" };
const FONT_SERIF = { fontFamily: "'Cormorant Garamond', serif" };

const PASSES = [
  {
    name: "Viewer",
    description:
      "External visitors seeking to witness the cultural extravaganza.",
    nameJp: "観客",
    price: "TBA",
    features: [
      "Main stage access",
      "Food stalls & lounges",
      "Exhibitions entry",
    ],
    highlight: false,
  },
  {
    name: "Participant",
    description:
      "External students competing in culturals, workshops, and games.",
    nameJp: "参加者",
    price: "TBA",
    features: [
      "Competition entries",
      "Priority event seating",
      "Event participation certificate",
      "Welcome kit & goodies",
    ],
    highlight: true,
  },
  {
    name: "IITD Pass",
    description: "Dedicated access pass for IIT Dharwad students.",
    nameJp: "学内参加者",
    price: "TBA",
    features: [
      "All event access",
      "Competition entries",
      "Priority event seating",
      "Participation certificate",
    ],
    highlight: false,
  },
];

/* ------------------------------------------------------------------ */
/* Small reusable decorative pieces                                   */
/* ------------------------------------------------------------------ */

function CornerBrackets({ highlight }) {
  const base =
    "pointer-events-none absolute h-4 w-4 border-[#00E5FF] transition-all duration-500 ease-out";
  const opacity = highlight
    ? "opacity-70 group-hover:opacity-100 group-hover:scale-110"
    : "opacity-25 group-hover:opacity-100 group-hover:scale-110";
  return (
    <>
      <span
        aria-hidden
        className={`${base} ${opacity} left-3 top-3 border-l-2 border-t-2 rounded-tl-md`}
      />
      <span
        aria-hidden
        className={`${base} ${opacity} right-3 top-3 border-r-2 border-t-2 rounded-tr-md`}
      />
      <span
        aria-hidden
        className={`${base} ${opacity} bottom-3 left-3 border-b-2 border-l-2 rounded-bl-md`}
      />
      <span
        aria-hidden
        className={`${base} ${opacity} bottom-3 right-3 border-b-2 border-r-2 rounded-br-md`}
      />
    </>
  );
}

function WaveDivider() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 8"
      preserveAspectRatio="none"
      className="h-2 w-full text-[#00E5FF]/30 transition-colors duration-300 group-hover:text-[#00E5FF]/70"
    >
      <defs>
        <pattern id="wave" width="12" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 8 Q6 -2 12 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="120" height="8" fill="url(#wave)" />
    </svg>
  );
}

function OrnamentLine({ className = "" }) {
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#00E5FF]/70 sm:w-16" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#00E5FF]/80 shadow-[0_0_8px_rgba(0,229,255,0.7)]" />
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#00E5FF]/70 sm:w-16" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ticket card                                                        */
/* ------------------------------------------------------------------ */

function TicketCard({
  name,
  description,
  nameJp,
  price,
  features,
  highlight,
  onRegister,
  reduceMotion,
}) {
  const canRegister = typeof onRegister === "function";

  const hoverAnimation = reduceMotion
    ? undefined
    : {
        y: -10,
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      };

  return (
    <motion.article
      whileHover={hoverAnimation}
      className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border transition-all duration-500 backdrop-blur-md sm:backdrop-blur-xl ${
        highlight
          ? "border-[#00E5FF]/40 bg-gradient-to-b from-[#0A1C2B]/85 via-[#071522]/85 to-[#050E18]/90 hover:border-[#00E5FF] hover:shadow-[0_0_35px_rgba(0,229,255,0.35)]"
          : "border-[#00E5FF]/15 bg-gradient-to-b from-[#071522]/80 via-[#050E18]/85 to-[#030810]/90 hover:border-[#00E5FF]/60 hover:shadow-[0_0_30px_rgba(0,229,255,0.2)]"
      }`}
    >
      {/* Inner highlight + top edge accent line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/[0.04]"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent transition-opacity duration-500 ${
          highlight ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Top Ambient Light Glow */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full blur-3xl transition-all duration-500 ${
          highlight
            ? "bg-[#00E5FF]/20 opacity-100 group-hover:bg-[#00E5FF]/35"
            : "bg-[#00E5FF]/10 opacity-0 group-hover:opacity-100 group-hover:bg-[#00E5FF]/25"
        }`}
      />

      <CornerBrackets highlight={highlight} />

      {/* Header */}
      <header className="relative z-10 flex flex-wrap items-start justify-between gap-x-3 gap-y-2 px-7 pb-2 pt-9 sm:px-8">
        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.3em] text-[#F2F7FA]/60 transition-colors duration-300 group-hover:text-[#F2F7FA]"
            style={FONT_DISPLAY}
          >
            HARSHTAL
          </p>
          <p
            className="mt-0.5 text-[10px] tracking-[0.25em] text-[#00E5FF]/60 transition-colors duration-300 group-hover:text-[#00E5FF]"
            style={FONT_JP}
          >
            ハルシュタール
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span
            className="text-[10px] font-semibold tracking-widest text-[#00B8D4] transition-colors duration-300 group-hover:text-[#00E5FF]"
            style={FONT_DISPLAY}
          >
            2026
          </span>
          {highlight && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/40 bg-[#030810]/70 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.15)] transition-all duration-300 group-hover:border-[#00E5FF] group-hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]"
              style={FONT_JP}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_6px_#00E5FF] ${
                  reduceMotion ? "" : "animate-pulse"
                }`}
              />
              RECOMMENDED
            </span>
          )}
        </div>
      </header>

      {/* Title block */}
      <div className="relative z-10 px-7 pt-5 sm:px-8">
        <p
          className="mb-1.5 text-[11px] tracking-[0.2em] text-[#00E5FF]/70 transition-colors duration-300 group-hover:text-[#00E5FF]"
          style={FONT_JP}
        >
          {nameJp}
        </p>
        <h3
          className="text-3xl font-extrabold tracking-wide text-[#F2F7FA] transition-colors duration-300 group-hover:text-[#00E5FF]"
          style={FONT_DISPLAY}
        >
          {name}
        </h3>
        <p
          className="mt-3 text-[13px] font-light leading-relaxed text-[#A9BBC8] transition-colors duration-300 group-hover:text-[#F2F7FA]/90"
          style={FONT_JP}
        >
          {description}
        </p>
      </div>

      {/* Price */}
      <div className="relative z-10 px-7 pt-6 sm:px-8">
        <WaveDivider />
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <span
            className="text-[11px] font-semibold tracking-[0.2em] text-[#A9BBC8]/80 transition-colors duration-300 group-hover:text-[#F2F7FA]"
            style={FONT_JP}
          >
            Pass price
          </span>
          <span
            className="text-[2.5rem] font-extrabold leading-none tracking-tight text-[#F2F7FA] transition-all duration-300 group-hover:scale-105 group-hover:text-[#00E5FF] group-hover:drop-shadow-[0_0_12px_rgba(0,229,255,0.6)]"
            style={FONT_DISPLAY}
          >
            {price}
          </span>
        </div>
      </div>

      {/* Privileges + button */}
      <div className="relative z-10 flex flex-1 flex-col px-7 pb-8 pt-5 sm:px-8">
        <div className="h-px bg-[#00E5FF]/10 transition-colors duration-300 group-hover:bg-[#00E5FF]/30" />
        <h4
          className="mb-3 mt-5 text-[11px] font-bold tracking-[0.2em] text-[#A9BBC8]/80 transition-colors duration-300 group-hover:text-[#F2F7FA]"
          style={FONT_JP}
        >
          Privileges
        </h4>
        <ul className="mb-8 space-y-3">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-3 text-[13px] font-light text-[#F2F7FA]/85 transition-colors duration-300 group-hover:text-[#F2F7FA]"
              style={FONT_JP}
            >
              <span
                aria-hidden
                className="mt-[3px] shrink-0 select-none text-xs text-[#00E5FF] transition-transform duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_#00E5FF]"
              >
                ✦
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <motion.button
          type="button"
          onClick={canRegister ? onRegister : undefined}
          disabled={!canRegister}
          aria-disabled={!canRegister}
          whileTap={canRegister && !reduceMotion ? { scale: 0.985 } : undefined}
          className={`group/btn mt-auto inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030810] ${
            canRegister
              ? highlight
                ? "cursor-pointer border-[#00E5FF]/70 bg-[#00E5FF]/15 text-[#F2F7FA] hover:bg-[#00E5FF]/25 hover:shadow-[0_0_24px_rgba(0,229,255,0.3)] active:bg-[#00E5FF]/30"
                : "cursor-pointer border-[#00E5FF]/30 bg-white/[0.03] text-[#F2F7FA] hover:border-[#00E5FF]/70 hover:bg-[#00E5FF]/10 hover:shadow-[0_0_20px_rgba(0,229,255,0.18)] active:bg-[#00E5FF]/20"
              : "border-[#00E5FF]/20 bg-white/[0.02] text-[#A9BBC8]/70 group-hover:border-[#00E5FF]/50 group-hover:bg-[#00E5FF]/10 group-hover:text-[#F2F7FA]"
          }`}
          style={FONT_JP}
        >
          {canRegister ? "Register Pass" : "Registration opens soon"}
          {canRegister && (
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover/btn:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0"
            >
              →
            </span>
          )}
        </motion.button>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

function useTrailEnabled(reduceMotion) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches && !reduceMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduceMotion]);
  return enabled;
}

export function TicketsPage() {
  const reduceMotion = useReducedMotion();
  const trailEnabled = useTrailEnabled(reduceMotion);

  const enter = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: "easeOut" },
        };

  return (
    <div className="relative isolate min-h-screen overflow-x-clip [clip-path:inset(0)] bg-[#030810] text-[#F2F7FA]">
      {/* ---------- Environmental background ---------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[900px] md:fixed md:inset-0 md:h-auto"
      >
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-[position:62%_0%] md:bg-[position:50%_15%]"
          style={{ backgroundImage: `url('${BG_URL}')` }}
        />
        <div className="absolute inset-0 bg-[#030810]/35 md:bg-[#030810]/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_22%,rgba(0,229,255,0.14),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030810]/50 via-[#030810]/35 to-[#030810] md:via-[#030810]/45 md:to-[#030810]/90" />
      </div>

      {trailEnabled && (
        <ImageTrail
          items={[...TRAIL_ITEMS, ...TRAIL_ITEMS]}
          variant={5}
          size={15}
        />
      )}

      {/* ---------- Hero ---------- */}
      <section className="relative z-10 mx-auto max-w-3xl px-6 pb-14 pt-32 text-center sm:pt-40">
        <motion.p
          {...enter(0)}
          className="mb-4 text-[11px] font-semibold tracking-[0.4em] text-[#00E5FF]/80"
          style={FONT_JP}
        >
          チケット | PASSES
        </motion.p>
        <OrnamentLine className="mb-6" />
        <motion.h1
          {...enter(0.12)}
          className="mb-6 font-semibold uppercase leading-[1.05] tracking-[0.06em] text-[#F2F7FA] [text-shadow:0_2px_30px_rgba(3,8,16,0.85)]"
          style={{ ...FONT_SERIF, fontSize: "clamp(2.5rem, 7vw, 5rem)" }}
        >
          Entry Passes
        </motion.h1>
        <motion.p
          {...enter(0.24)}
          className="mx-auto max-w-xl text-base font-light leading-relaxed text-[#A9BBC8] [text-shadow:0_1px_16px_rgba(3,8,16,0.9)]"
          style={FONT_JP}
        >
          Secure your access to HarshTAL 2026. Choose your pass tier to
          experience the vibrant blend of modern design and cultural
          performance.
        </motion.p>
      </section>

      {/* ---------- Cards ---------- */}
      <section className="relative z-10 px-5 pb-24 pt-6 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto grid max-w-md grid-cols-1 items-stretch gap-6 lg:max-w-none lg:grid-cols-3 lg:gap-8">
            {PASSES.map((tier) => (
              <TicketCard
                key={tier.name}
                {...tier}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {/* Disclaimer */}
          <footer className="mx-auto mt-16 max-w-xl text-center">
            <OrnamentLine className="mb-6" />
            <p
              className="text-xs leading-relaxed tracking-wide text-[#A9BBC8]/80"
              style={FONT_JP}
            >
              * Passes are non-transferable and require a valid student ID card
              (where applicable) at the entry check-point. Refund policies and
              details will be shared upon official price announcements.
            </p>
          </footer>
        </div>
      </section>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-64 bg-gradient-to-t from-[#030810] to-transparent"
      />
    </div>
  );
}
