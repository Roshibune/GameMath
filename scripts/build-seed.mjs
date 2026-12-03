// Gera supabase/seeds/questions.sql a partir de content/questions/*.json.
// Uso: npm run questions:build
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadQuestions, printBalance } from "./validate-questions.mjs";
import { MIN_ACTIVE_PER_CATEGORY } from "../supabase/functions/_shared/question-rules.js";

const OUT_DIR = fileURLToPath(new URL("../supabase/seeds/", import.meta.url));
const OUT_FILE = join(OUT_DIR, "questions.sql");

// Literais SQL seguros: aspas simples dobradas.
const text = (v) => `'${String(v).replaceAll("'", "''")}'`;
const jsonb = (v) => `${text(JSON.stringify(v))}::jsonb`;

const { valid, problems } = loadQuestions();

for (const { file, errors } of problems) {
  console.error(`✗ ${file}`);
  errors.forEach((e) => console.error(`   - ${e}`));
}

// Não gera SQL parcial: se qualquer questão falhar, nada é escrito.
if (problems.length) {
  console.error(`\n${problems.length} arquivo(s) com problema. Nenhum SQL foi gerado.`);
  process.exit(1);
}

const questions = valid.map((v) => v.question);
const short = printBalance(questions);
if (short.length) {
  console.error(
    `\n✗ ${short.length} categoria(s) com menos de ${MIN_ACTIVE_PER_CATEGORY} questões ativas. ` +
      "O jogo não conseguiria montar partidas. Nenhum SQL foi gerado.",
  );
  process.exit(1);
}

// created_by fica NULL: questões do arquivo são o banco oficial, visível para todas as turmas.
const blocks = questions.map((q) => `-- ${q.id}
INSERT INTO public.questions (id, created_by, operation, difficulty, question_type, prompt, content, is_active)
VALUES (${text(q.id)}, NULL, ${text(q.operation)}, ${text(q.difficulty)}, ${text(q.question_type)}, ${text(q.prompt)}, ${jsonb(q.content)}, ${q.is_active})
ON CONFLICT (id) DO UPDATE SET
  operation = EXCLUDED.operation,
  difficulty = EXCLUDED.difficulty,
  question_type = EXCLUDED.question_type,
  prompt = EXCLUDED.prompt,
  content = EXCLUDED.content,
  is_active = EXCLUDED.is_active;

INSERT INTO public.question_answers (question_id, answer_key, explanation)
VALUES (${text(q.id)}, ${jsonb(q.answer_key)}, ${text(q.explanation)})
ON CONFLICT (question_id) DO UPDATE SET
  answer_key = EXCLUDED.answer_key,
  explanation = EXCLUDED.explanation;
`);

const sql = `-- ARQUIVO GERADO por scripts/build-seed.mjs. Não edite à mão.
-- Fonte: content/questions/*.json (rode "npm run questions:build" para regenerar).
-- As questões do JSON são a fonte de verdade: is_active e demais campos
-- são sobrescritos a cada execução. Questões criadas por professores no painel
-- não são afetadas (têm outros ids).

BEGIN;

${blocks.join("\n")}
COMMIT;
`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, sql, "utf8");
console.log(`\n✓ ${questions.length} questão(ões) -> supabase/seeds/questions.sql`);
