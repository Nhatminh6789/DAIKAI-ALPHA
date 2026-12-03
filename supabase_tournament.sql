-- Chạy 1 lần trong Supabase: SQL Editor -> New query -> dán -> Run
-- Bảng xếp hạng Tournament toàn cầu, tự reset mỗi tuần (không cần cron):
-- mỗi điểm được ghi theo "tuần" (thứ Hai 00:00 giờ Việt Nam). Sang tuần mới, bảng mới trống,
-- bảng tuần cũ vẫn được giữ lại ~8 tuần để xem "Tuần trước".
create table if not exists public.tournament_scores (
  week date not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'Player',
  score int not null default 0,
  runs int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (week, user_id)
);
create index if not exists tournament_scores_rank on public.tournament_scores (week, score desc, updated_at);
alter table public.tournament_scores enable row level security;
drop policy if exists ts_read on public.tournament_scores;
create policy ts_read on public.tournament_scores for select to anon, authenticated using (true);
-- không có policy insert/update: chỉ ghi điểm được qua hàm tour_submit bên dưới

create or replace function public.tour_week() returns date language sql stable as $$
  select date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh')::date
$$;

-- Gửi điểm 1 lượt chơi (chỉ giữ điểm cao nhất của tuần)
create or replace function public.tour_submit(p_score int) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); nm text;
begin
  if uid is null then raise exception 'not logged in'; end if;
  if p_score is null or p_score <= 0 or p_score > 3000000 then raise exception 'bad score'; end if;
  select name into nm from public.public_profiles where id = uid;
  insert into public.tournament_scores (week, user_id, name, score, runs)
  values (public.tour_week(), uid, coalesce(nullif(nm, ''), 'Player'), p_score, 1)
  on conflict (week, user_id) do update set
    name = excluded.name,
    runs = public.tournament_scores.runs + 1,
    score = greatest(public.tournament_scores.score, excluded.score),
    updated_at = case when excluded.score > public.tournament_scores.score then now() else public.tournament_scores.updated_at end;
  delete from public.tournament_scores where week < public.tour_week() - 56;
end $$;

-- Lấy bảng xếp hạng: p_back = 0 (tuần này) hoặc 1 (tuần trước)
create or replace function public.tour_board(p_limit int default 50, p_back int default 0) returns json
language plpgsql stable security definer set search_path = public as $$
declare wk date := public.tour_week() - 7 * greatest(0, least(coalesce(p_back, 0), 1)); res json;
begin
  select json_build_object(
    'now', now(),
    'week', wk,
    'resets_at', ((wk + 7)::timestamp at time zone 'Asia/Ho_Chi_Minh'),
    'total', (select count(*) from public.tournament_scores where week = wk),
    'top', coalesce((select json_agg(t order by t.rank) from (
        select row_number() over (order by score desc, updated_at) as rank, user_id = auth.uid() as me, name, score
        from public.tournament_scores where week = wk
        order by score desc, updated_at limit greatest(1, least(coalesce(p_limit, 50), 100))) t), '[]'::json),
    'me', (select row_to_json(m) from (
        select r.rank, r.name, r.score from (
          select row_number() over (order by score desc, updated_at) as rank, user_id, name, score
          from public.tournament_scores where week = wk) r where r.user_id = auth.uid()) m)
  ) into res;
  return res;
end $$;

grant execute on function public.tour_board(int, int) to anon, authenticated;
grant execute on function public.tour_submit(int) to authenticated;
