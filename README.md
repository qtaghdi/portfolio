# Park Sangmin

제품 화면과 공통 UI를 만드는 프론트엔드 개발자 박상민의 포트폴리오입니다.

[포트폴리오](https://park-sangmin.vercel.app/) · [English](https://park-sangmin.vercel.app/en/) · [GitHub](https://github.com/qtaghdi)

[![프로필, Bigtablet 경력과 주요 작업을 담은 포트폴리오 화면](docs/images/portfolio-preview.png)](https://park-sangmin.vercel.app/)

## 포트폴리오 구성

- **경력**에는 Notiiv, Bigtablet Design System, Everyhive를 주요 작업으로 소개하고, Figma 플러그인과 회사 홈페이지 기여를 연결했습니다.
- **Foloom**은 DOCX, XLSX, PPTX를 여는 로컬 문서 작업대입니다. [공개 소스와 로컬 빌드 안내](https://github.com/qtaghdi/foloom)를 볼 수 있습니다.
- **Oddmash**에는 Oddmash AI, Boundra, Juliya, Interaction Inspector 작업을 모았습니다. [Oddmash 섹션](https://park-sangmin.vercel.app/#oddmash) · [Oddmash 공식 사이트](https://oddmash.github.io/oddmash-website/)
- **Oddmash UI와 Mobile**은 하나의 저장소로 통합했고 개발 중입니다. [통합 작업 공간 문서](https://github.com/Oddmash/oddmash-ui/blob/main/docs/mobile-workspace.md)
- **다른 작업**에는 [Next Role](https://park-sangmin.vercel.app/projects/next-role/)의 공고 목록·일정 조회·MCP 연동 사례와 제12회 하이톤 대상 Marker와 제11회 하이톤 우수상 Echo 등 팀 프로젝트를 담았습니다. [Marker 사례](https://park-sangmin.vercel.app/projects/marker/) · [Echo 사례](https://park-sangmin.vercel.app/projects/echo/)
- **글과 커뮤니티**에서는 직접 조작해 볼 수 있는 예제를 담은 기술 블로그 [여백](https://qtaghdi.github.io/yeobaek/)과 Velog 글을 소개합니다.

## 개발

```sh
pnpm install
pnpm dev
```

Astro, TypeScript와 SCSS로 구성한 정적 사이트입니다. GitHub 공개 프로필은 빌드 시 한 번 조회하며, 연결 실패 시 기본 프로필을 사용합니다.

한국어 홈과 프로젝트 본문의 줄바꿈에는 `@oddmash/juliya` v0.4.3을 사용합니다.

## 이미지 갱신

```sh
pnpm assets:refresh
```

현재 화면으로 README 이미지를 촬영하고, 국문·영문 메인 및 프로젝트별 공유 카드를 생성합니다. 공유 이미지는 1200 × 630 PNG이며, 명령 실행 전 Playwright의 Chromium 또는 Chrome이 설치되어 있어야 합니다.
