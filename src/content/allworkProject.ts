/**
 * Allwork — long-form case study in the JOI layout (/work/allwork/).
 * Korean copy lives in allworkProject.ko.ts with the same shape (type AwContent).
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

export const awImages = {
  home: img(
    "AW1",
    "Redesigned homepage",
    "Redesigned Allwork homepage: the headline “Everything for career change and re-employment in midlife, Allwork”, a search bar with example job types, an AI career guidance banner, and Jobs for You listings",
    993 / 672,
    "/images/projects/allwork.svg",
  ),
  homeBefore: img(
    "AW2",
    "Original homepage (AS IS)",
    "Original Allwork homepage: the headline “What job is right for me?”, a search bar, four situation buttons (general job seeker, self-employed, career break, veteran), and side buttons for an AI assessment and AI career advice",
    1302 / 732,
    "/images/allwork/home-before.svg",
  ),
  uiAfter: img(
    "AW4",
    "Redesigned job listings and detail",
    "Redesigned job listings and a job posting: a search bar, job and region filters, a list of openings, and a detail panel with key terms, an Apply button in the primary blue, and tabs, with the primary palette laid over it: 100 #2947A8, 200 #2F4FB8, 300 #6F8FDD, 400 #DCE6FA",
    1262 / 737,
    "/images/allwork/ui-after-color.svg",
  ),
} satisfies Record<string, CaseImage>;

export type AwContent = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    meta: { term: string; value: string }[];
  };
  tocLabel: string;
  overview: { label: string; body: string[] };
  problem: {
    label: string;
    title: string;
    body: string[];
    stats: { value: string; label: string; note?: string }[];
    insight: { lead: string; text: string };
    chartTitle: string;
    bars: { label: string; value: number }[];
  };
  definition: {
    label: string;
    title: string;
    body: string[];
    quotes: string[];
    gaLead: string;
    stats: { value: string; label: string }[];
    after: string[];
    hypothesis: { lead: string; text: string };
  };
  strategy: {
    label: string;
    title: string;
    issueLabel: string;
    directionLabel: string;
    rows: { issue: string; lead: string; text: string }[];
  };
  solutions: {
    label: string;
    s1: {
      title: string;
      body: string[];
      points: { lead: string; text: string }[];
      beforeLabel: string;
      beforeText: string;
      afterLabel: string;
      afterText: string;
    };
    s2: {
      title: string;
      body: string[];
      beforeTitle: string;
      afterTitle: string;
      keptLabel: string;
      removedLabel: string;
      addedLabel: string;
      removedNote: string;
      newTag: string;
      kept: string[];
      removed: string[];
      added: string;
    };
    s3: {
      title: string;
      body: string[];
      points: { lead: string; text: string }[];
      beforeLabel: string;
      afterLabel: string;
    };
  };
  outcome: {
    label: string;
    title: string;
    body: string[];
    chartTitle: string;
    before: { label: string; period: string; value: number };
    after: { label: string; period: string; value: number };
    change: string;
  };
  reflections: { label: string; body: string[] };
  next: { label: string; title: string; href: string };
};

export const aw: AwContent = {
  meta: {
    title:
      "Allwork — Redesigning job search to reduce homepage bounce rate · Lindy",
    description:
      "Case study: redesigning how job seekers in their 40s and 50s start a search on Allwork, cutting the homepage bounce rate from 27% to 19.61%.",
  },

  hero: {
    eyebrow: "ALLWORK · Responsive Web",
    titleLead: "Redesigning Job Search",
    titleAccent: "to Reduce Homepage Bounce Rate",
    meta: [
      {
        term: "Team",
        value:
          "1 PM · 1 Designer · 1 HTML/CSS Developer · 1 Frontend Developer",
      },
      { term: "Role", value: "Data analysis (Google Analytics) · UI design" },
      { term: "Timeline", value: "2024.07–09" },
    ],
  },

  tocLabel: "In this case study",

  overview: {
    label: "01 / Overview",
    body: [
      "Allwork is a job platform for job seekers in their 40s and 50s. Using usability research and Google Analytics (GA) data, I redesigned how visitors search for jobs from the homepage and reduced the homepage bounce rate.",
    ],
  },

  problem: {
    label: "02 / Problem",
    title: "Job seekers were leaving before they opened a listing.",
    body: [
      "On Allwork, the path to an application starts on the homepage. Job seekers find an opening, review the role and working conditions, and decide whether to apply. When I compared pages, the homepage had the highest bounce rate. This made it the first place to investigate.",
    ],
    stats: [
      { value: "27%", label: "Homepage bounce rate" },
      { value: "6.8%", label: "Job detail page bounce rate" },
    ],
    insight: {
      lead: "What I wanted to understand",
      text: "Was it clear how to start looking for a job from the homepage?",
    },
    chartTitle: "Bounce rate by page",
    bars: [
      { label: "Homepage", value: 27 },
      { label: "Job details", value: 6.8 },
    ],
  },

  definition: {
    label: "03 / Problem Definition",
    title: "It was hard to tell where to start a job search",
    body: [
      "In a usability study with 20 participants aged 40 and older, **29 comments mentioned a lack of relevant information**. Participants also described a homepage so crowded with content that its purpose was hard to recognize.",
    ],
    quotes: [
      "“There’s too much content I don’t need.”",
      "“It’s hard to tell what this site is for.”",
    ],
    gaLead:
      "GA data helped put those comments in context. Job-related menus accounted for a large share of clicks, and searches and listing views showed how often visitors explored openings.",
    stats: [
      { value: "73.7%", label: "Job-related menu click share" },
      { value: "95,621", label: "Job searches" },
      { value: "53,439", label: "Job listing views" },
    ],
    after: [
      "Together, these findings suggested that job seekers knew what they wanted to find, but the search options were easy to overlook among the other buttons and content.",
    ],
    hypothesis: {
      lead: "Hypothesis",
      text: "If visitors could see where to start a search and find relevant openings more easily, fewer would leave the homepage.",
    },
  },

  strategy: {
    label: "04 / UX Strategy",
    title: "I focused on three changes to make job search easier to navigate.",
    issueLabel: "Issue",
    directionLabel: "Design direction",
    rows: [
      {
        issue:
          "The search bar, situation-based options, and AI tools competed for attention.",
        lead: "Simplify search",
        text: "Offer direct search and job recommendations.",
      },
      {
        issue: "Job listings appeared alongside content that drew few clicks.",
        lead: "Prioritize listings",
        text: "Give openings and recommendations more space on the homepage.",
      },
      {
        issue: "Button colors and text sizes varied across pages.",
        lead: "Standardize the UI",
        text: "Use consistent styles for key information and actions.",
      },
    ],
  },

  solutions: {
    label: "05 / Solutions",
    s1: {
      title: "Four ways to start a job search, down to two",
      body: [
        "The original homepage gave visitors four places to start. They could enter a search term, choose their current situation, take an AI assessment, or get AI career advice. I removed the separate situation-selection step and combined the two AI tools into one entry point. Visitors could then **search directly or get personalized job recommendations through AI career guidance**.",
      ],
      points: [
        {
          lead: "Homepage headline",
          text: "“Changing careers or returning to work in your 40s or 50s?” made it clear who Allwork was for.",
        },
        {
          lead: "Search bar",
          text: "Examples such as “security,” “cleaning,” “construction,” and “driving” showed visitors that they could search by type of work.",
        },
        {
          lead: "AI career guidance",
          text: "The prompt “Get job recommendations that match my needs” sat below the search bar and made the benefit of the tool clear before visitors clicked.",
        },
      ],
      beforeLabel: "Before",
      beforeText: "Four places to start a search",
      afterLabel: "After",
      afterText: "Search directly or get recommendations",
    },
    s2: {
      title: "Fewer homepage sections, more relevant jobs",
      body: [
        "Three sections each had a click-through rate below 10%. I removed them from the homepage, kept the job and training sections, and added **“Jobs for You”** so visitors could browse openings suited to them.",
      ],
      beforeTitle: "AS IS",
      afterTitle: "TO BE",
      keptLabel: "Kept",
      removedLabel: "Removed from the homepage",
      addedLabel: "Added",
      removedNote: "Low-engagement sections (CTR under 10%)",
      newTag: "NEW",
      kept: ["Latest Jobs", "Top 5 Job Categories", "Training Opportunities"],
      removed: [
        "Employment Law Basics",
        "Career Change Stories",
        "Return-to-Work Success Stories",
      ],
      added: "Jobs for You",
    },
    s3: {
      title: "A consistent UI across job listings and detail pages",
      body: [
        "I standardized colors, type sizes, and components so job seekers could recognize key information and actions as they moved between pages.",
      ],
      points: [
        {
          lead: "Color",
          text: "Simplified the palette and used the same color for primary actions across pages.",
        },
        {
          lead: "Typography",
          text: "Set consistent sizes for headings and body text so the structure of each page was easier to follow.",
        },
        {
          lead: "Components",
          text: "Standardized the appearance of recurring elements, including buttons, input fields, and tabs.",
        },
      ],
      beforeLabel: "Before",
      afterLabel: "After",
    },
  },

  outcome: {
    label: "06 / Outcome",
    title: "The homepage bounce rate fell from 27% to 19.61%.",
    body: [
      "I compared GA data from the 30 days before launch with the 30 days after launch. The homepage bounce rate was **7.39 percentage points lower** after the redesign.",
    ],
    chartTitle: "Homepage bounce rate before and after launch",
    before: { label: "Before launch", period: "Jul 22–Aug 20", value: 27 },
    after: { label: "After launch", period: "Aug 21–Sep 19", value: 19.61 },
    change: "↓ 7.39 percentage points",
  },

  reflections: {
    label: "07 / Reflections",
    body: [
      "The search, content, and UI changes launched together, so I couldn’t isolate how much each contributed to the drop in bounce rate. Next time, I’d define a metric for each change during design and track how often visitors start a search or open a recommended listing.",
    ],
  },

  next: {
    label: "Next case study",
    title: "Designing Meeting Room Automation Around Actual Use",
    href: "/work/meeting-room/index.html",
  },
};

export const awToc = [
  { label: "Overview", href: "#overview" },
  { label: "Problem", href: "#problem" },
  { label: "Problem Definition", href: "#definition" },
  { label: "UX Strategy", href: "#strategy" },
  { label: "Solutions", href: "#solutions" },
  { label: "Outcome", href: "#outcome" },
  { label: "Reflections", href: "#reflections" },
];
