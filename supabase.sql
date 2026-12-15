create table notes (
  id bigint generated always as identity primary key,
  title text not null,
  category text not null,
  status text not null,
  content text not null,
  created_at timestamptz default now()
);
alter table notes enable row level security;
-- 로그인 없는 학습용: 누구나 읽고 쓸 수 있음
create policy "public all" on notes for all to anon using (true) with check (true);
grant select, insert, update, delete on table public.notes to anon;
insert into notes (title, category, status, content) values
('AI에게 요구사항 명확하게 전달하기','AI 활용','설명 가능','목표, 조건, 예시를 함께 말한다.'),
('HTML 태그 구조','웹 기초','복습 필요','시맨틱 태그를 다시 보기.'),
('useState로 상태 관리하기','React','실습 중','상태가 바뀌면 다시 렌더링된다.'),
('리스트와 딕셔너리','Python','개념 이해 중','순서와 키의 차이.'),
('흰 화면 오류','오류 해결','설명 가능','콘솔의 첫 번째 에러부터 확인.'),
('GitHub에 올리기','Git·배포','학습 예정','add, commit, push');
