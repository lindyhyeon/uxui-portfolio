/**
 * JOI PROJECT — Korean (KR). Same shape as `jp` in joiProject.ts;
 * TypeScript flags any missing or extra field.
 */
import type { jp } from "./joiProject";

export const jpKo: typeof jp = {
  meta: {
    title: "JOI — 이슈 모니터링 중심의 IoT 대시보드 재설계 · Lindy",
    description:
      "케이스 스터디: 운영 관리자가 여러 공간의 상태를 한눈에 보고 먼저 대응할 문제를 판단할 수 있도록 JOI IoT 대시보드의 홈을 재설계했습니다.",
  },

  hero: {
    eyebrow: "JOI · B2B IoT 대시보드",
    titleLead: "이슈 모니터링 중심의",
    titleAccent: "IoT 대시보드 재설계",
    meta: [
      {
        term: "Team",
        value:
          "CTO 1명 · 디자이너 1명 · 프론트엔드 개발자 1명 · 백엔드 개발자 1명",
      },
      {
        term: "Scope",
        value: "UX 기획 · UI 디자인 · 컴포넌트 표준화",
      },
      { term: "Timeline", value: "2026.01–05" },
    ],
  },

  tocLabel: "In this case study",

  overview: {
    label: "01 / Overview",
    title: "기기 제어에서 이슈 모니터링으로",
    body: [
      "JOI는 여러 제조사의 IoT 기기를 한곳에서 연결하고 제어할 수 있는 플랫폼입니다.\n기존 홈은 개별 기기를 찾아 제어하는 흐름에 맞춰져 있어, **운영 관리자가 여러 공간의 상태를 한눈에 보고 어떤 문제부터 대응해야 할지 판단하기 어려웠습니다.**",
      "프로젝트의 유일한 디자이너로서 현장과 고객의 피드백을 바탕으로, 운영 관리자가 홈에서 문제를 발견하고 대응 우선순위를 정할 수 있도록 대시보드를 재설계했습니다.",
    ],
  },

  discovery: {
    label: "02 / Field Insights",
    title: "CES 현장의 질문을 계기로 대시보드 개편을 제안했습니다",
    body: [
      "CES 2026에서 JOI를 시연할 때, 방문객들은 제품을 누가 어떤 환경에서 사용하는지 반복해서 물었습니다.\nB2B 방문객과의 대화에서는 공간이나 기기에 문제가 생겼을 때 어디서 확인할 수 있는지에 대한 질문도 나왔습니다.",
    ],
    quotes: [
      "“관리자용인가요, 가정용인가요?”",
      "“공간이나 기기에 문제가 생기면 어디서 확인하나요?”",
    ],
    after: [
      "이 질문들을 정리해 공통 니즈와 핵심 타깃을 정의하고, 이를 근거로 CTO와 개발팀에 운영 관리자 중심의 홈을 제안해 리뉴얼 방향에 합의했습니다.",
    ],
    needsLabel: "공통 니즈",
    needs: [
      "다수의 디바이스 관리",
      "이상 상황 모니터링",
      "문제 발생 시 신속 대응",
    ],
    targetLabel: "핵심 타깃",
    targetTitle: "B2B 운영 관리자",
    targetText:
      "다수의 스마트 디바이스와 공간을 관리하고 이상 상황에 대응하는 사용자",
    photoCaption: "CES 2026 부스에서 JOI를 시연하는 모습.",
  },

  flow: {
    label: "03 / Problem Definition",
    title: "운영자의 업무 흐름을 분석하여 문제를 정의했습니다",
    body: [
      "운영 관리자의 업무 흐름을 기준으로 기존 대시보드를 점검했습니다. 운영자는 문제가 생기면 빠르게 알아차리고 무엇부터 대응할지 판단해야 했지만, 기존 화면에서는 문제의 위치와 긴급도를 한눈에 파악하기 어려웠습니다. 이를 바탕으로 대시보드를 **모니터링과 이슈 대응 중심으로 재설계**하기로 했습니다.",
    ],
    stepWord: "Step",
    solutionWord: "Solution",
    steps: [
      {
        title: "이상 여부 확인",
        problem: "문제 인지가 늦음",
        detail: "정상·이상 정보가 분산되어 있음",
        solution: "이슈 우선 노출",
      },
      {
        title: "알림 확인 · 문제 파악",
        problem: "문제 긴급도 판단 불가",
        detail: "알림에 긴급도 기준 없음",
        solution: "긴급도 구분",
      },
      {
        title: "원인 파악 및 대응",
        problem: "탐색 단계가 많음",
        detail: "원인 파악까지 여러 메뉴 이동 필요",
        solution: "탐색 최소화",
      },
    ],
  },

  solutions: {
    label: "04 / Solutions",
    s1: {
      title: "문제 기기를 한눈에",
      body: [
        "기기 카드에 **오류(Error)와 오프라인(Offline)** 상태를 표시해, 운영자가 목록에서 어떤 기기를 확인해야 하는지 알 수 있도록 했습니다. 상세 화면에는 각 상태의 의미를 설명하는 안내 배너를 추가했습니다.",
      ],
      cardsCaption: "1. 오류·오프라인 기기 카드",
      cardsAlt:
        "기기 카드 네 개: 켜짐(On, 100%), 꺼짐(Off), 회색 카드에 연결 끊김 아이콘이 있는 오프라인(Offline), 빨간 경고 아이콘이 있는 오류(Error)",
      detailsCaption: "2. 오류·오프라인 안내 배너",
      detailTypes: [
        {
          type: "Error",
          device: "기기 오류",
          text: "전원과 네트워크 연결을 확인하도록 안내하는 빨간 배너",
        },
        {
          type: "Offline",
          device: "연결 끊김",
          text: "기기 연결을 확인하도록 안내하고, 문제 해결 가이드로 이어지는 배너",
        },
      ],
      noteLabel: "MVP 범위",
      note: "기기별 오류 원인까지 안내하는 방안도 제안했습니다. 다만 시스템에서 원인을 정확히 판별하기 어려워, MVP에서는 확인된 상태를 기준으로 공통 안내를 제공했습니다.",
    },
    s2: {
      title: "이슈 긴급도 구분",
      body: [
        "기존 홈의 알림 카드에는 기기 등록 같은 일반 알림과 이상 알림이 함께 표시됐습니다.\n알림 카드를 최근 이슈로 개편해 홈에서는 위험·경고 이슈만 모아 보여주고 긴급도별 건수를 표시했습니다.",
      ],
      decision: {
        label: "Design decision",
        title: "왜 ‘이슈 건수’를 첫 지표로 선택했을까?",
        body: "대표 지표로 ‘오류 기기 수’와 ‘정상 가동률’도 검토했습니다. 오류 기기 수만으로는 자동화 오류 같은 다른 이슈를 파악하기 어려웠습니다. 정상 가동률은 규모가 큰 공간에서 더 의미 있는 지표였고, 당시 주요 고객은 중소규모 업체였습니다. 이를 고려해 홈에서 가장 먼저 보여줄 지표로 ‘이슈 건수’를 선택했습니다.",
      },
      after:
        "전체 알림 목록에도 같은 Critical, Warning, Info 분류를 적용했습니다.",
      beforeLabel: "기존",
      beforeText: "일반 알림과 이상 알림을 함께 표시",
      afterLabel: "개선",
      afterText: "대응할 이슈와 긴급도를 우선 표시",
    },
    s3: {
      title: "이슈까지의 탐색 단축",
      body: [
        "홈에서 특정 이슈를 선택한 경우와 오류 기기 전체를 확인하려는 경우에 맞춰 두 가지 경로를 설계했습니다.",
      ],
      videoA: "최근 이슈 → 이슈 상세",
      videoADesc:
        "홈에서 이슈 항목 클릭시 알림 메뉴로 따로 이동하지 않아도 이슈 상세를 확인할 수 있습니다.",
      videoB: "오류 건수 → 오류 기기 목록",
      videoBDesc:
        "홈의 ‘디바이스 상태’의 오류 수를 클릭하면 오류 필터가 적용된 디바이스 목록으로 바로 이동해 오류 디바이스만 확인할 수 있습니다.",
      stepsLabel: "Outcome",
      stepsTitle: "문제 발견부터 확인까지의 탐색 동선 2단계 단축",
      beforeLabel: "기존",
      afterLabel: "개선",
      before: [
        "홈",
        "디바이스 메뉴",
        "오류 필터",
        "문제 기기 선택",
        "기기 상세",
      ],
      after: ["홈", "최근 이슈 선택", "이슈 상세"],
    },
  },

  feedback: {
    label: "05 / Feedback & Iteration",
    title: "사용자 피드백을 반영해 문제 해결 가이드를 추가했습니다",
    body: [
      "리뉴얼 후 설치 업체 4곳에 이메일로 피드백을 요청했습니다.\n한 업체에서 오프라인 상태라는 점은 알겠지만, 어떻게 조치해야 할지 모르겠다고 답했습니다.",
    ],
    quote: {
      text: "“오프라인 상태인 건 알겠는데, 해결 방법을 모르겠어요.”",
      cite: "스마트 그린월 관리자",
    },
    after: [
      "이 피드백을 반영해 기기 상세 화면에 **오프라인 문제 해결 가이드**를 추가했습니다.\n운영자가 상태 안내를 읽은 자리에서 바로 점검 방법을 확인할 수 있도록 했습니다.",
    ],
    guideAlt:
      "오프라인 상태의 에어컨 상세 화면: 기기 오프라인 배너의 Troubleshoot 링크를 누르면 점검할 항목 다섯 가지와 문의처가 담긴 가이드가 열림",
  },

  standard: {
    label: "06 / UI Standardization",
    title: "21종의 기기 UI를 공통 체계로 정리했습니다",
    body: [
      "설치 업체가 늘면서 현장에 필요한 기기가 하나둘 추가됐고, 그때마다 카드 구성이 조금씩 달라졌습니다.\n신규 기기에도 일관된 기준을 적용할 수 있도록 기기별 상태와 기능을 비교하고, 카드와 상세 화면을 공통 템플릿으로 정리했습니다.",
    ],
    steps: [
      { label: "01 / Analyze", text: "기기별 상태·모드·기능 비교" },
      { label: "02 / Define", text: "공통 항목·유형별 표시 기준 정의" },
      { label: "03 / Systemize", text: "카드·상세 화면 컴포넌트화" },
    ],
    cardsCaption: "1. 공통 카드 컴포넌트",
    cardTypes: [
      { name: "Toggle", alt: "토글 카드: 켜짐(On · 100%)과 꺼짐(Off) 상태" },
      {
        name: "Button · Play / Pause",
        alt: "재생·정지 버튼 카드: 재생 버튼과 정지 버튼 상태",
      },
      {
        name: "Step +/−",
        alt: "단계 조절 카드: 26°C와 +/− 버튼, 켜짐과 꺼짐 상태",
      },
      {
        name: "Slider",
        alt: "슬라이더 카드: 밝기 막대가 있는 켜짐(On · 100%)과 꺼짐(Off) 상태",
      },
    ],
    panelsCaption: "2. 디바이스 상세 컴포넌트",
    panelTypes: [
      {
        type: "Control Type",
        device: "에어컨",
        text: "전원, 설정 온도, 모드를 직접 조작하는 유형",
      },
      {
        type: "Status Type",
        device: "통합 공기질 센서",
        text: "조작 없이 측정값을 확인하는 유형",
      },
      {
        type: "Action Type",
        device: "스피커",
        text: "재생·일시정지·정지처럼 동작을 실행하는 유형",
      },
    ],
    icons: "3. 디바이스 아이콘 제작",
    iconsNote:
      "카드 컴포넌트를 정리하며 누락된 기기 아이콘을 확인하고 제작했습니다.",
  },

  outcome: {
    label: "07 / Outcome",
    title: "홈에서 문제를 찾기 쉬워졌다는 피드백을 받았습니다",
    quote: {
      text: "“이슈가 홈에 바로 보여서 전보다 문제 파악하기 쉬워졌어요.”",
      cite: "설치 업체 피드백",
    },
    items: [
      {
        figure: "2",
        unit: "단계 단축",
        lead: "문제 상세 확인 경로 2단계 단축",
        text: "홈에서 개별 이슈를 열 수 있도록 해 메뉴 이동과 필터 설정 단계를 줄였습니다.",
      },
      {
        figure: "21",
        unit: "종 기기",
        lead: "21종 기기 UI 표준화",
        text: "카드와 상세 화면의 공통 레이아웃, 상태 표시 기준을 마련해 신규 기기에도 적용할 수 있도록 했습니다.",
      },
    ],
  },

  reflections: {
    label: "08 / Reflections",
    body: [
      "이번 리뉴얼을 제안하기 위해 팀원들을 설득할 근거가 필요했습니다.\nCES에서 수집한 피드백과 기존 화면에서 발견한 문제를 발표 자료로 정리해 CTO와 개발팀에 변경의 필요성을 설명했고, 리뉴얼 방향에 합의했습니다.",
      "아쉬웠던 점은 설치 업체 수가 적어 개선 효과를 수치로 확인하지 못하고 정성적 피드백만 확인했다는 것입니다. 다음에는 정량적인 개선 효과도 확인하고 싶으며, **관리자가 이상을 인지하기까지 걸리는 시간과 안내를 읽은 뒤 적절한 조치를 선택하는지**까지 검증하고 싶습니다.",
    ],
  },

  next: {
    label: "Next case study",
    title: "한국인과 외국인 게스트를 위한 가입·안내 설계",
    href: "/work/linemate-guest/index.html",
  },
};
