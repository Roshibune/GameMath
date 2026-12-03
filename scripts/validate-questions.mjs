// Valida os arquivos de content/questions/*.json.
// As regras ficam em supabase/functions/_shared/question-rules.js, as mesmas
// usadas pelo painel do professor (função teacher-questions).
//
// Uso: npm run questions:validate
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  countByCategory,
  DIFFICULTY_LABELS,
  MIN_ACTIVE_PER_CATEGORY,
  OPERATION_LABELS,
  validateQuestion as validateRules,
} from "../supabase/functions/_shared/question-rules.js";

const DIR = fileURLToPath(new URL("../content/questions/", import.meta.url));

// Nome do arquivo precisa combinar com a operação e a dificuldade da questão.
const FILE_OPERATIONS = { mult: "multiplication", div: "division" };
const FILE_LEVELS = { facil: "easy", medio: "medium", dificil: "hard" };
const FILE_NAME = /^(mult|div)-(facil|medio|dificil)-\d{3}\.json$/;

export function validateQuestion(q, file) {
  const errors = validateRules(q);
  if (file) {
    const match = FILE_NAME.exec(file);
    if (!match) {
      errors.push("nome do arquivo deve seguir o padrão <mult|div>-<facil|medio|dificil>-NNN.json");
    } else {
      const [, op, level] = match;
      if (FILE_OPERATIONS[op] !== q.operation) errors.push(`arquivo é "${op}", mas operation é "${q.operation}"`);
      if (FILE_LEVELS[level] !== q.difficulty) errors.push(`arquivo é "${level}", mas difficulty é "${q.difficulty}"`);
    }
  }
  return errors;
}

/**
 * Lê e valida todas as questões. Devolve as válidas, a quantidade de arquivos
 * com problema e as mensagens de erro por arquivo.
 */
export function loadQuestions() {
  const files = readdirSync(DIR)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .sort();
  const valid = [];
  const problems = [];
  const seenIds = new Map();

  for (const file of files) {
    let q;
    try {
      q = JSON.parse(readFileSync(join(DIR, file), "utf8"));
    } catch (e) {
      problems.push({ file, errors: [`JSON inválido (${e.message})`] });
      continue;
    }
    const errors = validateQuestion(q, file);
    if (seenIds.has(q.id)) errors.push(`id duplicado com ${seenIds.get(q.id)}`);
    seenIds.set(q.id, file);

    if (errors.length) problems.push({ file, errors });
    else valid.push({ file, question: q });
  }
  return { files, valid, problems };
}

/** Tabela de equilíbrio do banco. Devolve as categorias abaixo do mínimo. */
export function printBalance(questions) {
  const counts = countByCategory(questions);
  const short = [];
  console.log("\nQuestões ATIVAS por categoria (mínimo para uma partida: " + MIN_ACTIVE_PER_CATEGORY + "):");
  for (const [key, { active, total }] of Object.entries(counts)) {
    const [op, d] = key.split("/");
    const ok = active >= MIN_ACTIVE_PER_CATEGORY;
    if (!ok) short.push(key);
    const label = `${OPERATION_LABELS[op]} — ${DIFFICULTY_LABELS[d]}`.padEnd(24);
    console.log(`  ${ok ? "✓" : "✗"} ${label} ${String(active).padStart(3)} ativas (${total} no total)`);
  }
  return short;
}

// Execução via CLI
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { files, valid, problems } = loadQuestions();
  for (const { file } of valid) console.log(`✓ ${file}`);
  for (const { file, errors } of problems) {
    console.error(`✗ ${file}`);
    errors.forEach((e) => console.error(`   - ${e}`));
  }
  console.log(`\n${valid.length}/${files.length} questões válidas.`);

  const short = printBalance(valid.map((v) => v.question));
  if (short.length) {
    console.error(`\n✗ ${short.length} categoria(s) com menos de ${MIN_ACTIVE_PER_CATEGORY} questões ativas.`);
  }
  process.exit(problems.length || short.length ? 1 : 0);
}
