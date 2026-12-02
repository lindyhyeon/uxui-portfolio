/**
 * Linemate Guest App case study — copy and media for /work/linemate-guest/.
 * Korean copy lives in linemateGuest.ko.ts with the same shape.
 * (The host admin is a separate case study, linked where host-side steps matter.)
 *
 * Media: put files in /public/images/linemate/ and set `src`.
 * A slot whose `src` is null is not rendered — the page never shows a placeholder.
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

/** Korean page: the earlier cover (Korean event page + location and refund policy). */
export const heroKo = { src: "/images/projects/linemate-guest.svg", ratio: 800 / 777 };

/** The My Events card (viewBox 455 × 463): the whole card, and the banner + status close-up. */
export const myEvents = {
  src: "/images/linemate/guest-my-events-canceled.svg",
  base: { w: 455, h: 463 },
  card: { x: 40, y: 24, w: 375, h: 383 },
  banner: { x: 56, y: 166, w: 343, h: 104 },
} satisfies { src: string; base: { w: number; h: number }; card: CropRect; banner: CropRect };

export const guestImages = {
  /* Supplied designs */
  hero: media(
    "G1",
    "Guest app: event details and My Events",
    "Two guest app screens: an event page with its host, schedule and session times, and My Events listing upcoming, attended and canceled bookings",
    760 / 777,
    "/images/projects/linemate-guest-en.svg",
  ),

  /* Slots for screens not supplied yet — hidden until `src` is set */
  hostSignup: media("G2", "Host sign-up: phone verification step (crop)", "Host sign-up with the phone verification step", 9 / 10),
  guestSignup: media("G3", "Guest sign-up: email form", "Guest sign-up with the email form", 9 / 16),
  emailNotice: media("G4", "Close-up: guest email field with its helper text", "Guest email field with the helper text about event updates", 16 / 7),
  inquiryEntry: media("G5", "Event details: where the private inquiry starts", "Event details screen with the entry point for a private inquiry to the host", 9 / 16),
} satisfies Record<string, CaseImage>;

export const guest = {
  meta: {
    title: "Linemate Guest App — Sign-up, questions before booking, and updates after · Lindy",
    description:
      "Case study: the Linemate guest app — email sign-up that works without a Korean phone number, private inquiries to hosts before booking, and cancellations made visible in My Events.",
  },

  hero: {
    eyebrow: "Event Platform · Guest App · Mobile",
    title: "Linemate Guest App",
    intro:
      "Linemate helps people discover and book events in Korea. I designed the guest experience from signing up and asking hosts questions to checking important updates after booking.",
    details: [
      { term: "Timeline", value: "2025.12–2026.05" },
      { term: "Role", value: "UX/UI Design · Product Planning" },
      { term: "Team", value: "Business 1 · Design 1 · Frontend 1 · Backend 1" },
      { term: "Status", value: "MVP completed · Ended before payment approval" },
    ],
    caption: "The guest app: an event page with its session times, and My Events, where guests keep track of their bookings.",
    flowLabel: "Guest journey",
    flow: [
      { step: "Sign up", mark: "01" },
      { step: "Discover events", mark: "" },
      { step: "View details", mark: "02" },
      { step: "Choose a session", mark: "" },
      { step: "Book and pay", mark: "" },
      { step: "View booking", mark: "03" },
    ],
    flowNote: "Numbers mark the three moments this case study covers.",
  },

  problem: {
    eyebrow: "The Problem",
    title: "What do guests need to sign up and stay informed?",
    body: [
      "Linemate events take place in Korea and are joined by both Korean and international guests. For the people hosting them, being a trustworthy organizer mattered. Some guests, though, might not be able to use Korean phone verification.",
      "After signing up, guests also needed a way to ask a host questions before booking, and to notice changes that affect whether they can attend — such as a cancellation — after booking.",
    ],
    stepsLabel: "Three moments in the guest journey",
    steps: ["Sign-up", "Before booking", "After booking"],
  },

  signup: {
    label: "01 Sign-up",
    title: "Phone verification for hosts, email sign-up for guests",
    situation:
      "A guest visiting from abroad wants to join an event in Seoul, but doesn’t have a Korean phone number.",
    body: [
      "Hosts were Korean users running events in Korea, so I applied phone verification to build trust in the people organizing events. For guests, I made email the standard way to sign up, so they could join without a Korean phone number.",
    ],
    compareLabel: "What each role needs to sign up",
    roles: [
      { role: "Host", method: "Phone verification", note: "Korean users running events in Korea" },
      { role: "Guest", method: "Email sign-up", note: "No Korean phone number needed" },
    ],
    noticeLabel: "Helper text under the guest email field",
    notice: "We’ll send event updates to this email address.",
    noticeCaption:
      "Guests learn that this address will be used for event updates at the moment they type it in.",
  },

  inquiry: {
    label: "02 Before booking",
    title: "Let guests ask the host before booking",
    situation:
      "A guest has read the event details but still has a question before deciding to book — for example, what to bring or how the event will run (a hypothetical example).",
    body: [
      "I added an entry point inside the event details so guests could send the host a private inquiry before deciding whether to book.",
    ],
    caption: "The private inquiry starts from the event details, where the guest is deciding whether to book.",
  },

  cancel: {
    label: "03 After booking",
    title: "Make cancellations visible in My Events",
    situation:
      "If the host cancels an event a guest has booked and the guest hasn’t checked their email, where will they find out?",
    body: [
      "I placed a red banner with a clear message at the top of the booking card in My Events, so guests can see both that the event was canceled and who canceled it, right in their booking history.",
    ],
    cardLabel: "My Events · Canceled",
    cardAlt: "My Events, Canceled tab: a booking card with the banner “The event was canceled by the host.”, a Canceled label and the event title struck through",
    closeLabel: "Close-up",
    closeAlt: "Close-up of the booking card: the red banner “The event was canceled by the host.” above the Canceled label and the struck-through event title",
    caption: "The banner states who canceled the event; the Canceled label and the struck-through title mark the booking itself.",
    hostLink: { text: "How hosts cancel a session and handle refunds", label: "Linemate Host Admin" },
  },

  scope: {
    eyebrow: "MVP Scope",
    title: "Collecting additional contact details was deferred",
    body: [
      "For cases where a host needs to reach a guest first, we considered asking guests for a phone number or social media account when they book. Hosts would then have had to manage a different way of reaching each guest, booking by booking, in the host admin. Weighing that operational load, we left it out of the MVP.",
    ],
    contrastLabel: "Who starts the contact",
    contrast: [
      { who: "Guest → Host", text: "A private inquiry from the event details, before booking.", status: "Designed" },
      { who: "Host → Guest", text: "Extra contact details collected at booking, so hosts could reach guests first.", status: "Deferred" },
    ],
  },

  outcome: {
    eyebrow: "Outcome",
    title: "What we built and what I owned",
    product: {
      label: "What we built",
      text: "We completed the Linemate MVP across the guest app and the host admin, including cancellation updates that reach guests in My Events. The project ended before payment approval when the business changed direction.",
    },
    role: {
      label: "What I owned",
      text: "I joined as the UI designer. After the planner left, I also took on MVP scoping and priorities. On the guest side, I designed the flows covered here: sign-up by role, the private inquiry entry point, and how cancellations appear in My Events.",
    },
    questionLabel: "What I’d test next",
    question: "Would guests who haven’t checked their email still notice the cancellation right away in My Events?",
  },
};

export const guestNav = [
  { label: "Problem", href: "#problem", sections: ["intro", "problem"] },
  { label: "01 Sign-up", href: "#signup", sections: ["signup"] },
  { label: "02 Before booking", href: "#inquiry", sections: ["inquiry"] },
  { label: "03 After booking", href: "#cancel", sections: ["cancel"] },
  { label: "MVP scope", href: "#scope", sections: ["scope"] },
  { label: "Outcome", href: "#outcome", sections: ["outcome"] },
];

export const guestUi = {
  en: { navLabel: "Case study sections", back: "Back to work", backAll: "Back to all work", details: "Project details", situation: "Situation", decision: "Decision" },
  ko: { navLabel: "케이스 스터디 섹션", back: "프로젝트 목록으로", backAll: "전체 프로젝트 보기", details: "프로젝트 정보", situation: "상황", decision: "결정" },
};
