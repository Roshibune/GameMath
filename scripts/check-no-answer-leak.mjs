// Confere se o site gerado (dist/) não contém o gabarito das questões.
// Roda sozinho depois de "npm run build" (script postbuild). Se achar algum
// gabarito no JavaScript que vai para o navegador, o build falha.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const DIST = join(ROOT, "dist");
const QUESTIONS = join(ROOT, "content/questions");

if (!existsSync(DIST)) {
  console.log("dist/ não existe: nada para conferir.");
  process.exit(0);
}

// Textos que só existem no gabarito: mensagens de erro de cada questão.
const secrets = new Set();
for (const file of readdirSync(QUESTIONS)) {
  if (!file.endsWith(".json") || file.startsWith("_")) continue;
  const q = JSON.parse(readFileSync(join(QUESTIONS, file), "utf8"));
  const key = q.answer_key ?? {};
  for (const d of Object.values(key.distractors ?? {})) {
    if (d?.feedback?.message?.length > 25) secrets.add(d.feedback.message);
  }
  if (key.fallback_feedback?.message?.length > 25) secrets.add(key.fallback_feedback.message);
}

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (/\.(js|mjs|html|json)$/.test(name)) yield path;
  }
}

const leaks = [];
for (const path of files(DIST)) {
  const text = readFileSync(path, "utf8");
  for (const secret of secrets) {
    if (text.includes(secret)) {
      leaks.push(`${path.slice(ROOT.length)}: "${secret.slice(0, 50)}…"`);
      break;
    }
  }
}

if (leaks.length) {
  console.error("✗ O build contém gabarito de questões (o aluno poderia ver as respostas):");
  leaks.forEach((l) => console.error("   - " + l));
  process.exit(1);
}
console.log(`✓ Nenhum gabarito no site gerado (${secrets.size} mensagens conferidas).`);
