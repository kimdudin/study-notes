# AI와 함께하는 개발 공부 노트
## 기술 스택
React 18, Vite, React Router, Supabase, CSS
## 실행 방법
1. Supabase 프로젝트의 SQL Editor에서 `supabase.sql` 실행
2. `.env.example`을 `.env`로 복사하고 URL과 anon(publishable) key 입력
3. `npm install` 후 `npm run dev`
## 배포 (Vercel)
GitHub 저장소를 연결하고 Environment Variables에 같은 두 값을 등록
## 로그인 (보너스)
- 이메일/비밀번호 로그인은 Supabase Auth를 사용합니다. 조회는 누구나, 등록·수정·삭제는 로그인한 작성자만 가능합니다.
- Supabase의 Authentication → Sign In / Providers → Email에서 **Confirm email**을 끄면 가입 즉시 로그인됩니다.
- 보호 라우트: `/notes/new`, `/notes/:id/edit` (미로그인 시 `/login`으로 이동)
- 전역 상태: `AuthContext`, 메모이제이션: `useMemo`, `useCallback`, `React.memo`
