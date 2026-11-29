export interface SupplementalScreen {
  src: string;
  width: number;
  height: number;
  ko: string;
  en: string;
  englishImage?: { src: string; width: number; height: number };
}

export const supplementalScreens: Record<string, SupplementalScreen[]> = {
  marker: [
    {
      src: '/projects/marker/choose-emotion.png', width: 420, height: 259,
      ko: '기록할 장소의 감정을 고르는 첫 단계. 주소는 로컬 테스트용 예시입니다.',
      en: 'The first step asks how the place made you feel. The address is local test data.',
    },
    {
      src: '/projects/marker/write-memory.png', width: 420, height: 609,
      ko: '고른 감정을 표시한 채 제목·이야기·사진을 추가하는 기록 폼. 로컬 앱에 예시 내용을 입력했습니다.',
      en: 'The record form keeps the selected emotion visible while you add a title, story, and photo. The local app contains sample text.',
    },
    {
      src: '/projects/marker/map-all.png', width: 600, height: 860,
      ko: '서울 도심 카카오맵의 ‘전체’ 보기. 예시 기록 6개를 다섯 감정의 색과 아이콘으로 구분했습니다. 지도 © 카카오.',
      en: 'The All view on Kakao Map in central Seoul. Six sample entries use five emotion colors and icons. Map © Kakao.',
    },
    {
      src: '/projects/marker/map-excitement.png', width: 600, height: 860,
      ko: '같은 위치와 확대 수준에서 ‘설렘’ 필터를 적용한 결과. 설렘을 선택한 기록 2개만 지도에 남습니다. 지도 © 카카오.',
      en: 'The same area and zoom with the Excitement filter applied. Only the two matching entries remain on the map. Map © Kakao.',
    },
  ],
  homepage: [
    {
      src: '/projects/homepage/recruit-application.png', width: 1200, height: 780,
      ko: '기존 홈페이지 개편 버전을 로컬에서 실행한 채용 지원서. 이메일 인증 코드와 이력서 PDF를 같은 폼에서 입력합니다.',
      en: 'The original redesign’s application form running locally. Applicants enter an email verification code and attach a résumé PDF in the same form.',
    },
  ],
  jeomjuro: [
    {
      src: '/projects/jeomjuro/community-board.png', width: 1100, height: 690,
      ko: '로컬 앱에 예시 글을 불러온 매장 운영 게시판. 최신 글과 인기 글을 한 화면에서 볼 수 있습니다.',
      en: 'The store operations board with sample posts in the local app. Readers can browse recent posts and trending discussions.',
    },
  ],
  boundra: [
    {
      src: '/projects/boundra/vite-diagnostic.png', width: 954, height: 748,
      ko: '예제 프로젝트에서 BR-001을 발생시킨 Vite 화면. 위반 파일과 줄, import 대상과 수정 방법을 보여줍니다.',
      en: 'The Vite overlay after a real BR-001 check on a sample project. It shows the file, line, disallowed import, and suggested fix.',
    },
  ],
  echo: [
    {
      src: '/projects/echo/group-ranking.png', width: 420, height: 800,
      ko: 'Expo 웹 빌드에 예시 그룹을 불러와 감지 횟수가 적은 순으로 바꾼 화면. 초대 코드와 금지어 목록도 보입니다.',
      en: 'The Expo web build with sample group data, sorted by lowest detection count. The invite code and configured words are also visible.',
    },
  ],
  kivra: [
    {
      src: '/projects/kivra/run-history.png', width: 1320, height: 960,
      ko: '브라우저 미리보기에 예시 실행 기록을 불러온 Runs 화면. 실패한 테스트의 종료 코드, stderr와 오류 위치를 확인합니다.',
      en: 'The browser preview’s Runs screen with sample history. The selected failed test shows its exit code, stderr, and error location.',
    },
  ],
  juliya: [
    {
      src: '/projects/juliya/playground-ko.png', width: 1160, height: 672,
      ko: '공개 플레이그라운드에서 너비를 312px로 조절한 결과. 같은 문장의 기본 CSS와 Juliya 줄바꿈을 비교합니다.',
      en: 'The public playground at 312 px, comparing native CSS and Juliya line breaks for the same sentence.',
      englishImage: { src: '/projects/juliya/playground-en.png', width: 1160, height: 673 },
    },
  ],
  'oddmash-agents': [
    {
      src: '/projects/oddmash-agents/github-review.png', width: 786, height: 508,
      ko: '공개 테스트 PR에서 Lead가 남긴 검토 의견과 GitHub의 스레드 해결 표시.',
      en: 'Lead’s review comment and GitHub’s resolved thread label on a public test pull request.',
    },
  ],
  'design-system': [
    {
      src: '/projects/design-system/button-light-reference.png', width: 672, height: 128,
      ko: 'Button 라이트 테마 · 2026-10-27 CI 시각 회귀 기준 이미지',
      en: 'Button, light theme · CI visual regression baseline from 2026-10-27',
    },
    {
      src: '/projects/design-system/button-dark-reference.png', width: 672, height: 128,
      ko: 'Button 다크 테마 · 2026-10-27 CI 시각 회귀 기준 이미지',
      en: 'Button, dark theme · CI visual regression baseline from 2026-10-27',
    },
  ],
  intranet: [{
    src: '/projects/intranet/approval.png', width: 1320, height: 2868,
    englishImage: { src: '/projects/intranet/approval-en.png', width: 2752, height: 2064 },
    ko: '데모 데이터로 실행한 iPhone 앱의 결재 대기 목록과 문서 상태',
    en: 'Approval queue and selected document on an iPad running with demo data',
  }],
  owkr: [{
    src: '/projects/owkr/operations-guide.png', width: 1600, height: 1000,
    ko: 'OWKR Docs 공개 운영 가이드 · 2026-10-29 촬영',
    en: 'Public OWKR Docs operations guide · captured 2026-10-29',
  }],
  chorus: [{
    src: '/projects/chorus/search.png', width: 1600, height: 1000,
    ko: 'Chorus · 실제 카탈로그 응답 데이터로 표시한 로컬 앱의 검색 결과',
    en: 'Chorus search results in the local app using recorded catalog response data',
  }, {
    src: '/projects/chorus/export.png', width: 350, height: 622,
    ko: 'Chorus · 로컬 앱에서 저장한 PNG 카드 원본',
    en: 'Original PNG card saved from the local Chorus app',
  }],
  'rust-with-typescript': [{
    src: '/projects/rust-with-typescript/home.png', width: 1600, height: 1000,
    ko: 'Rust with TypeScript 공개 문서의 영어 홈 · 2026-10-29 촬영',
    en: 'English home on the public Rust with TypeScript site · captured 2026-10-29',
  }],
};

export const primaryScreens: Record<string, SupplementalScreen> = {
  'interaction-inspector': {
    src: '/projects/interaction-inspector/inspector-demo.png', width: 1280, height: 720,
    ko: 'Chromium 데모에서 Interaction Inspector로 버튼의 포커스 상태와 DOM 이벤트를 확인하는 화면',
    en: 'Interaction Inspector showing button focus and DOM events in the Chromium demo',
  },
  notiiv: { src: '/projects/notiiv/img.png', width: 1905, height: 956, ko: 'Notiiv 고객지원 실제 화면', en: 'Actual Notiiv customer support screen' },
  intranet: { src: '/projects/intranet/home.png', width: 390, height: 788, ko: '데모 데이터로 실행한 Bigtablet 인트라넷 모바일 홈', en: 'Bigtablet intranet mobile home running with fixture data' },
  'document-workspace': { src: '/projects/document-workspace/editor.png', width: 1440, height: 900, ko: '호환성 검증용 XLSX를 연 Foloom(이전 이름 document-workspace) 실제 편집기', en: 'Actual Foloom editor (formerly document-workspace) with a compatibility XLSX fixture' },
  'apple-music-discord-presence': { src: '/projects/apple-music-discord-presence/discord-presence.png', width: 828, height: 340, ko: 'macOS Discord에 표시된 Apple Music 활동', en: 'Apple Music activity displayed in Discord on macOS' },
  owkr: { src: '/projects/owkr/team-result.png', width: 1600, height: 1000, ko: 'OWKR Match에서 데모 참가자 10명으로 실행한 팀 배정 · 2026-10-29', en: 'Team assignment executed in OWKR Match with ten demo participants · 2026-10-29' },
  chorus: { src: '/projects/chorus/vinyl.png', width: 600, height: 1000, ko: 'Chorus · 실제 곡을 선택해 확인한 로컬 앱의 3D 카드 편집 화면', en: 'Chorus 3D card editor in the local app with a selected music track' },
  'rust-with-typescript': { src: '/projects/rust-with-typescript/ownership.png', width: 1600, height: 1000, ko: 'Rust with TypeScript의 공개 한국어 Ownership·Borrowing 챕터 · 2026-10-29', en: 'Public Korean Ownership and Borrowing chapter in Rust with TypeScript · 2026-10-29' },
};

export function caseScreen(project: string, screen: string = 'primary'): SupplementalScreen {
  const result = screen === 'primary' ? primaryScreens[project] : supplementalScreens[project]?.find((item) => item.src.split('/').pop()?.replace('.png', '') === screen);
  if (!result) throw new Error(`Unknown case screenshot: ${project}/${screen}`);
  return result;
}

const englishPlacements: Record<string, [section: string, subsection: number | null, screen: string][]> = {
  marker: [
    ['decisions', 1, 'choose-emotion'], ['decisions', 1, 'write-memory'],
    ['decisions', 2, 'map-all'], ['decisions', 2, 'map-excitement'],
  ],
  homepage: [['decisions', 0, 'recruit-application']],
  jeomjuro: [['problem', null, 'community-board']],
  boundra: [['decisions', 0, 'vite-diagnostic']],
  echo: [['decisions', 2, 'group-ranking']],
  kivra: [['outcome', null, 'run-history']],
  juliya: [['portfolio-typography', null, 'playground-ko']],
  'oddmash-agents': [['review-threads', null, 'github-review']],
  'interaction-inspector': [['problem', null, 'primary']],
  notiiv: [['decisions', 2, 'primary']],
  'design-system': [['outcome', 0, 'button-light-reference'], ['outcome', 0, 'button-dark-reference']],
  intranet: [['problem', null, 'primary'], ['decisions', 1, 'approval']],
  'document-workspace': [['problem', null, 'primary']],
  'apple-music-discord-presence': [['problem', null, 'primary']],
  owkr: [['identity', null, 'primary'], ['operations', null, 'operations-guide']],
  chorus: [['problem', null, 'search'], ['decisions', 1, 'primary'], ['decisions', 2, 'export']],
  'rust-with-typescript': [['problem', null, 'home'], ['decisions', 0, 'primary']],
};

export function englishScreens(project: string, section: string, subsection: number | null = null): string[] {
  return (englishPlacements[project] ?? []).filter(([id, index]) => id === section && index === subsection).map(([, , screen]) => screen);
}

// These are implementation diagrams, not product screenshots.
export const projectDiagrams: Record<string, SupplementalScreen> = Object.fromEntries(
  ['boundra', 'homepage', 'jeomjuro', 'marker', 'kivra', 'echo'].map((key) => [key, {
    src: `/projects/${key}/implementation.svg`, width: 1400, height: 840,
    ko: '구현 구조 요약 · 실제 제품 화면이 아닌 설명용 다이어그램',
    en: 'Implementation overview · explanatory diagram, not a product screenshot',
  }]),
);
