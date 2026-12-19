import { useState, useEffect, useRef, useId } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { Mail, Linkedin } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Configuration                                                      */
/* ------------------------------------------------------------------ */

// Replace this one constant to swap the page artwork.
const TEAMS_BG_URL =
  "https://res.cloudinary.com/fnwlsbqw/image/upload/v1797581246/Crimson_Moon_Over_the_Misty_Torii.png";

const SAKURA_SVGS = [
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_1_afhgla.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_2_zvr61f.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758825/Sakura_3_aanapp.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758826/Sakura_4_il7dmw.svg",
];

/*
  Palette (used as Tailwind arbitrary values below)
  midnight  #081329   atmosphere / panels
  indigo    #101F45   secondary panels
  cobalt    #315BCE   ornament + borders
  mist      #77BDEB   hover / roles
  sakura    #F49AAE   occasional highlight
  vermilion #E74748   small focal accents only
  ivory     #F5EBDD   primary text
  muted     #B8C5DA   secondary text
*/

// Static petal config — defined once, so the layer never re-renders.
const PETALS = [
  { left: "6%", size: 18, dur: 34, delay: -6, dx: "70px", op: 0.5, src: 0 },
  { left: "17%", size: 12, dur: 41, delay: -22, dx: "-50px", op: 0.35, src: 2 },
  { left: "33%", size: 15, dur: 37, delay: -14, dx: "60px", op: 0.4, src: 1 },
  { left: "52%", size: 11, dur: 45, delay: -30, dx: "-70px", op: 0.3, src: 3 },
  { left: "68%", size: 17, dur: 36, delay: -9, dx: "55px", op: 0.45, src: 0 },
  { left: "84%", size: 13, dur: 43, delay: -26, dx: "-60px", op: 0.35, src: 2 },
  { left: "94%", size: 16, dur: 39, delay: -3, dx: "-45px", op: 0.4, src: 1 },
];

const PAGE_CSS = `
@keyframes tp-drift {
  0%   { transform: translate3d(0,-12vh,0) rotate(0deg); }
  50%  { transform: translate3d(calc(var(--tp-dx) * .5),55vh,0) rotate(180deg); }
  100% { transform: translate3d(var(--tp-dx),112vh,0) rotate(360deg); }
}
.tp-petal { animation: tp-drift var(--tp-dur) linear var(--tp-delay) infinite; will-change: transform; }
`;

/* ------------------------------------------------------------------ */
/* Fallback portraits (themed)                                        */
/* ------------------------------------------------------------------ */
const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

const getInitialsSvgUrl = (name, bg = "#315BCE") => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="50" r="50" fill="${bg}" /><text x="50%" y="54%" fill="#F5EBDD" font-family="'Cormorant Garamond', serif" font-size="38" font-weight="bold" text-anchor="middle" dominant-baseline="middle" letter-spacing="1">${getInitials(name)}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const getBigInitialsSvgUrl = (name, bg = "#315BCE") => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500"><defs><radialGradient id="grad" cx="50%" cy="45%" r="75%"><stop offset="0%" stop-color="${bg}" stop-opacity="0.85" /><stop offset="100%" stop-color="#081329" stop-opacity="1" /></radialGradient></defs><rect width="100%" height="100%" fill="url(#grad)" /><circle cx="200" cy="210" r="76" fill="none" stroke="rgba(245,235,221,0.2)" stroke-width="2" /><text x="50%" y="43%" fill="#F5EBDD" font-family="'Cormorant Garamond', serif" font-size="76" font-weight="bold" text-anchor="middle" dominant-baseline="middle" letter-spacing="3">${getInitials(name)}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

/* Primary / secondary role lines. roleJp can be blank or a lone space in data. */
const getRoleLines = ({ club, roleJp, role }) => {
  const jp = roleJp?.trim();
  const primary = club ? `${club} Head` : jp || role;
  const secondary = role && (club || jp) ? role : null;
  return { primary, secondary };
};

/* ------------------------------------------------------------------ */
/* Decorative pieces (all aria-hidden)                                */
/* ------------------------------------------------------------------ */

/* Fret-style corner ornament. Rotate/flip with classes. */
function CornerOrnament({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="square"
      className={className}
    >
      <path d="M2 38V2h36" />
      <path d="M8 38V8h30" opacity="0.55" />
      <path d="M14 38V14h12v8h-6v7" opacity="0.8" />
      <circle cx="2" cy="2" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Thin rule with a vermilion diamond at the centre */
function DiamondRule({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#E74748]/70" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#E74748]" />
      <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#E74748]/70" />
    </div>
  );
}

/* Moon-inspired ring + vertical label + hanko seal with a thank-you note */
function HankoSeal() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const popId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target))
        setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={popId}
        aria-label="Hanko seal: a note of thanks"
        onClick={() => setOpen((v) => !v)}
        className="grid h-11 w-11 place-items-center rounded-[3px] bg-[#E74748] shadow-[0_6px_18px_rgba(231,71,72,0.28)] transition-transform duration-300 hover:-rotate-3 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EBDD]"
      >
        <span
          aria-hidden="true"
          className="grid h-9 w-9 place-items-center border border-[#F5EBDD]/50 text-xl leading-none text-[#F5EBDD]"
          style={{ fontFamily: "'Noto Serif JP', 'Noto Sans JP', serif" }}
        >
          華
        </span>
      </button>

      {open && (
        <div
          id={popId}
          role="status"
          className="absolute right-0 top-full z-30 mt-3 w-[min(14rem,80vw)] border border-[#315BCE]/60 bg-[#081329]/95 p-3 text-center shadow-[0_14px_30px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          <p
            className="text-xs tracking-[0.3em] text-[#E74748]"
            style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          >
            ありがとう
          </p>
          <p
            className="mt-1 text-[13px] leading-snug text-[#F5EBDD]"
            style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          >
            Thank you for stopping by. From all of us at HarshTal.
          </p>
        </div>
      )}
    </div>
  );
}

function HeroMoonMark() {
  return (
    <div className="flex items-start justify-center gap-3">
      <div className="relative grid h-32 w-32 sm:h-36 sm:w-36 place-items-center rounded-full border border-[#77BDEB]/55 shadow-[0_0_30px_-8px_rgba(119,189,235,0.45)]">
        <span
          aria-hidden="true"
          className="absolute inset-1.5 rounded-full border border-[#F5EBDD]/20"
        />
        <p
          className="px-5 text-center text-base sm:text-lg leading-snug text-[#F5EBDD]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Different minds, same vision.
        </p>
      </div>
      <div className="flex flex-col items-center gap-3">
        <span
          aria-hidden="true"
          className="text-sm tracking-[0.3em] text-[#E74748]"
          style={{
            writingMode: "vertical-rl",
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
        >
          共に創る
        </span>
        <HankoSeal />
      </div>
    </div>
  );
}

/* Fixed artwork + readability gradients + whisper-light vignette and grain */
function PageBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-[position:36%_top] md:bg-[position:center_top]"
        style={{ backgroundImage: `url('${TEAMS_BG_URL}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#081329]/25 via-[#081329]/40 to-[#081329]/80" />
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_50%_30%,transparent_45%,rgba(8,19,41,0.5)_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
    </div>
  );
}

/* A handful of slow petals; pure CSS animation, hidden for reduced motion */
function Petals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden motion-reduce:hidden"
    >
      {PETALS.map((p, i) => (
        <img
          key={i}
          src={SAKURA_SVGS[p.src]}
          alt=""
          loading="lazy"
          decoding="async"
          className="tp-petal absolute top-0"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.op,
            "--tp-dx": p.dx,
            "--tp-dur": `${p.dur}s`,
            "--tp-delay": `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared interaction pieces                                          */
/* ------------------------------------------------------------------ */

/* Gentle tilt + lift on mouse hover only; touch gets press feedback */
function TiltCard({ children, className = "" }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 22 });
  const sry = useSpring(ry, { stiffness: 180, damping: 22 });

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 4); // max ±2deg
    rx.set(-py * 4);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      whileHover={reduce ? undefined : { y: -6 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

const pillBase =
  "inline-flex items-center rounded-full border border-[#315BCE]/45 bg-[#101F45]/70 text-[#B8C5DA] transition-colors duration-300 hover:border-[#77BDEB] hover:text-[#F5EBDD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EBDD]";

/* Contact row — only renders links that actually exist in the data */
function MemberLinks({ name, email, linkedin, twitter, className = "" }) {
  if (!email && !linkedin && !twitter) return null;
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2 ${className}`}
    >
      {email && (
        <a
          href={`mailto:${email}`}
          aria-label={`Email ${name}`}
          className={`${pillBase} max-w-full min-h-[28px] gap-1.5 px-2.5 py-1 text-[11px] group-hover:text-[#F5EBDD]`}
        >
          <Mail size={12} aria-hidden="true" className="shrink-0" />
          <span className="truncate">{email}</span>
        </a>
      )}
      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`LinkedIn: ${name}`}
          className={`${pillBase} h-7 w-7 justify-center`}
        >
          <Linkedin size={13} aria-hidden="true" />
        </a>
      )}
      {twitter && (
        <a
          href={twitter}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`X: ${name}`}
          className={`${pillBase} h-7 w-7 justify-center`}
        >
          <svg
            aria-hidden="true"
            width="11"
            height="11"
            viewBox="0 0 24 22"
            fill="none"
          >
            <path
              d="M15.9455 22L10.396 14.0901L3.44886 22H0.509766L9.09209 12.2311L0.509766 0H8.05571L13.286 7.45502L19.8393 0H22.7784L14.5943 9.31648L23.4914 22H15.9455ZM19.2185 19.77H17.2398L4.71811 2.23H6.6971L11.7121 9.25316L12.5793 10.4719L19.2185 19.77Z"
              fill="currentColor"
            />
          </svg>
        </a>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portrait frame                                                     */
/* ------------------------------------------------------------------ */
function ArchitecturalMemberFrame({
  name,
  role,
  roleJp,
  club,
  avatarUrl,
  email,
  linkedin,
  twitter,
  focal = "50% 22%",
  isFeatured = false,
  index = 0,
}) {
  const reduce = useReducedMotion();
  const placeholderImage = getBigInitialsSvgUrl(name);
  const { primary, secondary } = getRoleLines({ club, roleJp, role });

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      className={`relative w-full mx-auto ${
        isFeatured
          ? "max-w-[320px] sm:max-w-[380px] lg:max-w-[400px] z-20"
          : "max-w-[280px] z-10"
      }`}
    >
      <TiltCard>
        <div
          className={`group relative border border-[#315BCE]/50 bg-gradient-to-b from-[#101F45] to-[#081329] p-1.5 transition-[border-color,box-shadow] duration-500 hover:border-[#77BDEB]/80 ${
            isFeatured
              ? "shadow-[0_22px_50px_rgba(0,0,0,0.55),0_0_44px_-14px_rgba(49,91,206,0.7)]"
              : "shadow-[0_16px_36px_rgba(0,0,0,0.5)] hover:shadow-[0_22px_44px_rgba(0,0,0,0.6)]"
          }`}
        >
          {/* inset hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] border border-[#F5EBDD]/10"
          />

          {/* corner ornaments — sit on the frame, outside the photo */}
          {[
            "-left-px -top-px",
            "-right-px -top-px scale-x-[-1]",
            "-bottom-px -left-px scale-y-[-1]",
            "-bottom-px -right-px scale-[-1]",
          ].map((pos) => (
            <CornerOrnament
              key={pos}
              className={`pointer-events-none absolute z-30 text-[#315BCE] transition-colors duration-500 group-hover:text-[#77BDEB] ${pos} ${
                isFeatured ? "h-9 w-9" : "h-7 w-7"
              }`}
            />
          ))}
          {/* selective vermilion accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -top-[3px] z-30 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#E74748]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -bottom-[3px] z-30 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#E74748]"
          />

          <div className="relative overflow-hidden bg-[#081329]">
            {/* portrait */}
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={avatarUrl || placeholderImage}
                alt={`${name}${role ? `, ${role}` : ""}`}
                loading={isFeatured ? "eager" : "lazy"}
                decoding="async"
                style={{ objectPosition: focal }}
                className="h-full w-full object-cover saturate-[0.9] transition-all duration-700 ease-out group-hover:scale-105 group-hover:saturate-100"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#081329] via-[#081329]/20 to-transparent" />
              {/* soft sheen on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/2 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[320%] group-hover:opacity-100 motion-reduce:hidden"
              />
            </div>

            {/* info panel */}
            <div className="relative z-20 border-t border-[#315BCE]/30 bg-[#081329] px-3 pb-3 pt-3 text-center sm:px-4 sm:pb-4">
              {isFeatured && (
                <span
                  className="mb-1 inline-block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E74748]"
                  style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
                >
                  統括 | Lead Organizer
                </span>
              )}

              <h3
                className={`font-bold uppercase tracking-wider text-[#F5EBDD] ${
                  isFeatured ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"
                }`}
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {name}
              </h3>

              {primary && (
                <p
                  className={`mt-1 font-medium uppercase tracking-[0.14em] text-[#77BDEB] ${
                    isFeatured ? "text-xs" : "text-[11px]"
                  }`}
                  style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
                >
                  {primary}
                </p>
              )}

              {secondary && (
                <p
                  className="mt-0.5 text-[11px] font-light text-[#B8C5DA]"
                  style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
                >
                  {secondary}
                </p>
              )}

              <DiamondRule className="my-2.5 scale-75" />

              <MemberLinks
                name={name}
                email={email}
                linkedin={linkedin}
                twitter={twitter}
              />
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Secondary team card (other teams)                                  */
/* ------------------------------------------------------------------ */
function TeamMemberCard({
  name,
  role,
  club,
  avatarUrl,
  linkedin,
  twitter,
  email,
}) {
  const placeholderImage = getInitialsSvgUrl(name);

  return (
    <div className="group relative flex w-full items-center gap-4 border border-[#315BCE]/40 bg-[#101F45]/80 p-3.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#77BDEB]/80 motion-reduce:hover:translate-y-0">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-[#315BCE]/50 bg-black p-0.5 transition-colors duration-300 group-hover:border-[#77BDEB]">
        <img
          src={avatarUrl || placeholderImage}
          alt={name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <h3
          className="truncate text-base font-bold uppercase tracking-wide text-[#F5EBDD]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {name}
        </h3>
        <p
          className="mt-0.5 truncate text-xs font-light text-[#B8C5DA]"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
        >
          {role}{" "}
          {club && <span className="font-normal text-[#77BDEB]">({club})</span>}
        </p>
        <MemberLinks
          name={name}
          email={email}
          linkedin={linkedin}
          twitter={twitter}
          className="mt-2 !justify-start"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section header — bracketed, with a rule that draws outward         */
/* ------------------------------------------------------------------ */
function SectionHeader({ title, titleJp }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative mx-auto mb-10 max-w-4xl px-6 pb-2 pt-7 text-center sm:px-12"
    >
      {/* top rule + side stubs */}
      <motion.span
        aria-hidden="true"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="absolute inset-x-0 top-0 h-px origin-center bg-gradient-to-r from-[#315BCE]/80 via-[#315BCE] to-[#315BCE]/80"
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-8 w-px bg-[#315BCE]/80"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-8 w-px bg-[#315BCE]/80"
      />
      <CornerOrnament className="absolute -left-px -top-px h-8 w-8 text-[#77BDEB]" />
      <CornerOrnament className="absolute -right-px -top-px h-8 w-8 scale-x-[-1] text-[#77BDEB]" />
      <span
        aria-hidden="true"
        className="absolute left-1/2 -top-[3px] h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#E74748]"
      />

      {titleJp && (
        <span
          className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E74748]"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
        >
          {titleJp}
        </span>
      )}
      <h2
        className="mt-1 text-3xl font-bold uppercase tracking-[0.08em] text-[#F5EBDD] sm:text-4xl [text-shadow:0_2px_20px_rgba(8,19,41,0.8)]"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {title}
      </h2>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */
export function TeamsPage() {
  const reduce = useReducedMotion();

  const teamSections = [
    {
      title: "Core Committee",
      titleJp: "実行委員会",
      members: [
        {
          name: "Mayank Mishra",
          role: "Overall Coordinator",
          roleJp: "",
          avatarInitials: "MM",
          avatarUrl: "/Mayank.jpeg",
          email: "is24bm002@iitdh.ac.in",
        },
        {
          name: "Ayush Raj",
          role: "Events Head",
          roleJp: " ",
          avatarInitials: "AR",
          avatarUrl: "/Ayush.jpeg",
          email: "is24bm003@iitdh.ac.in",
        },
        {
          name: "Harshit Konda",
          role: "Operations & Logistics Head",
          roleJp: " ",
          avatarInitials: "HK",
          avatarUrl: "/Harshit.jpeg",
          email: "mc24bt025@iitdh.ac.in",
        },
        {
          name: "Tushar Hegde",
          role: "Finance Head",
          roleJp: " ",
          avatarInitials: "TH",
          avatarUrl: "/Tushar.jpeg",
          email: "ep24bt002@iitdh.ac.in",
        },
      ],
    },
  ];

  const heroIn = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: "easeOut" },
  });

  return (
    <div className="relative min-h-screen overflow-x-clip [clip-path:inset(0)] bg-[#081329] text-[#F5EBDD]">
      <style>{PAGE_CSS}</style>
      <PageBackground />
      <Petals />

      {/* ============================ HERO ============================ */}
      <section className="relative z-10 px-6 pb-14 pt-32 sm:pt-40">
        <div className="relative mx-auto max-w-6xl text-center">
          <motion.p
            {...heroIn(0)}
            className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-[#77BDEB]"
            style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          >
            運営チーム | Organizers
          </motion.p>

          <motion.h1
            {...heroIn(0.15)}
            className="mb-5 font-semibold uppercase leading-[1.05] tracking-[0.06em] text-[#F5EBDD] [text-shadow:0_2px_28px_rgba(8,19,41,0.85)]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
            }}
          >
            The Organizers
          </motion.h1>

          <motion.p
            {...heroIn(0.3)}
            className="mx-auto max-w-xl text-[15px] font-light leading-relaxed text-[#DCE6F5] [text-shadow:0_1px_14px_rgba(8,19,41,0.9)] sm:text-base"
            style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          >
            Meet the creative minds, planners, and developers who work behind
            the scenes to bring Harshtal 2026 to life.
          </motion.p>

          <motion.div {...heroIn(0.5)}>
            <DiamondRule className="mt-8" />
            <div className="mt-8 flex justify-center xl:absolute xl:bottom-0 xl:right-0 xl:mt-0">
              <HeroMoonMark />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================== CORE / TEAMS ======================== */}
      <section className="relative z-10 px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {teamSections.map((section) => (
            <div key={section.title} className="mb-20">
              <SectionHeader title={section.title} titleJp={section.titleJp} />

              {section.title === "Core Committee" ? (
                <div className="relative w-full py-2 sm:py-6">
                  {/* single vertical axis through the centre, desktop only */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
                  >
                    <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#315BCE]/35 to-transparent" />
                  </div>

                  {/*
                    Lead organizer centred on top, the heads level beneath.
                    lg: 1 over 3. sm: featured on its own row, then 2 + 1 centred.
                    <sm: single column. DOM order = reading order.
                  */}
                  <div className="relative z-10 grid grid-cols-1 items-start justify-items-center gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
                    {section.members.map((member, i) => {
                      const isLead = i === 0;
                      const headCount = section.members.length - 1;
                      const isLastOdd =
                        !isLead && i === headCount && headCount % 2 === 1;
                      return (
                        <div
                          key={member.name}
                          className={`w-full ${
                            isLead
                              ? "sm:col-span-2 lg:col-span-3"
                              : isLastOdd
                                ? "sm:col-span-2 lg:col-span-1"
                                : ""
                          }`}
                        >
                          <ArchitecturalMemberFrame
                            {...member}
                            isFeatured={isLead}
                            index={i}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="grid w-full grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {section.members.map((member) => (
                    <TeamMemberCard key={member.name} {...member} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
