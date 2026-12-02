/**
 * JOI case study — Korean (KR).
 * Same shape as `joi` in joi.ts; TypeScript flags any missing or extra field.
 * Image files and sizes come from joi.ts; only their text is translated here.
 */
import type { joi, joiImages } from "./joi";

export const joiKo: typeof joi = {
  meta: {
    title: "JOI — 운영자가 이슈를 바로 확인할 수 있는 IoT 대시보드 · Lindy",
    description:
      "케이스 스터디: 운영자가 홈에서 이슈를 바로 열거나 오류 기기만 모아 볼 수 있도록 JOI의 IoT 대시보드를 재설계했습니다.",
  },

  hero: {
    eyebrow: "B2B IoT · 웹 애플리케이션",
    title: "운영자가 이슈를 바로 확인할 수 있는 IoT 대시보드",
    body: "JOI는 여러 기기와 자동화를 한곳에서 관리하는 플랫폼입니다. 홈에서 이슈를 누르면 상세 내용을 확인하고, 오류 수를 누르면 오류 기기만 모아 볼 수 있도록 대시보드를 재설계했습니다.",
    metadata: [
      { term: "역할", value: ["UX/UI 디자이너 (단독)"] },
      { term: "팀", value: ["디자이너 1 · 프론트엔드 개발자 1 · 백엔드 개발자 1"] },
      { term: "기간", value: ["대시보드: 2026년 1–4월", "기기 컴포넌트: 2026년 5월"] },
      { term: "범위", value: ["UX 기획 · UI 디자인 · 인터랙션 및 상태 정의 · 컴포넌트 표준화"] },
      { term: "상태", value: ["개발 반영 완료"] },
    ],
    caption: "재설계한 홈 대시보드.",
  },

  problem: {
    eyebrow: "문제",
    title: "오류 기기 하나를 확인하려면 홈을 떠나야 했습니다",
    body: [
      "기존 홈에서는 개별 기기를 켜고 끄는 제어 기능이 눈에 띄었지만, 운영자가 오류 기기를 찾아 상세 상태를 확인하려면 여러 곳을 거쳐야 했습니다.",
    ],
    caption: "기존 홈: 개별 기기의 켜기·끄기 제어가 자리를 차지하고, 오류 기기로 바로 가는 경로는 없었습니다.",
    pathLabel: "기존의 오류 기기 확인 경로",
    path: ["홈", "기기", "오류 필터 적용", "해당 기기 찾기", "상세 열기"],
  },

  operators: {
    eyebrow: "운영자 중심",
    title: "여러 기기를 운영하는 관리자의 업무에 집중했습니다",
    steps: [
      {
        label: "현장에서 들은 것",
        text: "CES 2026에서 방문객들은 JOI가 가정용인지 산업용인지 반복해서 물었습니다. B2B 방문객들은 여러 제조사의 기기와 클라우드 서비스를 함께 관리하는 어려움도 이야기했습니다.",
      },
      {
        label: "내가 도출한 것",
        text: "파트너의 사용 사례를 정리한 결과, 현재 상태를 살피고 문제가 생기면 어디를 확인할지 판단하는 업무가 공통으로 나타났습니다.",
      },
      {
        label: "팀이 합의한 것",
        text: "이를 근거로 운영 관리자 중심의 홈을 제안하고 CTO 및 개발팀과 방향을 합의했습니다.",
      },
    ],
    photoCaption: "CES 2026 부스에서 JOI를 시연하는 모습.",
  },

  action: {
    eyebrow: "이슈에서 조치로",
    title: "일반 알림과 이슈를 나누고, 한 번에 확인할 수 있게 했습니다",
    body: [
      "기존 Recent Notifications 카드에는 기기 등록 같은 일반 알림과 이상 상황이 섞여 있었습니다. 개선된 홈의 Recent Issues에는 Critical과 Warning 이슈의 총건수와 긴급도별 건수를 보여주고, 전체 알림 목록에서는 일반 알림을 Info로 포함하는 같은 분류 체계를 적용했습니다.",
    ],
    beforeLabel: "이전",
    beforeCaption: "Recent Notifications: 일반 알림과 이상 상황이 한 목록에 섞여 있었습니다.",
    afterLabel: "이후",
    afterCaption: "Recent Issues: Critical과 Warning 이슈를 건수와 함께 구분합니다.",
    annotations: [
      { title: "이슈 건수", text: "지금 확인이 필요한 이슈가 몇 건인지." },
      { title: "긴급도별 건수", text: "Critical과 Warning을 따로 셉니다." },
      { title: "개별 이슈", text: "측정값과 시간, 긴급도 색상 표시." },
    ],
    listCaption: "전체 알림 목록에도 같은 Critical, Warning, Info 분류를 적용했습니다.",

    memo: {
      title: "홈에서 왜 이슈 건수를 먼저 보여줬을까?",
      body: "대표 지표로 ‘확인이 필요한 기기 수’와 ‘정상 가동률’을 검토했습니다. 설치 공간의 규모를 고려했을 때, 운영자가 처음 확인할 정보로는 지금 어떤 문제가 몇 건 있는지가 더 직관적이라고 판단했습니다. 최종 홈의 ‘최근 이슈’ 카드에는 이슈 총건수와 위험·경고별 건수를 표시했습니다.",
      note: "검토한 두 안은 모두 대안이었습니다. 이슈와 기기는 집계 대상이 다르며, 정상·오류·오프라인 기기 수는 Device Status 카드에서 따로 보여줍니다.",
    },

    videosTitle: "운영자가 가장 먼저 묻는 두 가지",
    videos: [
      {
        key: "pathA",
        question: "이 알림은 왜 발생했을까?",
        result: "홈의 최근 이슈를 누르면 해당 이슈의 상세 내용이 바로 열립니다.",
      },
      {
        key: "pathB",
        question: "현재 어떤 기기에 오류가 있을까?",
        result: "디바이스 상태 카드의 오류 수를 누르면 오류 필터가 적용된 기기 목록이 열립니다.",
      },
    ],

    activity: {
      title: "Recent Device Activity: 오류와 일상적인 동작을 함께",
      body: "오류 기기, 최근 제어 기기, 최근 디바이스 활동의 세 가지 안을 비교했습니다. 홈의 Recent Issues에서 확인이 필요한 이슈를 볼 수 있으므로, Recent Device Activity에서는 최근 오류와 일상적인 기기 동작을 함께 볼 수 있게 했습니다.",
      alternatives: [
        { title: "오류 기기", selected: false },
        { title: "최근 제어 기기", selected: false },
        { title: "최근 디바이스 활동", selected: true },
      ],
    },
  },

  states: {
    eyebrow: "기기 상태와 현장 피드백",
    title: "기기 상태를 알아보는 것에서 무엇을 점검할지까지",
    identify: {
      label: "① 상태를 식별한다",
      text: "On/Off는 기기의 동작 상태이고, Error/Offline은 오류 또는 연결 상태입니다. 모든 상태를 텍스트로 표시하고, 두 문제 상태에는 아이콘을 더해 색상에만 의존하지 않도록 했습니다.",
    },
    groups: [
      { label: "동작 상태", text: "On / Off" },
      { label: "오류·연결 상태", text: "Error / Offline" },
    ],
    cards: ["On", "Off", "Offline", "Error"],
    limits: {
      label: "② 시스템이 안내할 수 있는 범위를 정한다",
      title: "진단의 한계 안에서 설계하기",
      text: "기기별 오류 원인을 구체적으로 제공하는 방안을 제안했지만, 시스템이 원인을 일관되게 판별하기 어려웠습니다. MVP에서는 확인되지 않은 원인을 단정하는 대신 전원과 네트워크를 점검하도록 안내했습니다.",
      caption: "상태 배너가 있는 Error 상태의 기기 상세 화면.",
    },
    feedback: {
      label: "③ 현장 피드백을 반영한다",
      title: "오프라인임을 알아도 무엇을 점검할지는 알기 어려웠습니다",
      text: "설치 업체 4곳에서 받은 피드백을 검토하는 과정에서 다음 점검 방법이 필요하다는 의견이 나왔고, 이를 반영해 오프라인 해결 가이드를 제품에 추가했습니다.",
      fromCaption: "오프라인 배너의 Troubleshoot 링크.",
      toCaption: "점검할 항목을 안내하는 가이드.",
    },
  },

  devices: {
    eyebrow: "기기 확장",
    title: "21종 이상의 기기에 하나의 공통 구조",
    body: ["JOI는 21종이 넘는 기기를 지원했습니다. 모든 기기가 공유할 요소를 정하고, 기기마다 필요한 기능은 남겨두었습니다."],
    sharedLabel: "공통 요소",
    shared: ["기기 이름", "아이콘", "상태", "상세 화면의 기본 구조"],
    specificLabel: "기기마다 다른 요소",
    cardCaption: "기기 카드는 이름, 아이콘, 상태 배치를 공유하고, 기기에 맞는 조작 방식을 결합합니다.",
    examples: [
      { label: "에어컨", text: "온도·모드 제어" },
      { label: "공기질 센서", text: "측정값" },
      { label: "스피커", text: "재생·볼륨 조작" },
    ],
    applied: "이 공통 기준은 21종 이상의 기기에 걸쳐 개발에 적용되었습니다.",
    iconsCaption: "카드 컴포넌트를 정리하며 누락된 기기 아이콘을 확인하고 제작했습니다.",
  },

  outcome: {
    eyebrow: "결과",
    title: "달라진 것과 다음에 검증할 것",
    body: "운영자는 홈에서 이슈를 한 번 눌러 상세를 확인하거나, 오류 기기만 모아 볼 수 있습니다. 오프라인 해결 가이드도 제품에 반영했으며, 21종 이상의 기기에 공통 UI 기준을 적용했습니다.",
    questionLabel: "다음에 검증할 질문",
    question: "운영자는 오프라인 가이드를 보고 다음에 무엇을 점검할지 판단할 수 있는가?",
    note: "가이드 적용 이후의 피드백은 아직 수집하지 않았습니다.",
  },
};

/** Korean image text (alt + placeholder request). Files and sizes stay in joi.ts. */
export const joiImageTextKo: Record<keyof typeof joiImages, { alt: string; request: string }> = {
  hero: {
    request: "최종 홈 대시보드",
    alt: "리디자인된 JOI 홈 대시보드: 이슈 3건(심각 1, 경고 2)의 Recent Issues, 기기 32대(정상 29, 오류 2, 오프라인 1)의 Device Status, Automations, Sensor Trends, Recent Device Activity",
  },
  cesDemo: {
    request: "CES 2026: 부스 시연",
    alt: "CES 2026 부스에서 스마트 전구, 도어 센서, 로봇 팔, 대시보드가 실행 중인 태블릿으로 방문객에게 JOI를 시연하는 모습",
  },
  cesConversation: {
    request: "CES 2026: 방문객과의 대화",
    alt: "CES 2026 JOI 부스에서 방문객과 대화하는 모습",
  },
  before: {
    request: "리디자인 전 홈 대시보드",
    alt: "리디자인 전 JOI 홈 대시보드: Device Status, Recent Notifications, Automations, 센서 그래프, 그리고 기기별 켜기·끄기 스위치가 있는 Devices 영역",
  },
  notificationsBefore: {
    request: "이전: Recent Notifications",
    alt: "이전 Recent Notifications 카드: 일상 업데이트(기기 1대 추가, 기기 2대 제거)와 알림(온도 급상승, 배터리 부족)이 섞여 있음",
  },
  notificationList: {
    request: "Critical, Warning, Informational 라벨이 적용된 전체 알림 목록",
    alt: "날짜별로 묶이고 항목마다 Critical, Warning, Info 라벨이 붙은 전체 알림 목록, All·Alerts·Updates 필터 포함",
  },
  stateOn: { request: "기기 카드: On", alt: "On 상태의 기기 카드: 파란 On 라벨과 켜진 스위치" },
  stateOff: { request: "기기 카드: Off", alt: "Off 상태의 기기 카드: 회색 Off 라벨과 꺼진 스위치" },
  stateOffline: { request: "기기 카드: Offline", alt: "Offline 상태의 기기 카드: 흐린 카드에 줄 그어진 구름 아이콘과 Offline 라벨" },
  stateError: { request: "기기 카드: Error", alt: "Error 상태의 기기 카드: 빨간 경고 아이콘과 Error 라벨" },
  errorDetail: {
    request: "Error 상태의 기기 상세 화면과 상태 배너",
    alt: "Error 상태의 에어컨 상세 화면: 전원과 네트워크 연결을 확인하라는 빨간 Device error 배너와 흐리게 표시된 조작 영역",
  },
  activityIssues: {
    request: "대안: 이슈가 있는 기기",
    alt: "오류 상태의 기기만 나열한 Device Errors 탐색안",
  },
  activityRecent: {
    request: "대안: 최근 조작한 기기",
    alt: "최근 조작한 기기와 켜짐·꺼짐 상태를 나열한 Recent Controls 탐색안",
  },
  activityCombined: {
    request: "선택안: 최근 기기 활동",
    alt: "센서 오류와 최근 조작한 기기를 함께 보여주는 선택안 Recent Activity",
  },
  pathAFrom: {
    request: "홈: Recent Issues",
    alt: "홈 대시보드의 Recent Issues: 이슈 3건(심각 1, 경고 2), 맨 위는 28.5에서 32.0°C로 오른 심각한 온도 급상승",
  },
  offlineState: {
    request: "오프라인 상태의 기기",
    alt: "Device offline 안내와 Troubleshoot 링크가 표시된 오프라인 상태의 에어컨 패널",
  },
  offlineGuide: {
    request: "오프라인 문제 해결 가이드",
    alt: "다섯 가지 점검 항목이 있는 오프라인 기기 문제 해결 가이드: 기기 전원, 배터리 잔량, 라우터와 허브 전원, 통신 범위, 최근 라우터나 Wi-Fi 변경",
  },
  cardStates: {
    request: "기기 카드 컴포넌트 묶음",
    alt: "제어 방식별로 묶은 기기 카드: Toggle, Play/Pause 버튼, Step +/−, Slider. 각각 켜짐과 꺼짐 상태",
  },
  panelAircon: {
    request: "기기 패널: 에어컨",
    alt: "에어컨 패널: 상태와 마지막 업데이트, Status와 Info 탭, 전원 스위치, 설정 온도 22°C, Auto·Cool·Heat 모드",
  },
  panelAirQuality: {
    request: "기기 패널: 공기질 센서",
    alt: "공기질 센서 패널: 같은 헤더와 탭, 미세먼지 좋음 요약, 온도·습도·CO2·PM2.5·PM10·VOC 측정값",
  },
  panelSpeaker: {
    request: "기기 패널: 스피커",
    alt: "스피커 패널: 같은 헤더와 탭, 재생 중 상태, 재생·일시정지·정지 버튼, 볼륨 30%",
  },
  deviceIcons: {
    request: "기기 아이콘 세트",
    alt: "활성·비활성 쌍으로 된 기기 아이콘 세트: 에어컨, 플러그, 가습기, 센서, 전구, 스피커, 블라인드, 경광등, 문, 창문 등",
  },
};

export const joiNavLabelsKo = ["개요", "문제", "운영자 중심", "이슈에서 조치로", "기기 상태", "기기 확장", "결과"];

/** Interface labels on the case study page. */
export const joiUi = {
  en: {
    navLabel: "Case study sections",
    back: "Back to work",
    backAll: "Back to all work",
    keyContributions: "Key contributions",
    observation: "Observation",
    interpretation: "Interpretation",
    tasksLabel: "Agreed operator tasks",
    reviewLabel: "What the review found",
    checksLabel: "Checks in the offline guide",
    offlineState: "Offline state",
    offlineGuide: "Offline troubleshooting guide",
    shared: "Shared across device types",
    specific: "Specific to each device",
    finalLabel: "Final implementation",
    annotationsLabel: "What the final card shows",
    statesLabel: "Device states",
    selected: "Selected",
    steps: "steps",
  },
  ko: {
    navLabel: "케이스 스터디 섹션",
    back: "프로젝트 목록으로",
    backAll: "전체 프로젝트 보기",
    keyContributions: "주요 기여",
    observation: "관찰",
    interpretation: "해석",
    tasksLabel: "합의한 운영자 과업",
    reviewLabel: "검토에서 발견한 점",
    checksLabel: "오프라인 가이드의 점검 항목",
    offlineState: "오프라인 상태",
    offlineGuide: "오프라인 문제 해결 가이드",
    shared: "모든 기기 유형에 공통",
    specific: "기기마다 다른 기능",
    finalLabel: "최종 구현",
    annotationsLabel: "최종 카드에서 보이는 것",
    statesLabel: "기기 상태",
    selected: "선택",
    steps: "단계",
  },
};

/** Labels inside image figures and the enlarged view. */
export const figureUi = {
  en: { enlarge: "Enlarge", openEnlarged: "Open enlarged view", close: "Close", enlarged: "Enlarged image", placeholder: "Image placeholder", image: "Image" },
  ko: { enlarge: "확대", openEnlarged: "크게 보기", close: "닫기", enlarged: "확대한 이미지", placeholder: "이미지 자리", image: "이미지" },
};

/** Korean descriptions for the prototype videos. */
export const joiVideoLabelsKo = {
  pathA: "프로토타입: 홈 대시보드의 Recent Issues에서 Temperature spike 항목을 선택하면 대시보드 위에 이슈 상세가 열립니다.",
  pathB: "프로토타입: 홈 대시보드의 Device Status에서 Error 개수를 선택하면 오류가 있는 기기로 필터링된 기기 목록이 열리고, 에어컨의 오류 상세를 엽니다.",
};

export const videoUi = {
  en: { play: "Play video", pause: "Pause video" },
  ko: { play: "영상 재생", pause: "영상 일시정지" },
};
