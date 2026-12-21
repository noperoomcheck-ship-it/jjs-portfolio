# J.J.S. Portfolio (`jjs-portfolio`) — Handover Guide

> **Live Production URL**: `https://jjs-portfolio.vercel.app/`
> **GitHub Remote**: `https://github.com/noperoomcheck-ship-it/jjs-portfolio.git` (`main`)
> **Vercel Project**: `jjs-portfolio` (`prj_5f9bLqGiFXKNfk1apCR63YzuRgQo` / Team `team_YyFKrjQA5jilBWFkhU45fx0b`)
> **Latest Verified Commit**: `41c7f75` (Vercel `READY`)

---

## 1. 데스크탑(PC)에서 바로 이어서 작업하는 방법
1. 작업 폴더에 저장소 클론 (이미 있다면 `git pull origin main`):
   ```powershell
   git clone https://github.com/noperoomcheck-ship-it/jjs-portfolio.git
   cd jjs-portfolio
   npm install
   ```
2. 로컬 개발 서버 실행:
   ```powershell
   npm.cmd run dev
   ```
3. 수정 후 빌드 & 자동 배포 (`main` 브랜치 푸시 시 Vercel이 자동 배포):
   ```powershell
   npm.cmd run build
   git add -A
   git commit -m "Update portfolio"
   git push origin main
   ```
   *(참고: PowerShell 실행 정책 때문에 `npm` 대신 `npm.cmd`를 사용하세요.)*

---

## 2. 현재 사이트 구조 및 디자인 확정 사항
- **디자인 톤**: 한국 미니멀 건축 아틀리에 스타일 (`oftn`, `논스페이스` 레퍼런스) — 흰 바탕(`#FFFFFF`), 딥그린(`#163024`) 포인트, 여백·선 정렬 중심.
- **오프닝 (Opening #17)**: 중앙 수평선 분할(Center Split) + 의자/수평선 히어로 이미지 (`0416 memorial`). 하단 스크롤 인디케이터 제거됨.
- **Selected Works (`src/components/SelectedWorksGallery.tsx`)**:
  - 좌측 1열 정적 인덱스 (`640px` 폭): `20px` 건축 도형 + 제목 + `↗`만 표시 (호버 시 딥그린 색상 변화만, 이미지 팝업·부제 없음).
- **프로젝트 상세 (`src/components/DetailDrawer.tsx`)**: `oftn` 방식의 **좌측 고정 설명 + 우측 스토리텔링 미디어 컬럼**
  1. **`0416 memorial`** (`sewol-memorial`):
     - 순백 도면 2종(`memorial-plan.png`, `memorial-section.png`) + Figma 셀렉트 컷 5행(1~2열 혼합).
  2. **`FLÂNEUR`** (`myeongdong-flaneur`):
     - Figma 셀렉트 이미지 4장 + 인덱스/타이틀블록 제거 순수 평면도(`flaneur-1f/2f/3f-clean.png`) + 정방향 단면도(`flaneur-section.png`).
  3. **`DAANGN`** (`daangn-node-pavilion`):
     - 상단 아이패드 4:3 제안서 21장 인터랙티브 리더(`01 / 21` Prev/Next) + 아래 Figma 셀렉트 도면 9종(`d01`~`d09`).
  4. **`P-실무`** (`sangdaewon-senior-interior`):
     - 상단 최종 영상 `public/assets/works/sangdaewon/p-semester-film.mp4` (`영상 마무리.mp4`, 3:28, 79.69 MB) + 아래 `3조발표 자료.pdf` 21장(`s01~s21.jpg`: 표지 1열 + 본문 2열 10행).
     - *(주의: 기존 흑백 스케치 다이어그램·임시 영상은 사용자 요청으로 전부 영구 삭제됨 — 다시 추가하지 말 것.)*

---

## 3. 원본 소스 경로 (OneDrive 자동 동기화)
- `%USERPROFILE%\OneDrive\바탕 화면\가천대학교\`
- 전체 폴더·파일 인덱스는 `%USERPROFILE%\OneDrive\Antigravity_Sync\GACHON_PROJECTS_ARCHIVE.md` 참고.
- Figma 포트폴리오 파일: `02_Portfolio_Website` (`PuSzB0iNbpEp980CeEinYD`)

## [2026-12-21] Desktop Session Update (`jjs-portfolio`)
- **UI & Drawing Refinements (`src/styles/main.css`)**:
  - Removed `1px` border/frame from architectural drawings (`.is-paper-mat`, `.is-drawing`) in Detail view so drawings float borderless on `#FFFFFF`.
  - Refined editorial body typography, Deep Green section kicker contrast, story flow gap, and frosted close pill.
- **About Drawer & Resume (`src/data/portfolio.json`, `src/components/AboutSplitDrawer.tsx`)**:
  - Updated email to `jinseuk9958@daum.net`.
  - Removed the placeholder `Slots` row from `AboutSplitDrawer.tsx` and added conditional `Awards` ledger rendering.
  - Added `실내건축학과 소학회 '나누다' 회장` (`2026`) under `experiences` and `제19회 공간디자인대전 특선` (`2026`) under `awardsAndCertifications`.
- **Verification**: Verified via `npm.cmd run build` and clean origin `vite preview` (`http://localhost:5174/`), then pushed to `origin/main` for Vercel auto-deploy.
