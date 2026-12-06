-- Diagnóstico do banco de perguntas (só leitura: não altera nada).
-- Cole no SQL Editor do Supabase e rode. Cada bloco responde uma pergunta.

-- 1. As migrações das perguntas foram aplicadas?
--    Esperado: as 4 linhas com "sim".
select 'coluna questions.updated_at (migração 20261203120000)' as item,
       case when exists (
         select 1 from information_schema.columns
         where table_schema = 'public' and table_name = 'questions' and column_name = 'updated_at'
       ) then 'sim' else 'NÃO' end as ok
union all
select 'tabela game_attempt_answers (migração 20261203120000)',
       case when to_regclass('public.game_attempt_answers') is not null then 'sim' else 'NÃO' end
union all
select 'operação e dificuldade por resposta (migração 20261203233523)',
       case when exists (
         select 1 from information_schema.columns
         where table_schema = 'public' and table_name = 'game_attempt_answers' and column_name = 'difficulty'
       ) then 'sim' else 'NÃO' end
union all
select 'tipo "digitar a resposta" aceito (migração 20261212120000)',
       case when pg_get_constraintdef(oid) like '%numeric_input%' then 'sim' else 'NÃO' end
from pg_constraint
where conname = 'questions_question_type_check';

-- 2. O banco oficial foi carregado? (supabase/seeds/questions.sql)
--    Esperado: 6 linhas, cada uma com 11 ativas.
select operation, difficulty,
       count(*) filter (where is_active) as ativas,
       count(*) as total,
       count(*) filter (where is_active and question_type = 'numeric_input') as digitar,
       count(*) filter (where is_active and question_type = 'true_false') as verdadeiro_falso,
       count(*) filter (where is_active and content->>'presentation' = 'illustration') as ilustracao
from public.questions
where created_by is null
group by operation, difficulty
order by operation, difficulty;

-- 3. Perguntas dos professores: rascunhos e ativas por professor.
select p.nickname as professor,
       count(*) filter (where not q.is_active) as rascunhos,
       count(*) filter (where q.is_active) as ativas
from public.questions q
join public.profiles p on p.user_id = q.created_by
group by p.nickname
order by p.nickname;

-- 4. Perguntas sem gabarito (não deveriam existir). Esperado: nenhuma linha.
select q.id, q.created_by, q.prompt
from public.questions q
left join public.question_answers a on a.question_id = q.id
where a.question_id is null;
