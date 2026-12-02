/**
 * Linemate Host Admin case study — Korean (KR). Same shape as `lm` in linemate.ts;
 * TypeScript flags any missing or extra field.
 */
import type { lm, lmImages } from "./linemate";

export const lmKo: typeof lm = {
  meta: {
    title: "라인메이트 호스트 어드민 — 모임 등록과 일정 관리를 설계하다 · Lindy",
    description:
      "케이스 스터디: 라인메이트 호스트 어드민의 3단계 모임 등록, 캘린더 중심 운영, 일정 상태에 맞춘 액션, 취소와 환불이 호스트·게스트 화면에 반영되는 방식을 설계했습니다.",
  },

  hero: {
    eyebrow: "Event Management · Host Admin · Web",
    title: "라인메이트 호스트 어드민",
    intro:
      "라인메이트는 호스트가 문화 체험 모임을 열고 게스트가 원하는 일정에 예약하는 플랫폼입니다. 호스트가 모임을 등록하고, 캘린더에서 날짜별 예약을 관리할 수 있는 어드민을 설계했습니다.",
    details: [
      { term: "기간", value: "2025.12–2026.05" },
      { term: "역할", value: "UX/UI 디자인 · 운영 정책 · MVP 범위 정리" },
      { term: "팀", value: "사업 1명 · 디자인 1명 · 프론트엔드 1명 · 백엔드 1명" },
    ],
    caption: "호스트가 어드민에 다시 들어왔을 때 처음 보는 예약 관리 캘린더.",
  },

  goal: {
    eyebrow: "설계 목표",
    title: "처음 등록할 때도, 다시 관리할 때도 다음 할 일이 보이도록",
    body: [
      "여러 운영 어드민을 살펴보면서, 처음에는 어디서 시작해야 하는지, 등록을 마친 뒤에는 어디에서 무엇을 관리할 수 있는지 헷갈릴 때가 많았습니다. 라인메이트에서는 모임을 처음 등록하는 순간과, 특정 일정을 관리하러 다시 들어오는 순간에 집중했습니다.",
    ],
    modelLabel: "모임 · 일정 · 예약의 관계",
    model: [
      { term: "모임", text: "호스트가 등록한 하나의 문화 체험.", example: "향수 만들기 클래스" },
      { term: "일정", text: "그 모임이 열리는 개별 날짜와 시간.", example: "금요일 수업과 토요일 수업" },
      { term: "예약", text: "게스트가 특정 일정에 신청한 한 건의 예약.", example: "금요일 수업에 신청한 게스트 한 명" },
    ],
    caption: "향수 만들기 클래스는 금요일과 토요일에 각각 열릴 수 있습니다. 호스트는 토요일 예약은 그대로 두고 금요일 예약만 잠시 멈출 수 있습니다.",
  },

  setup: {
    eyebrow: "모임 등록",
    title: "등록할 내용을 세 단계로 나눴습니다",
    body: ["호스트가 한 번에 한 종류의 정보만 다루도록 모임 등록을 세 단계로 나눴습니다."],
    stepWord: "단계",
    steps: [
      { name: "기본 정보", text: "어떤 모임인지 입력합니다." },
      { name: "일정 설정", text: "게스트가 예약할 날짜와 시간을 정합니다." },
      { name: "모임 소개", text: "참여자에게 보여줄 소개를 작성합니다." },
    ],
    detailLabel: "디테일 · 주소 공개 범위",
    detailCaption: "집처럼 사적인 공간에서 모임을 여는 호스트를 위해, 주소를 참석자에게만 공개하는 옵션을 마련했습니다.",
  },

  calendar: {
    eyebrow: "캘린더 중심 운영",
    title: "호스트가 자주 확인하는 캘린더를 첫 화면으로",
    body: [
      "모임을 운영하는 지인에게 평소 어드민에서 어떤 화면을 가장 자주 보는지 물었고, 캘린더라는 답을 들었습니다. 이 경험을 참고해 호스트 어드민의 첫 화면을 캘린더로 정했습니다. 호스트는 날짜별 일정을 살펴보고 관리할 일정을 바로 선택할 수 있습니다.",
    ],
    flowLabel: "캘린더에서 일정까지",
    steps: [
      { label: "날짜 확인", alt: "날짜별 일정 카드가 보이는 10월 캘린더의 한 주" },
      { label: "일정 선택", alt: "10월 10일 금요일, 일시중지 상태의 향수 만들기 클래스 일정 카드" },
      { label: "일정 상세 열기", alt: "" },
    ],
    caption: "호스트는 한 주의 일정을 훑어본 뒤, 일정 카드를 눌러 상세를 엽니다.",
  },

  status: {
    eyebrow: "일정 상태",
    title: "예약을 멈출 때와 다시 받을 때, 필요한 액션을 보여줍니다",
    body: [
      "금요일 향수 만들기 클래스를 예로 들면, 호스트가 예약을 멈췄다가 다시 열 때마다 일정의 상태가 바뀝니다. 액션 메뉴에는 현재 상태에서 호스트가 이 일정에 할 수 있는 일만 보이도록 구성했습니다.",
    ],
    compareLabel: "상태별로 호스트가 이 일정에서 할 수 있는 일",
    menus: [
      { key: "open", state: "판매 중", actions: ["예약 일시중지", "일정 취소"], note: "" },
      { key: "paused", state: "일시중지", actions: ["판매 재개", "일정 취소"], note: "" },
      { key: "cancelled", state: "일정 취소", actions: [], note: "제공 액션 없음. 취소된 일정 기록은 유지됩니다." },
    ],
    menuNote:
      "예약 일시중지는 해당 일정의 신규 예약을 잠시 멈추는 기능입니다. 호스트는 같은 자리에서 판매를 재개하거나 일정 자체를 취소할 수 있습니다. 일정을 취소하면 관리 액션은 사라지고 기록만 남습니다.",
    summaryLabel: "전체 일정 상태",
    statuses: [
      { key: "open", name: "판매 중" },
      { key: "closed", name: "예약 마감" },
      { key: "progress", name: "진행 중" },
      { key: "done", name: "일정 종료" },
      { key: "paused", name: "일시중지" },
      { key: "cancelled", name: "일정 취소" },
    ],
    transitionsLabel: "호스트가 액션 메뉴에서 바꾸는 상태",
    actionCol: "액션",
    fromCol: "변경 전",
    toCol: "변경 후",
    transitions: [
      { action: "예약 일시중지", from: "판매 중", to: "일시중지" },
      { action: "판매 재개", from: "일시중지", to: "판매 중" },
      { action: "일정 취소", from: "판매 중 또는 일시중지", to: "일정 취소" },
    ],
  },

  cancel: {
    eyebrow: "취소와 환불",
    title: "예약 취소부터 환불 결과 확인까지, 호스트와 게스트의 화면을 연결했습니다",
    body: ["취소는 게스트와 호스트 어느 쪽에서든 시작될 수 있습니다. 각 취소가 상대방 화면에 어떻게 반영되는지 설계했습니다."],
    guestCase: {
      title: "① 게스트가 예약 한 건을 취소한 경우",
      flowLabel: "게스트의 예약 취소부터 환불 결과 확인까지",
      flow: ["게스트가 예약 취소", "호스트 예약 목록에 반영", "호스트가 ‘환불 처리’", "게스트가 결과 확인"],
      imageLabel: "호스트 · 일정 상세의 예약 목록",
      caption: "게스트가 예약을 취소하면 호스트의 예약 목록에 반영됩니다. 호스트가 환불을 처리하면 게스트가 그 결과를 확인할 수 있습니다.",
    },
    hostCase: {
      title: "② 호스트가 일정 전체를 취소한 경우",
      reason: "개발자와 기록 관리 문제를 논의해, 취소된 일정을 삭제하지 않고 목록에 남겨 이후에도 이력을 확인할 수 있게 했습니다.",
      hostLabel: "호스트 어드민",
      hostAlt: "호스트 캘린더의 10월 7일 화요일 일정 카드, 일정 취소로 표시됨",
      guestLabel: "게스트 · My Events",
      caption: "호스트가 일정을 취소해도 호스트의 기록에 남습니다. 게스트는 예약 카드에서 누가 취소했는지 확인할 수 있습니다.",
    },
  },

  outcome: {
    eyebrow: "결과와 기여",
    title: "모임 등록부터 일정 취소까지 이어지는 호스트 어드민 MVP 완성",
    product: {
      label: "제품 결과",
      text: "팀은 모임 등록, 캘린더 기반 일정 관리, 일정 취소가 게스트에게 전달되는 흐름을 포함한 호스트 어드민 MVP를 완성했습니다. 사업 방향이 바뀌면서 결제 심사 전에 프로젝트가 종료되었습니다.",
    },
    role: {
      label: "나의 역할",
      text: "저는 초기 UI 설계로 참여했습니다. 기획자가 팀을 떠난 뒤에는 MVP 범위와 우선순위를 정리했고, 개발팀과 함께 일정 상태별 액션과 취소 시 예외 처리 기준을 구체화했습니다.",
    },
    questionLabel: "다음에 검증하고 싶은 질문",
    question: "호스트는 액션을 누르기 전에, 예약 일시중지와 일정 취소가 어떻게 다른지 구분할 수 있었을까?",
  },
};

export const lmNavLabelsKo = ["설계 목표", "모임 등록", "캘린더 중심 운영", "일정 상태", "취소와 환불", "결과와 기여"];

/** Korean alt text and asset requests. Files and sizes stay in linemate.ts. */
export const lmImageTextKo: Record<keyof typeof lmImages, { alt: string; request: string }> = {
  hostCalendar: {
    request: "호스트 어드민: 예약 관리 캘린더",
    alt: "2025년 10월 호스트 예약 관리 캘린더: 일정 카드마다 시간, 인원, 모임 제목과 상태가 표시됨",
  },
  setupDetails: { request: "모임 등록 1단계: 기본 정보", alt: "모임 등록 1단계 기본 정보(Basic info): 모임 이름, 대표 이미지, 대상 게스트, 카테고리, 참가비 입력" },
  setupSchedule: { request: "모임 등록 2단계: 일정 설정", alt: "모임 등록 2단계 일정 설정(Set dates and times): 10월 캘린더의 여러 날짜에 일정 시간이 추가된 화면" },
  setupDescription: { request: "모임 등록 3단계: 모임 소개", alt: "모임 등록 3단계 모임 소개(Event description): 모임을 소개하는 입력란과 이미지 3장 이상 업로드 안내" },
  addressOption: { request: "확대: 참석자에게만 주소 공개 옵션이 있는 주소 입력 영역", alt: "모임 장소 입력란과 ‘참석자에게만 주소 공개(Share address with attendees only)’ 옵션" },
  sessionDetails: { request: "캘린더에서 연 일정 상세", alt: "캘린더의 일정 카드를 눌러 연 일정 상세" },
  menuOpen: { request: "일정 액션: 판매 중", alt: "판매 중(Open) 일정의 액션: 예약 일시중지(Pause)와 일정 취소(Cancel session)" },
  menuPaused: { request: "일정 액션: 일시중지", alt: "일시중지(Paused) 일정의 액션: 판매 재개(Resume)와 일정 취소(Cancel session)" },
  menuCancelled: { request: "일정 액션: 일정 취소", alt: "일정 취소(Canceled) 상태: 제공 액션 없음(No actions)" },
  refundButton: { request: "호스트 일정 상세: ‘환불 처리’ 버튼이 있는 예약 목록", alt: "호스트 일정 상세의 예약 목록: 환불(Refund) 열과 ‘환불 처리’ 버튼" },
  hostCancelled: { request: "호스트: ‘일정 취소’ 상태의 일정", alt: "‘일정 취소’ 상태로 표시된 호스트 어드민의 일정" },
  guestBookingCard: { request: "게스트: 호스트 취소 후 My Events 예약 카드", alt: "게스트 My Events의 취소(Canceled) 탭: “The event was canceled by the host.” 배너가 표시된 예약 카드" },
};
