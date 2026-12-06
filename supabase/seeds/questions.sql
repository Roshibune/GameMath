-- ARQUIVO GERADO por scripts/build-seed.mjs. Não edite à mão.
-- Fonte: content/questions/*.json (rode "npm run questions:build" para regenerar).
-- As questões do JSON são a fonte de verdade: is_active e demais campos
-- são sobrescritos a cada execução. Questões criadas por professores no painel
-- não são afetadas (têm outros ids).

BEGIN;

-- 00000000-0000-4000-8000-000000000106
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000106', NULL, 'division', 'hard', 'multiple_choice', 'Uma biblioteca recebeu 72 livros novos. Para organizar a coleção, a bibliotecária vai distribuir todos os livros igualmente em 8 prateleiras. Quantos livros ficarão em cada prateleira?', '{"schema_version":1,"scene":{"theme":"book_shelves","groups":8,"per_group":9,"total":72},"options":[{"id":"opt_a","text":"9"},{"id":"opt_b","text":"64"},{"id":"opt_c","text":"576"},{"id":"opt_d","text":"8"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000106', '{"correct_option_id":"opt_a","check":{"a":72,"b":8,"op":"/"},"distractors":{"opt_b":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Você subtraiu 72 - 8. Dividir é repartir os 72 livros igualmente.","animation":"regroup"}},"opt_c":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou 72 × 8. Precisamos repartir os livros entre as prateleiras.","animation":"regroup"}},"opt_d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"O 8 indica o número de prateleiras. Falta descobrir quantos livros vão em cada uma.","animation":"regroup"}}}}'::jsonb, 'Precisamos repartir 72 livros igualmente entre 8 prateleiras. Como 72 ÷ 8 = 9, cada prateleira ficará com 9 livros.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000118
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000118', NULL, 'division', 'hard', 'multiple_choice', 'Bia quer ler um livro de 84 páginas em 4 dias, lendo a mesma quantidade por dia. Quantas páginas ela lê por dia?', '{"schema_version":1,"scene":{"theme":"default","groups":4,"per_group":21,"total":84},"options":[{"id":"a","text":"21"},{"id":"b","text":"80"},{"id":"c","text":"4"},{"id":"d","text":"20"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000118', '{"correct_option_id":"a","check":{"a":84,"b":4,"op":"/"},"distractors":{"b":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (84 - 4 = 80). Dividir é repartir em partes iguais.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 4 é o número de dias. Falta descobrir quantas páginas vão em cada dia.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 4 × 20 = 80, e não 84.","animation":"regroup"}}}}'::jsonb, 'Repartindo 84 páginas em 4 dias iguais, cada dia fica com 21 páginas, porque 84 ÷ 4 = 21.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000119
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000119', NULL, 'division', 'hard', 'multiple_choice', 'A escola recebeu 96 lápis para guardar em 8 estojos, com a mesma quantidade em cada. Quantos lápis vão em cada estojo?', '{"schema_version":1,"scene":{"theme":"default","groups":8,"per_group":12,"total":96},"options":[{"id":"a","text":"88"},{"id":"b","text":"12"},{"id":"c","text":"11"},{"id":"d","text":"8"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000119', '{"correct_option_id":"b","check":{"a":96,"b":8,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (96 - 8 = 88). Dividir é repartir em partes iguais.","animation":"regroup"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 8 × 11 = 88, e não 96.","animation":"regroup"}},"d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 8 é o número de estojos. Falta descobrir quantos lápis vão em cada estojo.","animation":"regroup"}}}}'::jsonb, 'Repartindo 96 lápis em 8 estojos iguais, cada estojo fica com 12 lápis, porque 96 ÷ 8 = 12.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000120
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000120', NULL, 'division', 'hard', 'multiple_choice', 'Ana tem 75 figurinhas e cola 5 em cada página do álbum. Quantas páginas ela vai preencher?', '{"schema_version":1,"scene":{"theme":"default","groups":15,"per_group":5,"total":75},"options":[{"id":"a","text":"5"},{"id":"b","text":"70"},{"id":"c","text":"15"},{"id":"d","text":"375"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000120', '{"correct_option_id":"c","check":{"a":75,"b":5,"op":"/"},"distractors":{"a":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 5 é quantas figurinhas vão em cada página. Queremos saber quantas páginas dá para formar.","animation":"regroup"}},"b":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (75 - 5 = 70). Dividir é repartir em partes iguais.","animation":"regroup"}},"d":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (75 × 5 = 375). Dividir é repartir 75 em grupos iguais.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 5 com 75 figurinhas, temos 15 páginas, porque 75 ÷ 5 = 15.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000121
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000121', NULL, 'division', 'hard', 'multiple_choice', 'Para o passeio, 90 alunos vão em 6 ônibus, com o mesmo número de alunos em cada. Quantos alunos vão em cada ônibus?', '{"schema_version":1,"scene":{"theme":"default","groups":6,"per_group":15,"total":90},"options":[{"id":"a","text":"16"},{"id":"b","text":"15"},{"id":"c","text":"84"},{"id":"d","text":"6"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000121', '{"correct_option_id":"b","check":{"a":90,"b":6,"op":"/"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 6 × 16 = 96, e não 90.","animation":"regroup"}},"c":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (90 - 6 = 84). Dividir é repartir em partes iguais.","animation":"regroup"}},"d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 6 é o número de ônibus. Falta descobrir quantos alunos vão em cada ônibus.","animation":"regroup"}}}}'::jsonb, 'Repartindo 90 alunos em 6 ônibus iguais, cada ônibus fica com 15 alunos, porque 90 ÷ 6 = 15.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000122
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000122', NULL, 'division', 'hard', 'multiple_choice', 'Três crianças vão repartir 78 balas igualmente. Quantas balas cada criança vai receber?', '{"schema_version":1,"scene":{"theme":"default","groups":3,"per_group":26,"total":78},"options":[{"id":"a","text":"26"},{"id":"b","text":"3"},{"id":"c","text":"25"},{"id":"d","text":"75"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000122', '{"correct_option_id":"a","check":{"a":78,"b":3,"op":"/"},"distractors":{"b":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 3 é o número de crianças. Falta descobrir quantas balas vão em cada criança.","animation":"regroup"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 3 × 25 = 75, e não 78.","animation":"regroup"}},"d":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (78 - 3 = 75). Dividir é repartir em partes iguais.","animation":"regroup"}}}}'::jsonb, 'Repartindo 78 balas em 3 crianças iguais, cada criança fica com 26 balas, porque 78 ÷ 3 = 26.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000123
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000123', NULL, 'division', 'hard', 'multiple_choice', 'Uma aula de 60 minutos foi dividida em 4 atividades com o mesmo tempo. Quantos minutos dura cada atividade?', '{"schema_version":1,"scene":{"theme":"default","groups":4,"per_group":15,"total":60},"options":[{"id":"a","text":"56"},{"id":"b","text":"240"},{"id":"c","text":"4"},{"id":"d","text":"15"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000123', '{"correct_option_id":"d","check":{"a":60,"b":4,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (60 - 4 = 56). Dividir é repartir em partes iguais.","animation":"regroup"}},"b":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (60 × 4 = 240). Dividir é repartir 60 em grupos iguais.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 4 é o número de atividades. Falta descobrir quantos minutos vão em cada atividade.","animation":"regroup"}}}}'::jsonb, 'Repartindo 60 minutos em 4 atividades iguais, cada atividade fica com 15 minutos, porque 60 ÷ 4 = 15.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000124
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000124', NULL, 'division', 'hard', 'multiple_choice', 'A floricultura montou 7 buquês iguais com 98 flores. Quantas flores há em cada buquê?', '{"schema_version":1,"scene":{"theme":"default","groups":7,"per_group":14,"total":98},"options":[{"id":"a","text":"7"},{"id":"b","text":"14"},{"id":"c","text":"91"},{"id":"d","text":"13"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000124', '{"correct_option_id":"b","check":{"a":98,"b":7,"op":"/"},"distractors":{"a":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 7 é o número de buquês. Falta descobrir quantas flores vão em cada buquê.","animation":"regroup"}},"c":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (98 - 7 = 91). Dividir é repartir em partes iguais.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 7 × 13 = 91, e não 98.","animation":"regroup"}}}}'::jsonb, 'Repartindo 98 flores em 7 buquês iguais, cada buquê fica com 14 flores, porque 98 ÷ 7 = 14.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000131
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000131', NULL, 'division', 'hard', 'numeric_input', 'Descubra o número que falta na conta.', '{"schema_version":2,"presentation":"equation","equation":{"a":null,"b":4,"result":18,"op":"÷"}}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000131', '{"check":{"a":72,"b":4,"op":"/","unknown":"a"},"distractors":{"18":{"error_type":"other","feedback":{"message":"Atenção! O 18 já aparece na conta. Qual número completa ? ÷ 4 = 18?","animation":"soft_shake"}},"71":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! 71 ÷ 4 não dá 18 certinho. Pense em 4 × 18.","animation":"regroup"}},"73":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! 73 ÷ 4 não dá 18 certinho. Pense em 4 × 18.","animation":"regroup"}}},"fallback_feedback":{"message":"Quase! O número que falta é 4 × 18. Faça 4 × 10 + 4 × 8.","animation":"soft_shake"}}'::jsonb, '? ÷ 4 = 18 quer dizer que o número é 4 × 18 = 72.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000132
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000132', NULL, 'division', 'hard', 'true_false', 'Olhe a conta com atenção. Ela está certa?', '{"schema_version":2,"presentation":"story","equation":{"a":96,"b":6,"result":16,"op":"÷"},"options":[{"id":"true","text":"Verdadeiro"},{"id":"false","text":"Falso"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000132', '{"check":{"a":96,"b":6,"op":"/"},"correct_option_id":"true","distractors":{"false":{"error_type":"other","feedback":{"message":"Confira de novo: 6 × 16 = 96. A conta está certa!","animation":"soft_shake"}}}}'::jsonb, '96 ÷ 6 = 16, porque 6 × 16 = 60 + 36 = 96. A conta está certa.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000133
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000133', NULL, 'division', 'hard', 'multiple_choice', 'As 64 balas vão ser repartidas igualmente em 4 saquinhos. Quantas balas vão em cada saquinho?', '{"schema_version":2,"presentation":"illustration","scene":{"theme":"default","groups":4,"per_group":16,"total":64,"item":"bala"},"options":[{"id":"a","text":"60"},{"id":"b","text":"4"},{"id":"c","text":"17"},{"id":"d","text":"16"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000133', '{"check":{"a":64,"b":4,"op":"/"},"correct_option_id":"d","distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (64 - 4 = 60). Dividir é repartir em partes iguais.","animation":"regroup"}},"b":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 4 é o número de grupos. Falta descobrir quanto vai em cada um.","animation":"regroup"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 4 × 17 = 68, e não 64.","animation":"regroup"}}}}'::jsonb, '64 balas em 4 saquinhos iguais: 64 ÷ 4 = 16 balas em cada.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', NULL, 'division', 'easy', 'multiple_choice', 'Quanto é 10 dividido por 2?', '{"schema_version":1,"scene":{"theme":"default","groups":2,"per_group":5,"total":10},"options":[{"id":"opt_a","text":"5"},{"id":"opt_b","text":"2"},{"id":"opt_c","text":"8"},{"id":"opt_d","text":"20"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', '{"correct_option_id":"opt_a","check":{"a":10,"b":2,"op":"/"},"distractors":{"opt_b":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção ao divisor! O 2 é o número de grupos, não o resultado.","animation":"regroup"}},"opt_c":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (10 - 2 = 8). Dividir é repartir em grupos iguais.","animation":"regroup"}},"opt_d":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (10 × 2 = 20). Dividir é repartir 10 em 2 grupos iguais.","animation":"regroup"}}}}'::jsonb, 'Dividir 10 por 2 significa separar 10 elementos em 2 grupos iguais, resultando em 5 em cada grupo.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000102
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000102', NULL, 'division', 'easy', 'multiple_choice', 'Marina tem 12 balas e quer repartir igualmente entre 3 amigos. Quantas balas cada amigo recebe?', '{"schema_version":1,"scene":{"theme":"candy_friends","groups":3,"per_group":4,"total":12},"options":[{"id":"a","text":"9"},{"id":"b","text":"36"},{"id":"c","text":"4"},{"id":"d","text":"3"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000102', '{"correct_option_id":"c","check":{"a":12,"b":3,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (12 - 3 = 9). Dividir é repartir em partes iguais.","animation":"regroup"}},"b":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (12 × 3 = 36). Dividir é repartir 12 balas entre 3 amigos.","animation":"regroup"}},"d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 3 é o número de amigos. Falta descobrir quantas balas cada um ganha.","animation":"regroup"}}}}'::jsonb, 'Repartindo 12 balas entre 3 amigos, cada um fica com 4 balas, porque 12 ÷ 3 = 4.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000103
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000103', NULL, 'division', 'easy', 'multiple_choice', 'O padeiro tem 18 pães e coloca 3 pães em cada cesta. Quantas cestas ele usa?', '{"schema_version":1,"scene":{"theme":"bread_baskets","groups":6,"per_group":3,"total":18},"options":[{"id":"a","text":"6"},{"id":"b","text":"15"},{"id":"c","text":"3"},{"id":"d","text":"54"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000103', '{"correct_option_id":"a","check":{"a":18,"b":3,"op":"/"},"distractors":{"b":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (18 - 3 = 15). Dividir é formar grupos iguais.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 3 é quantos pães vão em cada cesta. Queremos saber quantas cestas.","animation":"regroup"}},"d":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (18 × 3 = 54). Dividir é formar grupos de 3 até acabarem os pães.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 3 com 18 pães, dá para encher 6 cestas, porque 18 ÷ 3 = 6.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000107
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000107', NULL, 'division', 'easy', 'multiple_choice', 'Na gaveta há 8 meias. Cada par tem 2 meias. Quantos pares de meias há na gaveta?', '{"schema_version":1,"scene":{"theme":"default","groups":4,"per_group":2,"total":8},"options":[{"id":"a","text":"6"},{"id":"b","text":"4"},{"id":"c","text":"16"},{"id":"d","text":"2"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000107', '{"correct_option_id":"b","check":{"a":8,"b":2,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (8 - 2 = 6). Dividir é repartir em partes iguais.","animation":"regroup"}},"c":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (8 × 2 = 16). Dividir é repartir 8 em grupos iguais.","animation":"regroup"}},"d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 2 é quantas meias vão em cada par. Queremos saber quantos pares dá para formar.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 2 com 8 meias, temos 4 pares, porque 8 ÷ 2 = 4.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000108
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000108', NULL, 'division', 'easy', 'multiple_choice', 'A professora vai repartir 15 lápis igualmente entre 5 estojos. Quantos lápis ficam em cada estojo?', '{"schema_version":1,"scene":{"theme":"default","groups":5,"per_group":3,"total":15},"options":[{"id":"a","text":"3"},{"id":"b","text":"10"},{"id":"c","text":"5"},{"id":"d","text":"75"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000108', '{"correct_option_id":"a","check":{"a":15,"b":5,"op":"/"},"distractors":{"b":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (15 - 5 = 10). Dividir é repartir em partes iguais.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 5 é o número de estojos. Falta descobrir quantos lápis vão em cada estojo.","animation":"regroup"}},"d":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (15 × 5 = 75). Dividir é repartir 15 em grupos iguais.","animation":"regroup"}}}}'::jsonb, 'Repartindo 15 lápis em 5 estojos iguais, cada estojo fica com 3 lápis, porque 15 ÷ 5 = 3.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000109
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000109', NULL, 'division', 'easy', 'multiple_choice', 'Quatro irmãos vão dividir 20 figurinhas igualmente. Quantas figurinhas cada irmão recebe?', '{"schema_version":1,"scene":{"theme":"default","groups":4,"per_group":5,"total":20},"options":[{"id":"a","text":"80"},{"id":"b","text":"4"},{"id":"c","text":"5"},{"id":"d","text":"16"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000109', '{"correct_option_id":"c","check":{"a":20,"b":4,"op":"/"},"distractors":{"a":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (20 × 4 = 80). Dividir é repartir 20 em grupos iguais.","animation":"regroup"}},"b":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 4 é o número de irmãos. Falta descobrir quantas figurinhas vão em cada irmão.","animation":"regroup"}},"d":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (20 - 4 = 16). Dividir é repartir em partes iguais.","animation":"regroup"}}}}'::jsonb, 'Repartindo 20 figurinhas em 4 irmãos iguais, cada irmão fica com 5 figurinhas, porque 20 ÷ 4 = 5.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000110
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000110', NULL, 'division', 'easy', 'multiple_choice', 'Na oficina há 14 rodas. Cada bicicleta usa 2 rodas. Quantas bicicletas dá para montar?', '{"schema_version":1,"scene":{"theme":"default","groups":7,"per_group":2,"total":14},"options":[{"id":"a","text":"2"},{"id":"b","text":"7"},{"id":"c","text":"12"},{"id":"d","text":"28"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000110', '{"correct_option_id":"b","check":{"a":14,"b":2,"op":"/"},"distractors":{"a":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 2 é quantas rodas vão em cada bicicleta. Queremos saber quantas bicicletas dá para formar.","animation":"regroup"}},"c":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (14 - 2 = 12). Dividir é repartir em partes iguais.","animation":"regroup"}},"d":{"error_type":"multiplied_instead_of_divided","feedback":{"message":"Você multiplicou (14 × 2 = 28). Dividir é repartir 14 em grupos iguais.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 2 com 14 rodas, temos 7 bicicletas, porque 14 ÷ 2 = 7.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000111
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000111', NULL, 'division', 'easy', 'multiple_choice', 'Caio guardou 24 bolinhas de gude em 3 potes, com a mesma quantidade em cada um. Quantas bolinhas há em cada pote?', '{"schema_version":1,"scene":{"theme":"default","groups":3,"per_group":8,"total":24},"options":[{"id":"a","text":"21"},{"id":"b","text":"9"},{"id":"c","text":"8"},{"id":"d","text":"3"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000111', '{"correct_option_id":"c","check":{"a":24,"b":3,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (24 - 3 = 21). Dividir é repartir em partes iguais.","animation":"regroup"}},"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 3 × 9 = 27, e não 24.","animation":"regroup"}},"d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 3 é o número de potes. Falta descobrir quantas bolinhas de gude vão em cada pote.","animation":"regroup"}}}}'::jsonb, 'Repartindo 24 bolinhas de gude em 3 potes iguais, cada pote fica com 8 bolinhas de gude, porque 24 ÷ 3 = 8.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000125
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000125', NULL, 'division', 'easy', 'numeric_input', 'Descubra o número que falta na conta.', '{"schema_version":2,"presentation":"equation","equation":{"a":15,"b":3,"result":null,"op":"÷"},"scene":{"theme":"default","groups":3,"per_group":5,"total":15}}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000125', '{"check":{"a":15,"b":3,"op":"/"},"distractors":{"3":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 3 é o número de grupos. Falta descobrir quanto vai em cada um.","animation":"regroup"}},"6":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 3 × 6 = 18, e não 15.","animation":"regroup"}},"12":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (15 - 3 = 12). Dividir é repartir em partes iguais.","animation":"regroup"}}},"fallback_feedback":{"message":"Quase! Reparta os 15 blocos em 3 grupos iguais e conte um grupo.","animation":"soft_shake"}}'::jsonb, '15 ÷ 3 = 5, porque 3 × 5 = 15.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000126
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000126', NULL, 'division', 'easy', 'true_false', 'Olhe a conta com atenção. Ela está certa?', '{"schema_version":2,"presentation":"story","equation":{"a":12,"b":4,"result":3,"op":"÷"},"scene":{"theme":"default","groups":4,"per_group":3,"total":12},"options":[{"id":"true","text":"Verdadeiro"},{"id":"false","text":"Falso"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000126', '{"check":{"a":12,"b":4,"op":"/"},"correct_option_id":"true","distractors":{"false":{"error_type":"other","feedback":{"message":"Confira de novo: 12 ÷ 4 = 3, porque 4 × 3 = 12. A conta está certa!","animation":"soft_shake"}}}}'::jsonb, 'Repartindo 12 em 4 grupos iguais, cada grupo fica com 3. A conta está certa.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000127
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000127', NULL, 'division', 'easy', 'multiple_choice', 'Os 10 biscoitos vão ser repartidos igualmente entre 2 crianças. Quantos biscoitos cada uma ganha?', '{"schema_version":2,"presentation":"illustration","scene":{"theme":"default","groups":2,"per_group":5,"total":10,"item":"biscoito"},"options":[{"id":"a","text":"8"},{"id":"b","text":"2"},{"id":"c","text":"5"},{"id":"d","text":"6"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000127', '{"check":{"a":10,"b":2,"op":"/"},"correct_option_id":"c","distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (10 - 2 = 8). Dividir é repartir em partes iguais.","animation":"regroup"}},"b":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 2 é o número de grupos. Falta descobrir quanto vai em cada um.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 2 × 6 = 12, e não 10.","animation":"regroup"}}}}'::jsonb, '10 biscoitos repartidos entre 2 crianças: 10 ÷ 2 = 5 biscoitos para cada.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000104
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000104', NULL, 'division', 'medium', 'multiple_choice', 'A loja tem 28 bolas e quer guardar todas em 4 caixas iguais. Quantas bolas vão em cada caixa?', '{"schema_version":1,"scene":{"theme":"toy_boxes","groups":4,"per_group":7,"total":28},"options":[{"id":"a","text":"24"},{"id":"b","text":"7"},{"id":"c","text":"32"},{"id":"d","text":"4"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000104', '{"correct_option_id":"b","check":{"a":28,"b":4,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (28 - 4 = 24). Dividir é repartir em partes iguais.","animation":"regroup"}},"c":{"error_type":"other","feedback":{"message":"Você somou 28 + 4. Dividir é repartir as bolas em 4 caixas iguais.","animation":"regroup"}},"d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 4 é o número de caixas. Falta descobrir quantas bolas vão em cada uma.","animation":"regroup"}}}}'::jsonb, 'Repartindo 28 bolas em 4 caixas iguais, cada caixa fica com 7 bolas, porque 28 ÷ 4 = 7.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000105
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000105', NULL, 'division', 'medium', 'multiple_choice', 'Há 54 flores para colocar em 6 vasos, com a mesma quantidade em cada vaso. Quantas flores vão em cada vaso?', '{"schema_version":1,"scene":{"theme":"flower_vases","groups":6,"per_group":9,"total":54},"options":[{"id":"a","text":"8"},{"id":"b","text":"48"},{"id":"c","text":"6"},{"id":"d","text":"9"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000105', '{"correct_option_id":"d","check":{"a":54,"b":6,"op":"/"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Na tabuada do 6, 6 × 8 dá 48. Faltam 6 para chegar a 54.","animation":"regroup"}},"b":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (54 - 6 = 48). Dividir é repartir em grupos iguais.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 6 é o número de vasos. Falta descobrir quantas flores vão em cada um.","animation":"regroup"}}}}'::jsonb, 'Repartindo 54 flores em 6 vasos, cada vaso fica com 9 flores, porque 54 ÷ 6 = 9.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000112
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000112', NULL, 'division', 'medium', 'multiple_choice', 'As férias duraram 42 dias. Uma semana tem 7 dias. Quantas semanas duraram as férias?', '{"schema_version":1,"scene":{"theme":"default","groups":6,"per_group":7,"total":42},"options":[{"id":"a","text":"6"},{"id":"b","text":"35"},{"id":"c","text":"7"},{"id":"d","text":"5"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000112', '{"correct_option_id":"a","check":{"a":42,"b":7,"op":"/"},"distractors":{"b":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (42 - 7 = 35). Dividir é repartir em partes iguais.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 7 é quantos dias vão em cada semana. Queremos saber quantas semanas dá para formar.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 7 × 5 = 35, e não 42.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 7 com 42 dias, temos 6 semanas, porque 42 ÷ 7 = 6.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000113
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000113', NULL, 'division', 'medium', 'multiple_choice', 'A confeiteira colocou 48 cupcakes em 8 bandejas iguais. Quantos cupcakes ficaram em cada bandeja?', '{"schema_version":1,"scene":{"theme":"default","groups":8,"per_group":6,"total":48},"options":[{"id":"a","text":"8"},{"id":"b","text":"6"},{"id":"c","text":"7"},{"id":"d","text":"40"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000113', '{"correct_option_id":"b","check":{"a":48,"b":8,"op":"/"},"distractors":{"a":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 8 é o número de bandejas. Falta descobrir quantos cupcakes vão em cada bandeja.","animation":"regroup"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 8 × 7 = 56, e não 48.","animation":"regroup"}},"d":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (48 - 8 = 40). Dividir é repartir em partes iguais.","animation":"regroup"}}}}'::jsonb, 'Repartindo 48 cupcakes em 8 bandejas iguais, cada bandeja fica com 6 cupcakes, porque 48 ÷ 8 = 6.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000114
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000114', NULL, 'division', 'medium', 'multiple_choice', 'Na gincana, 45 alunos formaram grupos de 5. Quantos grupos foram formados?', '{"schema_version":1,"scene":{"theme":"default","groups":9,"per_group":5,"total":45},"options":[{"id":"a","text":"40"},{"id":"b","text":"5"},{"id":"c","text":"8"},{"id":"d","text":"9"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000114', '{"correct_option_id":"d","check":{"a":45,"b":5,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (45 - 5 = 40). Dividir é repartir em partes iguais.","animation":"regroup"}},"b":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 5 é quantos alunos vão em cada grupo. Queremos saber quantos grupos dá para formar.","animation":"regroup"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 5 × 8 = 40, e não 45.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 5 com 45 alunos, temos 9 grupos, porque 45 ÷ 5 = 9.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000115
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000115', NULL, 'division', 'medium', 'multiple_choice', 'O feirante repartiu 63 laranjas igualmente em 9 sacolas. Quantas laranjas foram em cada sacola?', '{"schema_version":1,"scene":{"theme":"default","groups":9,"per_group":7,"total":63},"options":[{"id":"a","text":"7"},{"id":"b","text":"8"},{"id":"c","text":"54"},{"id":"d","text":"9"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000115', '{"correct_option_id":"a","check":{"a":63,"b":9,"op":"/"},"distractors":{"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 9 × 8 = 72, e não 63.","animation":"regroup"}},"c":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (63 - 9 = 54). Dividir é repartir em partes iguais.","animation":"regroup"}},"d":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 9 é o número de sacolas. Falta descobrir quantas laranjas vão em cada sacola.","animation":"regroup"}}}}'::jsonb, 'Repartindo 63 laranjas em 9 sacolas iguais, cada sacola fica com 7 laranjas, porque 63 ÷ 9 = 7.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000116
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000116', NULL, 'division', 'medium', 'multiple_choice', 'Cada aranha tem 8 patas. Contando 56 patas, quantas aranhas há no total?', '{"schema_version":1,"scene":{"theme":"default","groups":7,"per_group":8,"total":56},"options":[{"id":"a","text":"6"},{"id":"b","text":"7"},{"id":"c","text":"8"},{"id":"d","text":"48"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000116', '{"correct_option_id":"b","check":{"a":56,"b":8,"op":"/"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 8 × 6 = 48, e não 56.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 8 é quantas patas vão em cada aranha. Queremos saber quantas aranhas dá para formar.","animation":"regroup"}},"d":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (56 - 8 = 48). Dividir é repartir em partes iguais.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 8 com 56 patas, temos 7 aranhas, porque 56 ÷ 8 = 7.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000117
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000117', NULL, 'division', 'medium', 'multiple_choice', 'Lucas tem 32 rodas de brinquedo. Cada carrinho precisa de 4 rodas. Quantos carrinhos ele pode montar?', '{"schema_version":1,"scene":{"theme":"default","groups":8,"per_group":4,"total":32},"options":[{"id":"a","text":"28"},{"id":"b","text":"4"},{"id":"c","text":"8"},{"id":"d","text":"9"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000117', '{"correct_option_id":"c","check":{"a":32,"b":4,"op":"/"},"distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (32 - 4 = 28). Dividir é repartir em partes iguais.","animation":"regroup"}},"b":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 4 é quantas rodas vão em cada carrinho. Queremos saber quantos carrinhos dá para formar.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 4 × 9 = 36, e não 32.","animation":"regroup"}}}}'::jsonb, 'Formando grupos de 4 com 32 rodas, temos 8 carrinhos, porque 32 ÷ 4 = 8.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000128
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000128', NULL, 'division', 'medium', 'numeric_input', 'Descubra o número que falta na conta.', '{"schema_version":2,"presentation":"equation","equation":{"a":48,"b":null,"result":6,"op":"÷"}}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000128', '{"check":{"a":48,"b":8,"op":"/","unknown":"b"},"distractors":{"6":{"error_type":"other","feedback":{"message":"Atenção! O 6 já aparece na conta. Qual número completa 48 ÷ ? = 6?","animation":"soft_shake"}},"7":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Confira: 7 × 6 = 42, e não 48.","animation":"regroup"}},"9":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Confira: 9 × 6 = 54, e não 48.","animation":"regroup"}}},"fallback_feedback":{"message":"Quase! Pense: quanto vezes 6 dá 48?","animation":"soft_shake"}}'::jsonb, '48 ÷ 8 = 6, porque 8 × 6 = 48. Então o número que falta é 8.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000129
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000129', NULL, 'division', 'medium', 'true_false', 'Olhe a conta com atenção. Ela está certa?', '{"schema_version":2,"presentation":"story","equation":{"a":56,"b":8,"result":8,"op":"÷"},"options":[{"id":"true","text":"Verdadeiro"},{"id":"false","text":"Falso"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000129', '{"check":{"a":56,"b":8,"op":"/"},"correct_option_id":"false","distractors":{"true":{"error_type":"other","feedback":{"message":"Confira: 8 × 8 = 64. O certo é 56 ÷ 8 = 7.","animation":"soft_shake"}}}}'::jsonb, '56 ÷ 8 = 7, porque 8 × 7 = 56. Então 56 ÷ 8 = 8 está errado.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000130
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000130', NULL, 'division', 'medium', 'multiple_choice', 'As 35 flores vão para 5 vasos, com a mesma quantidade em cada. Quantas flores vão em cada vaso?', '{"schema_version":2,"presentation":"illustration","scene":{"theme":"default","groups":5,"per_group":7,"total":35,"item":"flor"},"options":[{"id":"a","text":"30"},{"id":"b","text":"7"},{"id":"c","text":"5"},{"id":"d","text":"8"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000130', '{"check":{"a":35,"b":5,"op":"/"},"correct_option_id":"b","distractors":{"a":{"error_type":"subtracted_instead_of_divided","feedback":{"message":"Parece que você subtraiu (35 - 5 = 30). Dividir é repartir em partes iguais.","animation":"regroup"}},"c":{"error_type":"divisor_dividend_confusion","feedback":{"message":"Atenção! O 5 é o número de grupos. Falta descobrir quanto vai em cada um.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Confira: 5 × 8 = 40, e não 35.","animation":"regroup"}}}}'::jsonb, '35 flores em 5 vasos iguais: 35 ÷ 5 = 7 flores em cada vaso.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000008
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000008', NULL, 'multiplication', 'hard', 'multiple_choice', 'No auditório há 7 fileiras de cadeiras, com 8 cadeiras em cada fileira. Quantas cadeiras há no auditório?', '{"schema_version":1,"scene":{"theme":"auditorium_rows","groups":7,"per_group":8},"options":[{"id":"a","text":"15"},{"id":"b","text":"63"},{"id":"c","text":"56"},{"id":"d","text":"48"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000008', '{"correct_option_id":"c","check":{"a":7,"b":8,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 7 + 8. Multiplicar é juntar 7 grupos de 8 cadeiras.","animation":"merge_blocks"}},"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você colocou uma cadeira a mais em cada fileira. Conte de novo!","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma fileira a menos. São 7 fileiras.","animation":"regroup"}}}}'::jsonb, '7 fileiras com 8 cadeiras cada: 7 × 8 = 56 cadeiras.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000018
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000018', NULL, 'multiplication', 'hard', 'multiple_choice', 'Um álbum tem 9 páginas, e cada página tem 7 fotos. Quantas fotos há no álbum?', '{"schema_version":1,"scene":{"theme":"default","groups":9,"per_group":7},"options":[{"id":"a","text":"63"},{"id":"b","text":"70"},{"id":"c","text":"16"},{"id":"d","text":"56"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000018', '{"correct_option_id":"a","check":{"a":9,"b":7,"op":"*"},"distractors":{"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma página a mais. São só 9 páginas.","animation":"regroup"}},"c":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 9 + 7. Multiplicar é juntar 9 grupos de 7 fotos.","animation":"merge_blocks"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma página a menos. São 9 páginas.","animation":"regroup"}}}}'::jsonb, '9 páginas com 7 fotos em cada: 9 × 7 = 63 fotos.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000019
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000019', NULL, 'multiplication', 'hard', 'multiple_choice', 'No estacionamento há 8 fileiras, com 9 carros em cada fileira. Quantos carros estão estacionados?', '{"schema_version":1,"scene":{"theme":"default","groups":8,"per_group":9},"options":[{"id":"a","text":"17"},{"id":"b","text":"64"},{"id":"c","text":"72"},{"id":"d","text":"81"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000019', '{"correct_option_id":"c","check":{"a":8,"b":9,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 8 + 9. Multiplicar é juntar 8 grupos de 9 carros.","animation":"merge_blocks"}},"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou um carro em cada fileira. Conte fileira por fileira.","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma fileira a mais. São só 8 fileiras.","animation":"regroup"}}}}'::jsonb, '8 fileiras com 9 carros em cada: 8 × 9 = 72 carros.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000020
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000020', NULL, 'multiplication', 'hard', 'multiple_choice', 'Uma dúzia tem 12 ovos. A padaria comprou 4 caixas com uma dúzia cada. Quantos ovos ela comprou?', '{"schema_version":1,"scene":{"theme":"default","groups":4,"per_group":12},"options":[{"id":"a","text":"60"},{"id":"b","text":"48"},{"id":"c","text":"44"},{"id":"d","text":"16"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000020', '{"correct_option_id":"b","check":{"a":4,"b":12,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma caixa a mais. São só 4 caixas.","animation":"regroup"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou um ovo em cada caixa. Conte caixa por caixa.","animation":"extra_item_each_group"}},"d":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 4 + 12. Multiplicar é juntar 4 grupos de 12 ovos.","animation":"merge_blocks"}}}}'::jsonb, '4 caixas com 12 ovos em cada: 4 × 12 = 48 ovos.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000021
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000021', NULL, 'multiplication', 'hard', 'multiple_choice', 'Cada cartela tem 15 figurinhas. Quantas figurinhas há em 3 cartelas?', '{"schema_version":1,"scene":{"theme":"default","groups":3,"per_group":15},"options":[{"id":"a","text":"42"},{"id":"b","text":"18"},{"id":"c","text":"60"},{"id":"d","text":"45"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000021', '{"correct_option_id":"d","check":{"a":3,"b":15,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou uma figurinha em cada cartela. Conte cartela por cartela.","animation":"extra_item_each_group"}},"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 3 + 15. Multiplicar é juntar 3 grupos de 15 figurinhas.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma cartela a mais. São só 3 cartelas.","animation":"regroup"}}}}'::jsonb, '3 cartelas com 15 figurinhas em cada: 3 × 15 = 45 figurinhas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000022
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000022', NULL, 'multiplication', 'hard', 'multiple_choice', 'Para a festa, Lia comprou 5 pacotes com 13 balões em cada um. Quantos balões ela comprou?', '{"schema_version":1,"scene":{"theme":"default","groups":5,"per_group":13},"options":[{"id":"a","text":"65"},{"id":"b","text":"60"},{"id":"c","text":"78"},{"id":"d","text":"18"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000022', '{"correct_option_id":"a","check":{"a":5,"b":13,"op":"*"},"distractors":{"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou um balão em cada pacote. Conte pacote por pacote.","animation":"extra_item_each_group"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um pacote a mais. São só 5 pacotes.","animation":"regroup"}},"d":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 5 + 13. Multiplicar é juntar 5 grupos de 13 balões.","animation":"merge_blocks"}}}}'::jsonb, '5 pacotes com 13 balões em cada: 5 × 13 = 65 balões.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000023
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000023', NULL, 'multiplication', 'hard', 'multiple_choice', 'Cada turma da escola tem 24 alunos. Quantos alunos há em 3 turmas?', '{"schema_version":1,"scene":{"theme":"default","groups":3,"per_group":24},"options":[{"id":"a","text":"27"},{"id":"b","text":"72"},{"id":"c","text":"48"},{"id":"d","text":"96"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000023', '{"correct_option_id":"b","check":{"a":3,"b":24,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 3 + 24. Multiplicar é juntar 3 grupos de 24 alunos.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma turma a menos. São 3 turmas.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma turma a mais. São só 3 turmas.","animation":"regroup"}}}}'::jsonb, '3 turmas com 24 alunos em cada: 3 × 24 = 72 alunos.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000024
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000024', NULL, 'multiplication', 'hard', 'multiple_choice', 'Um tabuleiro tem 9 linhas, e cada linha tem 9 casas. Quantas casas há no tabuleiro?', '{"schema_version":1,"scene":{"theme":"default","groups":9,"per_group":9},"options":[{"id":"a","text":"90"},{"id":"b","text":"18"},{"id":"c","text":"81"},{"id":"d","text":"72"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000024', '{"correct_option_id":"c","check":{"a":9,"b":9,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma linha a mais. São só 9 linhas.","animation":"regroup"}},"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 9 + 9. Multiplicar é juntar 9 grupos de 9 casas.","animation":"merge_blocks"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma linha a menos. São 9 linhas.","animation":"regroup"}}}}'::jsonb, '9 linhas com 9 casas em cada: 9 × 9 = 81 casas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000031
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000031', NULL, 'multiplication', 'hard', 'numeric_input', 'Descubra o número que falta na conta.', '{"schema_version":2,"presentation":"equation","equation":{"a":null,"b":9,"result":72,"op":"×"}}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000031', '{"check":{"a":8,"b":9,"op":"*","unknown":"a"},"distractors":{"7":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Confira: 7 × 9 = 63, e não 72.","animation":"extra_item_each_group"}},"9":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Confira: 9 × 9 = 81, e não 72.","animation":"extra_item_each_group"}},"72":{"error_type":"other","feedback":{"message":"Atenção! O 72 já aparece na conta. Qual número completa ? × 9 = 72?","animation":"soft_shake"}}},"fallback_feedback":{"message":"Quase! Pense na tabuada do 9: quanto vezes 9 dá 72?","animation":"soft_shake"}}'::jsonb, '8 × 9 = 72. Então o número que falta é 8.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000032
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000032', NULL, 'multiplication', 'hard', 'true_false', 'Olhe a conta com atenção. Ela está certa?', '{"schema_version":2,"presentation":"story","equation":{"a":12,"b":5,"result":50,"op":"×"},"options":[{"id":"true","text":"Verdadeiro"},{"id":"false","text":"Falso"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000032', '{"check":{"a":12,"b":5,"op":"*"},"correct_option_id":"false","distractors":{"true":{"error_type":"other","feedback":{"message":"Confira: 12 × 5 = 10 × 5 + 2 × 5 = 50 + 10 = 60.","animation":"soft_shake"}}}}'::jsonb, '12 × 5 = 60 (10 × 5 = 50 e 2 × 5 = 10). Então 12 × 5 = 50 está errado.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000033
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000033', NULL, 'multiplication', 'hard', 'multiple_choice', 'Cada pilha tem 9 moedas. Quantas moedas há em 6 pilhas?', '{"schema_version":2,"presentation":"illustration","scene":{"theme":"default","groups":6,"per_group":9,"item":"moeda"},"options":[{"id":"a","text":"54"},{"id":"b","text":"15"},{"id":"c","text":"60"},{"id":"d","text":"45"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000033', '{"check":{"a":6,"b":9,"op":"*"},"correct_option_id":"a","distractors":{"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 6 + 9. Multiplicar é juntar 6 grupos de 9.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um item a mais em cada grupo. São 9 em cada um.","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou um grupo a menos. São 6 grupos de 9.","animation":"extra_item_each_group"}}}}'::jsonb, '6 pilhas com 9 moedas: 6 × 9 = 54 moedas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000001
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000001', NULL, 'multiplication', 'easy', 'multiple_choice', 'O dragão tem 5 baús, e cada baú tem 4 moedas. Quantas moedas ele tem ao todo?', '{"schema_version":1,"scene":{"theme":"dragon_chests","groups":5,"per_group":4},"options":[{"id":"a","text":"9"},{"id":"b","text":"20"},{"id":"c","text":"25"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000001', '{"correct_option_id":"b","check":{"a":5,"b":4,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou os blocos. Multiplicar é fazer grupos: precisamos de 5 grupos de 4.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você colocou uma moeda a mais em cada baú. Tire uma de cada e conte de novo!","animation":"extra_item_each_group"}}}}'::jsonb, '5 baús com 4 moedas cada: 5 × 4 = 20 moedas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000002
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000002', NULL, 'multiplication', 'easy', 'multiple_choice', 'A fada colheu 3 cestas de maçãs, e cada cesta tem 6 maçãs. Quantas maçãs ela colheu ao todo?', '{"schema_version":1,"scene":{"theme":"fairy_baskets","groups":3,"per_group":6},"options":[{"id":"a","text":"24"},{"id":"b","text":"9"},{"id":"c","text":"18"},{"id":"d","text":"15"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000002', '{"correct_option_id":"c","check":{"a":3,"b":6,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma cesta a mais. São só 3 cestas com 6 maçãs cada.","animation":"regroup"}},"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 3 + 6. Multiplicar é juntar 3 grupos de 6 maçãs.","animation":"merge_blocks"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou uma maçã em cada cesta. Conte cesta por cesta.","animation":"extra_item_each_group"}}}}'::jsonb, '3 cestas com 6 maçãs cada: 3 × 6 = 18 maçãs.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000003
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000003', NULL, 'multiplication', 'easy', 'multiple_choice', 'Na sala, 4 mesas têm 3 crianças sentadas em cada uma. Quantas crianças há nas mesas?', '{"schema_version":1,"scene":{"theme":"classroom_tables","groups":4,"per_group":3},"options":[{"id":"a","text":"12"},{"id":"b","text":"7"},{"id":"c","text":"16"},{"id":"d","text":"15"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000003', '{"correct_option_id":"a","check":{"a":4,"b":3,"op":"*"},"distractors":{"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 4 + 3. Multiplicar é contar 4 grupos de 3 crianças.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você colocou uma criança a mais em cada mesa. Conte de novo!","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma mesa a mais. Eram só 4 mesas.","animation":"regroup"}}}}'::jsonb, '4 mesas com 3 crianças cada: 4 × 3 = 12 crianças.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000006
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000006', NULL, 'multiplication', 'easy', 'multiple_choice', 'Na estante há 4 prateleiras, e cada prateleira tem 5 livros. Quantos livros há na estante?', '{"schema_version":1,"scene":{"theme":"bookshelf","groups":4,"per_group":5},"options":[{"id":"a","text":"9"},{"id":"b","text":"20"},{"id":"c","text":"24"},{"id":"d","text":"15"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000006', '{"correct_option_id":"b","check":{"a":4,"b":5,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 4 + 5. Multiplicar é juntar 4 grupos de 5 livros.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você colocou um livro a mais em cada prateleira. Conte de novo!","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma prateleira a menos. São 4 prateleiras.","animation":"regroup"}}}}'::jsonb, '4 prateleiras com 5 livros cada: 4 × 5 = 20 livros.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000009
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000009', NULL, 'multiplication', 'easy', 'multiple_choice', 'No bicicletário há 7 bicicletas. Cada bicicleta tem 2 rodas. Quantas rodas há ao todo?', '{"schema_version":1,"scene":{"theme":"default","groups":7,"per_group":2},"options":[{"id":"a","text":"9"},{"id":"b","text":"14"},{"id":"c","text":"16"},{"id":"d","text":"12"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000009', '{"correct_option_id":"b","check":{"a":7,"b":2,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 7 + 2. Multiplicar é juntar 7 grupos de 2 rodas.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma bicicleta a mais. São só 7 bicicletas.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma bicicleta a menos. São 7 bicicletas.","animation":"regroup"}}}}'::jsonb, '7 bicicletas com 2 rodas em cada: 7 × 2 = 14 rodas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000010
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000010', NULL, 'multiplication', 'easy', 'multiple_choice', 'Joana fez 3 pulseiras, e cada pulseira tem 5 contas coloridas. Quantas contas ela usou?', '{"schema_version":1,"scene":{"theme":"default","groups":3,"per_group":5},"options":[{"id":"a","text":"18"},{"id":"b","text":"8"},{"id":"c","text":"20"},{"id":"d","text":"15"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000010', '{"correct_option_id":"d","check":{"a":3,"b":5,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma conta a mais em cada pulseira. Conte de novo!","animation":"extra_item_each_group"}},"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 3 + 5. Multiplicar é juntar 3 grupos de 5 contas.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma pulseira a mais. São só 3 pulseiras.","animation":"regroup"}}}}'::jsonb, '3 pulseiras com 5 contas em cada: 3 × 5 = 15 contas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000011
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000011', NULL, 'multiplication', 'easy', 'multiple_choice', 'Na janela há 5 vasos, e cada vaso tem 5 flores. Quantas flores há na janela?', '{"schema_version":1,"scene":{"theme":"default","groups":5,"per_group":5},"options":[{"id":"a","text":"25"},{"id":"b","text":"30"},{"id":"c","text":"10"},{"id":"d","text":"20"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000011', '{"correct_option_id":"a","check":{"a":5,"b":5,"op":"*"},"distractors":{"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um vaso a mais. São só 5 vasos.","animation":"regroup"}},"c":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 5 + 5. Multiplicar é juntar 5 grupos de 5 flores.","animation":"merge_blocks"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou uma flor em cada vaso. Conte vaso por vaso.","animation":"extra_item_each_group"}}}}'::jsonb, '5 vasos com 5 flores em cada: 5 × 5 = 25 flores.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000012
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000012', NULL, 'multiplication', 'easy', 'multiple_choice', 'Pedro tem 2 cartelas de adesivos, com 9 adesivos em cada uma. Quantos adesivos ele tem?', '{"schema_version":1,"scene":{"theme":"default","groups":2,"per_group":9},"options":[{"id":"a","text":"27"},{"id":"b","text":"18"},{"id":"c","text":"16"},{"id":"d","text":"11"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000012', '{"correct_option_id":"b","check":{"a":2,"b":9,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma cartela a mais. São só 2 cartelas.","animation":"regroup"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou um adesivo em cada cartela. Conte cartela por cartela.","animation":"extra_item_each_group"}},"d":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 2 + 9. Multiplicar é juntar 2 grupos de 9 adesivos.","animation":"merge_blocks"}}}}'::jsonb, '2 cartelas com 9 adesivos em cada: 2 × 9 = 18 adesivos.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000025
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000025', NULL, 'multiplication', 'easy', 'numeric_input', 'Descubra o número que falta na conta.', '{"schema_version":2,"presentation":"equation","equation":{"a":3,"b":5,"result":null,"op":"×"},"scene":{"theme":"default","groups":3,"per_group":5}}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000025', '{"check":{"a":3,"b":5,"op":"*"},"distractors":{"8":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 3 + 5. Multiplicar é juntar 3 grupos de 5.","animation":"merge_blocks"}},"10":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou um grupo a menos. São 3 grupos de 5.","animation":"extra_item_each_group"}},"18":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um item a mais em cada grupo. São 5 em cada um.","animation":"extra_item_each_group"}}},"fallback_feedback":{"message":"Quase! Conte os 3 grupos de 5 blocos, um por um.","animation":"soft_shake"}}'::jsonb, '3 × 5 é o mesmo que 5 + 5 + 5 = 15.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000026
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000026', NULL, 'multiplication', 'easy', 'true_false', 'Olhe a conta com atenção. Ela está certa?', '{"schema_version":2,"presentation":"story","equation":{"a":2,"b":8,"result":18,"op":"×"},"scene":{"theme":"default","groups":2,"per_group":8},"options":[{"id":"true","text":"Verdadeiro"},{"id":"false","text":"Falso"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000026', '{"check":{"a":2,"b":8,"op":"*"},"correct_option_id":"false","distractors":{"true":{"error_type":"other","feedback":{"message":"Confira: 2 × 8 = 16, e não 18. A conta está errada.","animation":"soft_shake"}}}}'::jsonb, '2 × 8 é o mesmo que 8 + 8 = 16. Então 2 × 8 = 18 está errado.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000027
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000027', NULL, 'multiplication', 'easy', 'multiple_choice', 'São 3 cestas com 4 maçãs em cada uma. Quantas maçãs há ao todo?', '{"schema_version":2,"presentation":"illustration","scene":{"theme":"default","groups":3,"per_group":4,"item":"maca"},"options":[{"id":"a","text":"7"},{"id":"b","text":"12"},{"id":"c","text":"15"},{"id":"d","text":"8"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000027', '{"check":{"a":3,"b":4,"op":"*"},"correct_option_id":"b","distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 3 + 4. Multiplicar é juntar 3 grupos de 4.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um item a mais em cada grupo. São 4 em cada um.","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou um grupo a menos. São 3 grupos de 4.","animation":"extra_item_each_group"}}}}'::jsonb, '3 cestas com 4 maçãs: 3 × 4 = 12 maçãs.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000004
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000004', NULL, 'multiplication', 'medium', 'multiple_choice', 'Cada caixa tem 7 lápis de cor. Quantos lápis há em 6 caixas?', '{"schema_version":1,"scene":{"theme":"pencil_boxes","groups":6,"per_group":7},"options":[{"id":"a","text":"49"},{"id":"b","text":"13"},{"id":"c","text":"42"},{"id":"d","text":"36"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000004', '{"correct_option_id":"c","check":{"a":6,"b":7,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma caixa a mais. São 6 caixas com 7 lápis cada.","animation":"regroup"}},"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 6 + 7. Multiplicar é juntar 6 grupos de 7 lápis.","animation":"merge_blocks"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou um lápis em cada caixa. Conte caixa por caixa.","animation":"extra_item_each_group"}}}}'::jsonb, '6 caixas com 7 lápis cada: 6 × 7 = 42 lápis.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000005
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000005', NULL, 'multiplication', 'medium', 'multiple_choice', 'Cada pacote traz 9 figurinhas. Quantas figurinhas há em 3 pacotes?', '{"schema_version":1,"scene":{"theme":"sticker_packs","groups":3,"per_group":9},"options":[{"id":"a","text":"30"},{"id":"b","text":"27"},{"id":"c","text":"12"},{"id":"d","text":"18"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000005', '{"correct_option_id":"b","check":{"a":3,"b":9,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma figurinha a mais em cada pacote. Conte de novo!","animation":"extra_item_each_group"}},"c":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 9 + 3. Multiplicar é juntar 3 grupos de 9 figurinhas.","animation":"merge_blocks"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou um pacote a menos. São 3 pacotes.","animation":"regroup"}}}}'::jsonb, '3 pacotes com 9 figurinhas cada: 3 × 9 = 27 figurinhas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000007
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000007', NULL, 'multiplication', 'medium', 'multiple_choice', 'Cada pizza tem 8 fatias. Quantas fatias há em 5 pizzas?', '{"schema_version":1,"scene":{"theme":"pizza_slices","groups":5,"per_group":8},"options":[{"id":"a","text":"13"},{"id":"b","text":"45"},{"id":"c","text":"40"},{"id":"d","text":"32"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000007', '{"correct_option_id":"c","check":{"a":5,"b":8,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 5 + 8. Multiplicar é juntar 5 grupos de 8 fatias.","animation":"merge_blocks"}},"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma fatia a mais em cada pizza. Conte de novo!","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma pizza a menos. Conte pizza por pizza.","animation":"regroup"}}}}'::jsonb, '5 pizzas com 8 fatias cada: 5 × 8 = 40 fatias.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000013
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000013', NULL, 'multiplication', 'medium', 'multiple_choice', 'Uma semana tem 7 dias. Quantos dias há em 4 semanas?', '{"schema_version":1,"scene":{"theme":"default","groups":4,"per_group":7},"options":[{"id":"a","text":"11"},{"id":"b","text":"35"},{"id":"c","text":"28"},{"id":"d","text":"21"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000013', '{"correct_option_id":"c","check":{"a":4,"b":7,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 4 + 7. Multiplicar é juntar 4 grupos de 7 dias.","animation":"merge_blocks"}},"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma semana a mais. São só 4 semanas.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma semana a menos. São 4 semanas.","animation":"regroup"}}}}'::jsonb, '4 semanas com 7 dias em cada: 4 × 7 = 28 dias.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000014
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000014', NULL, 'multiplication', 'medium', 'multiple_choice', 'Na cozinha há 6 caixas com 6 ovos em cada uma. Quantos ovos há ao todo?', '{"schema_version":1,"scene":{"theme":"default","groups":6,"per_group":6},"options":[{"id":"a","text":"36"},{"id":"b","text":"12"},{"id":"c","text":"42"},{"id":"d","text":"30"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000014', '{"correct_option_id":"a","check":{"a":6,"b":6,"op":"*"},"distractors":{"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 6 + 6. Multiplicar é juntar 6 grupos de 6 ovos.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um ovo a mais em cada caixa. Conte de novo!","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou uma caixa a menos. São 6 caixas.","animation":"regroup"}}}}'::jsonb, '6 caixas com 6 ovos em cada: 6 × 6 = 36 ovos.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000015
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000015', NULL, 'multiplication', 'medium', 'multiple_choice', 'Cada aranha tem 8 patas. Quantas patas têm 4 aranhas juntas?', '{"schema_version":1,"scene":{"theme":"default","groups":4,"per_group":8},"options":[{"id":"a","text":"40"},{"id":"b","text":"28"},{"id":"c","text":"12"},{"id":"d","text":"32"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000015', '{"correct_option_id":"d","check":{"a":4,"b":8,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou uma aranha a mais. São só 4 aranhas.","animation":"regroup"}},"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Faltou uma pata em cada aranha. Conte aranha por aranha.","animation":"extra_item_each_group"}},"c":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 4 + 8. Multiplicar é juntar 4 grupos de 8 patas.","animation":"merge_blocks"}}}}'::jsonb, '4 aranhas com 8 patas em cada: 4 × 8 = 32 patas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000016
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000016', NULL, 'multiplication', 'medium', 'multiple_choice', 'No torneio há 7 times de basquete, cada um com 5 jogadores. Quantos jogadores há no torneio?', '{"schema_version":1,"scene":{"theme":"default","groups":7,"per_group":5},"options":[{"id":"a","text":"12"},{"id":"b","text":"35"},{"id":"c","text":"40"},{"id":"d","text":"42"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000016', '{"correct_option_id":"b","check":{"a":7,"b":5,"op":"*"},"distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 7 + 5. Multiplicar é juntar 7 grupos de 5 jogadores.","animation":"merge_blocks"}},"c":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um time a mais. São só 7 times.","animation":"regroup"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um jogador a mais em cada time. Conte de novo!","animation":"extra_item_each_group"}}}}'::jsonb, '7 times com 5 jogadores em cada: 7 × 5 = 35 jogadores.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000017
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000017', NULL, 'multiplication', 'medium', 'multiple_choice', 'A merenda veio em 6 pacotes, com 8 biscoitos em cada pacote. Quantos biscoitos chegaram?', '{"schema_version":1,"scene":{"theme":"default","groups":6,"per_group":8},"options":[{"id":"a","text":"54"},{"id":"b","text":"14"},{"id":"c","text":"48"},{"id":"d","text":"40"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000017', '{"correct_option_id":"c","check":{"a":6,"b":8,"op":"*"},"distractors":{"a":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um biscoito a mais em cada pacote. Conte de novo!","animation":"extra_item_each_group"}},"b":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 6 + 8. Multiplicar é juntar 6 grupos de 8 biscoitos.","animation":"merge_blocks"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou um pacote a menos. São 6 pacotes.","animation":"regroup"}}}}'::jsonb, '6 pacotes com 8 biscoitos em cada: 6 × 8 = 48 biscoitos.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000028
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000028', NULL, 'multiplication', 'medium', 'numeric_input', 'Descubra o número que falta na conta.', '{"schema_version":2,"presentation":"equation","equation":{"a":6,"b":null,"result":42,"op":"×"}}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000028', '{"check":{"a":6,"b":7,"op":"*","unknown":"b"},"distractors":{"6":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Confira: 6 × 6 = 36, e não 42.","animation":"extra_item_each_group"}},"8":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Confira: 6 × 8 = 48, e não 42.","animation":"extra_item_each_group"}},"42":{"error_type":"other","feedback":{"message":"Atenção! O 42 já aparece na conta. Qual número completa 6 × ? = 42?","animation":"soft_shake"}}},"fallback_feedback":{"message":"Quase! Pense na tabuada do 6: 6 vezes quanto dá 42?","animation":"soft_shake"}}'::jsonb, '6 × 7 = 42. Então o número que falta é 7.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000029
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000029', NULL, 'multiplication', 'medium', 'true_false', 'Olhe a conta com atenção. Ela está certa?', '{"schema_version":2,"presentation":"story","equation":{"a":7,"b":6,"result":42,"op":"×"},"options":[{"id":"true","text":"Verdadeiro"},{"id":"false","text":"Falso"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000029', '{"check":{"a":7,"b":6,"op":"*"},"correct_option_id":"true","distractors":{"false":{"error_type":"other","feedback":{"message":"Confira de novo: 7 × 6 = 42. A conta está certa!","animation":"soft_shake"}}}}'::jsonb, '7 × 6 = 42, porque 6 × 7 também dá 42. A conta está certa.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

-- 00000000-0000-4000-8000-000000000030
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES ('00000000-0000-4000-8000-000000000030', NULL, 'multiplication', 'medium', 'multiple_choice', 'Cada grupo tem 8 estrelas. Quantas estrelas há nos 4 grupos?', '{"schema_version":2,"presentation":"illustration","scene":{"theme":"default","groups":4,"per_group":8,"item":"estrela"},"options":[{"id":"a","text":"12"},{"id":"b","text":"36"},{"id":"c","text":"32"},{"id":"d","text":"24"}]}'::jsonb, true)
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES ('00000000-0000-4000-8000-000000000030', '{"check":{"a":4,"b":8,"op":"*"},"correct_option_id":"c","distractors":{"a":{"error_type":"added_instead_of_multiplied","feedback":{"message":"Opa! Você somou 4 + 8. Multiplicar é juntar 4 grupos de 8.","animation":"merge_blocks"}},"b":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase! Você contou um item a mais em cada grupo. São 8 em cada um.","animation":"extra_item_each_group"}},"d":{"error_type":"adjacent_table_fact","feedback":{"message":"Quase lá! Você contou um grupo a menos. São 4 grupos de 8.","animation":"extra_item_each_group"}}}}'::jsonb, '4 grupos com 8 estrelas: 4 × 8 = 32 estrelas.')
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;

COMMIT;
