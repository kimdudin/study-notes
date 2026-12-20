# AI와 함께하는 개발 공부 노트

AI와 대화하며 공부한 내용을 기록하는 React SPA입니다. 분야와 진행 상태를 정해 노트를 등록·조회·수정·삭제할 수 있습니다.

- 배포 URL:https://study-notes-umber.vercel.app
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

## 아키텍처 및 설계

### 컴포넌트 분리 기준

각 컴포넌트의 역할과 책임을 분리해 유지보수성을 높였습니다.

| 구분 | 책임 |
|---|---|
| pages | 라우트별 페이지 구성 및 화면 흐름 관리 |
| components | 버튼, 입력 필드, 노트 카드 등 재사용 가능한 UI |
| hooks | Supabase 데이터 요청 및 관련 상태 관리 |
| context | 로그인 사용자 정보와 인증 상태 공유 |
| lib | Supabase 클라이언트 및 공통 설정 관리 |

페이지는 화면 단위로 분리하고, 여러 페이지에서 반복되는 UI는 공통 컴포넌트로 분리했습니다. 데이터 조회 로직은 커스텀 훅으로 분리해 화면 구성과 데이터 처리의 책임을 구분했습니다.

### 라우팅 및 렌더링 흐름

1. React Router가 사용자의 URL에 맞는 페이지를 결정합니다.
2. 보호 라우트인 경우 ProtectedRoute에서 로그인 여부를 확인합니다.
3. 비로그인 사용자는 로그인 페이지로 이동하며, 로그인 후 원래 접근하려던 페이지로 돌아옵니다.
4. 페이지에서 커스텀 훅을 호출해 Supabase 데이터를 조회하거나 변경합니다.
5. 요청 상태에 따라 Loading, Error, Empty 또는 실제 데이터 UI를 렌더링합니다.

### Supabase 선택 이유

별도의 백엔드 서버 구축 없이 데이터베이스와 인증 기능을 함께 구현하기 위해 Supabase를 선택했습니다.

- PostgreSQL 기반 원격 데이터베이스를 통해 노트 데이터를 관리합니다.
- Supabase Auth를 활용해 이메일 및 비밀번호 인증을 구현했습니다.
- RLS(Row Level Security)를 적용해 데이터베이스 수준에서 사용자별 데이터 변경 권한을 제어합니다.

프론트엔드에서는 작성자 여부에 따라 수정·삭제 UI를 제어하고, 데이터베이스에서는 RLS 정책으로 실제 데이터 변경 권한을 검증합니다.

## 배포 환경 테스트

배포된 환경에서 주요 기능과 인증 권한을 테스트했습니다.

| 테스트 항목 | 결과 |
|---|---|
| 노트 목록 조회 | PASS |
| 노트 상세 조회 | PASS / 미확인 |
| 노트 등록 | PASS |
| 노트 수정 | PASS |
| 노트 삭제 | PASS |
※ 실제 배포 환경에서 확인한 결과만 PASS로 표시합니다.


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

## 테스트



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
