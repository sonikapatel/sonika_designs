import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { WEEK, Rail, ProjectCard, useFitScale, SCREEN_W, SCREEN_H } from "./careerHistory";
import "./criteria.css";
import "./checkInFlow.css";

/* From the weekly Coach Bo check-in to Career History, as one flow the reader can
   play. Bo asks the same three questions as the shipped check-in (the recording
   earlier in the case study): how the week went, any blockers, what support would
   help. The one addition is a follow-up that pulls the thread on who helped, so the
   project Bo logs to Friday of Krishna's Career History carries a shout-out. */

// The project this check-in logs.
export const PROJECT = {
  title: "Coach Bo onboarding requirements",
  links: ["Requirements Doc", "Onboarding Flows"],
  reviewer: "Aiyu Chen",
};

// The day the check-in lands on: Friday, the board's last column.
export const TODAY = WEEK.length - 1;

const THINK_MS = 750;

/* The conversation, one step per question. Each answer waits in the input, already
   written, for the reader to send. Bo's questions are the shipped wording; the
   shout-out thread (the third question and Bo's reply to it) is the one addition. */
export const SCRIPT = [
  {
    bo: ["How are you feeling this week?"],
    reply:
      "I'm feeling good! I just finished the requirements for Coach Bo onboarding and look forward to moving on to design systems scaling.",
  },
  {
    bo: ["Sounds like you've had a productive week! Are you facing any challenges or blockers?"],
    reply: "None at the moment.",
  },
  {
    bo: [
      "Great to hear things are moving smoothly!",
      "Did anyone help you with the onboarding requirements this week? I'll pass along a shout-out.",
    ],
    reply: "Yes! Aiyu Chen helped me pressure-test the requirements with engineering.",
  },
  {
    bo: [
      "Love that. I'll let Aiyu know, and add the shout-out to your Career History.",
      "Looking ahead to next week, what support would be most helpful for you?",
    ],
    reply: "Engineering handoff for some of the specs I've outlined.",
  },
];

/* ── Chat ── */

export function Typing() {
  return (
    <div className="cf-typing" role="img" aria-label="Coach Bo is typing">
      <span />
      <span />
      <span />
    </div>
  );
}

function Chat({ sent, onSend, onView, reduceMotion, fieldRef }) {
  const [thinking, setThinking] = useState(false);
  const log = useRef(null);
  const timer = useRef(null);

  const done = sent === SCRIPT.length;
  const step = SCRIPT[sent];
  const ready = step && !thinking;

  // Keep the newest message in view.
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
  }, [sent, thinking, reduceMotion]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = () => {
    if (!ready) return;
    onSend();
    setThinking(true);
    timer.current = setTimeout(() => setThinking(false), reduceMotion ? 0 : THINK_MS);
  };

  const fadeIn = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduceMotion ? 0 : delay },
  });

  return (
    <div className="cf-chat">
      <div className="cf-head">
        <h3 className="cf-title">Weekly Check-In</h3>
        <p className="cf-sub">
          Your responses will be summarized and shared with your manager and company leaders.
        </p>
      </div>

      {/* A scrolling region has to be reachable by keyboard, so the log takes focus. */}
      <div className="cf-log" ref={log} role="log" aria-label="Conversation with Coach Bo" tabIndex={0}>
        {SCRIPT.slice(0, sent).map((s, i) => (
          <React.Fragment key={i}>
            {s.bo.map((line) => (
              <p key={line} className="cf-bo">
                <span className="cf-sr">Coach Bo: </span>
                {line}
              </p>
            ))}
            <motion.p className="cf-me" {...fadeIn()}>
              <span className="cf-sr">You: </span>
              {s.reply}
            </motion.p>
          </React.Fragment>
        ))}
        {ready &&
          step.bo.map((line, j) => (
            <motion.p key={line} className="cf-bo" {...fadeIn(j * 0.25)}>
              <span className="cf-sr">Coach Bo: </span>
              {line}
            </motion.p>
          ))}
        {thinking && <Typing />}

        {done && !thinking && (
          <motion.div className="cf-wrap" {...fadeIn()}>
            <p className="cf-bo">
              <span className="cf-sr">Coach Bo: </span>
              Got it — I'll make sure that gets passed along. Thanks for sharing these updates,
              sounds like you're making solid progress. Have a great weekend!
            </p>
            <div className="cf-logged">
              <p className="cf-logged-label">Logged to Career History · Friday, Jan 14</p>
              <ProjectCard project={PROJECT} still />
            </div>
            <p className="cf-complete">
              Your check-in is complete for the week of 1/14.{" "}
              <button type="button" className="cf-link" onClick={onView}>
                View it in Career History <span aria-hidden="true">→</span>
              </button>
            </p>
          </motion.div>
        )}
      </div>

      {/* The answer is already written; sending it is the reader's only move. */}
      <form
        className={`cf-input${ready ? " is-typing" : ""}`}
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <input
          ref={fieldRef}
          className="cf-field"
          readOnly
          value={ready ? step.reply : ""}
          placeholder={done ? "Check-in complete" : "Type your response…"}
          aria-label="Your response, already written for this demo"
        />
        {/* aria-disabled, not disabled: the button keeps keyboard focus between answers
            and after the last one. */}
        <button type="submit" className="cf-send" aria-label="Send response" aria-disabled={!ready}>
          <span aria-hidden="true">↑</span>
        </button>
      </form>
    </div>
  );
}

/* ── Career History, with the logged project landing on today ──
   SCRIPT, PROJECT, Typing and Board are also used by the home page's animated
   Criteria cover (CoachBoCard.js), so the two always match. */

export function Board({ project }) {
  return (
    <div className="ch-board">
      <div className="ch-head">
        <div>
          <h4 className="ch-month">January 2026</h4>
          <p className="ch-sub">
            Weekly overview of your completed team deliverables and milestone check-ins.
          </p>
        </div>
        <div className="ch-tabs" aria-hidden="true">
          <span>All time</span>
          <span className="is-on">Current week</span>
        </div>
      </div>
      <div className="ch-scroll">
        <div className="ch-grid" role="list" aria-label="Projects completed this week, by day">
          {WEEK.map((d, di) => {
            const landed = di === TODAY && project;
            return (
              <div key={d.day} className="ch-col" role="listitem" aria-label={`${d.day}, ${d.date}`}>
                <p className="ch-day" aria-hidden="true">{d.day}</p>
                <p className="ch-date" aria-hidden="true">{d.date}</p>
                <div className="ch-stack">
                  {d.projects.map((p) => (
                    <ProjectCard key={p.title} project={p} still />
                  ))}
                  {landed && <ProjectCard project={project} fresh />}
                  {d.projects.length === 0 && !landed && (
                    <div className="ch-empty">
                      <span className="ch-plus" aria-hidden="true">
                        +
                      </span>
                      <span className="cf-sr">No projects. </span>
                      Add completed project
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function CheckInFlow({ block }) {
  const fit = useRef(null);
  const scale = useFitScale(fit);
  const reduceMotion = useReducedMotion();
  const [sent, setSent] = useState(0);
  const [stage, setStage] = useState("chat");
  const [landed, setLanded] = useState(false);
  const [run, setRun] = useState(0);
  const field = useRef(null);
  const screen = useRef(null);
  // Where focus goes after a control that is about to disappear is pressed.
  const [focusNext, setFocusNext] = useState(null);

  const done = sent === SCRIPT.length;

  useEffect(() => {
    if (!focusNext) return;
    (focusNext === "field" ? field.current : screen.current)?.focus({ preventScroll: true });
    setFocusNext(null);
  }, [focusNext, stage, run]);

  const showHistory = () => {
    setStage("history");
    setFocusNext("screen");
  };

  // The board appears first, then the logged project flies onto today.
  useEffect(() => {
    if (stage !== "history") return undefined;
    setLanded(false);
    const t = setTimeout(() => setLanded(true), reduceMotion ? 0 : 450);
    return () => clearTimeout(t);
  }, [stage, reduceMotion]);

  const restart = () => {
    setSent(0);
    setStage("chat");
    setRun((r) => r + 1);
    // "Start over" leaves the bar, so focus returns to the first answer.
    setFocusNext("field");
  };

  return (
    <figure className="ch cf" aria-label="Interactive demo: a weekly check-in with Coach Bo, then the project it logs on Career History">
      <div className="cs-media-frame cf-frame">
        <div className="cf-bar">
          <ol className="cf-steps" aria-label="Steps in this demo">
            <li>
              <button
                type="button"
                className={`cf-step${stage === "chat" ? " is-on" : ""}`}
                aria-current={stage === "chat" ? "step" : undefined}
                onClick={() => setStage("chat")}
              >
                <span className="cf-num">1</span> Coach Bo check-in
              </button>
            </li>
            <li className="cf-arrow" aria-hidden="true">
              →
            </li>
            <li>
              <button
                type="button"
                className={`cf-step${stage === "history" ? " is-on" : ""}`}
                aria-current={stage === "history" ? "step" : undefined}
                disabled={!done}
                onClick={showHistory}
              >
                <span className="cf-num">2</span> Career History
                {!done && <span className="cf-sr"> (available once the check-in is complete)</span>}
              </button>
            </li>
          </ol>
          {sent > 0 && (
            <button type="button" className="cf-replay" onClick={restart}>
              <span aria-hidden="true">↺ </span>Start over
            </button>
          )}
        </div>

        <div className="ch-fit" ref={fit} style={{ height: SCREEN_H * scale }}>
          <div
            className="ch-frame"
            style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})` }}
          >
            <Rail />
            {/* Fade in only: an exit pass would hold the old screen in place while the
                new one waits on it. */}
            {stage === "chat" ? (
              <motion.div
                key={`chat-${run}`}
                className="cf-screen"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Chat
                  sent={sent}
                  onSend={() => setSent((n) => n + 1)}
                  onView={showHistory}
                  reduceMotion={reduceMotion}
                  fieldRef={field}
                />
              </motion.div>
            ) : (
              <motion.div
                key="history"
                className="ch-screen"
                ref={screen}
                tabIndex={-1}
                role="group"
                aria-labelledby="cf-history-title"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="ch-titlebar">
                  <h3 className="ch-title" id="cf-history-title">
                    Krishna’s Career History
                  </h3>
                  <p className="ch-role">Product Designer</p>
                </div>
                <Board project={landed ? PROJECT : null} />
              </motion.div>
            )}
          </div>
        </div>
      </div>
      {block?.caption && <figcaption className="cs-media-caption">{block.caption}</figcaption>}
    </figure>
  );
}
