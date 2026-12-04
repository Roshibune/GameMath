-- Turmas do professor e histórico de organização dos alunos.

create table public.teacher_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null
    references public.profiles(user_id) on delete cascade,
  name text not null
    check (char_length(btrim(name)) between 1 and 60),
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index teacher_classes_active_name_unique
  on public.teacher_classes (teacher_id, lower(btrim(name)))
  where archived_at is null;

create table public.student_class_memberships (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null
    references public.teacher_classes(id) on delete cascade,
  student_id uuid not null
    references public.profiles(user_id) on delete cascade,
  assigned_at timestamptz not null default now(),
  unassigned_at timestamptz
);

-- Um aluno só pode pertencer a uma turma ativa por vez.
create unique index one_active_class_per_student
  on public.student_class_memberships (student_id)
  where unassigned_at is null;

create index student_class_memberships_class_history
  on public.student_class_memberships (class_id, assigned_at desc);

-- Ao desvincular um aluno do professor, encerra também o vínculo com a turma.
-- O histórico permanece e o aluno pode ser organizado pelo novo professor.
create or replace function public.close_class_membership_after_teacher_unlink()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.unlinked_at is null and new.unlinked_at is not null then
    update public.student_class_memberships as membership
    set unassigned_at = new.unlinked_at
    from public.teacher_classes as teacher_class
    where membership.class_id = teacher_class.id
      and teacher_class.teacher_id = new.teacher_id
      and membership.student_id = new.student_id
      and membership.unassigned_at is null;
  end if;

  return new;
end;
$$;

create trigger student_teacher_links_close_class_membership
  after update of unlinked_at on public.student_teacher_links
  for each row
  execute function public.close_class_membership_after_teacher_unlink();

-- Cada partida guarda a turma e o nome dela no momento em que é salva.
-- Partidas anteriores ficam sem turma, pois não é possível inferir a turma passada.
alter table public.game_attempts
  add column class_id uuid
    references public.teacher_classes(id) on delete set null,
  add column class_name_snapshot text;

create or replace function public.snapshot_attempt_class()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  select teacher_class.id, teacher_class.name
    into new.class_id, new.class_name_snapshot
  from public.student_class_memberships as membership
  join public.teacher_classes as teacher_class
    on teacher_class.id = membership.class_id
  where membership.student_id = new.student_id
    and membership.unassigned_at is null
    and teacher_class.archived_at is null
  limit 1;

  return new;
end;
$$;

create trigger game_attempts_snapshot_class
  before insert on public.game_attempts
  for each row
  execute function public.snapshot_attempt_class();

-- Guarda operação e dificuldade junto à resposta para manter os relatórios
-- mesmo que a pergunta seja desativada depois.
alter table public.game_attempt_answers
  add column operation text,
  add column difficulty text;

update public.game_attempt_answers as answer
set operation = question.operation,
    difficulty = question.difficulty
from public.questions as question
where question.id = answer.question_id;

alter table public.game_attempt_answers
  alter column operation set not null,
  alter column difficulty set not null,
  add constraint game_attempt_answers_operation_check
    check (operation in ('multiplication', 'division')),
  add constraint game_attempt_answers_difficulty_check
    check (difficulty in ('easy', 'medium', 'hard'));

create index game_attempt_answers_attempt_level
  on public.game_attempt_answers (attempt_id, operation, difficulty);

-- As alterações de turmas e vínculos passam pela função de servidor.
alter table public.teacher_classes enable row level security;
alter table public.student_class_memberships enable row level security;

revoke all privileges on table
  public.teacher_classes,
  public.student_class_memberships
from anon, authenticated;

grant select on table
  public.teacher_classes,
  public.student_class_memberships
to authenticated;

grant all on table
  public.teacher_classes,
  public.student_class_memberships
to service_role;

create policy "Teachers can read their own classes"
  on public.teacher_classes
  for select to authenticated
  using (teacher_id = (select auth.uid()));

create policy "Teachers can read memberships in their own classes"
  on public.student_class_memberships
  for select to authenticated
  using (
    exists (
      select 1
      from public.teacher_classes as teacher_class
      where teacher_class.id = student_class_memberships.class_id
        and teacher_class.teacher_id = (select auth.uid())
    )
  );

create policy "Students can read their own class memberships"
  on public.student_class_memberships
  for select to authenticated
  using (student_id = (select auth.uid()));

create policy "Teachers can read profiles from their class history"
  on public.profiles
  for select to authenticated
  using (
    role = 'student'
    and exists (
      select 1
      from public.student_class_memberships as membership
      join public.teacher_classes as teacher_class
        on teacher_class.id = membership.class_id
      where membership.student_id = profiles.user_id
        and teacher_class.teacher_id = (select auth.uid())
    )
  );

create policy "Teachers can read attempts from their own classes"
  on public.game_attempts
  for select to authenticated
  using (
    exists (
      select 1
      from public.teacher_classes as teacher_class
      where teacher_class.id = game_attempts.class_id
        and teacher_class.teacher_id = (select auth.uid())
    )
  );

create policy "Teachers can read answers from their own classes"
  on public.game_attempt_answers
  for select to authenticated
  using (
    exists (
      select 1
      from public.game_attempts as attempt
      join public.teacher_classes as teacher_class
        on teacher_class.id = attempt.class_id
      where attempt.id = game_attempt_answers.attempt_id
        and teacher_class.teacher_id = (select auth.uid())
    )
  );

-- Operações de vínculo são atômicas e só podem ser chamadas pelo servidor.
create or replace function public.manage_teacher_class_membership(
  p_action text,
  p_teacher_id uuid,
  p_class_id uuid,
  p_student_id uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_class public.teacher_classes%rowtype;
  existing_membership public.student_class_memberships%rowtype;
  now_at timestamptz := now();
begin
  if not exists (
    select 1 from public.profiles
    where user_id = p_teacher_id and role = 'teacher'
  ) then
    raise exception 'teacher_not_found' using errcode = 'P0002';
  end if;

  select * into target_class
  from public.teacher_classes
  where id = p_class_id and teacher_id = p_teacher_id;

  if not found then
    raise exception 'class_not_found' using errcode = 'P0002';
  end if;

  if p_action = 'archive' then
    if target_class.archived_at is not null then
      return jsonb_build_object('ok', true, 'already_archived', true);
    end if;

    update public.student_class_memberships
    set unassigned_at = now_at
    where class_id = p_class_id and unassigned_at is null;

    update public.teacher_classes
    set archived_at = now_at, updated_at = now_at
    where id = p_class_id;

    return jsonb_build_object('ok', true, 'archived', true);
  end if;

  if p_action = 'unassign' then
    if p_student_id is null then
      raise exception 'student_required' using errcode = '22023';
    end if;

    if not exists (
      select 1 from public.student_teacher_links
      where student_id = p_student_id
        and teacher_id = p_teacher_id
        and unlinked_at is null
    ) then
      raise exception 'student_not_linked' using errcode = '42501';
    end if;

    update public.student_class_memberships
    set unassigned_at = now_at
    where student_id = p_student_id
      and class_id = p_class_id
      and unassigned_at is null;

    return jsonb_build_object('ok', true, 'assigned', false);
  end if;

  if p_action = 'assign' then
    if target_class.archived_at is not null then
      raise exception 'class_archived' using errcode = '22023';
    end if;

    if p_student_id is null then
      raise exception 'student_required' using errcode = '22023';
    end if;

    if not exists (
      select 1 from public.profiles
      where user_id = p_student_id and role = 'student'
    ) then
      raise exception 'student_not_found' using errcode = 'P0002';
    end if;

    if not exists (
      select 1 from public.student_teacher_links
      where student_id = p_student_id
        and teacher_id = p_teacher_id
        and unlinked_at is null
    ) then
      raise exception 'student_not_linked' using errcode = '42501';
    end if;

    select * into existing_membership
    from public.student_class_memberships
    where student_id = p_student_id and unassigned_at is null
    for update;

    if found and existing_membership.class_id = p_class_id then
      return jsonb_build_object('ok', true, 'assigned', true, 'unchanged', true);
    end if;

    if found then
      update public.student_class_memberships
      set unassigned_at = now_at
      where id = existing_membership.id;
    end if;

    insert into public.student_class_memberships (class_id, student_id)
    values (p_class_id, p_student_id);

    return jsonb_build_object('ok', true, 'assigned', true);
  end if;

  raise exception 'invalid_action' using errcode = '22023';
end;
$$;

revoke all on function
  public.manage_teacher_class_membership(text, uuid, uuid, uuid)
from public, anon, authenticated;

grant execute on function
  public.manage_teacher_class_membership(text, uuid, uuid, uuid)
to service_role;