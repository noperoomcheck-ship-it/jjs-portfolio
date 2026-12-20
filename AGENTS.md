# J.J.S. Portfolio Workspace Rules

1. **세션 시작 시**: 루트의 `HANDOVER.md`와 `%USERPROFILE%\OneDrive\Antigravity_Sync\SESSION_MEMORY.md`, `GACHON_PROJECTS_ARCHIVE.md`를 먼저 읽어 현재 라이브 상태·디자인 결정사항·원본 파일 위치를 복원합니다.
2. **절대 재사용 금지 자산**: `P-실무`의 기존 흑백 스케치 다이어그램(`*_sketch.*`, `cover_concept.png`) 및 `Sangdaewon3_Web_Embed.mp4`, 그리고 `건종설(스미요시 나가야)`은 사용자 결정으로 제외되었으므로 다시 추가하지 않습니다.
3. **빌드 & 배포**: Windows PowerShell에서는 `npm.cmd run build`를 사용해 TypeScript/Vite 빌드를 확인한 뒤 `git push origin main`으로 Vercel(`https://jjs-portfolio.vercel.app/`)에 배포하고 실서버 검증을 수행합니다.
4. **작업 종료 시**: `HANDOVER.md`와 `%USERPROFILE%\OneDrive\Antigravity_Sync\SESSION_MEMORY.md`를 최신 상태로 갱신합니다.
