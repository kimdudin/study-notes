# AI와 함께하는 개발 공부 노트

AI와 대화하며 공부한 내용을 기록하는 React SPA입니다. 분야와 진행 상태를 기준으로 학습 노트를 등록하고, 조회·수정·삭제할 수 있습니다.

- **배포 URL:** https://study-notes-umber.vercel.app
- **GitHub:** https://github.com/kimdudin/study-notes

## 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React 18, Vite |
| Routing | React Router |
| Backend / BaaS | Supabase |
| Database | PostgreSQL (Supabase) |
| Authentication | Supabase Auth |
| Styling | CSS |
| Deployment | Vercel |

## 주요 기능

- **노트 CRUD:** Supabase 원격 데이터베이스를 활용한 노트 등록, 조회, 수정, 삭제
- **필터링:** 분야 및 진행 상태에 따른 노트 목록 필터링
- **사용자 인증:** 이메일 및 비밀번호 기반 로그인, 회원가입, 로그아웃
- **접근 제어:** 로그인 여부에 따른 노트 등록 및 수정 페이지 접근 제한
- **작성자 권한 관리:** 작성자 본인만 노트를 수정·삭제할 수 있도록 제어
- **폼 검증:** 필수 입력값 검증 및 오류 메시지 표시
- **요청 상태 처리:** 로딩, 에러, 빈 상태를 공통 컴포넌트로 관리
- **중복 제출 방지:** 데이터 요청 중 제출 버튼 비활성화

## 라우트

| 경로 | 화면 | 로그인 |
|---|---|---|
| `/` | 홈 (상태별 노트 개수) | 불필요 |
| `/notes` | 노트 목록 | 불필요 |
| `/notes/:id` | 노트 상세 | 불필요 |
| `/notes/new` | 노트 등록 | 필요 |
| `/notes/:id/edit` | 노트 수정 | 필요 |
| `/login` | 로그인 / 회원가입 | - |
| `*` | Not Found | - |

## 프로젝트 구조

```text
src/
├─ pages/        라우트 단위 페이지
├─ components/   재사용 가능한 UI 컴포넌트
├─ hooks/        커스텀 훅 (useNotes, useNote)
├─ context/      전역 인증 상태 (AuthContext)
└─ lib/          Supabase 클라이언트 및 공통 설정
```

## 아키텍처 및 설계

### 1. 관심사 분리 (Separation of Concerns)

화면 구성, UI, 데이터 처리, 전역 상태 관리의 역할을 분리해 유지보수성과 재사용성을 고려했습니다.

| 구분 | 역할 | 주요 구성 |
|---|---|---|
| Pages | 라우트별 화면 구성 및 페이지 흐름 관리 | Home, NoteList, NoteDetail 등 |
| Components | 여러 페이지에서 재사용하는 UI | Button, Input, NoteCard, NoteForm 등 |
| Hooks | Supabase 데이터 요청 및 관련 상태 관리 | useNotes, useNote |
| Context | 로그인 사용자 정보 및 인증 상태 공유 | AuthContext |
| Lib | 외부 서비스 연결 및 공통 설정 | Supabase Client |

- 페이지는 라우트 단위로 분리해 각 화면의 책임을 명확하게 했습니다.
- 반복적으로 사용하는 UI를 공통 컴포넌트로 분리했습니다.
- 데이터 조회 로직을 커스텀 훅으로 분리해 페이지의 화면 구성과 데이터 처리 로직을 구분했습니다.
- Context를 활용해 여러 컴포넌트에서 사용하는 인증 상태를 공유하도록 구성했습니다.

### 2. 라우팅 및 렌더링 흐름

1. 사용자가 URL에 접근하면 React Router가 해당 경로에 맞는 페이지를 결정합니다.
2. 보호가 필요한 경로는 ProtectedRoute에서 로그인 여부를 확인합니다.
3. 비로그인 사용자는 로그인 페이지로 이동하며, 로그인 성공 후 원래 접근하려던 페이지로 돌아옵니다.
4. 페이지에서 커스텀 훅을 호출해 Supabase 데이터를 조회하거나 변경합니다.
5. 요청 상태에 따라 Loading, Error, Empty 또는 실제 데이터를 렌더링합니다.

### 3. 인증과 권한 분리 (Authentication & Authorization)

로그인 여부에 따른 접근 제어와 데이터 변경 권한을 분리해 구현했습니다.

- **인증 상태 관리:** AuthContext를 통해 로그인 사용자 정보와 인증 관련 함수를 전역으로 관리
- **로그인 / 회원가입:** Supabase Auth의 이메일 및 비밀번호 인증 사용
- **보호 라우트:** ProtectedRoute를 적용해 비로그인 사용자의 노트 등록·수정 페이지 접근 제한
- **접근 경로 복원:** 로그인 후 원래 접근하려던 페이지로 이동
- **작성자 확인:** 로그인 사용자와 노트 작성자를 비교해 본인의 노트에만 수정·삭제 UI 표시
- **DB 권한 제어:** Supabase RLS(Row Level Security)를 적용해 데이터베이스 수준에서도 작성자 본인만 데이터를 변경할 수 있도록 제한

프론트엔드에서는 작성자 여부에 따라 수정·삭제 UI를 제어하고, 데이터베이스에서는 RLS 정책을 통해 실제 데이터 변경 권한을 검증하도록 구성했습니다.

### 4. Supabase 선택 이유

별도의 백엔드 서버를 구축하지 않고 데이터베이스와 인증 기능을 함께 구현하기 위해 Supabase를 선택했습니다.

- **PostgreSQL:** 관계형 데이터베이스를 활용해 노트 데이터를 관리
- **Supabase Auth:** 이메일 및 비밀번호 기반 인증 기능 구현
- **Row Level Security:** 데이터베이스 수준에서 사용자별 데이터 접근 및 변경 권한 제어
- **Supabase Client:** React 애플리케이션에서 데이터베이스 및 인증 기능 연동

## 예외 상황 및 사용자 경험 처리

정상적인 데이터 조회뿐 아니라 요청 실패와 잘못된 입력 등 다양한 상황을 고려했습니다.

| 상황 | 처리 방식 |
|---|---|
| 데이터 조회 중 | Loading 컴포넌트 표시 |
| 데이터 조회 실패 | Error 컴포넌트 및 오류 메시지 표시 |
| 조회 결과 없음 | Empty 컴포넌트 표시 |
| 필수 입력값 누락 | 폼 유효성 검사 및 오류 메시지 표시 |
| 데이터 등록·수정 요청 중 | 제출 버튼 비활성화 |
| 데이터 요청 실패 | 사용자에게 실패 메시지 표시 |
| 비로그인 사용자 접근 | 로그인 페이지로 이동 |
| 작성자가 아닌 사용자 | 수정·삭제 UI 접근 제한 |

Loading, Error, Empty UI를 공통 컴포넌트로 분리해 여러 페이지에서 일관된 상태 표시가 가능하도록 했습니다.

## 성능 최적화

React의 메모이제이션 기능을 활용해 불필요한 렌더링과 함수 재생성을 줄였습니다.

- **React.memo:** NoteCard 컴포넌트의 props가 변경되지 않은 경우 불필요한 재렌더링 방지
- **useMemo:** 노트 필터링 결과 및 Context 값을 의존성에 따라 메모이제이션
- **useCallback:** useNotes의 데이터 조회 함수를 메모이제이션해 불필요한 useEffect 재실행 방지

## 배포 환경 테스트

배포된 환경에서 주요 CRUD 기능을 테스트했습니다.

| 테스트 항목 | 결과 |
|---|---|
| 노트 목록 조회 | PASS |
| 노트 상세 조회 | PASS |
| 노트 등록 | PASS |
| 노트 수정 | PASS |
| 노트 삭제 | PASS |

## 실행 방법

### 1. Supabase 프로젝트 설정

Supabase 프로젝트를 생성한 후 SQL Editor에서 저장소의 `supabase.sql`을 실행합니다.

### 2. 인증 설정

Supabase의 Authentication → Sign In / Providers에서 Confirm email을 비활성화하면 회원가입 후 즉시 로그인할 수 있습니다.

### 3. 환경 변수 설정

`.env.example` 파일을 복사해 `.env` 파일을 생성하고 Supabase 프로젝트 정보를 입력합니다.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. 프로젝트 실행

```bash
npm install
npm run dev
```

## 배포 (Vercel)

GitHub 저장소를 Vercel에 연결하고 다음 환경 변수를 등록합니다.

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

`vercel.json`을 통해 React Router의 SPA 경로에 직접 접근하거나 새로고침할 때 발생하는 404 문제를 방지했습니다.
