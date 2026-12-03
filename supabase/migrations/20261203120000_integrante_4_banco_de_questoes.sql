-- Integrante 4 — banco de questões e área de perguntas do professor.
--
-- Decisões (a confirmar com o Integrante 3):
-- * Questões oficiais (content/questions/*.json, created_by NULL) valem para todas as turmas.
-- * Questões criadas por um professor só aparecem para os alunos vinculados a ele.
-- * Questões não são apagadas depois de usadas: o professor só pode desativá-las.
--   Desativar tira a questão das PRÓXIMAS partidas; o histórico continua apontando para ela.
-- Todas as gravações do professor passam pela função teacher-questions, que valida
-- a questão no servidor. O navegador continua só com permissão de leitura.

-- ---------------------------------------------------------------------------
-- 1. Regras que faltavam na tabela de questões
-- ---------------------------------------------------------------------------
alter table public.questions
  add column if not exists updated_at timestamptz not null default now();

alter table public.questions
  drop constraint if exists questions_difficulty_check;
alter table public.questions
  add constraint questions_difficulty_check
  check (difficulty in ('easy', 'medium', 'hard'));

alter table public.questions
  drop constraint if exists questions_prompt_length_check;
alter table public.questions
  add constraint questions_prompt_length_check
  check (char_length(btrim(prompt)) between 1 and 300);

create index if not exists questions_operation_active
  on public.questions (operation, difficulty)
  where is_active;

create index if not exists questions_created_by
  on public.questions (created_by)
  where created_by is not null;

-- Se a conta do professor for apagada, created_by vira NULL (ON DELETE SET NULL).
-- Sem esta trava, a questão dele viraria "oficial" e apareceria para todas as turmas.
create or replace function public.questions_guard_owner_removed()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.created_by is not null and new.created_by is null then
    new.is_active := false;
  end if;
  return new;
end;
$$;

drop trigger if exists questions_guard_owner_removed on public.questions;
create trigger questions_guard_owner_removed
  before update of created_by on public.questions
  for each row execute function public.questions_guard_owner_removed();

-- ---------------------------------------------------------------------------
-- 2. Histórico: quais questões foram respondidas em cada partida
-- ---------------------------------------------------------------------------
-- Preenchido pela função submit-attempt. "on delete restrict" impede apagar uma
-- questão que já apareceu numa partida.
create table if not exists public.game_attempt_answers (
  attempt_id  uuid     not null references public.game_attempts (id) on delete cascade,
  question_id uuid     not null references public.questions (id) on delete restrict,
  position    smallint not null check (position between 1 and 20),
  option_id   text     not null check (char_length(option_id) between 1 and 80),
  is_correct  boolean  not null,
  primary key (attempt_id, question_id)
);

create index if not exists game_attempt_answers_question
  on public.game_attempt_answers (question_id);

alter table public.game_attempt_answers enable row level security;

revoke all on table public.game_attempt_answers from anon, authenticated;
grant select on table public.game_attempt_answers to authenticated;
grant all on table public.game_attempt_answers to service_role;

create policy "Students can read their own attempt answers"
  on public.game_attempt_answers
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.game_attempts as attempt
      where attempt.id = game_attempt_answers.attempt_id
        and attempt.student_id = (select auth.uid())
    )
  );

create policy "Teachers can read linked students attempt answers"
  on public.game_attempt_answers
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.game_attempts as attempt
      join public.student_teacher_links as link
        on link.student_id = attempt.student_id
      where attempt.id = game_attempt_answers.attempt_id
        and link.teacher_id = (select auth.uid())
        and link.unlinked_at is null
    )
  );

-- ---------------------------------------------------------------------------
-- 3. Quem pode ler cada questão
-- ---------------------------------------------------------------------------
drop policy if exists "Authenticated users can read active questions" on public.questions;

-- Questões ativas: as oficiais para todos; as de um professor, só para os alunos dele.
create policy "Read active official or own teacher questions"
  on public.questions
  for select
  to authenticated
  using (
    is_active
    and (
      created_by is null
      or created_by = (select auth.uid())
      or exists (
        select 1
        from public.student_teacher_links as link
        where link.student_id = (select auth.uid())
          and link.teacher_id = questions.created_by
          and link.unlinked_at is null
      )
    )
  );

-- O professor vê as próprias questões, inclusive rascunhos e desativadas.
create policy "Teachers can read their own questions"
  on public.questions
  for select
  to authenticated
  using (created_by = (select auth.uid()));
