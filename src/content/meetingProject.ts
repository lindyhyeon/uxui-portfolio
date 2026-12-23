/**
 * Meeting room automation — long-form case study in the JOI layout (/work/meeting-room/).
 * Korean copy lives in meetingProject.ko.ts with the same shape (type MrContent).
 * Inline marks: **bold** and `code`.
 *
 * Screens are redrawn from the project's design files; each language has its own image
 * under /images/meeting/{en,ko}/.
 */
import type { CaseImage } from "./joi";

const img = (id: string, request: string, alt: string, ratio: number, src: string): CaseImage => ({
  id,
  request,
  alt,
  ratio,
  src,
});

export const mrImages = {
  hero: img(
    "MR1",
    "Spaces screen with callouts",
    "Spaces screen for Room 108 showing it as empty and free until 14:00, with an enlarged room card marked Empty and a prompt asking “Still using Room 108?”",
    2284 / 1826,
    "/images/meeting/en/hero.png",
  ),
  flow: img(
    "MR2",
    "Choosing a room when booking",
    "Calendar event form with the location list open: Rooms 108, 109 and Hall 210 available, Conference 110 booked, plus other place and video call. Choosing Room 108 shows a toggle to prepare the lights, display and AC 10 minutes before",
    2360 / 1410,
    "/images/meeting/en/flow.png",
  ),
  presence: img(
    "MR3",
    "Spaces screen with presence status",
    "Spaces screen: a list of meeting rooms each marked Occupied or Empty, with Room 108 selected (1). Its detail shows Empty, free until 14:00, a Start meeting button (2), the day’s schedule and devices that are off",
    2560 / 1258,
    "/images/meeting/en/s1.png",
  ),
  confirm: img(
    "MR4",
    "Prompt before turning devices off",
    "Room 108 in a meeting with lights, display and air conditioning on, and a prompt over it: “Still using Room 108? No one has been detected in the room for 10 minutes.” with End room use and Keep using",
    2000 / 1320,
    "/images/meeting/en/s2.png",
  ),
  failure: img(
    "MR5",
    "Organizer alert and admin report",
    "Left: a lock-screen alert to the organizer that the Room 108 display won’t turn on. Right: the admin view of the auto-detected report, with the failed auto-retry, details, a Start handling button and its history",
    2200 / 1140,
    "/images/meeting/en/s3.png",
  ),
} satisfies Record<string, CaseImage>;

type Card = { lead: string; text: string };

export type MrContent = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    meta: { term: string; value: string }[];
  };
  tocLabel: string;
  overview: {
    label: string;
    title: string;
    body: string[];
    quote: string;
    quoteBy: string;
    reqLabel: string;
    requirements: Card[];
  };
  problem: {
    label: string;
    title: string;
    body: string[];
    legend: { booked: string; actual: string };
    groups: { tag: string; title: string; cases: { title: string; kind: "noshow" | "walkin" | "early" | "late" }[]; result: string }[];
  };
  flow: {
    label: string;
    title: string;
    body: string[];
    steps: Card[];
    caption: string;
  };
  solutions: {
    label: string;
    s1: { title: string; body: string[]; points: Card[] };
    s2: {
      title: string;
      body: string[];
      timelineLabel: string;
      timeline: { time: string; state: string; note: string; focus?: boolean }[];
      decision: { label: string; title: string; body: string };
    };
    s3: { title: string; body: string[]; steps: string[] };
  };
  ai: {
    label: string;
    title: string;
    body: string[];
    cases: { title: string; text: string; ask: string; reply: string; card?: { name: string; from?: string; to: string }; actions: string[]; status?: { device: string; text: string; tag: string } }[];
  };
  system: {
    label: string;
    title: string;
    body: string[];
    tokens: {
      title: string;
      text: string;
      before: string;
      after: string;
      value: string;
      unit: string;
      metric: string;
      metricNote: string;
    };
    components: {
      title: string;
      text: string;
      office: string;
      occupied: string;
      prompt: string;
      promptNote: string;
      cold: string;
      hot: string;
    };
  };
  outcome: {
    label: string;
    title: string;
    body: string[];
    stats: { value: string; label: string; note: string }[];
    footnote: string;
  };
  reflections: { label: string; body: string[] };
  next: { label: string; title: string; href: string };
};

export const mr: MrContent = {
  meta: {
    title: "JOI — Designing Meeting Room Automation Around Actual Use · Lindy",
    description:
      "Case study: linking meeting bookings with room occupancy so the lights and climate control get rooms ready and shut them down based on how they are actually used.",
  },

  hero: {
    eyebrow: "JOI · B2B Smart Office",
    titleLead: "Designing Meeting Room Automation",
    titleAccent: "Around Actual Use",
    subtitle:
      "I linked meeting bookings with room occupancy and designed an office experience that automatically controls the lights and climate, from getting a room ready to shutting it down.",
    meta: [
      { term: "Role", value: "Planning · UX/UI Design (100%)" },
      { term: "Timeline", value: "2026.12" },
      { term: "Platform", value: "Web · Mobile" },
      { term: "Tools", value: "Figma · Claude Code" },
    ],
  },

  tocLabel: "In this case study",

  overview: {
    label: "01 / Overview",
    title: "Connecting the calendar to IoT automation",
    body: [
      "The goal was to connect IoT device control to our office solution, adding automation that runs from booking a meeting to getting the room ready and adjusting its environment.",
    ],
    quote: "“Please connect meeting bookings and room automation into one flow.”",
    quoteBy: "Request to extend the office solution",
    reqLabel: "Requirements",
    requirements: [
      { lead: "Room booking", text: "Book a room when creating an event, and prepare its devices before the meeting" },
      { lead: "Automatic control by room status", text: "Turn devices on and off depending on whether the room is in use" },
      { lead: "Device control during meetings", text: "Control lights, display and air conditioning directly" },
    ],
  },

  problem: {
    label: "02 / Problem Discovery",
    title: "Booking times alone couldn’t tell whether a room was really in use",
    body: [
      "While planning a booking-based flow, I found four situations where the devices and the real use of the room would drift apart: no-shows, walk-ins, meetings that end early and meetings that run over.",
    ],
    legend: { booked: "Booked", actual: "Actual use" },
    groups: [
      {
        tag: "Problem 01",
        title: "Booked ≠ in use",
        cases: [
          { title: "Booked, but no one came", kind: "noshow" },
          { title: "Used without a booking", kind: "walkin" },
        ],
        result: "Devices turn on in an empty room, or a room in use goes unnoticed",
      },
      {
        tag: "Problem 02",
        title: "Booked end ≠ actual end",
        cases: [
          { title: "Ended earlier than planned", kind: "early" },
          { title: "Ran longer than planned", kind: "late" },
        ],
        result: "Devices switch off mid-meeting, or stay on after everyone has left",
      },
    ],
  },

  flow: {
    label: "03 / Flow Design",
    title: "I started with the basic flow from booking to a ready room",
    body: [
      "I added room booking to the existing calendar: choosing a room books it automatically, and the event tells people that devices will turn on 10 minutes before the meeting.",
    ],
    steps: [
      { lead: "Choose a room", text: "Pick the room when creating the event" },
      { lead: "Check availability", text: "See whether it is free at that time" },
      { lead: "Automatic setup", text: "Choose whether devices get ready 10 minutes before" },
    ],
    caption: "People are told that devices will be ready 10 minutes before the meeting, and can turn it off.",
  },

  solutions: {
    label: "04 / Solutions",
    s1: {
      title: "Showing whether anyone is in the room reveals empty rooms going to waste",
      body: [
        "To catch rooms that are booked but not used, each room shows whether people are present alongside its booking. An empty room can be used right away with **Start meeting**, without a booking.",
      ],
      points: [
        {
          lead: "Booking and presence shown separately",
          text: "With “Occupied / Empty” next to the schedule, a room that is booked but empty is easy to spot.",
        },
        {
          lead: "Empty rooms can be used without a booking",
          text: "Start meeting records who started it and when, so the same auto-off and alert rules apply as for a booked meeting.",
        },
      ],
    },
    s2: {
      title: "No one detected doesn’t mean devices go off. We ask first",
      body: [
        "If the room stays empty for 10 minutes after a meeting starts, people are asked whether they are still using it. After the booked time ends, devices turn off automatically only once the room has been empty for 15 minutes.",
      ],
      timelineLabel: "How Room 108 changes",
      timeline: [
        { time: "13:50", state: "Empty", note: "Devices get ready 10 minutes before the meeting" },
        { time: "14:00", state: "Ready for the meeting", note: "Switches to the meeting state at the booked time" },
        { time: "14:10", state: "In a meeting", note: "Empty for 10 minutes after the start → ask whether the room is still in use", focus: true },
        { time: "15:15", state: "Meeting over", note: "Empty for 15 minutes after the end → devices turn off automatically", focus: true },
      ],
      decision: {
        label: "Design decision",
        title: "Why not switch off as soon as no one is detected?",
        body: "A sensor can miss people sitting still, and people step out briefly. If devices went off on detection alone, a meeting could lose its display or air conditioning halfway through. So during a meeting **we ask the people in the room**, and only after it ends do devices turn off automatically.",
      },
    },
    s3: {
      title: "When setup fails, it goes straight to the admin",
      body: [
        "When a device has an error, the system first tries to recover on its own. If that fails, it alerts the person who booked the room and files a report with the admin.",
      ],
      steps: ["Automatic recovery", "Alert to the organizer", "Report filed with the admin"],
    },
  },

  ai: {
    label: "05 / AI Assistant",
    title: "I applied the same setup flow to the AI assistant",
    body: [
      "The assistant keeps the booking and the device setup apart, and its answers reflect schedule changes and how the devices actually responded.",
    ],
    cases: [
      {
        title: "Cancel a meeting",
        text: "States what will be cancelled, then releases the booking and the automatic setup together",
        ask: "Cancel tomorrow’s 2 PM meeting",
        reply: "Cancel tomorrow’s meeting at 2 PM?\nThe Room 316 booking and automatic device setup will be cancelled too.",
        card: { name: "Client meeting", to: "Tomorrow 14:00–15:00" },
        actions: ["Cancel meeting", "Keep it"],
      },
      {
        title: "Change the time",
        text: "Checks the room is free at the new time, then moves the event and the setup time together",
        ask: "Push today’s 2 PM meeting back 30 minutes",
        reply: "Move today’s “Client meeting” to 2:30 PM?\nDevices will now get ready at 2:20.",
        card: { name: "Client meeting", from: "14:00–15:00", to: "14:30–15:30" },
        actions: ["Change", "Keep it"],
      },
      {
        title: "Check the room is ready",
        text: "Answers from the devices’ actual responses: what isn’t ready, and what is being done about it",
        ask: "Is the room ready for the 2 PM meeting?",
        reply: "The lights and AC are on.\nThe display isn’t responding, so it has been reported to the admin.",
        actions: [],
        status: { device: "Display", text: "No response", tag: "Reported to admin" },
      },
    ],
  },

  system: {
    label: "06 / Design System",
    title: "I used AI to build a shared design foundation",
    body: [
      "On screens built with Claude Code, I linked colors, spacing and corner radii to shared tokens and gave them a structure.",
      "AI collected the existing values; I reviewed the rules for turning them into tokens myself, and implemented the tokens and components in code so developers could use them.",
    ],
    tokens: {
      title: "Linking one-off styles to shared tokens",
      text: "Shared design tokens are implemented in code for a consistent style.",
      before: "Accent colors differ per screen",
      after: "Shared token",
      value: "90%",
      unit: "fewer",
      metric: "Places to edit when a color changes",
      metricNote: "20 one-off values → 2 shared tokens",
    },
    components: {
      title: "Building repeated UI as shared components",
      text: "Buttons, cards and chips are defined by properties and reused across screens.",
      office: "Office 316",
      occupied: "Occupied",
      prompt: "Is the temperature uncomfortable?",
      promptNote: "Your feedback goes to the person in charge.",
      cold: "Cold",
      hot: "Hot",
    },
  },

  outcome: {
    label: "07 / Outcome",
    title: "I completed a flow that removes device handling before meetings",
    body: [
      "The design is now going into development. After development, we’ll test it and improve it with feedback from people in the office.",
    ],
    stats: [
      { value: "−3", label: "device actions before a meeting", note: "3 → 0, automated (by design)" },
      { value: "+113", label: "design tokens defined", note: "32 primitive · 40 semantic · 41 size & spacing" },
      { value: "NEXT", label: "test after development", note: "Improve with feedback from staff" },
    ],
    footnote: "Not launched yet. The figures are based on the design.",
  },

  reflections: {
    label: "08 / Reflections",
    body: [
      "This was my first project where AI went beyond its usual role and took the lead in making the UI and prototypes. Producing many screens with AI, I found that without clear standards the style and structure would drift.",
      "To fix this, I wrote down the shared rules the work needed, passed them to the AI, and kept refining them as I reviewed what it produced. That gave me a foundation for building and maintaining UI with AI against one consistent standard.",
    ],
  },

  next: {
    label: "Next case study",
    title: "Designing Sign-Up and Event Updates for Global Guests",
    href: "/work/linemate-guest/index.html",
  },
};

export const mrToc = [
  { label: "Overview", href: "#overview" },
  { label: "Problem Discovery", href: "#problem" },
  { label: "Flow Design", href: "#flow" },
  { label: "Solutions", href: "#solutions" },
  { label: "AI Assistant", href: "#ai" },
  { label: "Design System", href: "#system" },
  { label: "Outcome", href: "#outcome" },
  { label: "Reflections", href: "#reflections" },
];
