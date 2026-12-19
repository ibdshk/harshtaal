import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

/* Vermilion seal with a compact thank-you popover.
   Mouse: opens on hover. Touch/keyboard: tap, Enter or Space toggles. Escape or an outside tap closes it. */
export default function HankoSeal({ char = "謝", title = "ありがとうございます", note = "Thank you for helping make HarshTal ’27 possible.", className = "" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const off = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", off); document.removeEventListener("keydown", esc); };
  }, [open]);
  /* hover is mouse-only: touch fires a mouseenter before the click, which would open then immediately re-close */
  const hover = (v) => (e) => e.pointerType === "mouse" && setOpen(v);
  return (
    <span ref={ref} className={`relative inline-block ${className}`} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <motion.button type="button" aria-expanded={open} aria-controls="hanko-note" aria-label="A thank-you note" onClick={() => setOpen((o) => !o)}
        whileHover={{ rotate: -6, scale: 1.06 }} whileTap={{ scale: 0.94 }}
        className="grid h-11 w-11 place-items-center rounded-[3px] border text-base font-bold"
        style={{ fontFamily: "'Shippori Mincho','Noto Serif JP',serif", background: "#D83A32", color: "#F3E9D5", borderColor: "rgba(243,233,213,.55)", boxShadow: "0 4px 12px rgba(7,19,45,.5)" }}>
        {char}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div id="hanko-note" role="dialog" aria-label="Thank you" initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }} transition={{ duration: 0.22 }}
            className="absolute bottom-full right-0 z-30 mb-3 w-56 max-w-[calc(100vw-2rem)] border px-4 py-3 text-center"
            style={{ background: "rgba(7,19,45,.97)", borderColor: "rgba(102,137,216,.55)", color: "#F3E9D5", boxShadow: "0 12px 28px rgba(0,0,0,.5)" }}>
            <p className="mb-1 text-base font-semibold" style={{ fontFamily: "'Shippori Mincho','Noto Serif JP',serif" }}>{title}</p>
            <span aria-hidden className="mx-auto mb-2 block h-px w-8" style={{ background: "#D83A32" }} />
            <p className="text-[12px] font-light leading-5" style={{ fontFamily: "'Noto Sans JP',sans-serif", color: "rgba(243,233,213,.85)" }}>{note}</p>
            <span aria-hidden className="absolute -bottom-[5px] right-4 h-2.5 w-2.5 rotate-45 border-b border-r" style={{ background: "#07132D", borderColor: "rgba(102,137,216,.55)" }} />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
