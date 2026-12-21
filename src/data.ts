export const profile = {
  name: "박건호",
  role: "신입 프론트엔드 개발자",
  location: "인천시 계양구 효성동",
  phone: "010-3524-1226",
  email: "was1226@naver.com",
  github: "https://github.com/SonSucheol",
  summary:
    "신입 프론트엔드 개발자입니다. 오목 게임에서 로컬·AI·온라인이 같은 규칙을 쓰게 하고, 온라인 무르기는 상대가 동의한 뒤에만 반영했습니다. Next.js와 React로 이력서 편집과 게임 정보 화면도 만들었습니다.",
};

export const projects = [
  {
    name: "오목 게임",
    period: "2026.10",
    stack: "Next.js, React, TypeScript, Socket.IO, Vitest",
    problem: "로컬·AI·온라인에서 규칙이 갈라지지 않게 해야 했습니다.",
    work: [
      "착수와 흑 금수(삼삼·사사·장목) 판정을 한곳에 두고 세 모드가 같은 규칙을 쓰게 했습니다.",
      "온라인 무르기는 Socket.IO로 요청을 보내고, 상대가 동의한 뒤에만 적용했습니다.",
      "대국 중 상대가 나가면 남은 쪽 승리로 처리하고, 로그인한 참가자만 종료 대국을 리플레이합니다.",
      "닉네임·비밀번호 계정과 친구 초대를 넣고, Vitest로 규칙 판정을 검증했습니다.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/SonSucheol/omok-game" }],
  },
  {
    name: "이력서 작성 페이지",
    period: "2026.11–2026.12",
    stack: "React, TypeScript, Vite",
    problem: "내용이 용지를 넘기면 항목이 잘리거나 제목만 남았습니다.",
    work: [
      "블록 높이를 재고 다음 장으로 나눕니다.",
      "한 항목이 그 장에 들어가면 통째로 붙이고, 다음 장 맨 위에는 이어지는 섹션 이름을 다시 붙입니다.",
      "A4·Letter·B5와 클래식·사이드바·컴팩트 배치를 고르게 하고, 이름·이메일·분량을 화면에서 점검합니다.",
      "입력은 브라우저에 저장하고, 되돌리기와 JSON 저장, 인쇄 미리보기를 넣었습니다.",
    ],
    links: [{ label: "바로 써보기", href: "hanjang/" }],
  },
  {
    name: "아크 노트",
    period: "2026.11",
    stack: "Next.js, React, TypeScript, Tailwind CSS",
    problem: "입문자가 캐릭터, 재료, 편성을 여러 화면에서 찾아야 했습니다.",
    work: [
      "니케 191명 목록과 계산·덱 화면을 한 사이트에 모았습니다.",
      "스킬 매뉴얼과 1–200레벨 비용, 전초기지 생산량은 공개된 수치만 계산에 넣었습니다.",
      "버스트 단계와 전투 자리로 덱을 짜고, 스페셜 아레나 공격·수비 편성을 기록합니다.",
      "확인되지 않은 추천은 초안으로 표시하고, 보유 체크는 브라우저에 둡니다.",
    ],
    links: [],
  },
  {
    name: "맥북 배터리 제어",
    period: "2026.10–2026.11",
    stack: "Objective-C, Cocoa, PowerUI, ServiceManagement",
    problem: "메뉴 막대를 다시 그릴 때마다 한글 입력 조합이 끊겼습니다.",
    work: [
      "그림이 같으면 버튼을 다시 넣지 않게 바꿔 1.0.1에서 수정했습니다.",
      "충전 한도(80%, 85%, 90%, 95%, 100%)를 메뉴 막대에서 바꾸고, 한 번만 완충·범위 유지·보정을 앱이 이어서 처리합니다.",
      "pmset, IORegistry, mach host statistics로 잔량·건강도·CPU·메모리·저장공간·네트워크를 읽어 상태창에 표시합니다.",
      "외부 라이브러리 없이 arm64 앱과 설치 패키지를 만들고, 1.0.1–1.0.3 수정을 릴리스로 남겼습니다.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/SonSucheol/macbook-battery-control" }],
  },
  {
    name: "창분할",
    period: "2026.10",
    stack: "Swift, SwiftUI, AppKit, Accessibility API",
    problem: "배치 계산과 반복 규칙을 화면과 분리한 코어에 두었습니다.",
    work: [
      "전역 단축키, 화면 가장자리 드래그 스냅, 창 던지기로 활성 창을 절반·1/3·1/4 등 구역에 배치합니다.",
      "같은 단축키를 다시 누르면 절반과 1/3 크기를 순환하고, 스냅한 창을 끌어내면 원래 크기로 되돌립니다.",
      "배치 계산과 반복 규칙을 화면과 분리한 코어에 두고, 메뉴·단축키·드래그는 그 결과를 창에 적용합니다.",
      "Accessibility 권한이 있을 때만 창 프레임을 읽고, 설정은 메뉴 막대 앱에 저장합니다.",
    ],
    links: [],
  },
];

export const skills = {
  web: ["TypeScript", "JavaScript", "Next.js", "React", "Vite", "Tailwind CSS", "Socket.IO"],
  other: ["Swift", "Objective-C", "Cocoa", "AppKit", "SwiftUI", "Accessibility API", "Git", "GitHub", "Vitest", "Python"],
};
