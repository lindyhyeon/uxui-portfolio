/**
 * JOI case study — all copy and image slots for /work/joi/.
 *
 * Images: put files in /public/images/joi/ and set `src` (e.g. "/images/joi/before-home.webp").
 * While `src` is null, a labeled placeholder reserves the space using `ratio` (width ÷ height).
 * Update `ratio` to the real image's proportions when you add it.
 */

export type CaseImage = {
  /** Request number shown on the placeholder, so missing assets are easy to match. */
  id: string;
  src: string | null;
  alt: string;
  ratio: number;
  /** What the placeholder asks for. */
  request: string;
};

const img = (id: string, request: string, alt: string, ratio: number, src: string | null = null): CaseImage => ({
  id,
  request,
  alt,
  ratio,
  src,
});

export const joiImages = {
  hero: img(
    "01",
    "Final home dashboard",
    "Redesigned JOI home dashboard: Recent Issues with a count of 3 (1 critical, 2 warnings), Device Status with 32 devices (29 online, 2 error, 1 offline), Automations, Sensor Trends and Recent Device Activity",
    886 / 563,
    "/images/joi/dashboard-final.svg",
  ),
  cesDemo: img(
    "20",
    "CES 2026: demo at the booth",
    "Demonstrating JOI to a visitor at the CES 2026 booth, with smart bulbs, a door sensor, a robot arm and a tablet running the dashboard",
    4 / 3,
    "/images/joi/ces-demo.webp",
  ),
  cesConversation: img(
    "21",
    "CES 2026: conversation with visitors",
    "Talking with visitors at the JOI booth at CES 2026",
    4 / 3,
    "/images/joi/ces-conversation.webp",
  ),
  before: img(
    "02",
    "Previous home dashboard (before redesign)",
    "Previous JOI home dashboard: Device Status, Recent Notifications, Automations, a sensor graph, and a Devices panel with on/off toggles for individual devices",
    886 / 563,
    "/images/joi/dashboard-before.svg",
  ),
  notificationsBefore: img(
    "22",
    "Before: Recent Notifications",
    "Previous Recent Notifications card mixing routine updates (1 device added, 2 devices removed) with alerts (a temperature spike, low battery)",
    262 / 201,
    "/images/joi/recent-notifications.svg",
  ),
  notificationList: img(
    "23",
    "Full notification list with Critical, Warning and Informational labels",
    "Full notification list grouped by day, with Critical, Warning and Info labels on each item and filters for All, Alerts and Updates",
    1353 / 846,
    "/images/joi/notification-list.svg",
  ),
  stateOn: img("S1", "Device card: On", "Device card in the On state: blue On label and an on toggle", 184 / 115, "/images/joi/state-on.svg"),
  stateOff: img("S2", "Device card: Off", "Device card in the Off state: grey Off label and an off toggle", 184 / 115, "/images/joi/state-off.svg"),
  stateOffline: img(
    "S3",
    "Device card: Offline",
    "Device card in the Offline state: a muted card with a crossed-out cloud icon and the label Offline",
    184 / 115,
    "/images/joi/state-offline.svg",
  ),
  stateError: img(
    "S4",
    "Device card: Error",
    "Device card in the Error state: a red alert icon and the label Error",
    184 / 115,
    "/images/joi/state-error.svg",
  ),
  errorDetail: img(
    "24",
    "Device detail in the Error state, with its status banner",
    "Air conditioner detail in the Error state: a red Device error banner advising to check the power and network connection, with controls shown dimmed",
    642 / 861,
    "/images/joi/error-detail.svg",
  ),
  deviceIcons: img(
    "25",
    "Device icon set",
    "Device icon set in active and inactive pairs, including air conditioner, plug, humidifier, sensors, bulb, speaker, blinds, siren, door and window",
    371 / 256,
    "/images/joi/device-icons.svg",
  ),
  activityIssues: img(
    "06",
    "Alternative: Devices with issues",
    "Exploration titled Device Errors, listing only devices in an error state",
    496 / 357,
    "/images/joi/activity-errors.svg",
  ),
  activityRecent: img(
    "07",
    "Alternative: Recently operated devices",
    "Exploration titled Recent Controls, listing recently operated devices and their on/off state",
    496 / 357,
    "/images/joi/activity-controls.svg",
  ),
  activityCombined: img(
    "08",
    "Selected: Recent device activity",
    "Selected Recent Activity section showing a sensor error alongside recently operated devices",
    496 / 357,
    "/images/joi/activity-recent.svg",
  ),
  pathAFrom: img(
    "09",
    "Home: Recent Issues",
    "Recent Issues on the home dashboard: a count of 3 (1 critical, 2 warnings), led by a critical temperature spike from 28.5 to 32.0°C",
    262 / 201,
    "/images/joi/recent-issues.svg",
  ),
  offlineState: img(
    "13",
    "Offline device state",
    "Air conditioner panel in the offline state, with a Device offline notice and a Troubleshoot link",
    642 / 861,
    "/images/joi/offline-device.svg",
  ),
  offlineGuide: img(
    "14",
    "Offline troubleshooting guide",
    "Troubleshoot offline device guide with five checks: device power, battery level, router and hub power, range, and recent router or Wi-Fi changes",
    586 / 484,
    "/images/joi/offline-guide.svg",
  ),
  cardStates: img(
    "19",
    "Device card component group",
    "Device card variants grouped by control type: Toggle, Play/Pause button, Step +/− and Slider, each shown in an on and an off state",
    774 / 393,
    "/images/joi/device-card-group.svg",
  ),
  panelAircon: img(
    "15",
    "Device panel: air conditioner",
    "Air conditioner panel: status and last update, a Status and Info tab, a power toggle, set temperature of 22°C, and Auto, Cool and Heat modes",
    538 / 639,
    "/images/joi/panel-aircon.svg",
  ),
  panelAirQuality: img(
    "16",
    "Device panel: air quality sensor",
    "Air quality sensor panel: the same header and tabs, a Good PM level summary, and readings for temperature, humidity, CO2, PM2.5, PM10 and VOC",
    553 / 627,
    "/images/joi/panel-air-quality.svg",
  ),
  panelSpeaker: img(
    "17",
    "Device panel: speaker",
    "Speaker panel: the same header and tabs, a Playing status, Play, Pause and Stop buttons, and volume at 30%",
    553 / 671,
    "/images/joi/panel-speaker.svg",
  ),
} satisfies Record<string, CaseImage>;

export type CaseVideo = {
  src: string;
  poster: string;
  /** Width ÷ height, to reserve space before the video loads. */
  ratio: number;
  /** Describes what happens in the video, for screen readers. */
  label: string;
};

/** Prototype recordings for the two direct routes (silent, a few seconds each). */
export const joiVideos = {
  pathA: {
    src: "/videos/joi/flow-issue-details.mp4",
    poster: "/videos/joi/flow-issue-details-poster.webp",
    ratio: 2000 / 1168,
    label: "Prototype: on the home dashboard, the Temperature spike item in Recent Issues is selected and its issue details open over the dashboard.",
  },
  pathB: {
    src: "/videos/joi/flow-error-list.mp4",
    poster: "/videos/joi/flow-error-list-poster.webp",
    ratio: 2000 / 1198,
    label: "Prototype: on the home dashboard, the Error count in Device Status is selected, the device list opens filtered to devices with errors, and an air conditioner’s error details are opened.",
  },
} satisfies Record<string, CaseVideo>;

export const joi = {
  meta: {
    title: "JOI — Redesigning JOI’s dashboard for issue monitoring · Lindy",
    description:
      "Case study: redesigning JOI’s IoT dashboard so operators can open an issue directly from home or go straight to the devices with errors.",
  },

  /* 1 — Overview: one product sentence → the core change → metadata → final dashboard */
  hero: {
    eyebrow: "B2B IoT · Web Application",
    title: "Redesigning JOI’s dashboard for issue monitoring",
    body: "JOI brings connected devices and automation into one workspace. Operators can now open an issue directly from the home dashboard or select the error count to see devices with errors.",
    metadata: [
      { term: "Role", value: ["Sole UX/UI Designer"] },
      { term: "Team", value: ["1 Designer · 1 Frontend Developer · 1 Backend Developer"] },
      { term: "Timeline", value: ["Dashboard: 2026.01–04", "Device components: 2026.05"] },
      { term: "Scope", value: ["UX Planning · UI Design · Interaction & State Definitions · Component Standardization"] },
      { term: "Status", value: ["Implemented"] },
    ],
    caption: "The redesigned home dashboard.",
  },

  /* 2 — The problem: the old task first */
  problem: {
    eyebrow: "The Problem",
    title: "Finding a device error meant leaving the dashboard",
    body: [
      "The previous home made individual device controls prominent, but to find a device with an error and check its details, operators had to go through several screens.",
    ],
    caption: "The previous home: on/off controls for individual devices took the space, with no direct route to a device error.",
    pathLabel: "Previous path to a device error",
    path: ["Home", "Devices", "Apply error filter", "Find affected device", "Open details"],
  },

  /* 3 — Why operators: heard → interpreted → agreed */
  operators: {
    eyebrow: "Why Operators",
    title: "Why we focused the dashboard on operators",
    steps: [
      {
        label: "What we heard",
        text: "At CES 2026, visitors repeatedly asked whether JOI was for homes or industrial sites. B2B conversations also surfaced the difficulty of managing devices and cloud services from different vendors.",
      },
      {
        label: "What I saw",
        text: "Across the partner use cases I reviewed, I saw a common task: knowing when something needed attention and where to look.",
      },
      {
        label: "What we agreed",
        text: "I proposed designing the dashboard around that task and agreed on the direction with the CTO and development team.",
      },
    ],
    photoCaption: "Demonstrating JOI at the booth, CES 2026.",
  },

  /* 4 — From issue to action (the centre of the page) */
  action: {
    eyebrow: "From Issue to Action",
    title: "Separating issues from routine updates, then making them one click away",
    body: [
      "The previous Recent Notifications card mixed routine updates, such as a device being added, with problems. The redesigned home shows Recent Issues: the total of Critical and Warning issues and the count for each severity. The full notification list uses the same categories, with Info for routine updates.",
    ],
    beforeLabel: "Before",
    beforeCaption: "Recent Notifications: routine updates and problems in one list.",
    afterLabel: "After",
    afterCaption: "Recent Issues: Critical and Warning issues, counted and labelled.",
    annotations: [
      { title: "Issue count", text: "How many issues need attention now." },
      { title: "By severity", text: "Critical and Warning counted separately." },
      { title: "Each issue", text: "Its reading and time, marked with its severity color." },
    ],
    listCaption: "The full notification list uses the same Critical, Warning and Info categories.",

    memo: {
      title: "Why lead with an issue count?",
      body: "I explored two device-level summaries: a count of devices needing attention and the percentage operating normally. For the smaller sites we were designing for, I judged that a count of issues, broken down by severity, would give operators a clearer starting point. We made that the headline on the Recent Issues card.",
      note: "Both device-level summaries were alternatives. Issues and devices are counted differently: the Device Status card separately shows how many devices are online, in error or offline.",
    },

    videosTitle: "The two questions operators start with",
    videos: [
      {
        key: "pathA",
        question: "What triggered this alert?",
        result: "Select a recent issue to open its details in one click.",
      },
      {
        key: "pathB",
        question: "Which devices have errors?",
        result: "Select the error count to open the device list with the error filter already applied.",
      },
    ],

    activity: {
      title: "Recent Device Activity: errors alongside everyday operations",
      body: "I compared three versions: devices with errors, recently controlled devices, and recent device activity. Because Recent Issues already shows what needs attention, I let Recent Device Activity show recent errors together with everyday device operations.",
      alternatives: [
        { title: "Devices with errors", selected: false },
        { title: "Recently controlled devices", selected: false },
        { title: "Recent device activity", selected: true },
      ],
    },
  },

  /* 5 — Device states & field feedback: identify → limit the guidance → act on feedback */
  states: {
    eyebrow: "Device States & Field Feedback",
    title: "From recognizing a device’s state to knowing what to check",
    identify: {
      label: "① Identify the state",
      text: "On and Off describe what a device is doing. Error and Offline describe a fault or a lost connection. Each state is named in text, and the two problem states also carry an icon, so they don’t rely on color alone.",
    },
    groups: [
      { label: "Operating state", text: "On / Off" },
      { label: "Fault or connection", text: "Error / Offline" },
    ],
    cards: ["On", "Off", "Offline", "Error"],
    limits: {
      label: "② Set what the system can say",
      title: "Working within diagnostic limits",
      text: "I proposed showing the specific cause of each device error, but the system could not identify causes consistently. For the MVP, rather than stating an unconfirmed cause, the detail view asks operators to check the power and network connection.",
      caption: "Device detail in the Error state, with its status banner.",
    },
    feedback: {
      label: "③ Act on field feedback",
      title: "Knowing a device was offline was only the first step.",
      text: "While reviewing feedback from four installation companies, the need for next steps to check came up. I added an offline troubleshooting guide, which was built into the product.",
      fromCaption: "The offline banner links to Troubleshoot.",
      toCaption: "The guide lists what to check.",
    },
  },

  /* 6 — Scaling across device types */
  devices: {
    eyebrow: "Scaling Across Device Types",
    title: "One shared structure across 21+ device types",
    body: [
      "JOI supported more than 21 device types. I set what every device shares and left room for what each one needs.",
    ],
    sharedLabel: "Shared",
    shared: ["Device name", "Icon", "State", "Basic detail-view structure"],
    specificLabel: "Specific to each device",
    cardCaption: "Device cards share the same name, icon and state layout, with a control suited to the device.",
    examples: [
      { label: "Air conditioner", text: "Temperature and mode controls" },
      { label: "Air quality sensor", text: "Measurements" },
      { label: "Speaker", text: "Playback and volume" },
    ],
    applied: "These shared rules were applied in development across 21+ device types.",
    iconsCaption: "While organizing the card components, I identified missing device icons and created them.",
  },

  /* 7 — Outcome */
  outcome: {
    eyebrow: "Outcome",
    title: "What changed, and what to verify next",
    body: "Operators can now open an issue from home in one click or go straight to a list of devices with errors. The team also implemented the offline troubleshooting guide and applied shared UI patterns across 21+ device types.",
    questionLabel: "Next question to verify",
    question: "Can operators use the offline guide to decide what to check next?",
    note: "Feedback since the guide was added has not been collected yet.",
  },
};

/** In-page navigation. Labels match the eyebrow of the section each link opens. */
export const joiNav = [
  { label: "Overview", href: "#overview", sections: ["overview"] },
  { label: "Problem", href: "#problem", sections: ["problem"] },
  { label: "Why operators", href: "#operators", sections: ["operators"] },
  { label: "Issue to action", href: "#action", sections: ["action"] },
  { label: "Device states", href: "#states", sections: ["states"] },
  { label: "Scaling", href: "#devices", sections: ["devices"] },
  { label: "Outcome", href: "#outcome", sections: ["outcome"] },
];
