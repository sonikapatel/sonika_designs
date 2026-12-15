import React, { useEffect, useState } from "react";

/* The people each product was for, one at a time, finishing the sentence
   "I've designed tools that help…". Screen readers, and readers who prefer less
   motion, get the whole sentence at once. */
const PHRASES = [
  "clinicians prescribe medications",
  "small businesses get funding",
  "credit unions experience intuitive software",
  "managers coach their teams",
];
const ROTATE_MS = 2800;
const LEAD = "I've designed tools that help";
const SENTENCE = `${LEAD} ${PHRASES.slice(0, -1).join(", ")}, and ${PHRASES[PHRASES.length - 1]}.`;
const REDUCED = "(prefers-reduced-motion: reduce)";

export default function IntroRotator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(() => window.matchMedia(REDUCED).matches);

  useEffect(() => {
    const query = window.matchMedia(REDUCED);
    const update = () => setStill(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || held || still) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % PHRASES.length), ROTATE_MS);
    return () => clearTimeout(id);
  }, [index, paused, held, still]);

  if (still) return <p className="home-intro-lead home-intro-rotator">{SENTENCE}</p>;

  const previous = (index + PHRASES.length - 1) % PHRASES.length;

  return (
    <div
      className="home-intro-lead home-intro-rotator"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
    >
      <p className="home-rotator-full">{SENTENCE}</p>
      <span aria-hidden="true">{LEAD} </span>
      {/* Every phrase shares one grid cell, so the line never changes size. */}
      <span className="home-rotator-phrases" aria-hidden="true">
        {PHRASES.map((phrase, i) => (
          <span
            key={phrase}
            className={`home-rotator-phrase${i === index ? " is-active" : i === previous ? " is-leaving" : ""}`}
          >
            {phrase}.
          </span>
        ))}
      </span>
      <button
        type="button"
        className={`home-rotator-toggle${paused ? " is-paused" : ""}`}
        aria-label={paused ? "Play rotating text" : "Pause rotating text"}
        onClick={() => setPaused((p) => !p)}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M2 1l7 4-7 4z" /> : <path d="M2 1h2v8H2zM6 1h2v8H6z" />}
        </svg>
      </button>
    </div>
  );
}
