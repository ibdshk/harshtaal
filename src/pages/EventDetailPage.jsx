import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getEventById } from "../data/eventsData";
import EventImage from "../components/EventImage";

/* navy #080B16 · surface #0D1224 · ink #070A12 · ivory #F5E9CF
   gold #D8B477 / muted #A98B59 · vermilion #E74747 · blue-grey #9AA8BD */

const FALLBACK_BG =
  "https://res.cloudinary.com/fnwlsbqw/image/upload/v1792402365/Starlit_Sakura_Castle_by_the_Torii_Gate.png";

const FONT_JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const FONT_SERIF = { fontFamily: "'Cormorant Garamond', serif" };

const hasUsableImage = (event) =>
  Boolean(event.image && !event.image.includes("_club"));

function Diamond({ className = "" }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-1.5 w-1.5 rotate-45 bg-[#D8B477] ${className}`}
    />
  );
}

function EmptyState({ title, onBack }) {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#080B16] px-6 text-center">
      <h2
        className="mb-6 text-3xl font-semibold uppercase tracking-wide text-[#F5E9CF]"
        style={FONT_SERIF}
      >
        {title}
      </h2>
      <button
        type="button"
        onClick={onBack}
        style={FONT_JP}
        className="min-h-[44px] rounded-full border border-[#D8B477]/60 bg-[#0D1224] px-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5E9CF] transition-colors duration-300 hover:border-[#D8B477] hover:bg-[#D8B477]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B477]"
      >
        Go to Events
      </button>
    </div>
  );
}

export function EventDetailPage({ eventId, onBack, onNavigateToTickets }) {
  const reduceMotion = useReducedMotion();

  if (!eventId) return <EmptyState title="No Event Selected" onBack={onBack} />;

  const event = getEventById(eventId);
  if (!event) return <EmptyState title="Event Not Found" onBack={onBack} />;

  const rules = Array.isArray(event.rules) ? event.rules : [];

  const enter = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: "easeOut" },
        };

  const meta = [
    { label: "Date & Time", value: event.time },
    { label: "Venue", value: event.venue },
    { label: "Prize Pool", value: event.prize, accent: true },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#080B16] text-[#F5E9CF]">
      {/* ---------- Cinematic backdrop ---------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px] overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-[position:75%_30%]"
          style={{ backgroundImage: `url('${FALLBACK_BG}')` }}
        />
        {hasUsableImage(event) && (
          <EventImage
            src={event.image}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-[#080B16]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B16]/90 via-[#080B16]/45 to-[#080B16]/10" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#080B16]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#080B16] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-28 pt-32 md:pt-36">
        {/* ---------- Back ---------- */}
        <motion.button
          type="button"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onBack}
          style={FONT_JP}
          className="group mb-10 inline-flex min-h-[44px] items-center gap-2 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[#F5E9CF]/80 transition-colors duration-300 hover:text-[#D8B477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16]"
        >
          <ArrowLeft
            size={16}
            aria-hidden
            className="transition-transform duration-300 group-hover:-translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          />
          Back to Events
        </motion.button>

        {/* ---------- Title ---------- */}
        <motion.header {...enter(0.05)} className="mb-12 max-w-3xl">
          <p
            className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-[#D8B477]"
            style={FONT_JP}
          >
            <span aria-hidden className="h-px w-6 bg-[#D8B477]/60" />
            詳細 | Event Details
          </p>
          <h1
            className="break-words font-semibold uppercase leading-[1] tracking-[0.03em] text-[#F5E9CF] [text-shadow:0_2px_28px_rgba(8,11,22,0.8)]"
            style={{ ...FONT_SERIF, fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}
          >
            {event.title}
          </h1>
          <span aria-hidden className="mt-5 block h-[3px] w-14 bg-[#E74747]" />
          {event.tagline && (
            <p
              className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#F5E9CF]/80 [text-shadow:0_1px_14px_rgba(8,11,22,0.9)]"
              style={FONT_JP}
            >
              {event.tagline}
            </p>
          )}
        </motion.header>

        {/* ---------- Metadata panel ---------- */}
        <motion.section
          {...enter(0.15)}
          aria-label="Event details"
          className="relative mb-12 grid gap-6 rounded-md border border-[#A98B59]/45 bg-[#0D1224]/85 p-7 shadow-[0_16px_40px_rgba(4,6,14,0.5)] sm:grid-cols-3 sm:gap-0 sm:p-8 sm:backdrop-blur-md"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-1.5 rounded-[3px] border border-[#D8B477]/15"
          />
          {meta.map((m, i) => (
            <div
              key={m.label}
              className={`relative min-w-0 sm:px-6 ${i > 0 ? "sm:border-l sm:border-[#D8B477]/20" : "sm:pl-0"}`}
            >
              <dl>
                <dt
                  className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9AA8BD]"
                  style={FONT_JP}
                >
                  <Diamond />
                  {m.label}
                </dt>
                <dd
                  className={`break-words text-xl font-semibold uppercase leading-snug tracking-wide md:text-2xl ${
                    m.accent ? "text-[#D8B477]" : "text-[#F5E9CF]"
                  }`}
                  style={FONT_SERIF}
                >
                  {m.value || "TBA"}
                </dd>
              </dl>
            </div>
          ))}
        </motion.section>

        {/* ---------- Rules + Participate ---------- */}
        <div className="grid items-start gap-10 md:grid-cols-3">
          <motion.section {...enter(0.25)} className="md:col-span-2">
            <h2
              className="mb-6 flex items-center gap-3 border-b border-[#D8B477]/20 pb-3 text-2xl font-semibold uppercase tracking-wide text-[#F5E9CF]"
              style={FONT_SERIF}
            >
              Rules &amp; Guidelines
            </h2>
            {rules.length === 0 ? (
              <p className="text-sm text-[#9AA8BD]" style={FONT_JP}>
                Rules will be announced soon.
              </p>
            ) : (
              <ul className="space-y-4">
                {rules.map((rule, index) => (
                  <li
                    key={index}
                    className="flex gap-4 text-[15px] font-light leading-relaxed text-[#F5E9CF]/85"
                    style={FONT_JP}
                  >
                    <Diamond className="mt-[9px] shrink-0" />
                    <span className="min-w-0 break-words">{rule}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.section>

          <motion.aside
            {...enter(0.35)}
            aria-labelledby="participate-heading"
            className="relative flex flex-col justify-between rounded-md border border-[#D8B477]/55 bg-gradient-to-b from-[#12192F]/95 to-[#0D1224]/95 p-7 shadow-[0_0_0_1px_rgba(216,180,119,0.12),0_16px_40px_rgba(4,6,14,0.5)] md:sticky md:top-28"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-1.5 rounded-[3px] border border-[#D8B477]/15"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#D8B477] to-transparent"
            />
            <div className="relative">
              <h2
                id="participate-heading"
                className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#F5E9CF]"
                style={FONT_SERIF}
              >
                Participate
              </h2>
              <p
                className="mb-7 text-[13px] font-light leading-relaxed text-[#9AA8BD]"
                style={FONT_JP}
              >
                To register and participate in Harshtal cultural competitions,
                you will need a valid registration pass.
              </p>
            </div>

            <button
              type="button"
              onClick={onNavigateToTickets}
              style={FONT_JP}
              className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#E2C28A] to-[#A98B59] px-6 text-xs font-bold uppercase tracking-[0.2em] text-[#070A12] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_22px_rgba(216,180,119,0.22)] transition-all duration-300 hover:brightness-110 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_30px_rgba(216,180,119,0.35)] active:translate-y-px active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E9CF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16] motion-reduce:transition-none"
            >
              Get Entry Pass
              <ArrowRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </button>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
