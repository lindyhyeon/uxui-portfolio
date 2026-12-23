/**
 * Case studies — the single place to edit project content.
 * The home page shows category + title over the image on hover;
 * description is the one-line summary shown under the title.
 *
 * image.src : path under /public (e.g. "/images/projects/allwork.jpg").
 *             Leave null to leave the image area blank.
 * image.fit : "contain" keeps the whole UI visible (recommended for screenshots),
 *             "cover" fills the frame and may crop the edges.
 * backdrop  : solid color (or any CSS background) behind the image.
 *             Leave null for the default stone gray gradient.
 * href      : root path of the case study page (e.g. "/work/joi/"). Leave null
 *             until the page exists — the tile only becomes a link when this is set.
 */
export type Project = {
  slug: string;
  /** Product name shown above the title (optional). */
  name?: string;
  category: string;
  title: string;
  description: string;
  href: string | null;
  backdrop: string | null;
  image: {
    src: string | null;
    alt: string;
    fit?: "contain" | "cover";
  };
  /**
   * Optional close-ups cut from the main image (in its own units, e.g. the SVG viewBox),
   * shown over it on the tile — used for the calendar's session cards.
   */
  /** Optional looping phone recording shown instead of the image (cropped to the phone, on the backdrop colour). */
  video?: { src: string; poster: string };
  closeups?: { base: { w: number; h: number }; rects: { x: number; y: number; w: number; h: number }[]; alt: string };
};

/**
 * Light grey gradients behind each mockup, each with a faint tint taken from its own UI
 * (JOI: the dashboard's blue; Allwork: the search band's violet). Same tones as the case-study heroes.
 */
const TILE_BG = {
  joi: "radial-gradient(120% 100% at 50% 40%, #f2f5fb 0%, #e3e9f5 55%, #d3dcee 100%)",
  linemate: "radial-gradient(120% 100% at 50% 40%, #f1f3f6 0%, #e5e9ee 55%, #d8dde5 100%)",
  allwork: "radial-gradient(120% 100% at 50% 40%, #f3f4f9 0%, #e5e7f1 55%, #d6d9e8 100%)",
  meeting: "radial-gradient(120% 100% at 50% 40%, #f1f5f5 0%, #e3eceb 55%, #d4e0df 100%)",
};

export const projects: Project[] = [
  {
    slug: "meeting-room",
    category: "B2B · Web & Mobile",
    title: "Designing Meeting Room Automation Around Actual Use",
    description:
      "I connected meeting bookings with room occupancy so lights and climate control turn on and off based on how rooms are actually used.",
    href: "/work/meeting-room/index.html",
    backdrop: TILE_BG.meeting,
    image: { src: "/images/projects/meeting-room.png", alt: "Spaces screen with an enlarged Room 108 card marked Empty and a prompt asking whether the room is still in use", fit: "contain" },
  },
  {
    slug: "linemate-guest",
    category: "B2C · Mobile App",
    title: "Designing Sign-Up and\nEvent Updates for Global Guests",
    description:
      "For a global event platform, I designed how guests sign up and receive updates, taking into account how Korean and international guests log in and communicate.",
    href: "/work/linemate-guest/index.html",
    backdrop: TILE_BG.linemate,
    image: { src: "/images/projects/linemate-guest-logins.svg", alt: "Guest app: a push notification about updated event notes opens My Events, then the Event Information sheet with the location and the host’s notices", fit: "contain" },
    video: { src: "/videos/linemate/tile-guest-en.mp4", poster: "/videos/linemate/tile-guest-en-poster.jpg" },
  },
  {
    slug: "joi-dashboard",
    category: "B2B · Web Dashboard",
    title: "Redesigning an IoT Dashboard for Issue Monitoring",
    description:
      "I redesigned the dashboard using feedback from CES to help operators identify issues faster.",
    href: "/work/joi/index.html",
    backdrop: TILE_BG.joi,
    image: { src: "/images/projects/joi-dashboard.svg", alt: "IoT monitoring dashboard showing active issues, device status, automations and sensor trends", fit: "contain" },
  },
  {
    slug: "allwork",
    category: "B2C · Responsive Web",
    title: "Redesigning Job Search to Reduce Homepage Bounce Rate",
    description:
      "I redesigned the homepage of a job platform to reduce its bounce rate. After launch, the rate dropped by 7.39 percentage points.",
    href: "/work/allwork/index.html",
    backdrop: TILE_BG.allwork,
    image: { src: "/images/projects/allwork.svg", alt: "Job site homepage with a central job search bar and recommended job listings", fit: "contain" },
  },
];

/** Korean text for each project, keyed by slug. Images and links come from `projects`. */
export const projectsKo: Record<string, Pick<Project, "category" | "title" | "description"> & { alt: string; closeupsAlt?: string; src?: string; video?: Project["video"] }> = {
  "meeting-room": {
    category: "B2B · 웹·모바일",
    title: "실제 사용에 맞춰 움직이는\n회의실 자동화 설계",
    description: "회의 예약과 재실 상태를 연동해, 실제 회의실 사용에 맞춰 조명·냉난방이 자동으로 켜지고 꺼지는 흐름을 설계했습니다.",
    alt: "108호 회의실 카드가 ‘비어 있음’으로 확대된 공간 화면과, 회의실을 계속 사용하는지 묻는 팝업",
  },
  "joi-dashboard": {
    category: "B2B · 웹 대시보드",
    title: "이슈 모니터링 중심의\nIoT 대시보드 재설계",
    description: "CES 현장 피드백을 바탕으로 운영자가 이슈를 더 빨리 파악할 수 있도록 대시보드를 재구성했습니다.",
    alt: "진행 중인 이슈, 기기 상태, 자동화, 센서 추이를 보여주는 IoT 모니터링 대시보드",
    src: "/images/joi/ko/dashboard-final.svg",
  },
  "linemate-guest": {
    category: "B2C · 모바일 앱",
    title: "한국인과 외국인 게스트를 위한\n가입·안내 설계",
    description: "글로벌 모임 플랫폼에서 한국인과 외국인의 서로 다른 로그인·연락 방식을 고려하여 가입 및 안내 수단을 설계했습니다.",
    alt: "게스트 앱: ‘모임 안내가 업데이트됐어요!’ 푸시 알림을 눌러 신청 내역으로 들어가고, 모임 장소와 공지사항이 담긴 모임 안내 시트를 여는 화면",
    video: { src: "/videos/linemate/tile-guest-ko.mp4", poster: "/videos/linemate/tile-guest-ko-poster.jpg" },
  },
  allwork: {
    category: "B2C · 반응형 웹",
    title: "홈 이탈률을 낮춘\n일자리 탐색 개선",
    description: "구인구직 플랫폼의 홈 이탈률을 줄이기 위해 홈 화면을 개편했고, 배포 후 이탈률은 7.39%p 낮아졌습니다.",
    alt: "가운데에 일자리 검색창과 추천 공고가 있는 구인 사이트 홈페이지",
  },
};
