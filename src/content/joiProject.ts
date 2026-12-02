/**
 * JOI PROJECT — the restructured JOI case study (preview at /work/joi-project/).
 * Layout follows a long-form case-study tone: numbered sections, a sticky contents list,
 * a narrow reading column. Korean copy lives in joiProject.ko.ts with the same shape.
 *
 * Inline marks in copy: **bold** and `code` (UI names).
 * Images and videos are the existing JOI assets (see joi.ts).
 */
export const jp = {
  meta: {
    title: "JOI — Redesigning an IoT dashboard for issue monitoring · Lindy",
    description:
      "Case study: redesigning JOI’s IoT dashboard home so operators can see the status of multiple spaces at a glance and decide which issues to address first.",
  },

  hero: {
    eyebrow: "JOI · B2B IoT Dashboard",
    titleLead: "Redesigning an IoT Dashboard",
    titleAccent: "for Issue Monitoring",
    meta: [
      {
        term: "Team",
        value:
          "1 CTO · 1 Designer · 1 Frontend Developer · 1 Backend Developer",
      },
      {
        term: "Scope",
        value: "UX Planning · UI Design · Component Standardization",
      },
      { term: "Timeline", value: "2026.01–05" },
    ],
  },

  tocLabel: "In this case study",

  overview: {
    label: "01 / Overview",
    title: "From Device Control to Issue Monitoring",
    body: [
      "JOI lets users connect and control IoT devices from different manufacturers in one place. The original dashboard focused on finding and controlling individual devices, **making it difficult for operators to see at a glance which spaces needed attention.**",
      "As the project’s sole designer, I drew on feedback from the field and from customers to redesign the dashboard so operators could spot issues on the home screen and decide which ones to address first.",
    ],
  },

  discovery: {
    label: "02 / Field Insights",
    title: "Questions at CES led me to propose a dashboard redesign",
    body: [
      "During demos at CES 2026, visitors often asked who JOI was for and where it would be used. Visitors from B2B companies also asked where in the dashboard they could see whether a space or device had a problem.",
    ],
    quotes: [
      "“Is this for operators or for home use?”",
      "“If something goes wrong in a space or with a device, where do I check?”",
    ],
    after: [
      "I organized these questions into common needs and a key target user, then used them to propose a home screen built around operators. The CTO, the developers, and I agreed on that direction for the redesign.",
    ],
    needsLabel: "Common needs",
    needs: ["Managing many devices", "Monitoring for issues", "Responding quickly when problems occur"],
    targetLabel: "Key target",
    targetTitle: "B2B operators",
    targetText: "People who manage many smart devices and spaces and respond when issues occur",
    photoCaption: "Demonstrating JOI at the CES 2026 booth.",
  },

  flow: {
    label: "03 / Problem Definition",
    title: "I analyzed the operator’s workflow",
    body: [
      "I reviewed the existing dashboard from an operator’s perspective. Operators needed to spot issues quickly and decide which to address first, but the dashboard made it difficult to see at a glance where a problem was and how urgent it was. Based on this finding, we decided to **redesign the dashboard around monitoring and issue response.**",
    ],
    stepWord: "Step",
    solutionWord: "Solution",
    steps: [
      {
        title: "Check for problems",
        problem: "Late detection",
        detail: "Status information is scattered",
        solution: "Issues First",
      },
      {
        title: "Review alerts",
        problem: "Urgency unclear",
        detail: "Alerts have no severity levels",
        solution: "Severity Levels",
      },
      {
        title: "Investigate and respond",
        problem: "Too many steps",
        detail: "Several menus to navigate",
        solution: "Fewer Steps",
      },
    ],
  },

  solutions: {
    label: "04 / Solutions",
    s1: {
      title: "Spot Problem Devices at a Glance",
      body: [
        "I added **Error** and **Offline** labels to device cards so operators could scan the list and see which devices needed attention. On each device’s detail screen, I added a banner explaining what its status meant.",
      ],
      cardsCaption: "1. Error and Offline device cards",
      cardsAlt:
        "Four device cards side by side: On with a toggle at 100%, Off, Offline on a grey card with a disconnected-cloud icon, and Error in red with an alert icon",
      detailsCaption: "2. Error and Offline banners",
      detailTypes: [
        {
          type: "Error",
          device: "Device error",
          text: "A red banner asking operators to check the power and network connection.",
        },
        {
          type: "Offline",
          device: "Device offline",
          text: "A banner asking operators to check the connection, with a link to a troubleshooting guide.",
        },
      ],
      noteLabel: "MVP constraint",
      note: "I also proposed showing what caused each device error. Because the system couldn’t reliably determine the cause, the MVP provided guidance based on the device’s confirmed status.",
    },
    s2: {
      title: "Showing issues by urgency",
      body: [
        "The original dashboard grouped routine updates, such as device registrations, with alerts about potential problems. I redesigned the card as **Recent Issues** to show only Critical and Warning issues on the dashboard, with a count for each urgency level.",
      ],
      decision: {
        label: "Design decision",
        title: "Why show the issue count first?",
        body: "I also considered two other metrics: the number of devices with errors and the overall uptime rate. A device count alone could miss other issues, such as failed automations. Uptime was more meaningful for larger sites, and our main customers at the time were small and midsize businesses. With those factors in mind, I chose the issue count as the first metric operators see on the dashboard.",
      },
      after:
        "I applied the same severity categories across the full notification list, which includes Critical, Warning, and Info notifications.",
      beforeLabel: "Before",
      beforeText: "Routine updates and alerts appeared together",
      afterLabel: "After",
      afterText:
        "Issues needing attention and their urgency are visible at a glance",
    },
    s3: {
      title: "Fewer Steps to the Issue",
      body: [
        "I designed two paths from the home screen. Operators can open a specific issue or review all devices reporting errors.",
      ],
      videoA: "Recent Issues → Issue details",
      videoADesc:
        "Select an item in the Recent Issues card on the home screen to view its details without opening Notifications.",
      videoB: "Error count → Devices with errors",
      videoBDesc:
        "Select the error count in the Device Status card to open the device list with the Error filter applied. The list shows only devices with errors.",
      stepsLabel: "",
      stepsTitle: "Two fewer steps to investigate an issue from Home",
      beforeLabel: "Before",
      afterLabel: "After",
      before: [
        "Home",
        "Devices menu",
        "Apply Error filter",
        "Select device",
        "Device details",
      ],
      after: ["Home", "Select a recent issue", "Issue details"],
    },
  },

  feedback: {
    label: "05 / Feedback & Iteration",
    title: "I added a troubleshooting guide based on user feedback",
    body: [
      "After the redesign, I emailed four installation companies for feedback. One operator said they could tell when a device was offline but didn’t know what to check next.",
    ],
    quote: {
      text: "“I can see that it’s offline, but I don’t know how to fix it.”",
      cite: "Smart green wall operator",
    },
    after: [
      "Based on that feedback, I added an **offline troubleshooting guide** to the device detail screen. Operators could read the status message and see what to check next in the same place.",
    ],
    guideAlt:
      "Air conditioner detail screen in the Offline state: the Troubleshoot link in the Device offline banner opens a guide listing five things to check, ending with a contact for further help",
  },

  standard: {
    label: "06 / UI Standardization",
    title: "I standardized the UI across 21 device types",
    body: [
      "As more installation companies began using JOI, we added device types one by one to meet the needs of each site. With each addition, small differences crept into the card layouts. I compared the states and features of each device type, then created shared templates for cards and detail screens so we could apply the same standards to new devices.",
    ],
    steps: [
      {
        label: "01 / Analyze",
        text: "Compare device states, modes, and features",
      },
      {
        label: "02 / Define",
        text: "Define shared fields and type-specific display rules",
      },
      {
        label: "03 / Standardize",
        text: "Build reusable components for cards and detail screens",
      },
    ],
    cardsCaption: "1. Shared card components",
    cardTypes: [
      { name: "Toggle", alt: "Toggle cards: On at 100% and Off" },
      {
        name: "Button · Play / Pause",
        alt: "Button cards with play and stop buttons",
      },
      {
        name: "Step +/−",
        alt: "Step cards: 26°C with + and − buttons, in the on and off states",
      },
      {
        name: "Slider",
        alt: "Slider cards with a level bar: On at 100% and Off",
      },
    ],
    panelsCaption: "2. Device detail components",
    panelTypes: [
      {
        type: "Control Type",
        device: "Air conditioner",
        text: "Power, set temperature, and mode controls.",
      },
      {
        type: "Status Type",
        device: "Air quality sensor",
        text: "Readings to check at a glance, with no controls.",
      },
      {
        type: "Action Type",
        device: "Speaker",
        text: "Buttons that trigger an action: play, pause, and stop.",
      },
    ],
    icons: "3. Device icons",
    iconsNote:
      "While organizing the card components, I identified which device icons were missing and designed them.",
  },

  outcome: {
    label: "07 / Outcome",
    title:
      "Installation partners found it easier to spot problems on the home screen",
    quote: {
      text: "“Issues show up right on the home screen now, so it’s easier to see what’s wrong.”",
      cite: "Installation partner feedback",
    },
    items: [
      {
        figure: "2",
        unit: "fewer steps",
        lead: "Two fewer steps to investigate an issue from Home.",
        text: "Operators can open an issue directly from the home screen, skipping the Devices menu and the Error filter.",
      },
      {
        figure: "21",
        unit: "device types",
        lead: "A consistent UI across 21 device types.",
        text: "Shared layouts and rules for displaying device states gave the team a standard to use when adding new devices.",
      },
    ],
  },

  reflections: {
    label: "08 / Reflections",
    body: [
      "I proposed and led the dashboard redesign based on feedback from the field. Since the redesign involved adding or changing several features, I put together a presentation showing how the questions we heard at CES related to problems in the existing dashboard. It gave me a concrete way to explain the proposed changes to the CTO and the developers, and we agreed on what needed to change and why.",
      "With only a few installation partners, it was difficult to quantify the impact. Still, it was rewarding to hear that operators found it easier to spot issues on the home screen. Next time, I’d like to measure **how long it takes operators to notice a problem** and see **whether the guidance helps them choose the right next step**.",
    ],
  },

  next: {
    label: "Next case study",
    title: "Designing Sign-Up and Event Updates for Global Guests",
    href: "/work/linemate-guest/index.html",
  },
};

/** Contents list: label → anchor. Same labels in both languages (they match the section labels). */
export const jpToc = [
  { label: "Overview", href: "#overview" },
  { label: "Field Insights", href: "#discovery" },
  { label: "Problem Definition", href: "#flow" },
  { label: "Solutions", href: "#solutions" },
  { label: "Feedback & Iteration", href: "#feedback" },
  { label: "UI Standardization", href: "#standard" },
  { label: "Outcome", href: "#outcome" },
  { label: "Reflections", href: "#reflections" },
];
