import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Masonry from "../components/Masonry";
import ImageTrail from "../components/ImageTrail";
import Gallery3DCarousel from "../components/gallery/Gallery3DCarousel";
import "../components/gallery/Gallery3DCarousel.css";

/* ------------------------------------------------------------------ */
/* Assets & tokens                                                     */
/* ------------------------------------------------------------------ */

const BG_URL =
  "https://res.cloudinary.com/fnwlsbqw/image/upload/v1792402365/Starlit_Sakura_Castle_by_the_Torii_Gate.png";

const TRAIL_ITEMS = [
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_1_afhgla.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_2_zvr61f.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758825/Sakura_3_aanapp.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758826/Sakura_4_il7dmw.svg",
];

// Palette: midnight #08091B · indigo #11132B · violet #292448 · twilight #50416F
// amber #E88A58 (accent only) · moon #DDE2FF · text #F5F3FF · muted #B7B5CC
const FONT_JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const FONT_SERIF = { fontFamily: "'Cormorant Garamond', serif" };

const galleryItems = [
  {
    id: "1",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979351/IMG-20260607-WA0049_r0l1w7.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979351/IMG-20260607-WA0049_r0l1w7.jpg",
    height: 600,
    title: "Fashion Walk",
  },
  {
    id: "2",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979350/IMG-20260607-WA0046_lh55nq.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979350/IMG-20260607-WA0046_lh55nq.jpg",
    height: 800,
    title: "Fashion Walk",
  },
  {
    id: "3",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979352/IMG-20260607-WA0104_tvhcfc.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979352/IMG-20260607-WA0104_tvhcfc.jpg",
    height: 700,
    title: "Udghosh",
  },
  {
    id: "4",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979352/IMG-20260607-WA0103_gpujbi.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979352/IMG-20260607-WA0103_gpujbi.jpg",
    height: 500,
    title: "Udghosh",
  },
  {
    id: "5",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979341/IMG-20260607-WA0075_bbvwsg.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979341/IMG-20260607-WA0075_bbvwsg.jpg",
    height: 900,
    title: "Stand Up Comedy",
  },
  {
    id: "6",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979340/IMG-20260607-WA0074_frdc3l.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979340/IMG-20260607-WA0074_frdc3l.jpg",
    height: 750,
    title: "Stand Up Comedy",
  },
  {
    id: "7",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979338/IMG-20260607-WA0073_prhv4n.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979338/IMG-20260607-WA0073_prhv4n.jpg",
    height: 600,
    title: "Stand Up Comedy",
  },
  {
    id: "8",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979339/IMG-20260607-WA0069_y9lnza.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979339/IMG-20260607-WA0069_y9lnza.jpg",
    height: 800,
    title: "Jamming Session",
  },
  {
    id: "9",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979347/IMG-20260608-WA0054_a3ujs2.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979347/IMG-20260608-WA0054_a3ujs2.jpg",
    height: 700,
    title: "Band Performance",
  },
  {
    id: "10",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979340/IMG-20260608-WA0050_v5dhrv.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979340/IMG-20260608-WA0050_v5dhrv.jpg",
    height: 550,
    title: "Rock Band",
  },
  {
    id: "11",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979339/IMG-20260608-WA0058_bv1hgo.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979339/IMG-20260608-WA0058_bv1hgo.jpg",
    height: 650,
    title: "Band Performance",
  },
  {
    id: "12",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979350/IMG-20260608-WA0046_modbsc.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979350/IMG-20260608-WA0046_modbsc.jpg",
    height: 850,
    title: "Dance",
  },
  {
    id: "13",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979347/IMG-20260608-WA0037_gvnccf.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979347/IMG-20260608-WA0037_gvnccf.jpg",
    height: 600,
    title: "Dance",
  },
  {
    id: "14",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979346/IMG-20260608-WA0039_fcfhco.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979346/IMG-20260608-WA0039_fcfhco.jpg",
    height: 700,
    title: "Dance",
  },
  {
    id: "15",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979342/IMG-20260608-WA0026_lcpnr2.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979342/IMG-20260608-WA0026_lcpnr2.jpg",
    height: 800,
    title: "Dance",
  },
  {
    id: "16",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979342/IMG-20260608-WA0028_zsl6x8.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979342/IMG-20260608-WA0028_zsl6x8.jpg",
    height: 500,
    title: "Dance",
  },
  {
    id: "17",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979335/IMG-20260607-WA0042_yssike.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979335/IMG-20260607-WA0042_yssike.jpg",
    height: 750,
    title: "Battle Of Bands",
  },
  {
    id: "18",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979334/IMG-20260607-WA0025_annynd.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979334/IMG-20260607-WA0025_annynd.jpg",
    height: 900,
    title: "Battle Of Bands",
  },
  {
    id: "19",
    img: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979334/IMG-20260607-WA0023_z3qfcn.jpg",
    url: "https://res.cloudinary.com/db69ffwwa/image/upload/v1780979334/IMG-20260607-WA0023_z3qfcn.jpg",
    height: 650,
    title: "Battle Of Bands",
  },
  {
    id: "20",
    img: "https://res.cloudinary.com/fnwlsbqw/image/upload/v1788278201/DSC03819.jpg",
    url: "https://res.cloudinary.com/fnwlsbqw/image/upload/v1788278201/DSC03819.jpg",
    height: 650,
    title: "Battle Of Bands",
  },
  {
    id: "21",
    img: "https://res.cloudinary.com/fnwlsbqw/image/upload/v1788278355/IMG_4924.jpg",
    url: "https://res.cloudinary.com/fnwlsbqw/image/upload/v1788278355/IMG_4924.jpg",
    height: 650,
    title: "Jamming",
  },
  {
    id: "22",
    img: "https://res.cloudinary.com/fnwlsbqw/image/upload/v1788278527/IMG_5282.jpg",
    url: "https://res.cloudinary.com/fnwlsbqw/image/upload/v1788278527/IMG_5282.jpg",
    height: 650,
    title: "Stand Up",
  },
];

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

// Thin line with a small diamond; the diamond carries the only amber accent
function OrnamentLine({ className = "" }) {
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#B7B5CC]/60 sm:w-24" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#E88A58]/90" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#B7B5CC]/60 sm:w-24" />
    </div>
  );
}

// Small wireframe cube for the 3D button
function CubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className="transition-transform duration-500 group-hover:rotate-[24deg]"
    >
      <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z" />
      <path d="M4 7.4 12 12l8-4.6M12 12v9.2" />
    </svg>
  );
}

// The sakura trail only suits a fine pointer, and not when motion is reduced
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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function GalleryPage() {
  const reduceMotion = useReducedMotion();
  const trailEnabled = useTrailEnabled(reduceMotion);
  // The page itself never unmounts while the 3D overlay is open, so the
  // masonry grid and scroll position are exactly as the user left them.
  const [show3D, setShow3D] = useState(false);

  const enter = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: "easeOut" },
        };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#08091B] pt-12 text-[#F5F3FF]">
      {/* ---------- Environmental background (spans the whole page) ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        {/* Castle sits left, torii right. Mobile favors the castle side. */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-[position:28%_top] md:bg-[position:50%_top]"
          style={{ backgroundImage: `url('${BG_URL}')` }}
        />
        {/* deep indigo veil: light enough to keep the castle and torii visible */}
        <div className="absolute inset-0 bg-[#11132B]/30" />
        {/* soft violet light behind the hero */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_50%_16%,rgba(80,65,111,0.35),transparent_70%)]" />
        {/* darken behind the hero text, then ease into the gallery and the page end */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08091B]/45 via-[#08091B]/25 via-35% to-[#08091B]/85" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#08091B] to-transparent" />
      </div>

      {trailEnabled && !show3D && (
        <ImageTrail
          items={[...TRAIL_ITEMS, ...TRAIL_ITEMS]}
          variant={5}
          size={15}
        />
      )}

      {/* ---------- Hero ---------- */}
      <header className="relative z-10 mx-auto max-w-3xl px-6 pb-10 pt-20 text-center sm:pt-24">
        <motion.p
          {...enter(0)}
          className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-[#DDE2FF]/80"
          style={FONT_JP}
        >
          ギャラリー | gallery
        </motion.p>
        <OrnamentLine className="mb-5" />
        <motion.h1
          {...enter(0.12)}
          className="mb-5 font-semibold uppercase leading-[1.05] tracking-[0.05em] text-[#F5F3FF] [text-shadow:0_2px_30px_rgba(8,9,27,0.9)]"
          style={{ ...FONT_SERIF, fontSize: "clamp(2.25rem, 7vw, 4.75rem)" }}
        >
          Festival Moments
        </motion.h1>
        <motion.p
          {...enter(0.24)}
          className="mx-auto max-w-xl text-[15px] font-light leading-relaxed text-[#B7B5CC] [text-shadow:0_1px_16px_rgba(8,9,27,0.95)]"
          style={FONT_JP}
        >
          Explore the moments that define the spirit of Harshtal. Hover over
          columns to pause scrolling, and click images to view them in full.
        </motion.p>

        {/* 3D gallery launcher */}
        <motion.div {...enter(0.36)} className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShow3D(true)}
            aria-haspopup="dialog"
            aria-label="Explore the gallery in 3D"
            className="group inline-flex items-center gap-3 rounded-full border border-[#DDE2FF]/30 bg-[#11132B]/55 px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.28em] text-[#DDE2FF] shadow-[0_10px_40px_rgba(8,9,27,0.6)] backdrop-blur-md transition duration-300 hover:border-[#A9B1FF]/70 hover:bg-[#292448]/60 hover:text-white hover:shadow-[0_0_36px_rgba(169,177,255,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9B1FF] active:scale-[0.97]"
            style={FONT_JP}
          >
            <CubeIcon />
            <span>Explore in 3D</span>
            <span
              aria-hidden
              className="h-1.5 w-1.5 rotate-45 bg-[#E88A58]/90"
            />
          </button>
        </motion.div>
      </header>

      {/* ---------- Gallery ---------- */}
      <main className="relative z-10 px-4 pb-24 pt-6 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#50416F]/40 bg-[#08091B]/50 p-2 shadow-[0_30px_80px_rgba(8,9,27,0.6)] backdrop-blur-sm sm:p-3">
          {/* fine amber-violet top edge */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#E88A58]/50 to-transparent"
          />
          {/* soft top/bottom edge fades so the scrolling columns blend in */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#08091B]/70 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#08091B]/80 to-transparent"
          />

          <div className="h-[75svh] min-h-[460px] md:h-[800px] lg:h-[850px]">
            <Masonry
              items={galleryItems}
              scaleOnHover={true}
              hoverScale={0.97}
              colorShiftOnHover={true}
            />
          </div>
        </div>

        <OrnamentLine className="mt-14" />
      </main>

      {/* ---------- 3D carousel overlay (portalled to <body>) ---------- */}
      <AnimatePresence>
        {show3D && (
          <Gallery3DCarousel
            key="gallery-3d"
            images={galleryItems}
            onClose={() => setShow3D(false)}
            title="Festival Moments"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
