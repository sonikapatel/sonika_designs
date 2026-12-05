import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./plaidPrototype.css";

/* Shared kit for the coded phone prototypes on the Square case study: icons, the
   building blocks of Square's loan screens, the screens the flows share, and the
   engine that plays a flow.

   The engine runs a script of steps on a 390pt iPhone screen. go: the next screen
   and how it arrives (push, pop, up for a sheet, down to close one). tap: a soft
   grey ripple on the element with that data-tap, which also dips like a press.
   set: change the current screen in place. scroll: scroll it to that many em.
   wait: hold. It loops while on screen, pauses off screen, and with reduced motion
   shows the first screen at rest. */

/* ── Icons ── */

export const Icon = {
  back: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  help: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="16.9" r="1.1" fill="currentColor" />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m7.5 12.3 3 3 6-6.3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  tick: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  smile: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="9" cy="10" r="1.2" fill="currentColor" />
      <circle cx="15" cy="10" r="1.2" fill="currentColor" />
      <path d="M8.5 14.2a4.2 4.2 0 0 0 7 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  party: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20 8.5 8.5l7 7L4 20Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M7 13.5 10.5 17M14 3.5l.6 2M19.5 9.5l1.9-.6M17 6l2.5-2.5M12 7c.8-1.3.5-2.6-.4-3.4M17.5 12c1.2-.6 2.4-.3 3.2.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  dollar: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M14.6 9.2c-.4-.9-1.4-1.4-2.6-1.4-1.5 0-2.6.8-2.6 2s1.1 1.7 2.6 2c1.6.3 2.7.8 2.7 2.1s-1.2 2.1-2.7 2.1c-1.3 0-2.3-.6-2.7-1.5M12 6.3v1.5m0 8.4v1.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  link: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  eyeOff: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3l18 18M10.6 6.1A9.9 9.9 0 0 1 12 6c5 0 8.5 4.2 9.5 6-.5.9-1.5 2.3-2.9 3.6M6.4 7.6C4.5 8.9 3.1 10.8 2.5 12c1 1.8 4.5 6 9.5 6 1.6 0 3-.4 4.3-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

/* ── Building blocks ── */

export function TopBar({ left, right }) {
  return (
    <div className="pp-topbar">
      {left ? <span className="pp-iconbtn">{Icon[left]}</span> : <span />}
      {right ? <span className={`pp-iconbtn${right === "close-plain" ? " pp-iconbtn--plain" : ""}`}>{Icon[right === "close-plain" ? "close" : right]}</span> : <span />}
    </div>
  );
}

export function Button({ id, kind = "blue", children }) {
  return (
    <span className={`pp-btn pp-btn--${kind}`} data-tap={id}>
      {children}
    </span>
  );
}

export function Footer({ rule, children }) {
  return <div className={`pp-footer${rule ? " pp-footer--rule" : ""}`}>{children}</div>;
}

export function Row({ id, title, sub, done }) {
  return (
    <div className="pp-row" data-tap={id}>
      <div>
        <p className={`pp-row-title${done ? " is-done" : ""}`}>{title}</p>
        <p className="pp-row-sub">{sub}</p>
      </div>
      <span className={done ? "pp-ok" : "pp-chev"}>{done ? Icon.check : Icon.chevron}</span>
    </div>
  );
}

export function Tile({ icon, children, strong }) {
  return (
    <div className="pp-tile">
      <span className="pp-tile-icon">{Icon[icon]}</span>
      <p className={strong ? "is-strong" : ""}>{children}</p>
    </div>
  );
}

export function PaymentsCard() {
  return (
    <div className="pp-card">
      <div className="pp-card-head">
        <p className="pp-h3">How monthly payments work</p>
        <span className="pp-new">NEW</span>
      </div>
      <p className="pp-p">Regardless of your Square sales, you’ll pay the same amount each month.</p>
    </div>
  );
}


/* ── Screens the flows share ── */

export function OfferScreen() {
  return (
    <>
      <TopBar left="back" right="help" />
      <h4 className="pp-title pp-title--lg">Larger loan offers with monthly payments</h4>
      <div className="pp-card">
        <p className="pp-label">Your loan offer</p>
        <p className="pp-range">$10,000 – $50,000</p>
        <p className="pp-p pp-p--dark">
          You’re pre-approved for $10,000 but may be eligible for up to $50,000 by providing additional info, such as
          your credit score or primary bank account.
        </p>
        <Button id="check">Check for larger offer</Button>
        <p className="pp-textlink">No thanks, select $10,000</p>
      </div>
      <PaymentsCard />
    </>
  );
}

export function PlaidScreen() {
  return (
    <>
      <TopBar right="close-plain" />
      <div className="pp-logos">
        <span className="pp-logo pp-logo--square" />
        <span className="pp-logo pp-logo--plaid" />
      </div>
      <h4 className="pp-plaid-title">
        Square uses <b>Plaid</b> to connect your account
      </h4>
      <div className="pp-point">
        <span>{Icon.link}</span>
        <div>
          <p className="pp-point-title">Connect effortlessly</p>
          <p className="pp-p">Plaid lets you securely connect your financial accounts in seconds</p>
        </div>
      </div>
      <div className="pp-point">
        <span>{Icon.eyeOff}</span>
        <div>
          <p className="pp-point-title">Your data belongs to you</p>
          <p className="pp-p">Plaid doesn’t sell personal info, and will only use it with your permission</p>
        </div>
      </div>
      <Footer rule>
        <p className="pp-fine pp-fine--center">
          By selecting “Continue” you agree to the <u>Plaid End User Privacy Policy</u>
        </p>
        <Button id="plaid-continue" kind="black">
          Continue
        </Button>
      </Footer>
    </>
  );
}

export function DetailsScreen() {
  return (
    <>
      <TopBar left="back" />
      <h4 className="pp-title">Confirm your personal details</h4>
      <p className="pp-p pp-p--dark">
        We’ll use this data to check your credit score without impacting it at all. Heads up: You must be the business
        owner.
      </p>
      <div className="pp-card pp-card--outline">
        <div className="pp-card-head">
          <p className="pp-h3">Personal info</p>
          <span className="pp-edit">Edit</span>
        </div>
        <p className="pp-field">Legal name</p>
        <p className="pp-value">Lizzy Rountree</p>
        <p className="pp-field">Personal address</p>
        <p className="pp-value">
          1455 Market St
          <br />
          San Francisco, CA 94118
        </p>
        <p className="pp-field">SSN</p>
        <p className="pp-value">••• •• 1234</p>
      </div>
      <Tile icon="smile">Won’t affect your credit score</Tile>
      <Tile icon="tick">Your credit score won’t be used to reject your application</Tile>
      <p className="pp-fine">
        By clicking “Check my offer,” I, Kaitlyn Spindel, give Square Financial Services access to my consumer credit
        report and public records for purposes of this business loan application and evaluating my business for any
        future loan offers. I have read and agreed to <span className="pp-blue">Square Loan’s Additional Terms of Service</span>.
      </p>
      <Button id="looks-good">Looks good</Button>
    </>
  );
}

/* The offer page after linking: a title, a banner, the amount card with its slider
   and terms. */
export function OfferAmountScreen({ title, top = "back", banner, amount, max, terms, select }) {
  return (
    <>
      <TopBar left={top === "back" ? "back" : null} right="help" />
      <h4 className="pp-title pp-title--lg">{title}</h4>
      {banner}
      <div className="pp-card">
        <p className="pp-big">{amount}</p>
        <div className="pp-slider">
          <span className="pp-slider-fill" />
          <span className="pp-slider-thumb" />
        </div>
        <div className="pp-slider-ends">
          <span>$500</span>
          <span>{max}</span>
        </div>
        {terms.map(([k, v]) => (
          <div key={k} className="pp-term">
            <span className="pp-term-key">{k}</span>
            <span>{v}</span>
          </div>
        ))}
        {select && (
          <>
            <Button id="select">{select}</Button>
            <p className="pp-fine pp-fine--center">Applying won’t affect your credit score.</p>
          </>
        )}
      </div>
      <PaymentsCard />
    </>
  );
}

export function GreenBanner({ children, link }) {
  return (
    <div className="pp-banner">
      <span>{Icon.party}</span>
      <div>
        {children}
        {link && (
          <p className="pp-banner-link" data-tap="banner-link">
            {link}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Engine ── */

const MOVE_MS = 460;
const TAP_MS = 420;

let uid = 0;

export function PhonePrototype({ label, first, screens, script }) {
  const root = useRef(null);
  const screenRef = useRef(null);
  const [layers, setLayers] = useState(() => [{ key: uid++, screen: first, how: "none", scroll: 0 }]);
  const [ripple, setRipple] = useState(null);
  const [pressed, setPressed] = useState(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let alive = true;
    let visible = false;
    let wake = null;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && wake) {
          wake();
          wake = null;
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);

    // Sleeps that also hold while the prototype is off screen.
    const sleep = (ms) =>
      new Promise((resolve) => {
        const go = () => setTimeout(resolve, ms);
        if (visible) go();
        else wake = go;
      });

    const current = () => screenRef.current?.querySelector(".pp-layer.is-current");

    const tapOn = async (id) => {
      const layer = current();
      const target = layer?.querySelector(`[data-tap="${id}"]`);
      const box = screenRef.current?.getBoundingClientRect();
      if (target && box) {
        const r = target.getBoundingClientRect();
        setRipple({
          key: uid++,
          x: ((r.left + r.width / 2 - box.left) / box.width) * 100,
          y: ((r.top + r.height / 2 - box.top) / box.height) * 100,
        });
      }
      setPressed(id);
      await sleep(TAP_MS);
      setPressed(null);
    };

    const run = async () => {
      while (alive) {
        setLayers([{ key: uid++, screen: first, how: "none", scroll: 0 }]);
        for (const step of script) {
          if (!alive) return;
          if (step.wait) await sleep(step.wait);
          if (step.tap) await tapOn(step.tap);
          if (step.set) {
            setLayers((ls) => ls.map((l, i) => (i === ls.length - 1 ? { ...l, screen: { ...l.screen, ...step.set } } : l)));
          }
          if (step.scroll != null) {
            setLayers((ls) => ls.map((l, i) => (i === ls.length - 1 ? { ...l, scroll: step.scroll } : l)));
            await sleep(900);
          }
          if (step.go) {
            const key = uid++;
            setLayers((ls) => [{ ...ls[ls.length - 1], leaving: step.how }, { key, screen: step.go, how: step.how, scroll: 0 }]);
            await sleep(MOVE_MS + 40);
            setLayers((ls) => ls.slice(-1));
          }
        }
      }
    };
    run();

    return () => {
      alive = false;
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mark the pressed element in the current screen.
  useLayoutEffect(() => {
    const layer = screenRef.current?.querySelector(".pp-layer.is-current");
    layer?.querySelectorAll(".is-pressed").forEach((n) => n.classList.remove("is-pressed"));
    if (pressed) layer?.querySelector(`[data-tap="${pressed}"]`)?.classList.add("is-pressed");
  }, [pressed, layers]);

  return (
    <div className="pp" ref={root} role="img" aria-label={label}>
      <div className="pp-phone">
        <div className="pp-screen" ref={screenRef}>
          {layers.map((layer, i) => {
            const Screen = screens[layer.screen.name];
            const isCurrent = i === layers.length - 1;
            const cls = isCurrent ? `is-current pp-in-${layer.how}` : `pp-out-${layer.leaving}`;
            return (
              <div key={layer.key} className={`pp-layer ${cls}`} aria-hidden="true">
                <div className="pp-scroll" style={{ transform: `translateY(${-layer.scroll}em)` }}>
                  <Screen {...layer.screen} />
                </div>
              </div>
            );
          })}
          <span className="pp-island" />
          <span className="pp-home" />
          {ripple && <span key={ripple.key} className="pp-ripple" style={{ left: `${ripple.x}%`, top: `${ripple.y}%` }} />}
        </div>
      </div>
    </div>
  );
}

