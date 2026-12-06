create table public.student_titles (
  title_order smallint primary key check (title_order between 0 and 9),
  name text not null,
  minimum_points integer not null check (minimum_points >= 0)
);

insert into public.student_titles (title_order, name, minimum_points) values
  (0, 'Iniciante', 0),
  (1, 'Aprendiz', 20),
  (2, 'Explorador', 60),
  (3, 'Desbravador', 140),
  (4, 'Estrategista', 300),
  (5, 'Especialista', 620),
  (6, 'Mestre dos Cálculos', 1260),
  (7, 'Guardião dos Números', 2540),
  (8, 'Lenda dos Cálculos', 5100),
  (9, 'Lenda do GameMath', 10220);

create table public.character_items (
  id text primary key check (id ~ '^[a-z0-9-]{1,40}$'),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  category text not null
    check (category in ('costas', 'corpo', 'calcado', 'roupa', 'oculos', 'cabeca', 'acessorio')),
  required_title smallint not null references public.student_titles (title_order),
  is_default boolean not null default false,
  sort_order smallint not null default 0
);

create unique index character_items_one_default_per_category
  on public.character_items (category)
  where is_default;

insert into public.character_items (id, name, category, required_title, is_default, sort_order) values
  ('corpo-azul', 'Corpo azul', 'corpo', 0, true, 10),
  ('corpo-verde', 'Corpo verde', 'corpo', 1, false, 11),
  ('corpo-laranja', 'Corpo laranja', 'corpo', 4, false, 12),
  ('corpo-roxo', 'Corpo roxo', 'corpo', 8, false, 13),
  ('roupa-camiseta', 'Camiseta GameMath', 'roupa', 0, true, 20),
  ('roupa-colete', 'Colete de explorador', 'roupa', 3, false, 21),
  ('roupa-jaleco', 'Jaleco de cientista', 'roupa', 5, false, 22),
  ('roupa-armadura', 'Armadura de cálculo', 'roupa', 7, false, 23),
  ('calcado-tenis', 'Tênis veloz', 'calcado', 0, true, 30),
  ('calcado-bota', 'Botas de aventura', 'calcado', 5, false, 31),
  ('cabeca-bone', 'Boné vermelho', 'cabeca', 1, false, 40),
  ('cabeca-capacete', 'Capacete de explorador', 'cabeca', 3, false, 41),
  ('cabeca-mago', 'Chapéu de mago dos números', 'cabeca', 6, false, 42),
  ('cabeca-coroa', 'Coroa dourada', 'cabeca', 8, false, 43),
  ('oculos-redondo', 'Óculos redondos', 'oculos', 2, false, 50),
  ('oculos-escuro', 'Óculos escuros', 'oculos', 4, false, 51),
  ('acessorio-cachecol', 'Cachecol listrado', 'acessorio', 6, false, 60),
  ('acessorio-medalha', 'Medalha de lenda', 'acessorio', 9, false, 61),
  ('costas-mochila', 'Mochila de aventura', 'costas', 2, false, 70),
  ('costas-capa', 'Capa de guardião', 'costas', 7, false, 71),
  ('costas-asas', 'Asas douradas', 'costas', 9, false, 72);

create table public.student_unlocked_items (
  student_id uuid not null references public.profiles (user_id) on delete cascade,
  item_id text not null references public.character_items (id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (student_id, item_id)
);

create table public.student_equipped_items (
  student_id uuid not null references public.profiles (user_id) on delete cascade,
  category text not null
    check (category in ('costas', 'corpo', 'calcado', 'roupa', 'oculos', 'cabeca', 'acessorio')),
  item_id text not null,
  equipped_at timestamptz not null default now(),
  primary key (student_id, category),
  foreign key (student_id, item_id)
    references public.student_unlocked_items (student_id, item_id) on delete cascade
);

alter table public.student_titles enable row level security;
alter table public.character_items enable row level security;
alter table public.student_unlocked_items enable row level security;
alter table public.student_equipped_items enable row level security;

revoke all on table
  public.student_titles,
  public.character_items,
  public.student_unlocked_items,
  public.student_equipped_items
from anon, authenticated;

grant select on table
  public.student_titles,
  public.character_items,
  public.student_unlocked_items,
  public.student_equipped_items
to authenticated;

grant all on table
  public.student_titles,
  public.character_items,
  public.student_unlocked_items,
  public.student_equipped_items
to service_role;

create policy "Authenticated users can read titles"
  on public.student_titles
  for select
  to authenticated
  using (true);

create policy "Authenticated users can read character items"
  on public.character_items
  for select
  to authenticated
  using (true);

create policy "Students can read their own unlocked items"
  on public.student_unlocked_items
  for select
  to authenticated
  using (student_id = (select auth.uid()));

create policy "Students can read their own equipped items"
  on public.student_equipped_items
  for select
  to authenticated
  using (student_id = (select auth.uid()));

create or replace function public.sync_student_character(p_student uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_peak integer;
  v_title smallint;
begin
  if not exists (
    select 1
    from public.profiles
    where user_id = p_student and role = 'student'
  ) then
    return;
  end if;

  select coalesce(max(greatest(history.running_points, 0)), 0)
    into v_peak
  from (
    select sum(2 * attempt.correct_answers - attempt.total_questions)
             over (order by attempt.completed_at, attempt.id) as running_points
    from public.game_attempts as attempt
    where attempt.student_id = p_student
  ) as history;

  select coalesce(max(title.title_order), 0)
    into v_title
  from public.student_titles as title
  where title.minimum_points <= v_peak;

  insert into public.student_unlocked_items (student_id, item_id)
  select p_student, item.id
  from public.character_items as item
  where item.required_title <= v_title
  on conflict do nothing;

  insert into public.student_equipped_items (student_id, category, item_id)
  select p_student, item.category, item.id
  from public.character_items as item
  where item.is_default
  on conflict (student_id, category) do nothing;
end;
$$;

create or replace function public.character_after_attempt()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.sync_student_character(new.student_id);
  return new;
end;
$$;

create or replace function public.character_after_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.sync_student_character(new.user_id);
  return new;
end;
$$;

revoke all on function public.sync_student_character(uuid) from public, anon, authenticated;
revoke all on function public.character_after_attempt() from public, anon, authenticated;
revoke all on function public.character_after_profile() from public, anon, authenticated;
grant execute on function public.sync_student_character(uuid) to service_role;

create trigger sync_character_after_attempt
  after insert on public.game_attempts
  for each row execute function public.character_after_attempt();

create trigger sync_character_after_profile
  after insert on public.profiles
  for each row
  when (new.role = 'student')
  execute function public.character_after_profile();

select public.sync_student_character(user_id)
from public.profiles
where role = 'student';
