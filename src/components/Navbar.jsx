import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import LottieRaw from "lottie-react";

const Lottie =
  typeof LottieRaw === "function" ? LottieRaw : LottieRaw?.default || LottieRaw;

/* Palette: midnight #080B16 · indigo #10162A · cool gray #A9B2C8 · white #F4F5FA
   periwinkle #9A9DFF (links/active) · warm #E8A06A (Tickets CTA only) */

const FONT_JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const FONT_DISPLAY = { fontFamily: "'Josefin Sans', sans-serif" };

const navLinks = [
  { label: "Home", href: "/", jp: "ホーム | Main" },
  { label: "Events", href: "/events", jp: "イベント | Events" },
  { label: "Sponsors", href: "/sponsors", jp: "協賛企業 | Partners" },
  { label: "Teams", href: "/teams", jp: "チーム | Organizing Team" },
  { label: "Gallery", href: "/gallery", jp: "ギャラリー | Gallery" },
];
const ticketsLink = { label: "Tickets", href: "/tickets", jp: "登録 | Register Pass" };
const allLinks = [...navLinks, ticketsLink];

/* ------------------------------------------------------------------ */
/* Active route                                                        */
/* The navbar uses plain anchors, so the browser location is the source */
/* of truth. If you move to React Router, replace usePathname() with    */
/* useLocation().pathname and nothing else needs to change.             */
/* ------------------------------------------------------------------ */

function usePathname() {
  const read = () =>
    typeof window === "undefined" ? "/" : window.location.pathname.replace(/\/+$/, "") || "/";
  const [path, setPath] = useState(read);
  useEffect(() => {
    const update = () => setPath(read());
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  return path;
}

const isActive = (href, path) =>
  href === "/" ? path === "/" : path === href || path.startsWith(href + "/");

/* ------------------------------------------------------------------ */
/* Logo pieces (original SVG paths, unchanged)                         */
/* ------------------------------------------------------------------ */

function TempleEmblem({ className = "" }) {
  return (
    <svg
      width="26"
      height="28"
      viewBox="0 0 484 511"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
    >
      <path
        d="M280.92 85.5001C271.79 76.7801 263.8 67.8901 256.86 59.3202C255.88 58.1202 254.61 57.4602 253.3 57.4602H230.7C229.39 57.4602 228.12 58.1202 227.15 59.3202C220.2 67.8901 212.21 76.7801 203.08 85.5001C184.18 103.56 166.17 115.42 151.74 123.24C180.91 124.68 211.06 125.47 242.13 125.47C273.12 125.47 303.18 124.68 332.26 123.24C317.84 115.42 299.83 103.56 280.92 85.5001Z"
        fill="currentColor"
      />
      <path
        d="M352.33 233.71C355.7 233.71 359 232.55 361.57 230.3C362.41 229.57 363.22 228.69 363.95 227.62C366.5 223.87 366.56 220 366.52 218.65C358.14 215.83 345.07 210.23 332.03 198.91C323.19 191.24 316.98 183.23 312.76 176.73C311.46 174.73 309.6 173.58 307.64 173.58H176.36C174.4 173.58 172.54 174.73 171.24 176.73C167.02 183.23 160.81 191.24 151.97 198.91C138.93 210.23 125.86 215.83 117.48 218.65C117.44 220 117.5 223.87 120.05 227.62C120.78 228.69 121.59 229.57 122.43 230.3C125 232.55 128.3 233.71 131.67 233.71C166.92 235.97 203.73 237.24 242 237.24C280.27 237.24 317.08 235.97 352.33 233.71Z"
        fill="currentColor"
      />
      <path
        d="M389.72 350.33C394.24 350.33 398.66 349.17 402.1 346.92C403.22 346.19 404.3 345.31 405.28 344.24C408.7 340.49 408.78 336.62 408.73 335.27C397.5 332.45 380.01 326.84 362.54 315.53C350.45 307.7 342.05 299.51 336.39 292.94C334.87 291.17 332.94 290.2 330.94 290.2H153.06C151.06 290.2 149.13 291.17 147.61 292.94C141.96 299.51 133.55 307.7 121.46 315.53C103.99 326.84 86.4999 332.45 75.2698 335.27C75.2198 336.62 75.2999 340.49 78.7198 344.24C79.6999 345.31 80.7798 346.19 81.8999 346.92C85.3398 349.17 89.7599 350.33 94.2798 350.33C141.47 352.58 190.76 353.86 242 353.86C293.24 353.86 342.53 352.58 389.72 350.33Z"
        fill="currentColor"
      />
      <path
        d="M345.63 438.59H315.56V397.53H345.63V438.59ZM302.32 438.59H272.26V397.53H302.32V438.59ZM210.08 438.59H180.01V397.53H210.08V438.59ZM166.77 438.59H136.71V397.53H166.77V438.59ZM128.58 358.54V473.43H223.32V397.53H260.68V473.43H355.42V358.54H128.58Z"
        fill="currentColor"
      />
      <path
        d="M323.6 277.3H303.74V250.18H323.6V277.3ZM275.82 277.32H255.96V250.2H275.82V277.32ZM228.04 277.33H208.18V250.22H228.04V277.33ZM180.26 277.35H160.4V250.23H180.26V277.35ZM151.74 241.51V286.02H332.26V241.51H151.74Z"
        fill="currentColor"
      />
      <path
        d="M300.44 162.49H281.61V136.77H300.44V162.49ZM268.15 162.49H249.32V136.77H268.15V162.49ZM235.86 162.49H217.03V136.77H235.86V162.49ZM203.57 162.49H184.74V136.77H203.57V162.49ZM176.24 129.64V169.62H308.94V129.64H176.24Z"
        fill="currentColor"
      />
      <path
        d="M251.11 45.6201H246.27C246.84 44.4801 247.18 43.1 247.18 41.6102C247.18 38.7 245.89 36.2 244.04 35.1101V2.79003C244.04 1.24999 243.13 -7.62939e-06 242 -7.62939e-06C240.87 -7.62939e-06 239.96 1.24999 239.96 2.79003V35.1101C238.11 36.2 236.82 38.7 236.82 41.6102C236.82 43.1 237.16 44.4801 237.74 45.6201H232.89C231.16 45.6201 229.75 47.54 229.75 49.9102C229.75 52.2801 231.16 54.19 232.89 54.19H251.11C252.84 54.19 254.25 52.2801 254.25 49.9102C254.25 47.54 252.84 45.6201 251.11 45.6201Z"
        fill="currentColor"
      />
      <path
        d="M484.01 510.85C479.57 483.66 372.92 461.91 242 461.91C111.08 461.91 4.42988 483.66 0 510.85C67.05 502.94 148.96 496.68 242.4 496.7C335.5 496.71 417.13 502.96 484.01 510.85Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Wordmark({ className = "" }) {
  return (
    <svg
      width="116"
      height="17"
      viewBox="0 0 529 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="HarshTAL"
      className={className}
    >
      <path d="M481.41 3.34399H495.33V60.56H528.546V74H481.41V3.34399Z" fill="currentColor" />
      <path d="M353.475 3.34399H401.091V16.784H383.907V74H369.987V16.784H353.475V3.34399Z" fill="currentColor" />
      <path d="M337.194 3.34399V74H323.274V45.296H291.69V74H277.77V3.34399H291.69V31.856H323.274V3.34399H337.194Z" fill="currentColor" />
      <path
        d="M256.649 20.432C253.961 18.96 251.209 17.744 248.393 16.784C245.641 15.824 243.049 15.344 240.617 15.344C237.609 15.344 235.241 15.952 233.513 17.168C231.785 18.384 230.921 20.208 230.921 22.64C230.921 24.304 231.561 25.808 232.841 27.152C234.185 28.432 235.881 29.584 237.929 30.608C240.041 31.632 242.217 32.56 244.457 33.392C246.505 34.16 248.521 35.088 250.505 36.176C252.553 37.2 254.377 38.512 255.977 40.112C257.577 41.648 258.857 43.6 259.817 45.968C260.777 48.272 261.257 51.12 261.257 54.512C261.257 58.096 260.329 61.424 258.473 64.496C256.617 67.568 253.897 70.064 250.313 71.984C246.729 73.84 242.313 74.768 237.065 74.768C234.377 74.768 231.625 74.512 228.809 74C226.057 73.424 223.337 72.592 220.649 71.504C217.961 70.352 215.369 68.912 212.873 67.184L219.017 56.336C220.681 57.552 222.473 58.64 224.393 59.6C226.377 60.496 228.361 61.2 230.345 61.712C232.329 62.224 234.153 62.48 235.817 62.48C237.481 62.48 239.145 62.256 240.809 61.808C242.537 61.296 243.945 60.464 245.033 59.312C246.185 58.16 246.761 56.56 246.761 54.512C246.761 53.104 246.281 51.824 245.321 50.672C244.425 49.52 243.177 48.464 241.577 47.504C240.041 46.544 243.861 45.712 236.489 45.008C234.313 44.176 232.073 43.216 229.769 42.128C227.465 41.04 225.289 39.728 223.241 38.192C221.257 36.592 219.625 34.64 218.345 32.336C217.129 29.968 216.521 27.088 216.521 23.696C216.521 19.6 217.417 16.048 219.209 13.04C221.065 10.032 223.657 7.66399 226.985 5.93599C230.313 4.14399 234.153 3.15199 238.505 2.95999C244.201 2.95999 248.809 3.63199 252.329 4.97599C255.913 6.31999 259.113 7.91999 261.929 9.77599L256.649 20.432Z"
        fill="currentColor"
      />
      <path
        d="M171.637 3.34399C176.053 3.34399 179.989 3.91999 183.445 5.07199C186.901 6.16 189.781 7.76 192.085 9.872C194.453 11.92 196.245 14.416 197.461 17.36C198.677 20.24 199.285 23.504 199.285 27.152C199.285 30.032 198.837 32.912 197.941 35.792C197.109 38.672 195.701 41.296 193.717 43.664C191.797 46.032 189.237 47.952 186.037 49.424C182.837 50.832 178.869 51.536 174.133 51.536H164.149V74H150.229V3.34399H171.637ZM174.037 38.096C176.149 38.096 177.909 37.744 179.317 37.04C180.725 36.336 181.813 35.44 182.581 34.352C183.413 33.264 183.989 32.144 184.309 30.992C184.693 29.776 184.885 28.656 184.885 27.632C184.885 26.864 184.757 25.904 184.501 24.752C184.309 23.536 183.861 22.32 183.157 21.104C182.453 19.888 181.365 18.864 179.893 18.032C178.485 17.2 176.565 16.784 174.133 16.784H164.149V38.096H174.037ZM188.082 48.3724L204.565 74H188.341L174.133 51.536L181.601 50.8249L188.082 48.3724Z"
        fill="currentColor"
      />
      <path d="M72.5404 74L104.412 0.559998H105.18L137.052 74H120.924L104.826 32.1251L104.838 32.0969L86.2684 74H72.5404Z" fill="currentColor" />
      <path d="M408.835 73.44L440.707 0H441.475L473.347 73.44H457.219L441.12 31.5651L441.133 31.5369L422.563 73.44H408.835Z" fill="currentColor" />
      <path d="M59.424 3.34399V74H45.504V45.296H13.92V74H0V3.34399H13.92V31.856H45.504V3.34399H59.424Z" fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop pieces                                                      */
/* ------------------------------------------------------------------ */

function NavItem({ link, active }) {
  return (
    <a
      href={link.href}
      aria-current={active ? "page" : undefined}
      style={FONT_JP}
      className={`group relative block rounded-sm px-1 py-2 text-[12.5px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A9DFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16] ${
        active ? "text-[#F4F5FA]" : "text-[#A9B2C8] hover:text-[#F4F5FA]"
      }`}
    >
      {link.label}
      {/* underline: draws on hover, stays drawn when active */}
      <span
        aria-hidden
        className={`absolute -bottom-0.5 left-1 right-1 h-px origin-left bg-gradient-to-r from-[#9A9DFF] to-[#9A9DFF]/30 transition-transform duration-300 motion-reduce:transition-none ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
      {/* tiny marker for the current page */}
      {active && (
        <span
          aria-hidden
          className="absolute -bottom-[7px] left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-[#9A9DFF] shadow-[0_0_8px_rgba(154,157,255,0.8)]"
        />
      )}
    </a>
  );
}

function TicketsCta({ active, className = "" }) {
  return (
    <a
      href={ticketsLink.href}
      aria-current={active ? "page" : undefined}
      style={FONT_JP}
      className={`group/cta inline-flex min-h-[40px] items-center gap-2 rounded-full border bg-gradient-to-b from-[#1B2347] to-[#10162A] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5FA] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_14px_rgba(8,11,22,0.5)] transition-all duration-300 hover:brightness-125 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_6px_22px_rgba(232,160,106,0.22)] active:translate-y-px active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A06A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16] motion-reduce:transition-none ${
        active ? "border-[#E8A06A]/80" : "border-[#E8A06A]/40 hover:border-[#E8A06A]/80"
      } ${className}`}
    >
      {ticketsLink.label}
      <span
        aria-hidden
        className="text-[#E8A06A] transition-transform duration-300 group-hover/cta:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/cta:translate-x-0"
      >
        →
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar                                                              */
/* ------------------------------------------------------------------ */

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [animationData, setAnimationData] = useState(null);
  const reduceMotion = useReducedMotion();
  const path = usePathname();

  // Emblem animation
  useEffect(() => {
    let cancelled = false;
    fetch("/NavbarLeftAnimation.json")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setAnimationData(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Scroll: state only flips when the 40px threshold is crossed, so React skips re-renders otherwise
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Outer wrapper does the centering, so the nav can animate without fighting a translate class */}
      <div
        className={`pointer-events-none fixed inset-x-0 z-50 flex justify-center px-3 transition-[top] duration-500 sm:px-4 motion-reduce:transition-none ${
          scrolled ? "top-3" : "top-5"
        }`}
      >
        <motion.nav
          aria-label="Primary"
          initial={reduceMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`pointer-events-auto relative flex w-full items-center rounded-2xl border backdrop-blur-xl transition-all duration-500 motion-reduce:transition-none ${
            scrolled
              ? "max-w-5xl border-white/[0.12] bg-[#080B16]/85 px-5 py-2 shadow-[0_14px_40px_rgba(4,6,14,0.65)] lg:px-7"
              : "max-w-6xl border-white/[0.08] bg-[#080B16]/65 px-5 py-3 shadow-[0_10px_30px_rgba(4,6,14,0.45)] lg:px-7"
          }`}
        >
          {/* top-edge highlight */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#F4F5FA]/35 to-transparent"
          />
          {/* bottom hairline with a warm center mark */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-10 -bottom-px h-px bg-gradient-to-r from-transparent via-[#9A9DFF]/30 to-transparent"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-[2.5px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rotate-45 bg-[#E8A06A]/70"
          />

          <div className="flex w-full items-center justify-between gap-4">
            {/* ---------- Identity ---------- */}
            <a
              href="/"
              aria-label="HarshTAL home"
              className="group flex shrink-0 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A9DFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16]"
            >
              {animationData && (
                <Lottie
                  animationData={animationData}
                  loop={true}
                  autoplay={true}
                  className="h-8 w-auto opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
              )}

              {/* architectural separator: a long line with a short warm tick */}
              <span aria-hidden className="relative mx-0.5 h-7 w-px self-center bg-white/15">
                <span className="absolute left-0 top-0 h-2.5 w-px bg-[#E8A06A]/80" />
              </span>

              <TempleEmblem className="h-7 w-auto text-[#A9B2C8] transition-colors duration-300 group-hover:text-[#F4F5FA]" />

              <Wordmark className="ml-0.5 h-[17px] w-auto text-[#F4F5FA] transition-colors duration-300 group-hover:text-[#9A9DFF]" />
            </a>

            {/* ---------- Primary navigation ---------- */}
            <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <NavItem link={link} active={isActive(link.href, path)} />
                </li>
              ))}
            </ul>

            {/* ---------- CTA ---------- */}
            <div className="hidden lg:block">
              <TicketsCta active={isActive(ticketsLink.href, path)} />
            </div>

            {/* ---------- Mobile toggle ---------- */}
            <button
              type="button"
              className="relative z-50 -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-[#F4F5FA] transition-colors duration-300 hover:text-[#9A9DFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A9DFF] lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* ---------- Mobile menu ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeInOut" }}
            className="fixed inset-0 z-40 flex h-[100dvh] w-screen flex-col justify-between overflow-y-auto bg-[#080B16]/95 px-8 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            {/* faint violet light */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(154,157,255,0.14),transparent_70%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 flex select-none items-center justify-center opacity-[0.03]"
            >
              <span className="text-[60vw] font-bold text-[#9A9DFF]" style={FONT_JP}>
                祭
              </span>
            </div>

            <ul className="relative my-auto flex flex-col gap-2">
              {navLinks.map((link, idx) => {
                const active = isActive(link.href, path);
                return (
                  <motion.li
                    key={link.label}
                    initial={reduceMotion ? false : { opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, x: -20 }}
                    transition={{ delay: idx * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex min-h-[56px] items-center gap-4 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A9DFF]"
                    >
                      <span
                        aria-hidden
                        className={`h-1.5 w-1.5 shrink-0 rotate-45 transition-colors duration-300 ${
                          active ? "bg-[#9A9DFF] shadow-[0_0_8px_rgba(154,157,255,0.8)]" : "bg-transparent"
                        }`}
                      />
                      <span className="flex flex-col">
                        <span
                          className={`text-3xl font-light uppercase tracking-wider transition-colors duration-300 sm:text-4xl ${
                            active ? "text-[#F4F5FA]" : "text-[#A9B2C8] group-hover:text-[#F4F5FA]"
                          }`}
                          style={FONT_DISPLAY}
                        >
                          {link.label}
                        </span>
                        <span className="mt-0.5 text-[10px] uppercase tracking-widest text-[#A9B2C8]/60" style={FONT_JP}>
                          {link.jp}
                        </span>
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="relative"
            >
              <a
                href={ticketsLink.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(ticketsLink.href, path) ? "page" : undefined}
                style={FONT_JP}
                className="mb-1 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#E8A06A]/50 bg-gradient-to-b from-[#1B2347] to-[#10162A] text-sm font-semibold uppercase tracking-[0.18em] text-[#F4F5FA] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 active:translate-y-px active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A06A]"
              >
                {ticketsLink.label} <span aria-hidden className="text-[#E8A06A]">→</span>
              </a>
              <p className="mt-1 text-center text-[10px] uppercase tracking-widest text-[#A9B2C8]/60" style={FONT_JP}>
                {ticketsLink.jp}
              </p>

              <div
                className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] tracking-widest text-[#A9B2C8]/70"
                style={FONT_JP}
              >
                <span>IIT DHARWAD</span>
                <span>HARSHTAL © 2026</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
