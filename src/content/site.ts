/**
 * Site-wide content: name, hero, about text, photos and contact details.
 * Images live in /public/images/... and are referenced by absolute path.
 * Set a value to null (or leave a string empty) to hide it.
 */

export const site = {
  name: "Lindy",
  logo: "Lindy",
  title: "Lindy — UX/UI Designer",
  description:
    "Lindy is a UX/UI designer with a background in customer support, turning complex information and workflows into clear, intuitive experiences.",
};

export const hero = {
  // Large greeting (the page's main heading)
  title: "Hi, I’m Lindy",
  // Intro under the greeting. Each item is one line on tablet/desktop;
  // on phones the lines flow together and wrap naturally.
  intro: [
    "I’m a UX/UI designer with a",
    "background in customer support.",
    "I turn complex information and workflows",
    "into clear, intuitive experiences.",
  ],
  profileImage: {
    // e.g. "/images/profile/lindy.jpg" — a square photo works best.
    src: "/images/profile/lindy.jpg" as string | null,
    alt: "Portrait of Lindy",
  },
};

export const about = {
  // Main paragraphs, shown in the primary text color.
  // Wrap a phrase in **double asterisks** to set it one weight bolder.
  paragraphs: [
    "Before becoming a designer, **I spent nearly three years in customer support** and heard firsthand what users found frustrating. That experience made me want to design products that are easier to use.",
    "**I then joined an early-stage IoT startup as its only designer,** where I led UX and UI design for its B2B product. I organize complex information and present it in ways that make sense to users.",
  ],
  // Personal note, shown in the secondary text color after the paragraphs.
  personal: "Outside of design, I enjoy traveling and capturing the places I visit through photography.",
};

export type Photo = {
  src: string | null;
  alt: string;
  /** Width / height of the photo, so it keeps its original proportions. */
  ratio: number;
};

/**
 * About photo strip. Replace src with e.g. "/images/about/reading.jpg"
 * and set ratio to the photo's width ÷ height (3/2 landscape, 4/5 portrait…).
 */
export const aboutPhotos: Photo[] = [
  { src: "/images/about/beach-shade.webp", alt: "People reading on the grass under a palm tree, with a sandy beach and the sea beyond", ratio: 1333 / 2000 },
  { src: "/images/about/beach-shore.webp", alt: "Beachgoers in chairs and under umbrellas looking out at a turquoise sea", ratio: 2000 / 1333 },
  { src: "/images/about/highway-drive.webp", alt: "View through a car windshield of a highway, an I-15 sign and desert mountains", ratio: 2000 / 1125 },
  { src: "/images/about/stone-bridge.webp", alt: "A couple walking hand in hand beside a stone arch bridge marked Mojeongyo", ratio: 2000 / 1333 },
  { src: "/images/about/tree-path.webp", alt: "People strolling along a sunlit path under tall trees beside a stone wall", ratio: 2000 / 1333 },
];

export const contact = {
  heading: "Have a project in mind?",
  linkText: "Let’s connect.",
  // Add your details here. Links without a value are not shown.
  email: "limheon2004@gmail.com" as string,
  linkedin: "https://www.linkedin.com/in/jihyeonlim" as string,
};

/**
 * Path from the current page back to the site root.
 * Each HTML page sets it on <html data-root="…">: "" for the home page,
 * "../../" for /work/joi/. This keeps every link relative, so the site works
 * from any folder or host without server rewrites.
 */
export const ROOT: string = document.documentElement.dataset.root ?? "";

/** Resolves a root path ("/images/…", "/work/joi/") from the current page. */
export function asset(path: string): string {
  return `${ROOT}${path.replace(/^\//, "")}`;
}

/** Link to a section of the home page ("#work") from any page. */
export function homeHref(hash: string): string {
  // Name the file explicitly: some static hosts don't serve a folder's index.html.
  return ROOT ? `${ROOT}index.html${hash}` : hash;
}

/* ————————————————————————————————————————————————
 * Korean (KR) — same shape as the English content above.
 * Edit these when you change the English text.
 * ———————————————————————————————————————————————— */

export const heroKo: typeof hero = {
  title: "안녕하세요, 린디입니다",
  intro: [
    "고객 지원 경험을 바탕으로",
    "복잡한 업무 흐름을 직관적으로 설계하는",
    "UX/UI 디자이너입니다.",
  ],
  profileImage: { ...hero.profileImage, alt: "린디의 프로필 사진" },
};

export const aboutKo: typeof about = {
  paragraphs: [
    "**약 3년간의 고객 지원 업무를 통해** 사용자의 불편을 직접 마주하며,\n‘불편 없이 쓸 수 있는 서비스’를 만들겠다는 목표로 디자인을 시작했습니다.",
    "**이후 초기 IoT 스타트업의 유일한 디자이너로 합류해**\nB2B 제품 전반의 UX/UI를 설계했습니다.\n복잡한 데이터와 기능을 사용자가 직관적으로 이해할 수 있는 화면으로 풀어냅니다.",
  ],
  personal: "디자인을 하지 않을 때는 주로 여행을 떠나고,\n그 순간들을 사진으로 남기며 영감을 얻습니다.",
};

/** Korean alt text for the About photos, in the same order as aboutPhotos. */
export const aboutPhotoAltsKo = [
  "야자수 그늘 아래 잔디에서 책을 읽는 사람들, 그 너머로 보이는 모래사장과 바다",
  "청록빛 바다를 바라보며 의자와 파라솔 아래에 모인 해변의 사람들",
  "자동차 앞유리 너머로 보이는 고속도로, I-15 표지판과 사막의 산",
  "'모전교'라고 적힌 돌다리 옆을 손잡고 걷는 부부",
  "돌담 옆, 키 큰 나무 아래 햇살이 드는 길을 걷는 사람들",
];

export const contactKo: typeof contact = {
  ...contact,
  heading: "함께할 프로젝트가 있나요?",
  linkText: "편하게 연락 주세요.",
};

/** Interface labels used across the site. */
export const ui = {
  en: {
    skip: "Skip to content",
    navLabel: "Main",
    nav: { work: "Work", about: "About", contact: "Contact" },
    menu: "Menu",
    close: "Close",
    workTitle: "Work",
    viewCase: "View case study",
    aboutTitle: "About",
    photos: "Photos",
    photo: "Photo",
    pausePhotos: "Pause photos",
    playPhotos: "Play photos",
    profilePlaceholder: "Profile photo placeholder",
    email: "Email",
    linkedin: "LinkedIn",
    newTab: " (opens in a new tab)",
    language: "Language",
  },
  ko: {
    skip: "본문으로 건너뛰기",
    navLabel: "주요 메뉴",
    nav: { work: "프로젝트", about: "소개", contact: "연락처" },
    menu: "메뉴",
    close: "닫기",
    workTitle: "프로젝트",
    viewCase: "View case study",
    aboutTitle: "소개",
    photos: "사진",
    photo: "사진",
    pausePhotos: "사진 멈추기",
    playPhotos: "사진 재생",
    profilePlaceholder: "프로필 사진 자리",
    email: "이메일",
    linkedin: "LinkedIn",
    newTab: " (새 탭에서 열림)",
    language: "언어",
  },
};

export const pageTitles = {
  home: { en: site.title, ko: "Lindy — UX/UI 디자이너" },
};
