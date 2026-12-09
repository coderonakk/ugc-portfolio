import { useState } from "react";
import { experience } from "../data";
import Hand from "./Hand";
import Reveal from "./Reveal";

// How many brand blocks show before "Show all". Change this number to taste.
const INITIAL = 12;

// Only shown if a brand has a logo. No logo = clean text block, nothing to fill in.
function Logo({ brand, logo }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ink md:h-11 md:w-11">
      <img
        src={logo}
        alt={`${brand} logo`}
        className="h-full w-full object-contain p-1.5"
      />
    </div>
  );
}

export default function Experience() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? experience : experience.slice(0, INITIAL);
  const canExpand = experience.length > INITIAL;

  const toggle = () => {
    if (showAll) {
      document
        .getElementById("brands")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setShowAll(!showAll);
  };

  return (
    <section id="brands" className="mx-auto max-w-5xl scroll-mt-4 px-5 py-14">
      <Reveal>
        <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Brands I've <Hand underline>worked with</Hand>
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 md:gap-3">
        {list.map((e, i) => (
          <Reveal key={e.brand} delay={(i % 4) * 0.05}>
            <div className="flex h-full items-center gap-3 rounded-2xl border border-line bg-card px-4 py-4">
              {e.logo && <Logo brand={e.brand} logo={e.logo} />}
              <div className="min-w-0 flex-1">
                <h3 className="text-base leading-tight font-bold tracking-tight break-words md:text-lg">
                  {e.brand}
                </h3>
                <p className="mt-1 truncate text-[10px] tracking-widest text-muted uppercase">
                  {e.category}
                </p>
              </div>
              <span aria-hidden="true" className="shrink-0 text-sm text-accent">
                ✦
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      {canExpand && (
        <div className="mt-6 text-center">
          <button
            onClick={toggle}
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold"
          >
            {showAll ? "Show less ↑" : `Show all ${experience.length} brands ↓`}
          </button>
        </div>
      )}
    </section>
  );
}