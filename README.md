# 한성종합건설 · HANSEONG E&C

종합건설사 **한성종합건설(HANSEONG E&C)**의 원페이지 소개 사이트입니다.
"Build. With Precision. To Last." — 정밀 시공과 내구성을 강조한 건축 모노크롬 디자인의 데모 웹사이트입니다.

## 기술 스택

- 순수 **HTML / CSS / Vanilla JavaScript** (빌드 도구·프레임워크 없음)
- 폰트: Archivo(디스플레이) · Pretendard(본문) · Space Mono(라벨)

## 폴더 구조

```
.
├── index.html        # 마크업 (Hero, 회사소개, 시공역량, 기업정보, 프로젝트, 문의)
├── css/style.css     # 디자인 토큰 + 전체 스타일 + 반응형
├── js/main.js        # 스티키 내비, 모바일 메뉴, 스크롤 리빌, 카운트업, 영상 지연 로드, 문의 폼
└── videos/           # 배경 영상 (architect.mp4)
```

## 실행 방법

별도 설치나 빌드 없이 `index.html`을 브라우저로 열면 됩니다.

```bash
# 저장소를 받은 뒤
start index.html        # Windows
open index.html         # macOS
```

또는 GitHub Pages로 배포할 수 있습니다 — **Settings → Pages → Source: `main` / root**.

## 주요 특징

- **반응형** — 모바일 / 태블릿 / 데스크톱 레이아웃 대응
- **접근성** — 스킵 링크, 시맨틱 마크업, 키보드 포커스 관리·트랩, WCAG 색 대비 충족, `prefers-reduced-motion` 지원
- **성능** — 배경 영상은 데스크톱에서만 IntersectionObserver로 지연 로드(모바일은 poster만), 이미지 `srcset`/`width`·`height`로 CLS 최소화
- **인터랙션** — 스크롤 리빌, 통계 카운트업, 스티키 내비게이션
- **문의 폼** — 입력 검증 + `aria-live` 피드백 (프론트엔드 데모, 실제 전송 없음)

## 비고

본 사이트의 회사 정보·실적·연락처는 모두 **데모용 가상 데이터**입니다.
