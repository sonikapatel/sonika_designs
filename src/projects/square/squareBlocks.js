import React from "react";
import { Rich } from "../caseStudy/CaseStudyPage";
import Carousel from "../caseStudy/Carousel";
import PlaidPrototype from "./PlaidPrototype";

/* Square-only blocks for the restyle drawn in Figma
   (2026 Resume / Portfolio → "Square — Case Study"). The shared case study blocks
   stay untouched; these cover the layouts that only Square uses. */

const isVideo = (src) => /\.(mov|mp4|webm)$/i.test(src);

function Clip({ src, alt, className, controls = true }) {
  if (!isVideo(src)) return <img className={className} src={src} alt={alt || ""} />;
  return controls ? (
    <video className={className} src={src} controls playsInline muted preload="metadata" aria-label={alt} />
  ) : (
    <video className={className} src={src} autoPlay loop muted playsInline preload="auto" aria-label={alt} />
  );
}

function Paragraphs({ lead, body }) {
  const parts = Array.isArray(body) ? body : [body];
  return parts.map((part, i) => (
    <p key={i} className="cs-prose">
      {i === 0 && lead && <strong>{lead} </strong>}
      <Rich value={part} />
    </p>
  ));
}

/* A section with an optional "01" / "02" chapter number over its heading. */
export function SquareSection({ block }) {
  return (
    <div className="cs-v-default sq-section">
      {block.number && <p className="sq-number">{block.number}</p>}
      <h2 className="cs-eyebrow">{block.eyebrow}</h2>
      {block.body && <Paragraphs lead={block.lead} body={block.body} />}
    </div>
  );
}

/* "The Current Experience": a heading, the before/after recordings stacked
   edge to edge, and one caption under both. */
export function SquareMediaStack({ block }) {
  return (
    <figure className="sq-stack">
      {block.title && <h3 className="sq-subhead">{block.title}</h3>}
      {block.items.map((item) => (
        <Clip key={item.src} src={item.src} alt={item.alt} className="sq-stack-clip" />
      ))}
      {block.caption && (
        <figcaption className="sq-stack-caption">
          <Rich value={block.caption} />
        </figcaption>
      )}
    </figure>
  );
}

/* A phone recording on a black card with a small label in the corner. */
export function SquarePhoneCard({ block }) {
  return (
    <figure className="sq-phone-card">
      <Clip src={block.src} alt={block.alt} className="sq-phone-clip" />
      {block.label && <figcaption className="sq-phone-label">{block.label}</figcaption>}
    </figure>
  );
}

/* The shared carousel with a heading over it. */
export function SquareCarousel({ block }) {
  return (
    <div className="sq-carousel">
      {block.title && <h3 className="sq-subhead sq-subhead--muted">{block.title}</h3>}
      <Carousel block={block} />
    </div>
  );
}

/* The shipped flow as a coded prototype (PlaidPrototype.js), with its caption. */
export function SquarePrototype({ block }) {
  return (
    <figure className="cs-media sq-prototype">
      <PlaidPrototype label={block.alt} />
      {block.caption && (
        <figcaption className="cs-media-caption">
          <Rich value={block.caption} />
        </figcaption>
      )}
    </figure>
  );
}

/* Square's logo mark (a rounded square inside a square), drawn to the brand
   proportions, set beside the page title. */
export function SquareLogo() {
  return (
    <svg className="sq-logo" viewBox="0 0 791 791" aria-hidden="true" focusable="false">
      <path
        fillRule="evenodd"
        fill="currentColor"
        d="M130 0H661A130 130 0 0 1 791 130V661A130 130 0 0 1 661 791H130A130 130 0 0 1 0 661V130A130 130 0 0 1 130 0ZM184 144A40 40 0 0 0 144 184V607A40 40 0 0 0 184 647H607A40 40 0 0 0 647 607V184A40 40 0 0 0 607 144Z"
      />
      <rect x="287" y="287" width="216" height="216" rx="23" fill="currentColor" />
    </svg>
  );
}
