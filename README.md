# AI와 함께하는 개발 공부 노트

AI와 대화하며 공부한 내용을 기록하는 React SPA입니다. 분야와 진행 상태를 정해 노트를 등록·조회·수정·삭제할 수 있습니다.

- 배포 URL: ○○○ (Vercel 주소)
- GitHub: https://github.com/kimdudin/study-notes

## 기술 스택

React 18, Vite, React Router, Supabase (Database, Auth), CSS

## 주요 기능

- 노트 목록 / 상세 / 등록 / 수정 / 삭제 (Supabase 원격 데이터)
- 분야·진행 상태 필터
- 폼 필수값 검증, 에러 표시, 제출 중 버튼 비활성화, 요청 실패 메시지
- 로딩 / 에러 / 빈 상태를 공통 컴포넌트로 통일

## 라우트

| 경로 | 화면 | 로그인 |
|---|---|---|
| `/` | 홈 (상태별 개수) | 불필요 |
| `/notes` | 노트 목록 | 불필요 |
| `/notes/:id` | 노트 상세 | 불필요 |
| `/notes/new` | 노트 등록 | **필요** |
| `/notes/:id/edit` | 노트 수정 | **필요** |
| `/login` | 로그인 / 회원가입 | - |
| `*` | Not Found | - |

## 폴더 구조

```
src/
├─ pages/        라우트 단위 화면
├─ components/   재사용 컴포넌트 (Button, Input, NoteCard, NoteForm 등)
├─ hooks/        커스텀 훅 (useNotes, useNote)
├─ context/      전역 상태 (AuthContext)
└─ lib/          Supabase 클라이언트, 상수
```

## 보너스 과제

### 1. 전역 상태 도입
- 로그인 사용자 정보를 Context로 관리합니다. (`src/context/AuthContext.jsx`)
- `AuthProvider`가 앱 전체를 감싸고, `useAuth()`로 어느 컴포넌트에서든 `user`, `signIn`, `signUp`, `signOut`을 사용합니다.
- 헤더의 로그인/로그아웃 표시, 보호 라우트, 상세 화면의 작성자 확인에 사용됩니다.

### 2. 성능 최적화
- `React.memo`: `NoteCard`가 같은 `note`면 다시 그리지 않습니다.
- `useMemo`: 필터 결과 목록(`NoteList`)과 Context 값(`AuthContext`)을 의존값이 바뀔 때만 다시 계산합니다.
- `useCallback`: 데이터 조회 함수(`useNotes`)를 고정해 `useEffect`가 불필요하게 다시 실행되지 않게 합니다.

### 3. 인증 추가 + 보호 라우트
- Supabase Auth의 이메일/비밀번호 로그인과 회원가입을 사용합니다. (`src/pages/Login.jsx`)
- `ProtectedRoute`가 `/notes/new`, `/notes/:id/edit`을 보호하며, 로그인하지 않으면 `/login`으로 이동시킵니다. 로그인하면 원래 가려던 화면으로 돌아갑니다.
- DB의 RLS 정책으로 **조회는 누구나, 등록·수정·삭제는 로그인한 작성자만** 가능합니다. 작성자가 아니면 상세 화면에 수정·삭제 버튼이 보이지 않습니다.

## 테스트 계정

- 이메일: ○○○
- 비밀번호: ○○○

가입 없이 확인할 수 있는 연습용 계정입니다. 예시 노트 일부는 작성자가 없어 수정·삭제할 수 없으니, 로그인 후 직접 노트를 등록해 확인해 주세요.

## 실행 방법

1. Supabase 프로젝트를 만들고 SQL Editor에서 `supabase.sql`을 실행합니다.
2. Supabase의 Authentication → Sign In / Providers에서 Confirm email을 끄면 가입 즉시 로그인됩니다.
3. `.env.example`을 `.env`로 복사하고 Project URL과 anon(publishable) key를 입력합니다.
4. 터미널에서 실행합니다.

```
npm install
npm run dev
```

## 배포 (Vercel)

GitHub 저장소를 연결하고 Environment Variables에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 등록합니다. `vercel.json`이 새로고침 시 404를 막아 줍니다.
