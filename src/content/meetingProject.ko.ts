/**
 * Meeting room automation long-form case study — Korean (KR). Same shape as `mr` in meetingProject.ts.
 */
import type { MrContent, mrImages } from "./meetingProject";

export const mrKo: MrContent = {
  meta: {
    title: "JOI — 실제 사용에 맞춰 움직이는 회의실 자동화 설계 · Lindy",
    description:
      "케이스 스터디: 회의 예약과 재실 상태를 연동해, 실제 회의실 사용에 맞춰 조명·냉난방의 준비부터 종료까지 자동으로 제어하는 흐름을 설계했습니다.",
  },

  hero: {
    eyebrow: "JOI · B2B 스마트 오피스",
    titleLead: "실제 사용에 맞춰 움직이는",
    titleAccent: "회의실 자동화 설계",
    subtitle:
      "회의 예약과 재실 상태를 연동해, 회의실 일정에 맞춰 조명·냉난방의 준비부터 종료까지 자동으로 제어하는 오피스 UX를 설계했습니다.",
    meta: [
      { term: "Role", value: "기획 · UXUI 디자인 (100%)" },
      { term: "Timeline", value: "2026.12" },
      { term: "Platform", value: "웹 · 모바일" },
      { term: "Tools", value: "Figma · Claude Code" },
    ],
  },

  tocLabel: "In this case study",

  overview: {
    label: "01 / Overview",
    title: "일정 관리에 IoT 자동화를 연결했습니다",
    body: [
      "오피스 솔루션에 IoT 기기 제어 기능을 연결해,\n회의 예약부터 공간 준비·환경 조절까지 이어지는 오피스 자동화를 추가하는 프로젝트였습니다.",
    ],
    quote: "“회의 예약과 공간 자동화를 하나의 흐름으로 연결해 주세요.”",
    quoteBy: "오피스 솔루션 확장 요청",
    reqLabel: "요구사항",
    requirements: [
      { lead: "회의실 예약", text: "일정 등록 시 회의실을 예약하고, 회의 전 기기를 자동 준비" },
      { lead: "회의실 상태 기반 자동 제어", text: "회의실 사용 상태에 따라 기기 자동 ON/OFF" },
      { lead: "회의 중 기기 제어", text: "회의 중 조명·디스플레이·공조 직접 제어" },
    ],
  },

  problem: {
    label: "02 / Problem Discovery",
    title: "예약 시간만으로는\n실제 회의실 사용을 판단하기 어려웠습니다",
    body: [
      "예약 기반의 자동화 흐름을 기획하며,\n노쇼·예약 없는 사용·조기 종료·연장 사용에서는 기기 동작과 실제 사용이 어긋날 수 있다는 점을 발견했습니다.",
    ],
    legend: { booked: "예약", actual: "실제 사용" },
    groups: [
      {
        tag: "Problem 01",
        title: "회의실 예약 여부 ≠ 실제 사용 여부",
        cases: [
          { title: "예약했지만 오지 않음", kind: "noshow" },
          { title: "예약 없이 사용", kind: "walkin" },
        ],
        result: "빈 방에서 기기가 켜지거나, 사용 중인 방을 인식하지 못함",
      },
      {
        tag: "Problem 02",
        title: "예약 종료 시각 ≠ 실제 종료 시각",
        cases: [
          { title: "회의가 예정보다 일찍 끝남", kind: "early" },
          { title: "회의가 예정보다 길어짐", kind: "late" },
        ],
        result: "사용 중인데 기기가 꺼지거나, 종료 후에도 기기가 켜져 있을 수 있음",
      },
    ],
  },

  flow: {
    label: "03 / Flow Design",
    title: "먼저 회의 예약과 공간 준비가 이어지는\n기본 흐름을 설계했습니다",
    body: [
      "기존 일정 메뉴에 회의실 선택 시 자동으로 예약되는 기능을 추가했고,\n회의 10분 전 자동으로 기기가 켜진다는 점을 안내했습니다.",
    ],
    steps: [
      { lead: "회의실 선택", text: "일정 등록 시 사용할 회의실 선택" },
      { lead: "예약 가능 여부 확인", text: "선택한 시간에 사용 가능한지 확인" },
      { lead: "회의 자동 준비", text: "회의 10분 전 기기 준비 여부 설정" },
    ],
    caption: "회의 시작 10분 전 기기가 준비된다는 점을 안내하고, 끌 수 있게 했습니다.",
  },

  solutions: {
    label: "04 / Solutions",
    s1: {
      title: "사람 감지 상태를 표시해 낭비되는 빈 회의실을 알 수 있게 했습니다",
      body: [
        "회의 예약 후 회의실을 사용하지 않는 경우를 알 수 있도록 사람이 있는지 여부를 함께 표시했습니다.\n빈 회의실은 예약 없이 **‘회의 시작’** 버튼으로 기기를 켤 수 있습니다.",
      ],
      points: [
        {
          lead: "예약·재실 상태 분리 표시",
          text: "회의 일정과 함께 ‘사람 있음/비어 있음’을 표시해, 예약은 있지만 비어 있는 회의실을 바로 알 수 있게 했습니다.",
        },
        {
          lead: "빈 회의실은 예약 없이도 사용 가능",
          text: "‘회의 시작’을 누르면 사용자와 시작 시각이 기록되고, 자동 종료와 알림 규칙이 예약한 회의와 동일하게 적용됩니다.",
        },
      ],
    },
    s2: {
      title: "사람이 없다고 기기를 끄지 않고, 사용자에게 확인합니다",
      body: [
        "회의 시작 후 10분간 비어 있으면 회의가 진행되는지 사용 여부를 물어봅니다.\n회의 시간이 종료된 후에는 15분간 비어 있는 경우에만 자동으로 기기를 끕니다.",
      ],
      timelineLabel: "108호 회의실의 상태 변화",
      timeline: [
        { time: "13:50", state: "비어 있음", note: "회의 10분 전 기기 자동 준비" },
        { time: "14:00", state: "회의 준비 완료", note: "예약 시각에 회의 상태로 전환" },
        { time: "14:10", state: "회의 중", note: "회의 시작 후 10분간 비어 있으면 사용 여부 확인", focus: true },
        { time: "15:15", state: "회의 종료", note: "종료 후 15분간 비어 있으면 자동 기기 OFF", focus: true },
      ],
      decision: {
        label: "Design decision",
        title: "왜 사람이 감지되지 않을 때 바로 끄지 않았을까?",
        body: "센서는 가만히 앉아 있는 사람을 놓칠 수 있고, 사람은 잠시 자리를 비우기도 합니다. 감지 결과만으로 기기를 끄면 회의 도중 디스플레이나 냉난방이 꺼질 수 있습니다. 그래서 회의 중에는 **사용자에게 먼저 확인**하고, 회의가 끝난 뒤에만 자동으로 끄도록 했습니다.",
      },
    },
    s3: {
      title: "회의 준비에 실패한 경우 관리자에게 바로 접수되도록 했습니다",
      body: [
        "기기에 오류가 발생한 경우 자동으로 복구를 시도하고,\n실패하면 예약한 직원에게 알리고 관리자에게 접수합니다.",
      ],
      steps: ["자동 복구 시도", "예약자에게 알림", "관리자에게 자동 접수"],
    },
  },

  ai: {
    label: "05 / AI Assistant",
    title: "회의 준비 자동화 흐름을 AI 비서에도 적용했습니다",
    body: ["예약과 기기 준비를 구분하고, 일정 변경과 실제 기기 응답을 반영해 안내하도록 설계했습니다."],
    cases: [
      {
        title: "회의 취소",
        text: "취소 범위를 안내하고, 확인 후 일정·예약·자동 준비를 함께 해제",
        ask: "내일 2시 회의 취소해줘",
        reply: "내일 오후 2시 회의를 취소할까요?\n316호 회의실 예약과 기기 자동 준비도 함께 취소돼요.",
        card: { name: "고객사 미팅", to: "내일 14:00–15:00" },
        actions: ["회의 취소", "유지하기"],
      },
      {
        title: "회의 시간 변경",
        text: "변경 시간의 예약 가능 여부를 확인하고, 일정과 준비 시각을 함께 조정",
        ask: "오늘 2시 회의 30분 늦춰줘",
        reply: "오늘 ‘고객사 미팅’ 회의를 오후 2시 30분으로 옮길까요?\n기기는 2시 20분 준비로 변경돼요.",
        card: { name: "고객사 미팅", from: "14:00–15:00", to: "14:30–15:30" },
        actions: ["변경하기", "유지하기"],
      },
      {
        title: "회의 준비 확인",
        text: "기기 응답을 기준으로 준비되지 않은 항목과 처리 상황을 안내",
        ask: "2시 미팅 회의실 준비됐어?",
        reply: "조명과 에어컨은 켜졌어요.\n디스플레이는 응답이 없어 관리자에게 접수됐어요.",
        actions: [],
        status: { device: "디스플레이", text: "응답 없음", tag: "관리자 접수됨" },
      },
    ],
  },

  system: {
    label: "06 / Design System",
    title: "AI를 활용하여 공통 디자인 기준을 구축했습니다",
    body: [
      "클로드 코드로 구축한 화면에서 색상·간격·모서리 값을 공통 토큰으로 연결하고 구조화했습니다.\nAI로 기존 값을 수집한 뒤 직접 토큰화 기준을 검토했고, 개발자가 활용할 수 있도록 토큰과 컴포넌트를 코드로 구현했습니다.",
    ],
    tokens: {
      title: "개별 스타일을 공통 토큰으로 연결",
      text: "디자인 공통 토큰을 코드로 구현해 일관된 스타일을 적용했습니다.",
      before: "화면마다 다른 강조색",
      after: "공통 토큰",
      value: "90%",
      unit: "감소",
      metric: "색상 변경 시 수정 지점",
      metricNote: "개별 20곳 → 공통 토큰 2곳",
    },
    components: {
      title: "반복 UI를 공통 컴포넌트로 구성",
      text: "버튼·카드·칩을 속성으로 정의해 여러 화면에서 재사용할 수 있게 했습니다.",
      office: "316호 사무실",
      occupied: "사람 있음",
      prompt: "온도가 불편한가요?",
      promptNote: "의견은 담당자에게 전달되어 처리됩니다.",
      cold: "춥다",
      hot: "덥다",
    },
  },

  outcome: {
    label: "07 / Outcome",
    title: "회의 전 기기 조작을 없애는 흐름을 완성했습니다",
    body: ["현재 설계를 바탕으로 개발이 진행 중이며, 개발 완료 후 테스트와 사내 직원 피드백을 거쳐 개선할 예정입니다."],
    stats: [
      { value: "−3회", label: "회의 전 기기 조작", note: "3회 → 0회 (자동화, 설계 기준)" },
      { value: "+113개", label: "디자인 토큰 정의", note: "원시 32 · 의미 40 · 크기·간격 41" },
      { value: "NEXT", label: "개발 완료 후 테스트", note: "사내 직원 피드백을 받아 개선 예정" },
    ],
    footnote: "아직 출시 전으로, 수치는 설계 기준입니다.",
  },

  reflections: {
    label: "08 / Reflections",
    body: [
      "기존의 AI 활용 범위를 넓혀 UI와 프로토타입 제작까지 AI 중심으로 전환한 첫 프로젝트였습니다.\nAI로 여러 화면을 제작하다 보니 명확한 기준이 없을 때 스타일과 구성이 달라지는 경우가 있었습니다.",
      "이를 해결하기 위해 작업 중 필요한 공통 규칙을 정리해 AI에 전달하고, 생성 결과를 검토하며 기준을 계속 다듬었습니다.\n이를 통해 AI와 일관된 기준으로 협업하며 UI를 제작하고 유지보수할 수 있는 기반을 마련했습니다.",
    ],
  },

  next: {
    label: "Next case study",
    title: "한국인과 외국인 게스트를 위한 가입·안내 설계",
    href: "/work/linemate-guest/index.html",
  },
};

/** Korean screens and alt text. Sizes match the files under /images/meeting/ko/. */
export const mrImageTextKo: Record<keyof typeof mrImages, { alt: string; request: string; src: string; ratio: number }> = {
  hero: {
    request: "공간 화면과 확대 콜아웃",
    alt: "108호 회의실이 비어 있고 14:00까지 사용 가능하다고 표시된 공간 화면과, ‘비어 있음’ 회의실 카드 확대, ‘108호 회의실을 계속 사용하시나요?’ 확인 팝업",
    src: "/images/meeting/ko/hero.png",
    ratio: 2284 / 1826,
  },
  flow: {
    request: "일정 등록 시 회의실 선택",
    alt: "일정 등록 화면에서 장소 목록을 연 모습: 108호·109호 회의실과 210호 대회의실은 예약 가능, 110호 컨퍼런스룸은 예약 불가, 외부 장소와 화상회의. 108호를 고르면 ‘회의 10분 전 조명·디스플레이·에어컨 준비’ 토글이 나타남",
    src: "/images/meeting/ko/flow.png",
    ratio: 2360 / 1410,
  },
  presence: {
    request: "재실 상태가 표시된 공간 화면",
    alt: "공간 화면: 회의실마다 ‘사람 있음/비어 있음’이 표시된 목록에서 108호 회의실을 선택(1). 상세에는 비어 있음, 14:00까지 사용 가능, ‘회의 시작’ 버튼(2), 오늘 일정과 꺼진 기기가 보임",
    src: "/images/meeting/ko/s1.png",
    ratio: 2560 / 1258,
  },
  confirm: {
    request: "기기를 끄기 전 사용 여부 확인",
    alt: "조명·디스플레이·공조가 켜진 채 회의 중인 108호 회의실 위에 ‘108호 회의실을 계속 사용하시나요? 회의실에 10분 동안 사람이 감지되지 않았어요.’ 팝업과 ‘회의실 사용 종료’, ‘계속 사용’ 버튼",
    src: "/images/meeting/ko/s2.png",
    ratio: 2000 / 1320,
  },
  failure: {
    request: "예약자 알림과 관리자 접수",
    alt: "왼쪽: 예약자에게 온 ‘108호 회의실 디스플레이 켜지지 않음’ 잠금화면 알림. 오른쪽: 자동 감지로 접수된 관리자 화면의 상세, 자동 재시도 실패, ‘처리 시작’ 버튼과 처리 이력",
    src: "/images/meeting/ko/s3.png",
    ratio: 2200 / 1104,
  },
};
