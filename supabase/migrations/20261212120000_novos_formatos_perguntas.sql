-- Integrante 4 — novos formatos de pergunta.
--
-- question_type passa a aceitar "numeric_input" (o aluno digita o número).
-- Os outros formatos não precisam de mudança no banco:
--   * "true_false" já era aceito;
--   * conta escrita (equação) e ilustração ficam em questions.content
--     (presentation, equation e scene.item), conferidos pela função teacher-questions
--     e pelos scripts (supabase/functions/_shared/question-rules.js).
-- Na resposta digitada, game_attempt_answers.option_id guarda o número que o aluno digitou.

alter table public.questions
  drop constraint if exists questions_question_type_check;

alter table public.questions
  add constraint questions_question_type_check
  check (question_type in ('multiple_choice', 'numeric_input', 'true_false', 'image_association'));
