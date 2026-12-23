/**
 * Allwork long-form case study — Korean (KR). Same shape as `aw` in allworkProject.ts.
 */
import type { AwContent, awImages } from "./allworkProject";

export const awKo: AwContent = {
  meta: {
    title: "올워크 — 홈 이탈률을 낮춘 일자리 탐색 개선 · Lindy",
    description:
      "케이스 스터디: 사용성 조사와 GA 데이터를 바탕으로 40·50대 구직자의 채용 탐색 과정을 개선해 홈 이탈률을 27%에서 19.61%로 낮췄습니다.",
  },

  hero: {
    eyebrow: "ALLWORK · 반응형 웹",
    titleLead: "홈 이탈률을 낮춘",
    titleAccent: "일자리 탐색 개선",
    meta: [
      {
        term: "Team",
        value: "PM 1명 · 디자이너 1명 · 퍼블리셔 1명 · 프론트엔드 개발자 1명",
      },
      { term: "Role", value: "GA 데이터 분석 · UI 디자인" },
      { term: "Timeline", value: "2024.07–09" },
    ],
  },

  tocLabel: "In this case study",

  overview: {
    label: "01 / Overview",
    body: [
      "올워크는 40·50대 구직자를 위한 채용 플랫폼입니다.\n사용성 조사와 Google Analytics(GA) 데이터를 바탕으로, 홈에서 일자리를 검색하는 과정을 개선하고 홈 이탈률을 개선했습니다.",
    ],
  },

  problem: {
    label: "02 / Problem",
    title: "채용 정보 진입 전, 홈에서 이탈하는 사용자",
    body: [
      "올워크에서 구직자는 홈에서 일자리를 찾고, 관심 있는 공고의 근무 조건을 확인한 뒤 입사지원으로 이어집니다.\n화면별 이탈률을 살펴보니 홈은 27%, 채용 상세 페이지는 6.8%였습니다. 공고를 열어보기 전 단계에서 이탈률이 가장 높았기 때문에, 먼저 홈에서 무엇이 탐색을 어렵게 하는지 살펴봤습니다.",
    ],
    stats: [
      { value: "27%", label: "홈 화면 이탈률", note: "가장 높음" },
      {
        value: "6.8%",
        label: "채용 상세 진입 시 이탈률",
        note: "비교적 안정적",
      },
    ],
    insight: {
      lead: "Insight",
      text: "홈의 진입 구조가 높은 이탈률에 영향을 주고 있다.",
    },
    chartTitle: "화면별 이탈률",
    bars: [
      { label: "홈", value: 27 },
      { label: "채용 상세", value: 6.8 },
    ],
  },

  definition: {
    label: "03 / Problem Definition",
    title: "홈에서 일자리를 어디서부터 찾아야 할지 알기 어려웠습니다",
    body: [
      "40대 이상 사용자 20명을 대상으로 한 사용성 조사에서는 **‘원하는 정보 부족’에 해당하는 의견이 29건** 나왔습니다. 참여자들은 홈에 콘텐츠가 많아 오히려 어떤 서비스인지 파악하기 어렵다고 이야기했습니다.",
    ],
    quotes: [
      "“불필요한 콘텐츠가 너무 많아요.”",
      "“무슨 사이트인지 파악이 어려워요.”",
    ],
    gaLead: "GA 데이터에서는 사용자가 홈에서 주로 찾는 정보가 드러났습니다.",
    stats: [
      { value: "73.7%", label: "채용 관련 메뉴 클릭 비율" },
      { value: "95,621회", label: "채용 정보 검색" },
      { value: "53,439회", label: "채용 상세 조회" },
    ],
    after: [
      "두 결과를 종합해 보면, 사용자의 관심은 채용 정보에 집중되어 있었지만 기존 홈에서는 여러 탐색 버튼과 콘텐츠 사이에서 일자리를 찾는 경로가 눈에 띄지 않았습니다. 이를 바탕으로 **검색 경로를 단순화하고 채용 정보를 우선해서 보여주면 홈 이탈률이 낮아질 것**이라는 가설을 세웠습니다.",
    ],
    hypothesis: {
      lead: "가설",
      text: "“채용 정보 중심으로 홈을 재구성하면 이탈률이 낮아질 것이다.”",
    },
  },

  strategy: {
    label: "04 / UX Strategy",
    title:
      "구직자가 홈에서 공고를 찾는 흐름에 맞춰 세 가지 개선 방향을 정했습니다.",
    issueLabel: "기존 화면의 문제",
    directionLabel: "개선 방향",
    rows: [
      {
        issue: "검색창·상황 선택·AI 기능으로 분산된 탐색 경로",
        lead: "탐색 경로 단순화",
        text: "검색과 추천, 두 경로로 정리",
      },
      {
        issue: "채용 정보와 이용률이 낮은 콘텐츠가 한 화면에 혼재",
        lead: "채용 정보 우선 배치",
        text: "공고와 맞춤 일자리를 홈에서 먼저 노출",
      },
      {
        issue: "페이지마다 다른 버튼 색상과 글자 크기",
        lead: "UI 기준 통일",
        text: "주요 정보와 버튼을 화면마다 일관되게 표시",
      },
    ],
  },

  solutions: {
    label: "05 / Solutions",
    s1: {
      title: "일자리 탐색 경로를 4개에서 2개로",
      body: [
        "기존 홈에는 검색창, 상황 선택, AI 검사, AI 상담까지 네 가지 선택지가 있었습니다. 상황 선택 버튼을 없애고 AI 검사와 상담을 하나로 묶어, **직접 검색하거나 AI 재취업 상담으로 일자리를 추천받는 두 가지 경로**로 정리했습니다.",
      ],
      points: [
        {
          lead: "메인 문구",
          text: "‘중장년 직무 전환 및 재취업의 모든 것, 올워크’라는 문구로 누구를 위한 서비스인지 첫 화면에서 알 수 있게 했습니다.",
        },
        {
          lead: "검색창",
          text: "‘경비, 미화, 건설, 운전’처럼 익숙한 직종을 예시로 넣어 어떤 검색어를 입력할 수 있는지 안내했습니다.",
        },
        {
          lead: "AI 재취업 상담",
          text: "검색창 아래에 ‘내 상황에 맞는 일자리 추천 받기’를 배치해 상담을 통해 무엇을 얻을 수 있는지 보여줬습니다.",
        },
      ],
      beforeLabel: "기존",
      beforeText: "탐색 경로 4개",
      afterLabel: "개선",
      afterText: "직접 검색 · AI 추천, 2개 경로",
    },
    s2: {
      title: "홈 콘텐츠를 6개에서 4개로 줄이고 맞춤 일자리 추가",
      body: [
        "GA 데이터에서 클릭률이 10% 미만이었던 콘텐츠 3개를 홈에서 제외했습니다. 기존의 ‘최신 일자리’와 ‘직종 BEST 5’는 유지하고, 구직자가 자신에게 맞는 공고도 살펴볼 수 있도록 ‘맞춤 일자리’를 추가했습니다.",
      ],
      beforeTitle: "AS IS",
      afterTitle: "TO BE",
      keptLabel: "유지",
      removedLabel: "홈에서 제외",
      addedLabel: "새로 추가",
      removedNote: "클릭률 10% 미만 저조회 콘텐츠",
      newTag: "NEW",
      kept: ["최신 일자리", "직종 BEST 5", "교육 정보"],
      removed: ["노무상식", "직무 전환 사례", "재취업 성공 사례"],
      added: "맞춤 일자리",
    },
    s3: {
      title: "공고 목록과 상세 화면의 UI 통일",
      body: [
        "구직자가 공고 목록에서 상세 화면으로 이동해도 주요 정보와 버튼을 쉽게 알아볼 수 있도록 색상, 글자 크기, 컴포넌트 스타일을 통일했습니다.",
      ],
      points: [
        {
          lead: "컬러",
          text: "화면마다 다르게 쓰이던 색을 정리하고 주요 버튼의 색상 통일",
        },
        {
          lead: "타이포그래피",
          text: "제목과 본문의 역할에 맞춰 글자 크기와 위계 정리",
        },
        {
          lead: "컴포넌트",
          text: "여러 화면에서 반복되는 버튼·입력창·탭의 스타일 통일",
        },
      ],
      beforeLabel: "기존",
      afterLabel: "개선",
    },
  },

  outcome: {
    label: "06 / Outcome",
    title: "개편 후 홈 이탈률이 27%에서 19.61%로 낮아졌습니다.",
    body: [
      "배포 전후 각각 30일간의 GA 데이터를 비교한 결과, 홈 이탈률은 **7.39%p 감소**했습니다.",
    ],
    chartTitle: "배포 전후 홈 이탈률",
    before: { label: "배포 전", period: "7월 22일–8월 20일", value: 27 },
    after: { label: "배포 후", period: "8월 21일–9월 19일", value: 19.61 },
    change: "7.39%p 감소",
  },

  reflections: {
    label: "07 / Reflections",
    body: [
      "검색 영역과 홈 콘텐츠, UI를 함께 개편해 각 변화가 이탈률 감소에 얼마나 기여했는지는 구분하기 어려웠습니다. 다음에는 설계 단계에서 검색 시작률과 맞춤 공고 클릭률을 정해, 각 개선안이 사용자 행동에 미친 영향까지 확인하고 싶습니다.",
    ],
  },

  next: {
    label: "Next case study",
    title: "실제 사용에 맞춰 움직이는 회의실 자동화 설계",
    href: "/work/meeting-room/index.html",
  },
};

/** Korean alt text. Files and sizes stay in allworkProject.ts. */
export const awImageTextKo: Record<
  keyof typeof awImages,
  { alt: string; request: string }
> = {
  home: {
    request: "개선한 홈",
    alt: "개선한 올워크 홈: ‘중장년 직무 전환 및 재취업의 모든 것, 올워크’ 문구, 직종 예시가 들어간 검색창, AI 재취업 상담 배너, 맞춤 일자리 정보",
  },
  homeBefore: {
    request: "기존 홈 (AS IS)",
    alt: "기존 올워크 홈: ‘나에게 맞는 일자리는?’ 문구, 검색창, 일반 구직자·자영업자·경력 단절·제대군인 상황 선택 버튼, 오른쪽의 AI 직무역량검사와 AI 일자리상담 버튼",
  },
  uiAfter: {
    request: "개선한 채용 목록·상세",
    alt: "개선한 채용 목록과 공고 상세: 검색창, 직무·지역 선택, 공고 목록, 근무 조건과 주요 색상의 입사지원 버튼, 상세요강 탭이 있는 상세 영역, 시안 위에 겹쳐 놓은 주요 컬러 팔레트 100 #2947A8, 200 #2F4FB8, 300 #6F8FDD, 400 #DCE6FA",
  },
};
