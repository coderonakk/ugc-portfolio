import { useEffect, useState } from "react";
import { proof } from "../data";
import Hand from "./Hand";
import Reveal from "./Reveal";

// Slight alternating tilt so the row feels hand-placed, not templated.
const TILT = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

export default function Proof() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // No screenshots in data.js = no section on the page.
  if (!proof || proof.length === 0) return null;

  return (
    <section className="mx-auto max-w-5xl px-5 py-10">
      <Reveal className="text-center">
        <p className="text-2xl md:text-3xl">
          <Hand underline>the receipts</Hand>
        </p>
        <p className="mt-3 text-xs tracking-widest text-muted uppercase">
          Real analytics · tap to enlarge
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:gap-5">
        {proof.map((p, i) => (
          <Reveal key={p.thumb + i} delay={i * 0.06}>
            <button
              onClick={() => setOpen(i)}
              aria-label={`Open analytics screenshot ${i + 1}`}
              className={`block ${TILT[i % TILT.length]} transition-transform active:scale-95`}
            >
              <img
                src={p.thumb}
                alt=""
                className="h-32 w-auto rounded-xl border border-line bg-card object-cover md:h-44"
              />
            </button>
          </Reveal>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-5"
        >
          <img
            src={proof[open].full}
            alt={`Analytics screenshot ${open + 1}`}
            className="max-h-[85vh] max-w-full rounded-2xl"
          />
          <button
            aria-label="Close"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-black"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}