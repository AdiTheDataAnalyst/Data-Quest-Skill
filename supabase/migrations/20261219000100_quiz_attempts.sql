create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  quiz_id text not null check (
    quiz_id ~ '^(mixed-(0[1-9]|10)|subject:(sql|python|excel|powerbi|statistics|tableau|analytics|ml))$'
  ),
  attempt_number smallint not null check (attempt_number between 1 and 3),
  score smallint not null check (score >= 0),
  total_questions smallint not null check (total_questions between 1 and 50 and score <= total_questions),
  created_at timestamptz not null default now(),
  unique (user_id, quiz_id, attempt_number)
);

create index if not exists quiz_attempts_user_created_at_idx
  on public.quiz_attempts (user_id, created_at desc);

create table if not exists public.quiz_answer_keys (
  quiz_id text not null check (
    quiz_id ~ '^(mixed-(0[1-9]|10)|subject:(sql|python|excel|powerbi|statistics|tableau|analytics|ml))$'
  ),
  question_index smallint not null check (question_index between 1 and 50),
  answer_index smallint not null check (answer_index between 0 and 3),
  primary key (quiz_id, question_index)
);

alter table public.quiz_answer_keys enable row level security;
revoke all on public.quiz_answer_keys from public, anon, authenticated;

alter table public.quiz_attempts enable row level security;

drop policy if exists "Students can view their own quiz attempts" on public.quiz_attempts;
create policy "Students can view their own quiz attempts"
  on public.quiz_attempts
  for select
  to authenticated
  using (auth.uid() = user_id);

revoke all on public.quiz_attempts from anon, authenticated;
grant select on public.quiz_attempts to authenticated;

create or replace function public.submit_quiz_attempt(
  p_quiz_id text,
  p_answers jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_attempt_count integer;
  v_expected_questions integer;
  v_question_index integer;
  v_answer_text text;
  v_correct_answer smallint;
  v_score smallint := 0;
  v_correct_answers jsonb := '[]'::jsonb;
  v_attempt_id uuid;
  v_saved_attempt smallint;
  v_created_at timestamptz;
begin
  if v_user_id is null then
    raise exception 'AUTH_REQUIRED' using errcode = '28000';
  end if;

  if p_quiz_id is null or p_quiz_id !~ '^(mixed-(0[1-9]|10)|subject:(sql|python|excel|powerbi|statistics|tableau|analytics|ml))$' then
    raise exception 'INVALID_QUIZ' using errcode = '22023';
  end if;

  select count(*) into v_expected_questions
  from public.quiz_answer_keys
  where quiz_id = p_quiz_id;

  if v_expected_questions = 0 then
    raise exception 'QUIZ_ANSWER_KEY_MISSING' using errcode = '22023';
  end if;

  if p_answers is null or jsonb_typeof(p_answers) <> 'array' then
    raise exception 'INVALID_ANSWERS' using errcode = '22023';
  end if;

  if jsonb_array_length(p_answers) <> v_expected_questions then
    raise exception 'INVALID_ANSWERS' using errcode = '22023';
  end if;

  for v_question_index in 1..v_expected_questions loop
    if jsonb_typeof(p_answers -> (v_question_index - 1)) not in ('number', 'null') then
      raise exception 'INVALID_ANSWERS' using errcode = '22023';
    end if;

    v_answer_text := p_answers ->> (v_question_index - 1);
    if v_answer_text is not null and v_answer_text !~ '^[0-3]$' then
      raise exception 'INVALID_ANSWERS' using errcode = '22023';
    end if;

    select answer_index into v_correct_answer
    from public.quiz_answer_keys
    where quiz_id = p_quiz_id
      and question_index = v_question_index;

    if not found then
      raise exception 'QUIZ_ANSWER_KEY_INCOMPLETE' using errcode = '22023';
    end if;

    v_correct_answers := v_correct_answers || jsonb_build_array(v_correct_answer);

    if v_answer_text is not null and v_answer_text::smallint = v_correct_answer then
      v_score := v_score + 1;
    end if;
  end loop;

  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text || ':' || p_quiz_id, 0));

  select count(*) into v_attempt_count
  from public.quiz_attempts as existing
  where existing.user_id = v_user_id
    and existing.quiz_id = p_quiz_id;

  if v_attempt_count >= 3 then
    raise exception 'ATTEMPT_LIMIT_REACHED' using errcode = 'P0001';
  end if;

  insert into public.quiz_attempts as saved (
    user_id,
    quiz_id,
    attempt_number,
    score,
    total_questions
  )
  values (
    v_user_id,
    p_quiz_id,
    (v_attempt_count + 1)::smallint,
    v_score,
    v_expected_questions::smallint
  )
  returning saved.id, saved.attempt_number, saved.created_at
  into v_attempt_id, v_saved_attempt, v_created_at;

  return jsonb_build_object(
    'attempt_id', v_attempt_id,
    'attempt_number', v_saved_attempt,
    'score', v_score,
    'total_questions', v_expected_questions,
    'correct_answers', v_correct_answers,
    'created_at', v_created_at
  );
end;
$$;

revoke all on function public.submit_quiz_attempt(text, jsonb) from public;
grant execute on function public.submit_quiz_attempt(text, jsonb) to authenticated;
