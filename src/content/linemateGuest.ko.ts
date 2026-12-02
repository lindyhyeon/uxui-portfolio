/**
 * Linemate Guest App case study — Korean (KR). Same shape as `guest` in linemateGuest.ts;
 * TypeScript flags any missing or extra field.
 */
import type { guest, guestImages } from "./linemateGuest";

export const guestKo: typeof guest = {
  meta: {
    title: "라인메이트 게스트 앱 — 가입, 신청 전 문의, 예약 후 안내 · Lindy",
    description:
      "케이스 스터디: 한국 휴대폰 번호 없이도 가능한 이메일 가입, 신청 전 호스트에게 남기는 1:1 문의, My Events에서 확인하는 취소 안내를 설계했습니다.",
  },

  hero: {
    eyebrow: "Event Platform · Guest App · Mobile",
    title: "라인메이트 게스트 앱",
    intro:
      "라인메이트는 한국에서 열리는 모임을 찾고 예약하는 서비스입니다. 게스트가 가입하고, 신청 전 호스트에게 궁금한 점을 묻고, 예약 후 중요한 변경 사항을 확인하기까지의 경험을 설계했습니다.",
    details: [
      { term: "기간", value: "2025.12–2026.05" },
      { term: "역할", value: "UX/UI Design · Product Planning" },
      { term: "팀", value: "사업 1명 · 디자인 1명 · 프론트엔드 1명 · 백엔드 1명" },
      { term: "상태", value: "MVP 완성 · 결제 심사 전 종료" },
    ],
    caption: "게스트 앱의 모임 상세: 모임 정보와 일정 선택, 그리고 위치와 환불 규정.",
    flowLabel: "게스트 여정",
    flow: [
      { step: "가입", mark: "01" },
      { step: "모임 탐색", mark: "" },
      { step: "상세 확인", mark: "02" },
      { step: "일정 선택", mark: "" },
      { step: "예약·결제", mark: "" },
      { step: "예약 확인", mark: "03" },
    ],
    flowNote: "번호는 이 케이스 스터디에서 다루는 세 시점입니다.",
  },

  problem: {
    eyebrow: "문제",
    title: "가입할 때 필요한 인증과 모임에 필요한 연락은 어떻게 설계해야 할까?",
    body: [
      "라인메이트의 모임은 한국에서 열리고, 한국인과 외국인 게스트가 함께 참여합니다. 모임을 여는 호스트에게는 참여자가 믿을 수 있는 운영 주체라는 점이 중요했습니다. 반면 게스트 중에는 한국 휴대폰 인증을 이용하기 어려운 사람도 있을 수 있었습니다.",
      "가입 이후에도 게스트는 신청 전에 호스트에게 질문할 수 있어야 했고, 예약 이후에는 취소처럼 참석에 영향을 주는 변경을 알아차릴 수 있어야 했습니다.",
    ],
    stepsLabel: "게스트 여정의 세 시점",
    steps: ["가입", "신청 전 문의", "예약 후 안내"],
  },

  signup: {
    label: "01 Sign-up",
    title: "역할에 맞게 가입 방식을 설계했습니다",
    situation: "해외에서 온 게스트가 서울에서 열리는 모임에 참여하고 싶지만, 한국 휴대폰 번호가 없습니다.",
    body: [
      "호스트는 한국에서 모임을 여는 국내 사용자를 대상으로 했고, 모임을 여는 사람에 대한 신뢰를 높이기 위해 휴대폰 인증을 적용했습니다. 게스트의 일반 가입은 이메일로 통일해, 한국 휴대폰 번호 없이도 가입할 수 있도록 설계했습니다.",
    ],
    compareLabel: "역할별 가입 요건",
    roles: [
      { role: "호스트", method: "휴대폰 인증", note: "한국에서 모임을 여는 국내 사용자" },
      { role: "게스트", method: "이메일 가입", note: "한국 휴대폰 번호 없이 가입" },
    ],
    noticeLabel: "게스트 이메일 입력란 아래 안내 문구",
    notice: "모임 관련 안내가 이 이메일 주소로 전송됩니다.",
    noticeCaption: "게스트는 이메일 주소를 입력하는 시점에, 이 주소가 모임 안내에 쓰인다는 것을 알 수 있습니다.",
  },

  inquiry: {
    label: "02 Before booking",
    title: "신청 전에 호스트에게 질문할 수 있게 했습니다",
    situation:
      "모임 상세를 다 읽었지만, 신청을 결정하기 전에 궁금한 점이 남았습니다. 예를 들어 준비물이나 진행 방식 같은 질문입니다(가상의 예시).",
    body: ["게스트가 신청을 결정하기 전에 호스트에게 1:1 문의를 남길 수 있도록, 모임 상세 페이지 안에 진입점을 마련했습니다."],
    caption: "1:1 문의는 게스트가 신청 여부를 고민하는 모임 상세에서 시작됩니다.",
  },

  cancel: {
    label: "03 After booking",
    title: "예약한 일정의 취소를 앱에서도 알 수 있게 했습니다",
    situation: "예약한 모임을 호스트가 취소했는데 게스트가 이메일을 확인하지 않았다면, 어디에서 취소 사실을 알 수 있을까?",
    body: [
      "My Events의 예약 카드 상단에 빨간 배너와 명확한 문구를 넣어, 게스트가 예약 내역에서 취소 사실과 취소 주체를 함께 확인하도록 설계했습니다.",
    ],
    cardLabel: "My Events · 취소",
    cardAlt: "My Events의 취소(Canceled) 탭: “The event was canceled by the host.” 배너, 취소 표시, 줄이 그어진 모임 제목이 있는 예약 카드",
    closeLabel: "확대",
    closeAlt: "예약 카드 확대: 취소 표시와 줄이 그어진 모임 제목 위의 빨간 배너 “The event was canceled by the host.”",
    caption: "배너는 누가 취소했는지 알려주고, 취소(Canceled) 표시와 줄이 그어진 제목은 해당 예약의 상태를 보여줍니다.",
    hostLink: { text: "호스트의 일정 취소와 환불 처리 방식", label: "라인메이트 호스트 어드민" },
  },

  scope: {
    eyebrow: "MVP 범위",
    title: "호스트의 직접 연락은 후속 과제로 남겼습니다",
    body: [
      "호스트가 게스트에게 먼저 연락해야 하는 상황을 위해, 모임 신청 시 전화번호나 SNS를 추가로 받는 안을 검토했습니다. 이 경우 호스트는 예약마다 서로 다른 연락 수단을 호스트 어드민에서 관리해야 했습니다. 이 운영 부담을 고려해 MVP에서는 보류했습니다.",
    ],
    contrastLabel: "연락을 시작하는 주체",
    contrast: [
      { who: "게스트 → 호스트", text: "신청 전, 모임 상세에서 남기는 1:1 문의.", status: "설계에 반영" },
      { who: "호스트 → 게스트", text: "호스트가 먼저 연락할 수 있도록 신청 시 추가 연락처 수집.", status: "보류" },
    ],
  },

  outcome: {
    eyebrow: "결과",
    title: "완성한 MVP와 내가 맡은 게스트 흐름",
    product: {
      label: "팀이 완성한 것",
      text: "팀은 게스트 앱과 호스트 어드민에 걸친 라인메이트 MVP를 완성했고, 여기에는 일정 취소가 게스트의 My Events에 전달되는 흐름도 포함됩니다. 사업 방향이 바뀌면서 결제 심사 전에 프로젝트가 종료되었습니다.",
    },
    role: {
      label: "내가 맡은 것",
      text: "UI 디자이너로 합류했고, 기획자가 팀을 떠난 뒤에는 MVP 범위와 우선순위 정리도 맡았습니다. 게스트 쪽에서는 이 페이지에서 다룬 역할별 가입, 1:1 문의 진입점, My Events의 취소 안내를 설계했습니다.",
    },
    questionLabel: "다음에 검증하고 싶은 질문",
    question: "이메일을 확인하지 않은 게스트도 내 모임 화면에서 취소 사실을 바로 알아차릴 수 있을까?",
  },
};

export const guestNavLabelsKo = ["문제", "01 Sign-up", "02 Before booking", "03 After booking", "MVP 범위", "결과"];

/** Korean alt text and asset requests. Files and sizes stay in linemateGuest.ts. */
export const guestImageTextKo: Record<keyof typeof guestImages, { alt: string; request: string }> = {
  hero: {
    request: "게스트 앱: 모임 상세와 위치",
    alt: "게스트 앱 화면 두 개: 호스트, 날짜 선택, 일정 시간이 있는 모임 상세와 같은 모임의 위치, 지도, 환불 규정",
  },
  hostSignup: { request: "호스트 가입: 휴대폰 인증 단계(크롭)", alt: "휴대폰 인증 단계가 있는 호스트 가입 화면" },
  guestSignup: { request: "게스트 가입: 이메일 입력 화면", alt: "이메일로 가입하는 게스트 가입 화면" },
  emailNotice: { request: "확대: 안내 문구가 있는 게스트 이메일 입력란", alt: "모임 안내에 대한 안내 문구가 있는 게스트 이메일 입력란" },
  inquiryEntry: { request: "모임 상세: 1:1 문의 진입점", alt: "호스트에게 1:1 문의를 남기는 진입점이 있는 모임 상세 화면" },
};
