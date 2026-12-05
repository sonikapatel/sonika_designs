import React from "react";
import {
  Icon,
  TopBar,
  Button,
  Footer,
  Row,
  Tile,
  OfferScreen,
  PlaidScreen,
  DetailsScreen,
  OfferAmountScreen,
  GreenBanner,
  PhonePrototype,
} from "./protoKit";

/* The shipped Plaid linking flow, rebuilt as a coded phone prototype in place of
   the screen recording of the clickable Figma file (which carried the mouse
   cursor, Figma's blue hotspot flashes and a soft, low-resolution phone).

   Every screen, label and figure is taken from that recording. The prototype plays
   the same path: check for a larger offer, say you use 3 banks, link Chase, Wells
   Fargo and Fidelity through Plaid, confirm your details for the credit check, and
   land on the new $65,000 offer. */

function HubScreen({ linked, scored }) {
  return (
    <>
      <TopBar left="close" />
      <h4 className="pp-title">Instantly unlock more money for your business</h4>
      <p className="pp-p pp-p--dark">
        Help us understand your finances outside of Square to increase your loan offer. Your pre-approved offer is
        $10,000.
      </p>
      <p className="pp-eligible">You may be eligible for up to</p>
      <p className="pp-big">$65,000</p>
      <Row
        id="credit"
        title="Provide your credit score"
        sub={
          linked
            ? "Your score won’t be affected, and can only be used to improve your current offer"
            : "Your score will not be impacted, and will only be used to improve your loan offers"
        }
        done={scored}
      />
      <Row
        id="link"
        title="Link bank accounts"
        sub="This information will only be used to improve your current and future loan offers"
        done={linked}
      />
      {linked && (
        <Footer>
          <Button id="offer">{scored ? "View offer" : "Check offer"}</Button>
        </Footer>
      )}
    </>
  );
}

function BanksScreen({ picked }) {
  return (
    <>
      <TopBar left="back" />
      <h4 className="pp-title">How many banks do you use for business purposes?</h4>
      <p className="pp-p pp-p--dark">Count the number of banks (e.g. Chase, Wells Fargo) you use to run your business.</p>
      <div className="pp-chips">
        {["1", "2", "3", "4+"].map((n) => (
          <span key={n} className={`pp-chip${picked === n ? " is-on" : ""}`} data-tap={`chip-${n}`}>
            {n}
          </span>
        ))}
      </div>
      <Tile icon="party" strong>
        This information will be used to improve your loan offers
      </Tile>
      <Tile icon="smile" strong>
        It won’t be used to reduce or cancel any loan offers
      </Tile>
      <Footer>
        <Button id="continue">Continue</Button>
      </Footer>
    </>
  );
}

const BANKS = [
  ["Chase", 2],
  ["Wells Fargo", 2],
  ["Fidelity", 4],
];

function LinkedScreen({ count }) {
  return (
    <>
      <TopBar left="back" />
      <h4 className="pp-title">Link all the banks you use to run your business</h4>
      <p className="pp-p pp-p--dark">
        Increase your loan offer by giving us a better picture of your finances outside of Square.
      </p>
      <div className="pp-banks">
        {BANKS.slice(0, count).map(([name, n]) => (
          <div key={name} className="pp-bank">
            <div>
              <p className="pp-bank-name">{name}</p>
              <p className="pp-bank-sub">{n} accounts linked</p>
            </div>
            <span className="pp-ok">{Icon.check}</span>
          </div>
        ))}
      </div>
      <Footer>
        <p className="pp-fine pp-fine--center">{count}/3 banks linked</p>
        {count < 3 ? (
          <>
            <Button id="another">Link another account</Button>
            <p className="pp-textlink">Done linking</p>
          </>
        ) : (
          <Button id="done">Done</Button>
        )}
      </Footer>
    </>
  );
}

function NewOfferScreen() {
  return (
    <OfferAmountScreen
      title="Your new offer is $65,000. Select your loan amount."
      banner={<GreenBanner>You unlocked an extra $55,000!</GreenBanner>}
      amount="$65,000"
      max="$65,000"
      terms={[
        ["Deposit amount", "$65,000.00"],
        ["Loan fee", "$1,000.00"],
        ["Total owed", "$66,000.00"],
        ["Repayment period", "24 months"],
        ["Monthly payment", "$2,750.00"],
      ]}
      select="Select $65,000"
    />
  );
}

const SCREENS = {
  offer: OfferScreen,
  hub: HubScreen,
  banks: BanksScreen,
  plaid: PlaidScreen,
  linked: LinkedScreen,
  details: DetailsScreen,
  newOffer: NewOfferScreen,
};

const SCRIPT = [
  { wait: 1600 },
  { tap: "check" },
  { go: { name: "hub", linked: false, scored: false }, how: "push" },
  { wait: 1500 },
  { tap: "link" },
  { go: { name: "banks", picked: null }, how: "push" },
  { wait: 1000 },
  { tap: "chip-3" },
  { set: { picked: "3" } },
  { wait: 700 },
  { tap: "continue" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 1300 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 1 }, how: "down" },
  { wait: 1100 },
  { tap: "another" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 700 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 2 }, how: "down" },
  { wait: 1000 },
  { tap: "another" },
  { go: { name: "plaid" }, how: "up" },
  { wait: 700 },
  { tap: "plaid-continue" },
  { go: { name: "linked", count: 3 }, how: "down" },
  { wait: 1100 },
  { tap: "done" },
  { go: { name: "hub", linked: true, scored: false }, how: "pop" },
  { wait: 1400 },
  { tap: "credit" },
  { go: { name: "details" }, how: "push" },
  { wait: 1100 },
  { scroll: 11 },
  { wait: 1400 },
  { tap: "looks-good" },
  { go: { name: "hub", linked: true, scored: true }, how: "pop" },
  { wait: 1300 },
  { tap: "offer" },
  { go: { name: "newOffer" }, how: "push" },
  { wait: 1500 },
  { scroll: 9 },
  { wait: 2600 },
];


export default function PlaidPrototype({ label }) {
  return <PhonePrototype label={label} first={{ name: "offer" }} screens={SCREENS} script={SCRIPT} />;
}
