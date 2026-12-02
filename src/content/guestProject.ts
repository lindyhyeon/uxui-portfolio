/**
 * Linemate Guest App — long-form case study in the JOI layout (preview at /work/linemate-guest-v2/).
 * Korean copy lives in guestProject.ko.ts with the same shape.
 * Inline marks: **bold** and `code`.
 *
 * Images: a slot whose `src` is null shows an empty frame of the right size until the file arrives.
 */
import type { CaseImage } from "./joi";

const img = (
  id: string,
  request: string,
  alt: string,
  ratio: number,
  src: string | null = null,
): CaseImage => ({
  id,
  request,
  alt,
  ratio,
  src,
});

export const gpImages = {
  loginKorean: img(
    "GP1",
    "Login screen for Korean guests",
    "Korean login screen: email and password fields, a host login link, and KakaoTalk and Google sign-in",
    338 / 731,
    "/images/linemate/guest-login-korean.svg",
  ),
  loginGlobal: img(
    "GP2",
    "Login screen for international guests",
    "Global login screen, Welcome Buddy!: email and password fields, a host login link, and Facebook and Google sign-in",
    338 / 731,
    "/images/linemate/guest-login-global.svg",
  ),
  stayInTouchEn: img(
    "GP3",
    "How Korean and international guests stay in touch",
    "Comparison. Korean guests: can usually verify a Korean number, more familiar with KakaoTalk or SMS alerts. International guests: may struggle to verify a Korean number, mainly communicate by email",
    1383 / 382,
    "/images/linemate/stay-in-touch-en.svg",
  ),
  stayInTouchKo: img(
    "GP3",
    "How Korean and international guests stay in touch (KR)",
    "",
    1143 / 382,
    "/images/linemate/stay-in-touch-ko.svg",
  ),
  hostSignup: img(
    "GP4",
    "Host sign-up screen",
    "Host sign-up, Profile step: profile photo, mobile number with Send code and Verify, display name, and agreements",
    375 / 828,
    "/images/linemate/host-signup-en.svg",
  ),
  guestSignup: img(
    "GP5",
    "Guest sign-up screen",
    "Guest sign-up, Join Us: email with Send Code and the helper text “We’ll send event updates to this email address.”, verification code, password, nationality, and agreements",
    375 / 802,
    "/images/linemate/guest-signup-en.svg",
  ),
  hostSignupKo: img(
    "GP4",
    "Host sign-up screen (KR)",
    "",
    375 / 828,
    "/images/linemate/host-signup-ko.svg",
  ),
  guestSignupKo: img(
    "GP5",
    "Guest sign-up screen (KR)",
    "",
    375 / 814,
    "/images/linemate/guest-signup-ko.svg",
  ),
  cancelCard: img(
    "GP6",
    "My Events booking card with a cancellation banner",
    "My Events, Canceled tab: the first booking card has the red banner “The event was canceled by the host.” above it; every card shows a Canceled label and a struck-through title",
    375 / 800,
    "/images/linemate/guest-cancel-list-en.svg",
  ),
  cancelCardKo: img(
    "GP6",
    "My Events booking card with a cancellation banner (KR)",
    "",
    375 / 800,
    "/images/linemate/guest-cancel-list-ko.svg",
  ),
  inquiry: img(
    "GP7",
    "Guest-to-host inquiry form",
    "Q&A tab on the event page: an Ask a question button and private questions to the host, with the host’s answers",
    375 / 765,
    "/images/linemate/guest-inquiry-en.svg",
  ),
  output: img(
    "GP8",
    "UI output",
    "Six guest app screens side by side: event details in Korean and English, booking history in Korean and My Events in English, and the home screens with popular and recommended events in Korean and English",
    1920 / 1080,
    "/images/linemate/guest-ui-output.svg",
  ),
  inquiryKo: img(
    "GP7",
    "Guest-to-host inquiry form (KR)",
    "",
    375 / 756,
    "/images/linemate/guest-inquiry-ko.svg",
  ),
} satisfies Record<string, CaseImage>;

/** Host admin prototype: write an announcement right after creating an event. */
/** Guest app prototype: the push notification, then the event info sheet in My Events. */
export const gpGuestNoticeVideo = {
  en: {
    src: "/videos/linemate/guest-announcement-m-en.mp4",
    poster: "/videos/linemate/guest-announcement-m-en-poster.jpg",
    ratio: 1080 / 2114,
  },
  ko: {
    src: "/videos/linemate/guest-announcement-m.mp4",
    poster: "/videos/linemate/guest-announcement-m-poster.jpg",
    ratio: 1080 / 2114,
  },
};

export const gpAnnouncementVideo = {
  en: {
    src: "/videos/linemate/host-announcement-en.mp4",
    poster: "/videos/linemate/host-announcement-en-poster.jpg",
    ratio: 1440 / 1024,
  },
  ko: {
    src: "/videos/linemate/host-announcement-2.mp4",
    poster: "/videos/linemate/host-announcement-2-poster.jpg",
    ratio: 1440 / 1024,
  },
};

export const gp = {
  meta: {
    title: "Linemate — Designing sign-up and event updates for global guests · Lindy",
    description:
      "Case study: designing sign-up and event updates for Korean and international guests on Linemate, an events platform in Korea.",
  },

  hero: {
    eyebrow: "LINEMATE · Guest App",
    titleLead: "Designing Sign-Up and Event Updates",
    titleAccent: "for Global Guests",
    meta: [
      { term: "Team", value: "Business 1 · Design 1 · Frontend 1 · Backend 1" },
      { term: "Role", value: "UX/UI Design · Product Planning" },
      { term: "Timeline", value: "2025.12–2026.05" },
    ],
    koreanLabel: "Korean guests",
    globalLabel: "International guests",
  },

  tocLabel: "In this case study",

  overview: {
    label: "01 / Overview",
    body: [
      "LineMate is a platform where Korean and international guests can find and book in-person events in Korea. My design took into account how guests were used to signing up for services, staying in touch, and receiving event updates.",
    ],
  },

  problem: {
    label: "02 / Problem",
    title:
      "Korean and international guests were used to different communication channels",
    body: [
      "Requiring guests to verify a Korean mobile number could make it difficult for some international guests to sign up. Email offered a common way to create an account, but relying on it for all event updates posed a different challenge. Korean guests who usually checked KakaoTalk or text messages for schedule updates could miss an important change.",
    ],
  },

  strategy: {
    label: "03 / Platform Research",
    title: "Sign-up and event updates on Korean and international platforms",
    body: [
      "To explore how guests could sign up without a Korean phone number and still receive important updates, I compared the sign-up options and notification channels other event platforms used.",
    ],
    stageLabel: "Topic",
    questionLabel: "What I wanted to know",
    findingLabel: "What I found",
    rows: [
      {
        stage: "Guest sign‑up",
        question: "Can guests sign up without a Korean mobile number?",
        finding:
          "Some platforms, including the Meetup app, offered email sign-up without phone verification.",
      },
      {
        stage: "Social login",
        question:
          "Which login options do Korean and international event platforms offer?",
        finding:
          "Kakao login was common on the Korean platforms I reviewed. Some international platforms offered Facebook login.",
      },
      {
        stage: "Event updates",
        question: "How do platforms keep guests informed after booking?",
        finding:
          "The Korean platforms I reviewed mainly used KakaoTalk or text messages. Some international platforms used both email and push notifications.",
      },
    ],
  },

  solutions: {
    label: "04 / Solutions",
    s1: {
      title:
        "01. Email sign-up for all guests, with Kakao or Facebook as an alternative",
      problem:
        "Phone verification could be a barrier for international guests without a Korean number.",
      body: [
        "I made email the default so all guests could sign up without a Korean phone number. Based on the login options I saw on other event platforms, I also offered Kakao login for Korean guests and Facebook login for international guests.",
      ],
      koreanTag: "Korean",
      globalTag: "Global",
      koreanCaption: "Sign up with email or Kakao",
      globalCaption: "Sign up with email or Facebook",
      note: "I considered collecting phone numbers after sign-up in case hosts and guests needed to contact each other. I left this out of the MVP to minimize the information guests had to provide.",
    },
    s2: {
      title: "02. Phone verification for hosts only",
      problem:
        "Guests may hesitate to attend an in-person event hosted by someone they’ve never met.",
      body: [
        "I wanted guests to feel comfortable signing up for an event with a host they hadn’t met. For the MVP, we planned to recruit hosts based in Korea who would run local events, so I made phone verification a required step in host registration.",
      ],
      hostTag: "Host",
      guestTag: "Guest",
      hostTitle: "Host sign-up — Phone verification required",
      guestTitle: "Guest sign-up — Email address only",
      notice:
        "I added a note beside the email field so guests would know how their address would be used as they entered it.",
      noticeText: "We’ll send event updates to this email address.",
    },
    s3: {
      title: "03. Cancellation notices by email and in My Events",
      problem:
        "Korean guests who usually check KakaoTalk or text messages may miss a cancellation email.",
      body: [
        "I designed the cancellation flow so guests would receive an email and see a banner at the top of the canceled event’s booking card. This way, they could tell at a glance which event had been canceled when they opened My Events.",
      ],
    },
  },

  communication: {
    label: "05 / Host–Guest Communication",
    title: "Designing how hosts and guests communicate",
    body: [
      "While designing sign-up and booking notifications, we also discussed how hosts and guests could contact each other directly. Guests needed a way to ask questions before booking, and hosts needed a way to tell attendees what to bring and when they could arrive.",
    ],
    q1: {
      title: "01. [Guests → Hosts] Event Q&A",
      body: [
        "We considered live chat, but our team didn’t have the development capacity to include it in the MVP. I designed a Q&A section on the event page so guests could ask the host a question while reading the event description and return to the same page to see the reply.",
      ],
    },
    q2: {
      title: "02. [Hosts → Guests] Event announcements",
      body: [
        "Hosts needed a way to share practical details, such as what to bring or how to enter the venue, with guests who had booked. I designed the flow so hosts could post an announcement and attendees could find it alongside the event location in My Events.",
      ],
      hostFlowTitle: "1. Host: posting an announcement",
      guestFlowTitle: "2. Guest: viewing the announcement",
      guestVideoLabel:
        "Guest app prototype: a push notification says “Your host updated the event notes.” The guest taps it, opens My Events, and taps Event Info. A bottom sheet slides up with the event location map and the host’s notices.",
      videoLabel:
        "Host admin prototype: after an event is created, a dialog offers to add a note for guests. The host clicks Add note, finishes typing the note, and clicks Post. The event list appears with the snackbar “Note posted.”",
    },
    note: {
      label: "",
      title: "Why hosts can add and edit announcements later",
      text: "The initial design gave hosts one chance to write an announcement when creating an event. But hosts might decide what attendees need to bring later, or the entry time might change. I revised the flow so hosts could post an announcement right after creating the event, or add or edit it later from their event list.",
    },
  },

  reflections: {
    label: "06 / Reflections",
    body: [
      "**My biggest question was which sign-up method and communication channel to offer guests who couldn’t easily use Korean phone verification or Kakao login.** To find options that fit our limited development resources, I compared event platforms in Korea and abroad, and learned how international services handled sign-up and booking updates.",
      "**I also wrote the Korean and English UI copy myself, with each audience’s context in mind.** The Korean tagline, which roughly means “Turn everyday life into a special experience,” became “DON’T BE A TRAVELER, BE A LOCAL” for English speakers. The login screen says “로그인” (Log in) in Korean and “Welcome Buddy!” in English. From the sign-up flow down to a single line on screen, this project was about what would feel familiar and natural to each user.",
    ],
  },

  next: {
    label: "Next case study",
    title: "Redesigning Job Search to Reduce Homepage Bounce Rate",
    href: "/work/allwork/index.html",
  },
};

export const gpToc = [
  { label: "Overview", href: "#overview" },
  { label: "Problem", href: "#problem" },
  { label: "Platform Research", href: "#strategy" },
  { label: "Solutions", href: "#solutions" },
  { label: "Host–Guest Communication", href: "#communication" },
  { label: "Reflections", href: "#reflections" },
];
