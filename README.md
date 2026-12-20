# 개인 포트폴리오 웹사이트 (`03_portfolio_web/app`)

**Vite + React + TypeScript** 기반 미니멀 갤러리(`gallery_minimal`) 1인 포트폴리오 웹 앱입니다.  
`base: './'` + `vite-plugin-singlefile` + Hash 라우팅(`#/projects/:slug`)을 적용해 **빌드된 `dist/index.html`을 로컬 폴더에서 바로 더블클릭으로 열거나, `dist/` 폴더 그대로 GitHub Pages · Vercel · Netlify에 배포**할 수 있습니다.

## 1. 개발 · 빌드 · 로컬 열람
Windows PowerShell에서는 스크립트 실행 정책에 따라 `npm.cmd`를 사용합니다.

```powershell
# 의존성 설치 (최초 1회)
npm.cmd install

# 개발 서버 실행
npm.cmd run dev

# 타입 체크 + 단일 파일 정적 빌드 (dist/ 생성)
npm.cmd run build

# 빌드 결과 HTTP 미리보기
npm.cmd run preview
```

- **바로 열어보기 (`file://`)**: `npm.cmd run build` 후 `dist/index.html`을 Chrome 또는 Edge로 바로 열면 서버 없이 동일하게 작동합니다.

## 2. 데이터 · 스타일 레퍼런스 수정
- **작업물/프로필 데이터**: `src/data/portfolio.json` (`03_portfolio_web/portfolio_schema.json` `v2.2.0` 준수)
- **개인 스타일/레퍼런스 튜닝**: `src/data/theme_tokens.json` (`00_shared/brand_tokens.json` `v1.1.0` `--pf-*` 토큰 동기화)
- **이미지 · 도면 · 영상 · PDF 자산**: `public/assets/projects/<slug>/` 및 `public/assets/profile/`
