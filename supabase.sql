-- 새로 만드는 경우 전체 실행
create table notes (
  id bigint generated always as identity primary key,
  user_id uuid default auth.uid() references auth.users(id),
  title text not null,
  category text not null,
  status text not null,
  content text not null,
  created_at timestamptz default now()
);
alter table notes enable row level security;
-- 조회는 누구나, 등록·수정·삭제는 로그인한 작성자만
create policy "read all" on notes for select to anon, authenticated using (true);
create policy "insert own" on notes for insert to authenticated with check (auth.uid() = user_id);
create policy "update own" on notes for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own" on notes for delete to authenticated using (auth.uid() = user_id);
grant select on table public.notes to anon;
grant select, insert, update, delete on table public.notes to authenticated;

insert into notes (title, category, status, content) values
('AI에게 요구사항 명확하게 전달하기','AI 활용','설명 가능','목표, 조건, 예시를 함께 말한다.'),
('useState로 상태 관리하기','React','실습 중','상태가 바뀌면 다시 렌더링된다.'),
('GitHub에 올리기','Git·배포','학습 예정','add, commit, push');
