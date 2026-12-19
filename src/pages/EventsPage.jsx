import { useState, useEffect, useMemo, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Music,
  Sparkles,
  Clapperboard,
  Camera,
  PenTool,
  BookOpen,
  Star,
  Calendar,
} from "lucide-react";
import { clubsData } from "../data/eventsData";
import ImageTrail from "../components/ImageTrail";
import EventImage from "../components/EventImage";

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */
/* navy #080B16 · surface #0D1224 · ink #070A12 · ivory #F5E9CF
   gold #D8B477 / muted #A98B59 · sakura #D58BA6 · vermilion #E74747 · blue-grey #9AA8BD */

const HERO_BG =
  "https://res.cloudinary.com/fnwlsbqw/image/upload/v1792402365/Starlit_Sakura_Castle_by_the_Torii_Gate.png";

const TRAIL_ITEMS = [
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_1_afhgla.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758824/Sakura_2_zvr61f.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758825/Sakura_3_aanapp.svg",
  "https://res.cloudinary.com/db69ffwwa/image/upload/v1780758826/Sakura_4_il7dmw.svg",
];

const FONT_JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const FONT_SERIF = { fontFamily: "'Cormorant Garamond', serif" };

// Faint seigaiha (wave) pattern, used behind the category bar and on image-less cards
const WAVES =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='20' viewBox='0 0 40 20'><path d='M0 20a20 20 0 0 1 40 0M10 20a10 10 0 0 1 20 0' fill='none' stroke='%23D8B477' stroke-opacity='.35'/></svg>\")";

// Category tints for cards without a usable photo (cycled by club index)
const TINTS = [
  "from-[#3A1D6E] via-[#1A1240] to-[#0D1224]",
  "from-[#6B1D2A] via-[#2A1020] to-[#0D1224]",
  "from-[#5A1A1F] via-[#241018] to-[#0D1224]",
  "from-[#4A2340] via-[#1D1430] to-[#0D1224]",
  "from-[#1A3560] via-[#142046] to-[#0D1224]",
  "from-[#6A4418] via-[#2A1C16] to-[#0D1224]",
];

/* ------------------------------------------------------------------ */
/* Helpers (all defensive: dataset fields may be missing or TBD)       */
/* ------------------------------------------------------------------ */

const shortName = (club) =>
  (club.name || club.id || "").replace(/\s*Club$/i, "");

function iconFor(club) {
  const key = `${club.id} ${club.name}`.toLowerCase();
  if (key.includes("music")) return Music;
  if (key.includes("dance")) return Sparkles;
  if (key.includes("drama") || key.includes("theat")) return Clapperboard;
  if (key.includes("photo")) return Camera;
  if (key.includes("design") || key.includes("art")) return PenTool;
  if (key.includes("liter")) return BookOpen;
  return Star;
}

const hasUsableImage = (event) =>
  Boolean(event.image && !event.image.includes("_club"));
const dateLabel = (event) => (event.time || "").split(",")[0].trim() || "TBA";
const prizeLabel = (event) =>
  (event.prize || "").replace("Prizes worth ", "").trim() || "TBA";

// Sakura trail suits a fine pointer only, and not when motion is reduced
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
/* Decorative corner flourishes                                        */
/* ------------------------------------------------------------------ */

function Corners() {
  const base =
    "pointer-events-none absolute h-3 w-3 border-[#D8B477] opacity-60 transition-all duration-500 group-hover:h-4 group-hover:w-4 group-hover:opacity-100 motion-reduce:transition-none";
  return (
    <>
      <span aria-hidden className={`${base} left-1 top-1 border-l border-t`} />
      <span aria-hidden className={`${base} right-1 top-1 border-r border-t`} />
      <span
        aria-hidden
        className={`${base} bottom-1 left-1 border-b border-l`}
      />
      <span
        aria-hidden
        className={`${base} bottom-1 right-1 border-b border-r`}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Event card                                                          */
/* ------------------------------------------------------------------ */

function EventCard({ event, club, clubIndex, onSelect, reduceMotion }) {
  const Icon = iconFor(club);
  const photo = hasUsableImage(event);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(event.id)}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="group relative isolate block min-h-[240px] w-full overflow-hidden rounded-md border border-[#A98B59]/45 bg-[#0D1224] text-left shadow-[0_12px_30px_rgba(4,6,14,0.5)] transition-[border-color,box-shadow] duration-500 hover:border-[#D8B477] hover:shadow-[0_0_0_1px_rgba(216,180,119,0.25),0_18px_44px_rgba(216,140,70,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16] motion-reduce:transition-none"
    >
      {/* fallback art (always present, sits under the photo) */}
      <span
        aria-hidden
        className={`absolute inset-0 -z-20 bg-gradient-to-br ${TINTS[clubIndex % TINTS.length]}`}
      />
      <span
        aria-hidden
        className="absolute inset-0 -z-20 opacity-25"
        style={{ backgroundImage: WAVES, backgroundSize: "40px 20px" }}
      />

      {/* photo */}
      {photo && (
        <EventImage
          src={event.image}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      )}

      {/* readability: strong on the left where text sits, lighter on the right */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080B16]/95 via-[#080B16]/70 to-[#080B16]/15 sm:via-[#080B16]/55"
      />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080B16]/80 via-transparent to-transparent"
      />

      {/* hover light sweep */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5E9CF]/10 to-transparent opacity-0 transition-all duration-1000 group-hover:translate-x-[420%] group-hover:opacity-100 motion-reduce:hidden"
      />

      {/* inner fine line (double border) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-1.5 rounded-[3px] border border-[#D8B477]/15"
      />
      <Corners />

      <span className="relative flex h-full min-h-[240px] flex-col justify-between p-5 sm:p-6">
        <span className="block max-w-[72%] sm:max-w-[66%]">
          <span className="mb-3 flex items-center gap-2 text-[#D8B477]">
            <Icon size={16} aria-hidden strokeWidth={1.75} />
            <span
              className="text-[11px] font-medium uppercase tracking-[0.22em]"
              style={FONT_JP}
            >
              {shortName(club)}
            </span>
          </span>

          <span
            className="block break-words text-[1.7rem] font-semibold uppercase leading-[1.05] tracking-wide text-[#F5E9CF] transition-[filter] duration-300 group-hover:brightness-110"
            style={FONT_SERIF}
          >
            {event.title}
          </span>

          {event.tagline && (
            <span
              className="mt-3 line-clamp-2 block text-[13px] font-light leading-relaxed text-[#9AA8BD]"
              style={FONT_JP}
            >
              {event.tagline}
            </span>
          )}
        </span>

        <span
          className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D8B477]"
          style={FONT_JP}
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} aria-hidden strokeWidth={1.75} />
            {dateLabel(event)}
          </span>
          <span aria-hidden className="h-3 w-px bg-[#D8B477]/40" />
          <span>{prizeLabel(event)}</span>
        </span>
      </span>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/* Category bar                                                        */
/* ------------------------------------------------------------------ */

function CategoryBar({ items, active, onChange, reduceMotion }) {
  return (
    <nav
      aria-label="Event categories"
      className="relative border-y border-[#D8B477]/20 bg-[#0D1224]/95"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: WAVES, backgroundSize: "40px 20px" }}
      />
      <div className="relative mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-6 py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center">
        {items.map((item, i) => {
          const selected = active === item.id;
          return (
            <div key={item.id} className="flex shrink-0 items-center gap-2">
              {i > 0 && (
                <span
                  aria-hidden
                  className="h-1 w-1 rotate-45 bg-[#D8B477]/45"
                />
              )}
              <button
                type="button"
                onClick={() => onChange(item.id)}
                aria-pressed={selected}
                style={FONT_JP}
                className={`relative min-h-[44px] rounded-full px-5 text-[12px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B477] motion-reduce:transition-none ${
                  selected
                    ? "text-[#F5E9CF]"
                    : "text-[#9AA8BD] hover:text-[#D8B477]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="events-category-pill"
                    aria-hidden
                    transition={{
                      duration: reduceMotion ? 0 : 0.35,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0 rounded-full border border-[#D8B477] bg-[#D8B477]/10 shadow-[0_0_16px_rgba(216,180,119,0.2)]"
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            </div>
          );
        })}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function EventsPage({ selectedClub, onSelectEvent }) {
  const reduceMotion = useReducedMotion();
  const trailEnabled = useTrailEnabled(reduceMotion);
  const gridRef = useRef(null);

  const validClub = (id) => Boolean(id) && clubsData.some((c) => c.id === id);
  const [active, setActive] = useState(() =>
    validClub(selectedClub) ? selectedClub : "all",
  );

  // Deep link: when another page hands us a club, filter to it and scroll to the grid
  useEffect(() => {
    if (!validClub(selectedClub)) return;
    setActive(selectedClub);
    const timer = setTimeout(() => {
      gridRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedClub]);

  const categories = useMemo(
    () => [
      { id: "all", label: "All" },
      ...clubsData.map((c) => ({ id: c.id, label: shortName(c) })),
    ],
    [],
  );

  const cards = useMemo(
    () =>
      clubsData.flatMap((club, clubIndex) =>
        active === "all" || club.id === active
          ? (club.events || []).map((event) => ({ event, club, clubIndex }))
          : [],
      ),
    [active],
  );

  const enter = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: "easeOut" },
        };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#080B16] text-[#F5E9CF]">
      {trailEnabled && (
        <ImageTrail
          items={[...TRAIL_ITEMS, ...TRAIL_ITEMS]}
          variant={5}
          size={15}
        />
      )}

      {/* ---------- Hero ---------- */}
      <section className="relative z-10 min-h-[420px] md:min-h-[450px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-no-repeat bg-[position:78%_30%] md:bg-[position:70%_28%]"
            style={{ backgroundImage: `url('${HERO_BG}')` }}
          />
          {/* warm lantern tone */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_70%,rgba(232,140,70,0.18),transparent_70%)]" />
          {/* left-to-right legibility for the heading */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080B16]/90 via-[#080B16]/50 to-[#080B16]/5 md:via-[#080B16]/35" />
          {/* top veil for the navbar, bottom fade into the page */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#080B16]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080B16] to-transparent" />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col px-6 pb-14 pt-32 md:pt-36">
          <motion.p
            {...enter(0)}
            className="mb-4 flex items-center gap-3 text-[11px] font-medium tracking-[0.35em] text-[#D8B477]"
            style={FONT_JP}
          >
            <span aria-hidden className="h-px w-6 bg-[#D8B477]/60" />
            文化の祭典
            <span aria-hidden className="h-px w-6 bg-[#D8B477]/60" />
          </motion.p>

          <motion.h1
            {...enter(0.12)}
            className="font-semibold uppercase leading-[0.95] tracking-[0.04em] text-[#F5E9CF] [text-shadow:0_2px_28px_rgba(8,11,22,0.8)]"
            style={{ ...FONT_SERIF, fontSize: "clamp(2.75rem, 8vw, 5.5rem)" }}
          >
            Cultural
            <br />
            Events
          </motion.h1>

          <motion.span
            {...enter(0.2)}
            aria-hidden
            className="mt-5 block h-[3px] w-14 bg-[#E74747]"
          />

          <motion.p
            {...enter(0.28)}
            className="mt-5 max-w-md text-[15px] font-light leading-relaxed text-[#F5E9CF]/80 [text-shadow:0_1px_14px_rgba(8,11,22,0.9)]"
            style={FONT_JP}
          >
            From rhythm to rhetoric, stage to screen — experience the best of
            HarshTAL’s cultural spirit.
          </motion.p>

          {/* decorative vertical phrase ("creating together") and seal ("bond") */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-16 right-6 hidden flex-col items-center gap-3 lg:flex xl:right-10"
          >
            <span
              className="text-xl tracking-[0.3em] text-[#F5E9CF]/80 [text-orientation:upright] [writing-mode:vertical-rl]"
              style={FONT_JP}
            >
              共に創る
            </span>
            <span
              className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#E74747] text-sm text-[#F5E9CF]"
              style={FONT_JP}
            >
              絆
            </span>
          </div>
        </div>
      </section>

      {/* ---------- Category bar ---------- */}
      <div className="relative z-10">
        <CategoryBar
          items={categories}
          active={active}
          onChange={setActive}
          reduceMotion={reduceMotion}
        />
      </div>

      {/* ---------- Event grid ---------- */}
      <main
        ref={gridRef}
        className="relative z-10 scroll-mt-24 px-5 pb-28 pt-12 sm:px-6"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 40% 30% at 0% 20%, rgba(213,139,166,0.08), transparent 70%), radial-gradient(ellipse 40% 30% at 100% 70%, rgba(213,139,166,0.07), transparent 70%)",
        }}
      >
        <div className="mx-auto max-w-[1360px]">
          {cards.length === 0 ? (
            <p
              className="py-20 text-center text-sm text-[#9AA8BD]"
              style={FONT_JP}
            >
              No events to show in this category yet.
            </p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {cards.map(({ event, club, clubIndex }) => (
                <li key={`${club.id}-${event.id}`} className="flex">
                  <EventCard
                    event={event}
                    club={club}
                    clubIndex={clubIndex}
                    onSelect={onSelectEvent}
                    reduceMotion={reduceMotion}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
