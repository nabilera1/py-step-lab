-- Run once after creating the teacher in Authentication. Replace UID below.
begin;
create schema if not exists lab_private;
revoke all on schema lab_private from public,anon,authenticated;
create table lab_private.settings (
 teacher uuid primary key references auth.users(id),
 room text not null default upper(left(replace(gen_random_uuid()::text,'-',''),10))
);
insert into lab_private.settings(teacher) values ('TEACHER_UID');
create table lab_private.results(
 sid text not null, student text not null, lesson integer not null,
 passed integer not null, amount integer not null, best integer not null,
 attempts integer not null, updated timestamptz not null default now(),
 primary key (sid,student,lesson)
);
alter table lab_private.results enable row level security;
alter table lab_private.settings enable row level security;
revoke all on all tables in schema lab_private from public,anon,authenticated;
create function public.lab_submit(room_code text, student_no text, student_name text, unit_no int, points int)
returns boolean language plpgsql security definer set search_path='' as $$
declare n integer;
begin
 if not exists(select 1 from lab_private.settings where room=room_code)
 then raise exception 'ROOM_INVALID'; end if;
 if student_no is null or student_no !~ '^[0-9]{1,12}$' or student_name is null or student_name !~ '^[가-힣A-Za-z][가-힣A-Za-z .-]{0,29}$' or unit_no is null or unit_no not between 0 and 20 then raise exception 'INVALID'; end if;
 n:=case when unit_no=0 then 0 when unit_no in (6,14) then 6 else 5 end;
 if points is null or points not between 0 and n then raise exception 'INVALID'; end if;
 insert into lab_private.results as r(sid,student,lesson,passed,amount,best,attempts)
 values(student_no,student_name,unit_no,points,n,points,case when unit_no=0 then 0 else 1 end)
 on conflict(sid,student,lesson) do update set
 passed=excluded.passed,best=greatest(r.best,excluded.passed),attempts=r.attempts+excluded.attempts,updated=now();
 return true;
end $$;
create function public.lab_report() returns jsonb language plpgsql security definer set search_path='' as $$
declare pin text;
begin
 select room into pin from lab_private.settings where teacher=auth.uid();
 if pin is null then raise exception 'DENIED'; end if;
 return jsonb_build_object('room',pin,'rows',coalesce((select jsonb_agg(to_jsonb(r)) from lab_private.results r),'[]'::jsonb));
end $$;
revoke all on function public.lab_report() from public,anon,authenticated;
revoke all on function public.lab_submit(text,text,text,int,int) from public,anon,authenticated;
grant execute on function public.lab_report() to authenticated;
grant execute on function public.lab_submit(text,text,text,int,int) to anon;
commit;
