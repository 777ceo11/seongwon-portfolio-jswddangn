# 정성원 포트폴리오

포트폴리오 PDF 15쪽과 직접 만들어 배포한 웹 서비스 13개를 한 페이지에 모았습니다.

## 파일

- `data.js`: 포트폴리오 바로가기, 쪽 설명, 서비스 목록
- `index.html`, `style.css`, `app.js`: 화면
- `portfolio/`: PDF 원본과 쪽별 이미지 (`page-XX.webp` PC용, `page-XX-m.webp` 휴대폰용, `thumb-XX.webp` 썸네일)
- `services/`: 서비스 화면 이미지 (16:10)
- `fonts/`: Pretendard (SIL Open Font License 1.1)

## 서비스 추가

1. 16:10 비율 화면 이미지를 `services/이름.webp`로 넣습니다.
2. `data.js`의 `GROUPS`에서 알맞은 묶음에 `name`, `img`, `url`, `desc`를 추가합니다.

아직 배포하지 않은 서비스는 `url`을 빼면 "제작 중" 카드로 나옵니다.

한 묶음에 3개면 3열, 4개면 4열로 빈칸 없이 채워집니다.

## 방문 통계

Vercel Web Analytics를 씁니다. `@vercel/analytics`의 `dist/index.mjs`를 `vendor/vercel-analytics.mjs`로 복사해 `app.js`에서 `inject()`로 불러옵니다.

## 실행과 배포

빌드 과정이 없는 정적 사이트입니다. 로컬에서는 `python3 -m http.server`로 엽니다.
`main` 브랜치에 올리면 Vercel이 자동으로 배포합니다.
