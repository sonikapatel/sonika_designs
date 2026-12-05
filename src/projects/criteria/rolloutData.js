/* Content for the second Criteria case study: rolling Weekly Check-Ins out to a large
   organization, pilot first. The opening (overview, context, core value, the HR-leader
   question and the annotated v0 setup) follows the "Criteria — Case Study" frame in the
   portfolio Figma file. Managers and ICs follow, then the outcomes. The prototypes shown
   in the version carousels are built in code and use sample data. */

export const ROLLOUT = {
  slug: "criteria-rollout",
  company: "Criteria",
  title: "Criteria",
  subtitle: "Enabling managers to have insight into their team performance",
  hero: {
    image: "/images/banner_images/Criteria_Header.png",
    alt: "Weekly Check-Ins career history and 1:1 preparation views",
    bleed: true,
    bg: "#16112E",
  },
};

export const ROLLOUT_NAV = [
  {
    group: "WEEKLY CHECK-INS",
    items: [
      { id: "overview", label: "Overview" },
      { id: "context", label: "Context" },
      { id: "core-value", label: "The Core Value" },
      { id: "hr-leaders", label: "For HR Leaders" },
      { id: "managers", label: "For Managers" },
      { id: "manager-research", label: "Manager Research" },
      { id: "ics", label: "For ICs" },
      { id: "timeline", label: "The Timeline Approach" },
      { id: "design-system", label: "Design System" },
      { id: "outcomes", label: "Outcomes" },
    ],
  },
];

export const ROLLOUT_BLOCKS = [
  {
    id: "overview",
    variant: "default",
    eyebrow: "Overview",
    body: [
      [
        { text: "Weekly Check-Ins " },
        { text: "launched to 5% of mid-market accounts", bold: true },
        { text: ", and " },
        { text: "28% of existing Develop users checked out its in-product merchandising", bold: true },
        { text: " during the four-week rollout. I led design end to end, partnering with a PM and an engineer over six months." },
      ],
      "Managers lacked visibility into how their teams were doing week over week. Criteria’s post-hire suite, Develop, gives managers real-time, personalized coaching at scale.",
      "I designed the core experience for a new company bet: an AI-powered coaching product that surfaces relevant insights and recommends actions directly within a manager’s workflow. The product expanded Criteria’s talent management offering beyond pre-hire assessments, creating an experience that supports managers across the employee lifecycle.",
    ],
  },
  {
    id: "context",
    variant: "default",
    eyebrow: "Context",
    body: "TEAMScan is a product we previously launched to help organizations understand how their teams are performing through quarterly check-ins. HR admins configure TEAMScan for their organization, enabling them to collect quarterly pulses of feedback and gain insight into team health and performance. Since customers consistently sought more frequent feedback, I partnered with a PM and engineer to lead the design of Weekly Check-Ins — an experience built to address the core need and turn recurring employee feedback into actionable insights for managers.",
  },
  {
    id: "core-value",
    variant: "default",
    eyebrow: "The Core Value",
    body: "Joining an organization with a dogfooded Check-Ins product, it was important to identify the unique value we provided. I led research with managers and individual contributors to better understand why engagement was low in the existing product experience, alongside learning what managers prioritized when understanding how their direct reports are performing.",
  },
  {
    variant: "core-value-flow",
    steps: [
      { label: "Conversation", tone: "teal" },
      { label: "Synthesized insights, verified with users", tone: "red" },
      { label: "Transparency and accountability", tone: "blue" },
    ],
  },
  {
    id: "hr-leaders",
    variant: "question",
    eyebrow: "For HR Leaders",
    question: "How might we showcase the value of Check-Ins to HR Leaders who lead 200+ people organizations?",
  },
  /* v0 → v1 → v2, one annotated card per version, following the "All Projects" row in
     the portfolio Figma file. v1 is the onboarding prototype; v2 is Check-Ins with the
     rollout plan. */
  {
    variant: "version-carousel",
    label: "Setup versions",
    slides: [
      {
        tag: "v0",
        comment:
          "The original setup. An admin searched for managers and teams and added them by hand in one dialog, with nothing to say what the step was for or what came after it.",
        src: "/images/criteria/rollout/v0-recipients.png",
        alt: "The original setup dialog, “Who is receiving Weekly Manager Check-ins?”, with a manager picker on the left and a list of selected managers and teams on the right",
        notes: {
          left: "Confusing controls",
          right: "What does this step entail?",
          bottom: ["Excessive manual configuration"],
        },
      },
      {
        tag: "v1",
        comment:
          "The onboarding prototype. Each step has its own section that says what it is for, with in-progress and complete states, and a summary previews progress toward launch.",
        src: "/images/criteria/onboarding-sept4.mov",
        /* The recording's own shape, so the player has no bars above or below. */
        ratio: "2746 / 1534",
        poster: "/images/criteria/rollout/onboarding-v1-poster.jpg",
        alt: "A recording of the onboarding prototype: a setup page with one section per step and a summary of progress",
        notes: {
          top: "Communicate the value of each step",
          bottom: ["Each step belongs to its own section", "Preview progress"],
        },
      },
      {
        tag: "v2",
        comment:
          "Check-Ins with a rollout plan, as a concept. An HR leader pilots one team against goals they set, watches the results week by week, then approves each wave for the rest of the organization. The figures are sample data.",
        src: "/images/criteria/rollout/rollout-prototype.mp4",
        /* The recording's own shape, so the player has no bars above or below. */
        ratio: "16 / 10",
        poster: "/images/criteria/rollout/rollout-prototype-poster.jpg",
        alt: "A recording of the Check-Ins rollout prototype: setting pilot goals, planning the rollout, watching pilot results and approving the first wave",
        notes: {
          left: "Demonstrate the value of Check-Ins progressively",
          right: "View progression after 1 week before rolling out to other teams and managers",
          bottom: ["Initial rollout with 1 large team internally"],
        },
      },
    ],
  },
  {
    id: "managers",
    variant: "question",
    eyebrow: "For Managers",
    question: "How might we provide value to managers who are taking action on this information?",
  },
  /* The research behind the manager work: the card sort from the first Criteria case
     study, with the same copy and the same findings. */
  {
    id: "manager-research",
    variant: "default",
    eyebrow: "What managers prioritize",
    body: "I led a generative research study alongside a card sorting exercise with managers across domains and levels of leadership, to understand which information managers prioritize in 1:1s with their direct reports.",
  },
  {
    variant: "card-sort",
  },
  {
    variant: "side-to-side",
    eyebrow: "What managers prioritized",
    body: "Across 10 managers, the sort pointed the same way: managers wanted the context behind how someone was doing more than a measure of it. Each finding shaped what 1:1 prep shows first.",
    orderedList: [
      "Current blockers and this week’s wins ranked highest, so 1:1 prep opens with them, before any score.",
      "A trend over the past four weeks mattered more than a single week, so the dashboard shows mood, progress and readiness over time.",
      "Strengths and motivators were wanted but rarely at hand, so prep guides pull them in from each employee’s pre-hire assessments.",
    ],
  },
  /* v0 → v1 → v2 for managers, following the second "All Projects" row in the portfolio
     Figma file. v1 is the manager dashboard prototype; v2 is a concept that brings the
     1:1 prep into the calendar invite in Microsoft Teams. Both are built in code and
     every person and figure in them is sample data. */
  {
    variant: "version-carousel",
    label: "Manager experience versions",
    slides: [
      {
        tag: "v0",
        comment:
          "The original dashboard. A manager saw team-wide scores for completion, mood and progress and a chart over time, with nothing to say what a score meant or what to do next.",
        src: "/images/criteria/rollout/v0-dashboard.png",
        alt: "The original manager dashboard: a greeting, focus and mantra cards, three score cards for check-in completion, average mood and average progress, and a line chart of mood, progress and readiness over time",
        notes: {
          left: "How does a manager take action?",
          right: "Original dashboard",
          bottom: ["What do scores refer to?"],
        },
      },
      {
        tag: "v1",
        comment:
          "The manager dashboard prototype. Each direct report has a card with their status and sentiment, and opening one prepares the manager for the 1:1: energy over four weeks, goals, blockers, motivators and strengths. The people and figures are sample data.",
        src: "/images/criteria/rollout/manager-dashboard.mp4",
        ratio: "16 / 10",
        poster: "/images/criteria/rollout/manager-dashboard-poster.jpg",
        alt: "A recording of the manager dashboard prototype: team performance, a card for each direct report, and the 1:1 prep for one of them",
        notes: {
          left: "View 1:1 direct report pulse health",
          right: "Strengths, motivators and blockers involved",
          bottom: ["Manager dashboard"],
        },
      },
      {
        tag: "v2",
        comment:
          "The 1:1 prep inside Microsoft Teams, as a concept. Coach Bo nudges the manager shortly before the meeting, and the calendar invite carries the report’s progress toward their goals, their check-in pulse, strengths, motivators, blockers and suggested talking points. The people and figures are sample data.",
        src: "/images/criteria/rollout/teams-1on1.mp4",
        ratio: "16 / 10",
        poster: "/images/criteria/rollout/teams-1on1-poster.jpg",
        alt: "A recording of the Teams concept: a calendar with a 1:1, a Check-Ins notification before it, the invite with goal progress, and the full 1:1 prep",
        notes: {
          left: "Proactively meeting managers where their 1:1 happens",
          right: "Preparing managers with the information needed to provide feedback",
          bottom: ["Calendar invite in Microsoft Teams"],
        },
      },
    ],
  },
  /* For ICs: the question, the conversation with Coach Bo, and the timeline approach.
     The Coach Bo recording, the timeline copy and the check-in flow come from the first
     Criteria case study. */
  {
    id: "ics",
    variant: "question",
    eyebrow: "For ICs",
    question: "How might we incentivize ICs to engage with Coach Bo weekly, in addition to managers enforcing participation in Check-Ins?",
  },
  {
    variant: "default",
    body: [
      [
        { text: "Internally, " },
        { text: "engagement with Coach Bo was 15%", bold: true },
        { text: ". Every insight a manager or leader sees depends on employees checking in each week, but the first version gave ICs almost nothing back. Most of the value flowed up the org chart." },
      ],
    ],
  },
  {
    id: "conversation",
    variant: "default",
    eyebrow: "The conversational experience",
    body: "Coach Bo is an AI coach that runs the weekly check-in as a conversation, asking “How was last week?”, “What did you accomplish this week?” and “What are you looking to accomplish next?”",
  },
  {
    variant: "media",
    src: "/images/criteria/check_in_chat.mov",
    alt: "A recording of the weekly check-in conversation with Coach Bo",
    caption:
      "An intuitive chat interface that helps employees think through their work, recognize patterns, and understand performance. I iterated and prototyped visual styles for an intelligent chat interface that matched our design system for Check-Ins.",
  },
  {
    id: "timeline",
    variant: "side-to-side",
    eyebrow: "The timeline approach",
    body: [
      "To give ICs something back, I explored a personal growth timeline. It turns each check-in into part of an IC’s own record, and lets them credit the teammates who helped. It was explored but not shipped.",
      "The timeline is fed by the check-in itself. Whatever an IC tells Coach Bo they finished becomes a project on their Career History, with the teammate they credited and links to the work, so there is no second place to log it.",
    ],
    orderedList: [
      "Every project logged through Coach Bo, laid out across their tenure",
      "Their progression over time, as a record they own",
      "Shout-outs to the colleagues who were pivotal to a project",
    ],
  },
  {
    variant: "check-in-flow",
    caption:
      "From check-in to Career History. Answer Coach Bo’s weekly check-in, where one follow-up asks who helped so they get a shout-out, then follow the project Bo logs onto Friday of the Career History board. Each completed project links straight to its outputs, so contributors can point to their work in conversations about growth.",
  },
  /* The design system work, as in the first Criteria case study. */
  {
    id: "design-system",
    variant: "header",
    eyebrow: "Building a scalable AI-native design system",
    body: "I leveraged the existing color palette from Prehire to establish semantic tokens for Check-Ins, creating a cohesive visual language that carried seamlessly from Figma into production code.",
  },
  {
    variant: "media",
    src: "/images/criteria/DSWebsite.png",
    alt: "The Check-Ins design system documentation site",
    bare: true,
  },
  {
    id: "outcomes",
    variant: "default",
    eyebrow: "Outcomes",
    body: [
      [
        { text: "The redesigned Check-Ins onboarding experience " },
        { text: "launched to 5% of mid-market accounts", bold: true },
        { text: ", alongside a limited beta of Coaching v1: the weekly Coach Bo chat and the manager dashboard with 1:1 prep. In-product merchandising " },
        { text: "was checked out by 28% of existing Develop users", bold: true },
        { text: " during the four-week rollout." },
      ],
      [{ text: "The work created a scalable onboarding foundation that enabled Criteria to expand Check-Ins to larger organizations.", bold: true }],
    ],
  },
];
