import React from "react";
import {
  Icon,
  TopBar,
  Button,
  Footer,
  Row,
  OfferScreen,
  PlaidScreen,
  DetailsScreen,
  OfferAmountScreen,
  GreenBanner,
  PhonePrototype,
} from "./protoKit";

/* The three Term Loans explorations, rebuilt as coded phone prototypes in place of
   the screen recordings of the clickable Figma file. Every screen, label and
   figure is taken from those recordings, and each plays the same path. */

const CREDIT_SUB = "Your score won’t be affected, and can only be used to improve your current offer";
const BANK_SUB = "Your bank info will only be used to improve future loan offers";

const Pill = ({ children }) => <span className="pp-pill">{children}</span>;

function BankList({ banks }) {
  return (
    <div className="pp-banks">
      {banks.map(([name, n], i) => (
        <div key={`${name}-${i}`} className="pp-bank">
          <div>
            <p className="pp-bank-name">{name}</p>
            <p className="pp-bank-sub">
              {n} {n === 1 ? "account" : "accounts"} linked
            </p>
          </div>
          <span className="pp-ok">{Icon.check}</span>
        </div>
      ))}
    </div>
  );
}

const TERMS_50 = [
  ["Deposit amount", "$10,000.00"],
  ["Loan fee", "$1,000.00"],
  ["Total owed", "$11,000.00"],
  ["Repayment period", "12 months"],
  ["Monthly payment", "$916.66"],
];

const TERMS_65 = [
  ["Deposit amount", "$65,000.00"],
  ["Loan fee", "$1,000.00"],
  ["Total owed", "$66,000.00"],
  ["Repayment period", "24 months"],
  ["Monthly payment", "$2,750.00"],
];

function NewOffer35() {
  return (
    <OfferAmountScreen
      title="Your new offer is $35,000. Select your loan amount."
      banner={<GreenBanner>You unlocked an extra $25,000!</GreenBanner>}
      amount="$35,000"
      max="$65,000"
      terms={TERMS_65}
    />
  );
}

/* ── Exploration 1: a banner after the initial loan offer ── */

function BannerHub({ linked }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">Instantly unlock more money for your business</h4>
      <p className="pp-p pp-p--dark">
        {linked
          ? "These steps are optional and will help us understand your business finances better."
          : "Help us understand your business finances outside of Square to increase your loan offer."}
      </p>
      <p className="pp-eligible">Your pre-approved loan offer</p>
      <p className="pp-big pp-big--tight">$10,000</p>
      <Pill>You could be eligible for up to $50K</Pill>
      <Row id="credit" title="Provide your credit score" sub={CREDIT_SUB} />
      <Row id="link" title={linked ? "Bank account linked" : "Link a bank account"} sub={BANK_SUB} done={linked} />
      {linked && (
        <Footer>
          <Button id="offer">View offer</Button>
        </Footer>
      )}
    </>
  );
}

function BannerOffer({ extra }) {
  return (
    <OfferAmountScreen
      title="Your offer is $50,000. Select an amount."
      top="none"
      banner={
        extra ? (
          <GreenBanner link="Link another bank account">You unlocked an extra $10,000!</GreenBanner>
        ) : (
          <div className="pp-banner pp-banner--blue">
            <div>
              You are still eligible for more money by linking additional bank accounts.
              <p className="pp-banner-link" data-tap="check-now">
                Check now
              </p>
            </div>
            <span className="pp-banner-art" aria-hidden="true">
              <span />
              <span />
            </span>
          </div>
        )
      }
      amount="$50,000"
      max="$50,000"
      terms={TERMS_50}
    />
  );
}

const WILLING = [
  "Yes, I want to link another account.",
  "I have another account, but don’t want to link.",
  "I don’t have another account.",
];

function BannerWilling({ picked }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">Would you be willing to link multiple bank accounts?</h4>
      <p className="pp-p">Help us create better experiences for sellers like you.</p>
      <div className="pp-options">
        {WILLING.map((o, i) => (
          <p key={o} className={`pp-option${picked === i ? " is-on" : ""}`} data-tap={`option-${i}`}>
            {o}
          </p>
        ))}
      </div>
      <Footer>
        <Button id="done">Done</Button>
      </Footer>
    </>
  );
}

const BANNER_SCREENS = { hub: BannerHub, plaid: PlaidScreen, offer: BannerOffer, willing: BannerWilling };

const BANNER_SCRIPT = [
  { wait: 1400 },
  { tap: "link" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 1200 },
  { tap: "plaid-continue" },
  { go: { name: "hub", linked: true }, how: "down" },
  { wait: 1300 },
  { tap: "offer" },
  { go: { name: "offer", extra: false }, how: "push" },
  { wait: 1500 },
  { tap: "check-now" },
  { go: { name: "willing", picked: null }, how: "up" },
  { wait: 1000 },
  { tap: "option-0" },
  { set: { picked: 0 } },
  { wait: 700 },
  { tap: "done" },
  { go: { name: "plaid" }, how: "push" },
  { wait: 1000 },
  { tap: "plaid-continue" },
  { go: { name: "offer", extra: true }, how: "down" },
  { wait: 2800 },
];

export function BannerPrototype({ label }) {
  return (
    <PhonePrototype
      label={label}
      first={{ name: "hub", linked: false }}
      screens={BANNER_SCREENS}
      script={BANNER_SCRIPT}
    />
  );
}

/* ── Exploration 2: a freeform input for the number of bank accounts ── */

function FreeHub({ linked }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">Instantly unlock more money for your business</h4>
      <p className="pp-p pp-p--dark">
        Help us understand your business finances outside of Square to increase your loan offer.
      </p>
      <p className="pp-eligible">Your pre-approved loan offer</p>
      <p className="pp-big pp-big--tight">$10,000</p>
      {linked ? <Pill>You could be eligible for up to $50K</Pill> : <p className="pp-blue pp-eligible-link">Eligible for up to $50K</p>}
      <Row id="credit" title="Provide your credit score" sub={CREDIT_SUB} />
      <Row
        id="link"
        title="Link bank accounts"
        sub={linked ? BANK_SUB : `${BANK_SUB}. Try to link as many as possible`}
        done={linked}
      />
    </>
  );
}

function FreeCount({ typed }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">How many bank institutions do you have?</h4>
      <p className="pp-p pp-p--dark">
        We’ll use this data to understand the overall health of your business. Eg. Chase, Wells Fargo, Fidelity.
      </p>
      <p className={`pp-input${typed ? " has-value" : ""}`} data-tap="input">
        {typed || "Bank institution count (1-5)"}
        {typed && <span className="pp-caret" />}
      </p>
      <Footer>
        <Button id="continue">Continue</Button>
      </Footer>
    </>
  );
}

const FREE_BANKS = [
  ["Chase", 2],
  ["Wells Fargo", 1],
  ["Fidelity", 3],
];

function FreeLinked({ count }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">{count < 3 ? "Link the bank account you use to run your business" : "Almost there!"}</h4>
      <p className="pp-p pp-p--dark">
        Increase your loan offer by linking your bank. We’ll use this data to understand the overall health of your
        business.
      </p>
      <BankList banks={FREE_BANKS.slice(0, count)} />
      <Footer>
        <p className="pp-fine pp-fine--center">{count}/3 banks linked</p>
        <Button id={count < 3 ? "another" : "done"}>{count < 3 ? "Link another account" : "Done"}</Button>
        <p className="pp-textlink">Skip additional linking</p>
      </Footer>
    </>
  );
}

const FREE_SCREENS = {
  offer: OfferScreen,
  hub: FreeHub,
  count: FreeCount,
  plaid: PlaidScreen,
  linked: FreeLinked,
  details: DetailsScreen,
  newOffer: NewOffer35,
};

const FREE_SCRIPT = [
  { wait: 1300 },
  { tap: "check" },
  { go: { name: "hub", linked: false }, how: "push" },
  { wait: 1300 },
  { tap: "link" },
  { go: { name: "count", typed: "" }, how: "push" },
  { wait: 800 },
  { tap: "input" },
  { wait: 400 },
  { set: { typed: "3" } },
  { wait: 700 },
  { tap: "continue" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 1000 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 1 }, how: "down" },
  { wait: 900 },
  { tap: "another" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 700 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 2 }, how: "down" },
  { wait: 900 },
  { tap: "another" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 700 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 3 }, how: "down" },
  { wait: 1000 },
  { tap: "done" },
  { go: { name: "hub", linked: true }, how: "pop" },
  { wait: 1200 },
  { tap: "credit" },
  { go: { name: "details" }, how: "push" },
  { wait: 1000 },
  { scroll: 11 },
  { wait: 1200 },
  { tap: "looks-good" },
  { go: { name: "newOffer" }, how: "push" },
  { wait: 2800 },
];

export function FreeFormPrototype({ label }) {
  return <PhonePrototype label={label} first={{ name: "offer" }} screens={FREE_SCREENS} script={FREE_SCRIPT} />;
}

/* ── Exploration 3: copy that holds the seller accountable for the maximum loan ── */

const PROVIDE_TITLE = "[Provide all relevant business accounts to best evaluate for an increased offer size]";

function TextHub({ linked }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">Instantly unlock more money for your business</h4>
      <p className="pp-p pp-p--dark">
        Help us understand your business finances outside of Square to increase your loan offer.
        {linked && " Your pre-approved loan offer is $10,000."}
      </p>
      {linked ? (
        <>
          <div className="pp-gap" />
          <Pill>You could be eligible for</Pill>
          <p className="pp-big pp-big--tight">$50,000</p>
        </>
      ) : (
        <>
          <p className="pp-eligible">Your pre-approved loan offer</p>
          <p className="pp-big pp-big--tight">$10,000</p>
          <Pill>You could be eligible for up to $50K</Pill>
        </>
      )}
      <Row id="credit" title="Provide your credit score" sub={CREDIT_SUB} />
      <Row id="link" title="Link bank accounts" sub={BANK_SUB} done={linked} />
      {linked && (
        <Footer>
          <Button id="offer">View offer</Button>
        </Footer>
      )}
    </>
  );
}

function TextProvide() {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">{PROVIDE_TITLE}</h4>
      <p className="pp-p pp-p--dark">Increase your loan offer by helping us understand your business outside of Square.</p>
      <div className="pp-bullets">
        <p>
          <span>{Icon.dollar}</span>Guaranteed increase in your current offer
        </p>
        <p>
          <span>{Icon.party}</span>May also be used to improve your future offers
        </p>
        <p>
          <span>{Icon.smile}</span>Won’t be used to decline your application
        </p>
      </div>
      <Footer>
        <Button id="link-bank">Link a bank account</Button>
      </Footer>
    </>
  );
}

const TEXT_BANKS = [
  ["Chase", 3],
  ["Wells Fargo", 2],
];

function TextLinked({ count }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">{PROVIDE_TITLE}</h4>
      <p className="pp-p pp-p--dark">
        Increase your loan offer by helping us understand your business outside of Square.
        <br />
        [more the merrier]
      </p>
      <BankList banks={TEXT_BANKS.slice(0, count)} />
      <Footer>
        <Button id="another" kind="grey">
          Link another bank
        </Button>
        <p className="pp-textlink" data-tap="done-linking">
          Done linking
        </p>
      </Footer>
    </>
  );
}

const TEXT_SCREENS = {
  offer: OfferScreen,
  hub: TextHub,
  provide: TextProvide,
  plaid: PlaidScreen,
  linked: TextLinked,
  newOffer: NewOffer35,
};

const TEXT_SCRIPT = [
  { wait: 1300 },
  { tap: "check" },
  { go: { name: "hub", linked: false }, how: "push" },
  { wait: 1300 },
  { tap: "link" },
  { go: { name: "provide" }, how: "push" },
  { wait: 1600 },
  { tap: "link-bank" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 1000 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 1 }, how: "down" },
  { wait: 1100 },
  { tap: "another" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 700 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 2 }, how: "down" },
  { wait: 1100 },
  { tap: "done-linking" },
  { go: { name: "hub", linked: true }, how: "pop" },
  { wait: 1400 },
  { tap: "offer" },
  { go: { name: "newOffer" }, how: "push" },
  { wait: 2800 },
];

export function TextOnlyPrototype({ label }) {
  return <PhonePrototype label={label} first={{ name: "offer" }} screens={TEXT_SCREENS} script={TEXT_SCRIPT} />;
}
