import React, { useEffect, useRef, useState } from "react";
import "./rolloutBlocks.css";

/* Blocks the pilot-rollout case study needs beyond the shared section variants. They
   follow the "Criteria — Case Study" frame in the portfolio Figma file: the three-box
   core value flow, the "how might we" question, and the carousel of annotated versions. */

/* Three boxes that step up from left to right, joined by curved connectors. On narrow
   screens they stack and the connectors turn into short vertical lines. */
export function CoreValueFlow({ block }) {
  return (
    <ol className="rb-flow" aria-label="The core value of Check-Ins">
      {block.steps.map((step, i) => (
        <li key={step.label} className={`rb-flow-step rb-flow-step--${step.tone}`} style={{ "--rb-rise": block.steps.length - 1 - i }}>
          <span>{step.label}</span>
          {i < block.steps.length - 1 && (
            <svg className="rb-flow-link" viewBox="0 0 80 34" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 30 C 26 30, 30 22, 40 16 S 60 4, 80 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

/* A small heading over a large question. */
export function Question({ block }) {
  return (
    <div className="rb-question">
      <p className="cs-eyebrow">{block.eyebrow}</p>
      <p className="rb-question-text">{block.question}</p>
    </div>
  );
}

const isVideo = (src) => /\.(mov|mp4|webm)$/i.test(src);

function Chevron({ flip }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d={flip ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* A short arrow from a label toward the screen it describes. */
function Arrow({ dir }) {
  const turn = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg className="rb-arrow" width="28" height="12" viewBox="0 0 28 12" style={{ transform: `rotate(${turn}deg)` }} aria-hidden="true">
      <path d="M1 6h25M21 1.5 26 6l-5 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* One version of the setup on the dark media ground: a version tag, the screenshot or
   prototype recording, and short labels around it, each with an arrow pointing at the
   screen. The media is 80% of the card on every slide, so the labels sit above and
   below it. On narrow screens they become a list under the media. */
function VersionCard({ slide }) {
  const { top, left, right, bottom = [] } = slide.notes;
  const note = (text, where, dir) =>
    text && (
      <p key={text} className={`rb-shot-note rb-shot-note--${where}`}>
        {dir === "down" && <span>{text}</span>}
        <Arrow dir={dir} />
        {dir === "up" && <span>{text}</span>}
      </p>
    );
  return (
    <figure className="rb-shot">
      <span className="rb-shot-tag">{slide.tag}</span>
      {/* Labels above the screen: the left one over its left edge, the right one over
          its right edge, and a single one centred. */}
      <div className="rb-shot-row rb-shot-row--top">
        {note(left, "start", "down")}
        {note(top, "center", "down")}
        {note(right, "end", "down")}
      </div>
      {isVideo(slide.src) ? (
        <video className="rb-shot-image" src={slide.src} poster={slide.poster} controls muted playsInline preload="none" aria-label={slide.alt} />
      ) : (
        <img className="rb-shot-image" src={slide.src} alt={slide.alt} />
      )}
      <div className={`rb-shot-row rb-shot-row--bottom${bottom.length > 1 ? " rb-shot-row--split" : ""}`}>
        {bottom.map((text) => note(text, "center", "up"))}
      </div>
    </figure>
  );
}

/* v0, v1 and v2 side by side in a carousel. The track scrolls natively with snap, so
   it swipes on touch and scrolls with a trackpad; the arrows and the count follow
   whichever card is in view. */
export function VersionCarousel({ block }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const last = block.slides.length - 1;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const onScroll = () => {
      const step = track.scrollWidth / block.slides.length;
      setIndex(Math.max(0, Math.min(last, Math.round(track.scrollLeft / step))));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [block.slides.length, last]);

  const go = (to) => {
    const track = trackRef.current;
    const slide = track?.children[to];
    if (!slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="rb-versions" role="group" aria-roledescription="carousel" aria-label={block.label}>
      <ol className="rb-versions-track" ref={trackRef}>
        {block.slides.map((slide, i) => (
          <li key={slide.tag} className="rb-versions-slide" aria-label={`${slide.tag}, ${i + 1} of ${block.slides.length}`}>
            <VersionCard slide={slide} />
            {slide.comment && <p className="cs-media-caption rb-versions-comment">{slide.comment}</p>}
          </li>
        ))}
      </ol>
      <div className="cs-carousel-controls">
        <div className="cs-carousel-arrows">
          <button type="button" aria-label="Previous version" disabled={index === 0} onClick={() => go(index - 1)}>
            <Chevron flip />
          </button>
          <button type="button" aria-label="Next version" disabled={index === last} onClick={() => go(index + 1)}>
            <Chevron />
          </button>
        </div>
        <p className="cs-carousel-count" aria-live="polite">
          {block.slides[index].tag} · {index + 1} / {block.slides.length}
        </p>
      </div>
    </div>
  );
}
