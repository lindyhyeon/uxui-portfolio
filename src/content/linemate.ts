/**
 * Linemate Host Admin case study — all copy and media slots for /work/linemate-host/.
 * Korean copy lives in linemate.ko.ts with the same shape.
 * (The global guest app is a separate case study; a guest screen appears here only
 * to show how a host's cancellation reaches the guest.)
 *
 * Media: put files in /public/images/linemate/ and set `src`.
 * A slot whose `src` is null is not rendered at all — the page never shows a placeholder.
 */
import type { CaseImage } from "./joi";
import type { CropRect } from "../components/case/ImageCrop";

const media = (id: string, request: string, alt: string, ratio: number, src: string | null = null): CaseImage => ({
  id,
  request,
  alt,
  ratio,
  src,
});

/** The supplied booking calendar (viewBox 1069 × 743); close-ups are cut from it. */
export const calendar = {
  /** Korean UI (KR page); the English UI version has the same layout and size. */
  src: "/images/linemate/host-calendar.svg",
  srcEn: "/images/linemate/host-calendar-en.svg",
  base: { w: 1069, h: 743 },
};

/** Areas of the calendar used as close-ups (calendar units). */
export const calendarCrops = {
  /** The week of Oct 5–11 */
  week: { x: 240, y: 497, w: 753, h: 196 },
  /** Phones: Thu–Sat of the same week, large enough to read */
  weekNarrow: { x: 671, y: 497, w: 322, h: 196 },
  /** Fri Oct 10: the perfume-making class, bookings paused */
  perfume: { x: 779, y: 500, w: 107, h: 124 },
  /** Tue Oct 7: a cancelled session that stays in the calendar */
  cancelled: { x: 456, y: 500, w: 107, h: 124 },
} satisfies Record<string, CropRect>;

export const lmImages = {
  /* Supplied design */
  hostCalendar: media(
    "R1",
    "Host admin: booking calendar",
    "Host booking calendar for October 2026: each session card shows its time, headcount, event title and status",
    1069 / 743,
    calendar.srcEn,
  ),

  /* Slots for screens not supplied yet — hidden until `src` is set */
  setupDetails: media("R7", "Event setup step 1: Basic info", "Create an event, step 1 Basic info: event name, cover image, who the event is for, category and entrance fee", 516 / 480, "/images/linemate/setup-basic-info.svg"),
  setupSchedule: media("R8", "Event setup step 2: Set dates and times", "Create an event, step 2 Set dates and times: an October calendar with session times added on several days", 516 / 480, "/images/linemate/setup-dates-times.svg"),
  setupDescription: media("R9", "Event setup step 3: Event description", "Create an event, step 3 Event description: a text field for describing the event, with at least three images required", 516 / 480, "/images/linemate/setup-description.svg"),
  addressOption: media("R10", "Close-up: event location with Share address with attendees only", "Event location field with the option Share address with attendees only", 220 / 132, "/images/linemate/setup-address-attendees-only.svg"),
  sessionDetails: media("L05", "Session details opened from the calendar", "Session details opened from a session card in the calendar", 16 / 10),
  menuOpen: media("R2", "Session actions: Open", "Session actions while Open: Pause and Cancel session", 200 / 160, "/images/linemate/session-open.svg"),
  menuPaused: media("R3", "Session actions: Paused", "Session actions while Paused: Resume and Cancel session", 200 / 160, "/images/linemate/session-paused.svg"),
  menuCancelled: media("R4", "Session actions: Canceled", "Canceled session showing No actions", 200 / 160, "/images/linemate/session-canceled.svg"),
  refundButton: media("R5", "Host session details: booking list with the Refund button", "Booking list in the host’s session details: the Refund column with a Refund button", 305 / 106, "/images/linemate/host-session-refund.svg"),
  hostCancelled: media("L10", "Host: session marked Cancelled", "Host admin showing a session marked Cancelled", 16 / 10),
  guestBookingCard: media("R6", "Guest: My Events booking card after the host cancels", "Guest My Events, Canceled tab: a booking card with the banner “The event was canceled by the host.”", 375 / 383, "/images/linemate/guest-my-events-canceled.svg"),
} satisfies Record<string, CaseImage>;

/** Supplied screens are cut to the card itself, leaving out the export padding. */
export const screenCrops = {
  menuOpen: { base: { w: 248, h: 208 }, rect: { x: 24, y: 16, w: 200, h: 160 } },
  menuPaused: { base: { w: 248, h: 208 }, rect: { x: 24, y: 16, w: 200, h: 160 } },
  menuCancelled: { base: { w: 248, h: 208 }, rect: { x: 24, y: 16, w: 200, h: 160 } },
  /** Booking list: the Nationality and Refund columns, around the Refund button */
  refundButton: { base: { w: 965, h: 648 }, rect: { x: 600, y: 432, w: 305, h: 106 } },
  guestBookingCard: { base: { w: 455, h: 463 }, rect: { x: 40, y: 24, w: 375, h: 383 } },
} satisfies Record<string, { base: { w: number; h: number }; rect: CropRect }>;

export type StatusKey = "open" | "closed" | "progress" | "done" | "paused" | "cancelled";

export const lm = {
  meta: {
    title: "Linemate Host Admin — Designing event setup and session management for hosts · Lindy",
    description:
      "Case study: the Linemate host admin — a three-step event setup, a calendar-first workspace, actions that follow each session’s status, and how cancellations and refunds appear for hosts and guests.",
  },

  hero: {
    eyebrow: "Event Management · Host Admin · Web",
    title: "Linemate Host Admin",
    intro:
      "Linemate connects people with cultural experiences hosted by locals. I designed the workspace hosts use to create events, manage bookings, and make changes to individual sessions.",
    details: [
      { term: "Timeline", value: "2025.12–2026.05" },
      { term: "Role", value: "UX/UI Design · Operational Rules · MVP Scoping" },
      { term: "Team", value: "Business 1 · Design 1 · Frontend 1 · Backend 1" },
    ],
    caption: "The host’s booking calendar, the screen hosts see when they return to the admin.",
  },

  goal: {
    eyebrow: "Design Goal",
    title: "Make it clear what to do next",
    body: [
      "While exploring other admin tools, I often found it hard to tell where to start or where to make changes later. For Linemate, I focused on two moments: creating an event for the first time and coming back to manage a specific session.",
    ],
    modelLabel: "How events, sessions and bookings relate",
    model: [
      { term: "Event", text: "One cultural experience a host creates.", example: "A perfume-making class" },
      { term: "Session", text: "Each date and time the event runs.", example: "The Friday class and the Saturday class" },
      { term: "Booking", text: "One guest’s reservation for a specific session.", example: "A guest’s seat in the Friday class" },
    ],
    caption: "A perfume-making class can run on both Friday and Saturday. The host can pause Friday bookings while keeping Saturday open.",
  },

  setup: {
    eyebrow: "Event Setup",
    title: "Create an event in three steps",
    body: ["I split event setup into three steps so hosts deal with one kind of information at a time."],
    stepWord: "Step",
    steps: [
      { name: "Basic info", text: "Describe what kind of event it is." },
      { name: "Set dates and times", text: "Set the dates and times guests can book." },
      { name: "Event description", text: "Write the introduction attendees will read." },
    ],
    detailLabel: "Detail · Address visibility",
    detailCaption: "For hosts running events in private spaces, I added the option to share the address only with attendees.",
  },

  calendar: {
    eyebrow: "Calendar First",
    title: "Why the calendar comes first",
    body: [
      "When I asked an event host which admin screen they used most, they pointed to the calendar. That informed my decision to make it the first screen in Linemate. Hosts can see what’s scheduled and open the session they want to manage.",
    ],
    flowLabel: "From the calendar to a session",
    steps: [
      { label: "Check the date", alt: "A week in the October calendar, with each day’s session cards" },
      { label: "Select the session", alt: "Session card for the Seongsu perfume workshop on Friday, October 10, labelled Paused" },
      { label: "Open the session details", alt: "" },
    ],
    caption: "Hosts scan the week, then select a session card to open its details.",
  },

  status: {
    eyebrow: "Session Status",
    title: "Match each action to the session’s status",
    body: [
      "Take the Friday perfume-making class. If the host pauses bookings and later reopens them, the session’s status changes each time. I set up the action menu so it only offers what the host can do with the session in its current status.",
    ],
    compareLabel: "What the host can do with a session, by status",
    menus: [
      { key: "open", state: "Open", actions: ["Pause", "Cancel session"], note: "" },
      { key: "paused", state: "Paused", actions: ["Resume", "Cancel session"], note: "" },
      { key: "cancelled", state: "Canceled", actions: [], note: "No actions. The canceled session stays on record." },
    ] as { key: StatusKey; state: string; actions: string[]; note: string }[],
    menuNote:
      "Pausing bookings lets a host stop accepting new reservations for that session. From the same menu, they can resume bookings or cancel the session entirely. Once a session is canceled, its management actions disappear and only the record remains.",
    summaryLabel: "All session statuses",
    statuses: [
      { key: "open", name: "Open" },
      { key: "closed", name: "Bookings closed" },
      { key: "progress", name: "In progress" },
      { key: "done", name: "Completed" },
      { key: "paused", name: "Paused" },
      { key: "cancelled", name: "Canceled" },
    ] as { key: StatusKey; name: string }[],
    transitionsLabel: "Status changes the host makes from the action menu",
    actionCol: "Action",
    fromCol: "From",
    toCol: "To",
    transitions: [
      { action: "Pause", from: "Open", to: "Paused" },
      { action: "Resume", from: "Paused", to: "Open" },
      { action: "Cancel session", from: "Open or Paused", to: "Canceled" },
    ],
  },

  cancel: {
    eyebrow: "Cancellations & Refunds",
    title: "How cancellations and refunds appear for hosts and guests",
    body: ["A cancellation can start with either a guest or the host. I designed where each one shows up on the other side."],
    guestCase: {
      title: "① A guest cancels one booking",
      flowLabel: "From a guest’s cancellation to the refund result",
      flow: ["Guest cancels a booking", "Appears in the host’s booking list", "Host selects Refund", "Guest sees the result"],
      imageLabel: "Host · Booking list in session details",
      caption:
        "When a guest cancels a booking, the cancellation appears in the host’s booking list. Once the host processes the refund, the guest can see the result.",
    },
    hostCase: {
      title: "② The host cancels the whole session",
      reason:
        "After discussing record-keeping with a developer, we kept cancelled sessions in the list instead of deleting them, so their history can still be traced.",
      hostLabel: "Host admin",
      hostAlt: "Session card on Tuesday, October 7 in the host calendar, labelled Canceled",
      guestLabel: "Guest · My Events",
      caption: "When a host cancels a session, it stays in the host’s records. Guests can see who cancelled it on their booking card.",
    },
  },

  outcome: {
    eyebrow: "Outcome",
    title: "What we built and what I owned",
    product: {
      label: "What we built",
      text: "We completed the host admin MVP, covering event setup, calendar-based session management, and cancellation updates for guests. The project ended before payment approval when the business changed direction.",
    },
    role: {
      label: "What I owned",
      text: "I joined as the UI designer. After the planner left, I helped define the MVP scope and priorities and worked with the developers on session states, available actions, and cancellation rules.",
    },
    questionLabel: "What I’d test next",
    question: "Could hosts tell, before taking action, how pausing bookings would differ from cancelling the session?",
  },
};

export const lmNav = [
  { label: "Design goal", href: "#goal", sections: ["intro", "goal"] },
  { label: "Event setup", href: "#setup", sections: ["setup"] },
  { label: "Calendar first", href: "#calendar", sections: ["calendar"] },
  { label: "Session status", href: "#status", sections: ["status"] },
  { label: "Cancellations & refunds", href: "#cancel", sections: ["cancel"] },
  { label: "Outcome", href: "#outcome", sections: ["outcome"] },
];

export const lmUi = {
  en: { navLabel: "Case study sections", back: "Back to work", backAll: "Back to all work", details: "Project details", related: "Next case study", relatedTitle: "Redesigning Job Search to Reduce Homepage Bounce Rate" },
  ko: { navLabel: "케이스 스터디 섹션", back: "프로젝트 목록으로", backAll: "전체 프로젝트 보기", details: "프로젝트 정보", related: "Next case study", relatedTitle: "홈 이탈률을 낮춘 일자리 탐색 개선" },
};
