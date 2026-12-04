export interface SupplementalScreen {
  src: string;
  width: number;
  height: number;
  ko: string;
  en: string;
  englishImage?: { src: string; width: number; height: number };
}

export const supplementalScreens: Record<string, SupplementalScreen[]> = {
  homepage: [
    {
      src: '/projects/homepage/previous-home.jpg', width: 1280, height: 800,
      ko: '이전 버전 메인 화면 · 2026.06.23 공개 릴리스 1.13.20을 로컬에서 실행해 캡처',
      en: 'Previous homepage · Captured locally from public release 1.13.20 (June 23, 2026)',
    },
  ],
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
  everyhive: [{
    src: '/projects/intranet/approval.png', width: 1320, height: 2868,
    englishImage: { src: '/projects/intranet/approval-en.png', width: 2752, height: 2064 },
    ko: '데모 데이터로 실행한 iPhone 앱의 결재 대기 목록과 문서 상태',
    en: 'Approval queue and selected document on an iPad running with demo data',
  }, {
    src: '/projects/everyhive/store-banner.png', width: 1024, height: 500,
    ko: 'Everyhive 출시를 위해 제작한 Google Play 소개 배너',
    en: 'Google Play feature graphic I created for the Everyhive launch',
  }],
  owkr: [{
    src: '/projects/owkr/operations-guide.png', width: 1600, height: 1000,
    ko: 'OWKR Docs 공개 운영 가이드 · 2026-10-29 촬영',
    en: 'Public OWKR Docs operations guide · captured 2026-10-29',
  }],
  'rust-with-typescript': [{
    src: '/projects/rust-with-typescript/home.png', width: 1600, height: 1000,
    ko: '학습 순서와 챕터를 소개하는 Rust with TypeScript 한국어 홈',
    en: 'The Rust with TypeScript English home page and chapter guide',
    englishImage: { src: '/projects/rust-with-typescript/home-en.png', width: 1600, height: 1000 },
  }],
};

export const primaryScreens: Record<string, SupplementalScreen> = {
  homepage: {
    src: '/projects/homepage/previous-application.jpg', width: 960, height: 960,
    ko: '이전 버전의 채용 지원서 · 개인정보를 입력하지 않은 상태',
    en: 'Recruitment application form from the previous version, shown without personal data',
  },
  'interaction-inspector': {
    src: '/projects/interaction-inspector/inspector-demo.png', width: 1280, height: 720,
    ko: 'Chromium 데모에서 Interaction Inspector로 버튼의 포커스 상태와 DOM 이벤트를 확인하는 화면',
    en: 'Interaction Inspector showing button focus and DOM events in the Chromium demo',
  },
  everyhive: { src: '/projects/intranet/home.png', width: 390, height: 788, ko: '데모 데이터로 실행한 Everyhive 모바일 홈', en: 'Everyhive mobile home with demo data' },
  'document-workspace': {
    src: '/projects/document-workspace/editor.png', width: 1440, height: 900,
    ko: '샘플 예산 통합 문서를 연 Foloom의 실제 XLSX 편집 화면',
    en: 'The Foloom XLSX editor with a sample budget workbook open',
    englishImage: { src: '/projects/document-workspace/editor-en.png', width: 1440, height: 900 },
  },
  'apple-music-discord-presence': { src: '/projects/apple-music-discord-presence/discord-presence.png', width: 828, height: 340, ko: 'macOS Discord에 표시된 Apple Music 활동', en: 'Apple Music activity displayed in Discord on macOS' },
  owkr: { src: '/projects/owkr/team-result.png', width: 1600, height: 1000, ko: 'OWKR Match에서 데모 참가자 10명으로 실행한 팀 배정 · 2026-10-29', en: 'Team assignment executed in OWKR Match with ten demo participants · 2026-10-29' },
  'rust-with-typescript': {
    src: '/projects/rust-with-typescript/ownership.png', width: 1600, height: 1000,
    ko: '소유권과 빌림 챕터에서 빌드로 검증한 Rust 예제의 출력을 펼친 화면',
    en: 'Build-verified Rust output revealed in the Ownership and Borrowing chapter',
    englishImage: { src: '/projects/rust-with-typescript/ownership-en.png', width: 1600, height: 1000 },
  },
};

export function caseScreen(project: string, screen: string = 'primary'): SupplementalScreen {
  const result = screen === 'primary' ? primaryScreens[project] : supplementalScreens[project]?.find((item) => item.src.split('/').pop()?.replace(/\.[^.]+$/, '') === screen);
  if (!result) throw new Error(`Unknown case screenshot: ${project}/${screen}`);
  return result;
}

const englishPlacements: Record<string, [section: string, subsection: number | null, screen: string][]> = {
  homepage: [['application', null, 'primary'], ['responsive', null, 'previous-home']],
  marker: [
    ['decisions', 1, 'choose-emotion'], ['decisions', 1, 'write-memory'],
    ['decisions', 2, 'map-all'], ['decisions', 2, 'map-excitement'],
  ],
  jeomjuro: [['problem', null, 'community-board']],
  boundra: [['decisions', 0, 'vite-diagnostic']],
  echo: [['decisions', 2, 'group-ranking']],
  kivra: [['outcome', null, 'run-history']],
  juliya: [['portfolio-typography', null, 'playground-ko']],
  'oddmash-agents': [['review-threads', null, 'github-review']],
  'interaction-inspector': [['problem', null, 'primary']],
  'design-system': [['outcome', 0, 'button-light-reference'], ['outcome', 0, 'button-dark-reference']],
  everyhive: [['problem', null, 'primary'], ['decisions', 1, 'approval'], ['launch', null, 'store-banner']],
  'document-workspace': [['problem', null, 'primary']],
  'apple-music-discord-presence': [['problem', null, 'primary']],
  owkr: [['identity', null, 'primary'], ['operations', null, 'operations-guide']],
  'rust-with-typescript': [['problem', null, 'home'], ['decisions', 1, 'primary']],
};

export function englishScreens(project: string, section: string, subsection: number | null = null): string[] {
  return (englishPlacements[project] ?? []).filter(([id, index]) => id === section && index === subsection).map(([, , screen]) => screen);
}

// These are implementation diagrams, not product screenshots.
export const projectDiagrams: Record<string, SupplementalScreen> = Object.fromEntries(
  ['boundra', 'jeomjuro', 'marker', 'kivra', 'echo'].map((key) => [key, {
    src: `/projects/${key}/implementation.svg`, width: 1400, height: 840,
    ko: '구현 구조 요약',
    en: 'Implementation overview',
  }]),
);
