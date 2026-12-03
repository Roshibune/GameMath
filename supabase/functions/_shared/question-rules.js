// Regras das questões do GameMath — FONTE ÚNICA.
//
// Este arquivo é JavaScript puro de propósito, para ser usado em três lugares:
//   1. scripts/validate-questions.mjs e scripts/build-seed.mjs (Node);
//   2. a função teacher-questions (Deno, no Supabase);
//   3. o formulário do professor no navegador (validação imediata).
// Assim, uma questão aceita no painel do professor é aceita pelos scripts, e
// vice-versa. Nada aqui é segredo: são só regras, nunca gabaritos.

export const OPERATIONS = ["multiplication", "division"];
export const DIFFICULTIES = ["easy", "medium", "hard"];
export const QUESTION_TYPES = ["multiple_choice"];

export const ERROR_TYPES = [
  "added_instead_of_multiplied",
  "adjacent_table_fact",
  "multiplied_instead_of_divided",
  "subtracted_instead_of_divided",
  "divisor_dividend_confusion",
  "other",
];

export const ANIMATIONS = ["merge_blocks", "extra_item_each_group", "regroup", "soft_shake", "none"];

/** Nomes amigáveis, usados no painel do professor. */
export const OPERATION_LABELS = { multiplication: "Multiplicação", division: "Divisão" };
export const DIFFICULTY_LABELS = { easy: "Fácil", medium: "Médio", hard: "Difícil" };
export const ERROR_TYPE_LABELS = {
  added_instead_of_multiplied: "Somou em vez de multiplicar",
  adjacent_table_fact: "Errou por um grupo ou item (tabuada vizinha)",
  multiplied_instead_of_divided: "Multiplicou em vez de dividir",
  subtracted_instead_of_divided: "Subtraiu em vez de dividir",
  divisor_dividend_confusion: "Confundiu o divisor com o resultado",
  other: "Outro erro",
};

/** Quais tipos de erro fazem sentido em cada operação. */
export const ERROR_TYPES_BY_OPERATION = {
  multiplication: ["added_instead_of_multiplied", "adjacent_table_fact", "other"],
  division: [
    "subtracted_instead_of_divided",
    "multiplied_instead_of_divided",
    "divisor_dividend_confusion",
    "adjacent_table_fact",
    "other",
  ],
};

/** Partidas têm 5 perguntas: cada categoria precisa de pelo menos 5 ativas. */
export const MIN_ACTIVE_PER_CATEGORY = 5;

export const LIMITS = {
  prompt: 300,
  explanation: 300,
  feedback: 120,
  optionText: 20,
  minOptions: 3,
  maxOptions: 4,
  maxBlocks: 100, // a cena desenha um bloco por item
};

// Chaves que nunca podem aparecer em content (content vai para o navegador).
const FORBIDDEN_PUBLIC_KEYS = [
  "answer_key", "correct_option_id", "feedback", "error_type", "explanation", "is_correct", "check",
];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const OPTION_IDS = ["a", "b", "c", "d"];

function findForbiddenKeys(value, path = "content") {
  if (Array.isArray(value)) {
    return value.flatMap((v, i) => findForbiddenKeys(v, `${path}[${i}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) =>
      (FORBIDDEN_PUBLIC_KEYS.includes(k) ? [`${path}.${k}`] : []).concat(findForbiddenKeys(v, `${path}.${k}`)),
    );
  }
  return [];
}

const isPositiveInt = (n) => Number.isInteger(n) && n > 0;

/** Resultado da conta de check, ou NaN se a conta não for válida. */
export function expectedAnswer(check) {
  const { a, b, op } = check ?? {};
  if (!isPositiveInt(a) || !isPositiveInt(b)) return NaN;
  if (op === "*") return a * b;
  if (op === "/") return a / b;
  return NaN;
}

/**
 * Valores que combinam com cada tipo de erro, para a conta a (op) b.
 * Devolve null para "other" (resposta livre, não conferimos o número).
 */
export function valuesForErrorType(errorType, a, b, op) {
  switch (errorType) {
    case "added_instead_of_multiplied":
      return op === "*" ? [a + b] : [];
    case "multiplied_instead_of_divided":
      return op === "/" ? [a * b] : [];
    case "subtracted_instead_of_divided":
      return op === "/" ? [a - b] : [];
    case "divisor_dividend_confusion":
      return op === "/" ? [b] : [];
    case "adjacent_table_fact":
      return op === "*"
        ? [(a + 1) * b, (a - 1) * b, a * (b + 1), a * (b - 1)] // um grupo ou item a mais/menos
        : [a / b + 1, a / b - 1]; // resultado um a mais/menos
    default:
      return null;
  }
}

// Confere se o número de uma alternativa errada combina com o tipo de erro declarado.
// Devolve um texto descrevendo o problema, ou null se estiver coerente.
function checkDistractorValue(errorType, value, a, b, op) {
  if (errorType === "other") return null; // "other" é a saída livre: não conferimos
  if (!Number.isFinite(value) || !Number.isFinite(a) || !Number.isFinite(b)) return null;

  const valid = valuesForErrorType(errorType, a, b, op);
  if (!valid) return null; // tipo desconhecido já é reportado em outro ponto
  if (valid.length === 0) {
    const sign = errorType === "added_instead_of_multiplied" ? "*" : "/";
    return `error_type "${errorType}" só vale para contas com "${sign}", mas esta usa "${op}"`;
  }
  if (!valid.includes(value)) {
    return `o valor ${value} não combina com "${errorType}" (esperado: ${valid.join(" ou ")})`;
  }
  return null;
}

/** Confere se a cena de blocos bate com a conta (senão a criança vê uma coisa e lê outra). */
function checkScene(scene, check, operation) {
  const errors = [];
  if (!scene || typeof scene !== "object") return ["content.scene é obrigatório"];
  const { groups, per_group: perGroup, total } = scene;
  if (!isPositiveInt(groups) || !isPositiveInt(perGroup)) {
    return ["scene.groups e scene.per_group devem ser inteiros maiores que zero"];
  }
  const blocks = groups * perGroup;
  if (total !== undefined && total !== blocks) {
    errors.push(`scene.total (${total}) deve ser groups × per_group (${blocks})`);
  }
  if (blocks > LIMITS.maxBlocks) errors.push(`a cena teria ${blocks} blocos (máximo ${LIMITS.maxBlocks})`);

  const { a, b } = check ?? {};
  if (operation === "multiplication" && blocks !== a * b) {
    errors.push(`a cena mostra ${blocks} itens, mas a conta dá ${a * b}`);
  }
  if (operation === "division") {
    if (blocks !== a) errors.push(`a cena mostra ${blocks} itens, mas a conta parte de ${a}`);
    if (groups !== b && perGroup !== b) errors.push(`na divisão, a cena precisa de ${b} grupos ou grupos de ${b}`);
  }
  return errors;
}

/**
 * Valida a questão inteira (formato dos arquivos JSON e do banco).
 * Devolve a lista de problemas; lista vazia = questão pronta para ser ativada.
 */
export function validateQuestion(q, { requireId = true } = {}) {
  const errors = [];
  const err = (msg) => errors.push(msg);

  if (!q || typeof q !== "object") return ["questão vazia"];

  if (requireId && !UUID.test(q.id ?? "")) err("id deve ser um UUID válido");
  if (!OPERATIONS.includes(q.operation)) err(`operation inválida: ${q.operation}`);
  if (!DIFFICULTIES.includes(q.difficulty)) err(`difficulty inválida: ${q.difficulty}`);
  if (!QUESTION_TYPES.includes(q.question_type)) err(`question_type não suportado ainda: ${q.question_type}`);
  if (typeof q.is_active !== "boolean") err("is_active deve ser true ou false");

  const prompt = typeof q.prompt === "string" ? q.prompt.trim() : "";
  if (!prompt) err("enunciado (prompt) vazio");
  else if (prompt.length > LIMITS.prompt) err(`enunciado acima de ${LIMITS.prompt} caracteres`);

  const explanation = typeof q.explanation === "string" ? q.explanation.trim() : "";
  if (!explanation) err("explicação (explanation) vazia");
  else if (explanation.length > LIMITS.explanation) err(`explicação acima de ${LIMITS.explanation} caracteres`);

  const content = q.content;
  const key = q.answer_key;
  if (!content || !key) {
    err("content e answer_key são obrigatórios");
    return errors;
  }

  for (const p of findForbiddenKeys(content)) err(`vazamento de gabarito em ${p} (content vai para o navegador)`);

  const options = Array.isArray(content.options) ? content.options : [];
  if (options.length < LIMITS.minOptions || options.length > LIMITS.maxOptions) {
    err(`use de ${LIMITS.minOptions} a ${LIMITS.maxOptions} alternativas`);
  }
  const ids = options.map((o) => o?.id);
  if (ids.some((id) => typeof id !== "string" || !id)) err("toda alternativa precisa de id");
  if (new Set(ids).size !== ids.length) err("ids de alternativas repetidos");
  const texts = options.map((o) => String(o?.text ?? "").trim());
  if (texts.some((t) => !t)) err("há alternativa sem texto");
  if (texts.some((t) => t.length > LIMITS.optionText)) err(`alternativa acima de ${LIMITS.optionText} caracteres`);
  if (new Set(texts).size !== texts.length) err("alternativas com texto repetido");

  if (!ids.includes(key.correct_option_id)) {
    err(`resposta correta "${key.correct_option_id}" não existe nas alternativas`);
  }

  // Confere a conta: a alternativa correta precisa bater com check.
  const { a, b, op } = key.check ?? {};
  const expected = expectedAnswer(key.check);
  const expectedOp = q.operation === "multiplication" ? "*" : q.operation === "division" ? "/" : null;
  if (!Number.isInteger(expected)) {
    err("conta inválida: use números inteiros maiores que zero e divisão exata");
  } else {
    if (expectedOp && op !== expectedOp) err(`a conta usa "${op}", mas a operação pede "${expectedOp}"`);
    const correct = options.find((o) => o?.id === key.correct_option_id);
    if (correct && Number(String(correct.text).trim()) !== expected) {
      err(`alternativa correta é "${correct.text}", mas ${a} ${op} ${b} = ${expected}`);
    }
    for (const e of checkScene(content.scene, key.check, q.operation)) err(e);
  }

  // Todo distrator precisa de erro intencional + feedback; o correto não pode ter.
  const distractors = key.distractors && typeof key.distractors === "object" ? key.distractors : {};
  for (const id of ids) {
    if (id === key.correct_option_id) {
      if (distractors[id]) err(`a alternativa correta "${id}" não pode ter feedback de erro`);
      continue;
    }
    const d = distractors[id];
    if (!d) { err(`alternativa "${id}" sem feedback de erro`); continue; }
    if (!ERROR_TYPES.includes(d.error_type)) err(`"${id}": tipo de erro inválido (${d.error_type})`);
    const message = typeof d.feedback?.message === "string" ? d.feedback.message.trim() : "";
    if (!message) err(`"${id}": mensagem de feedback vazia`);
    else if (message.length > LIMITS.feedback) err(`"${id}": mensagem acima de ${LIMITS.feedback} caracteres`);
    if (!ANIMATIONS.includes(d.feedback?.animation)) err(`"${id}": animação inválida (${d.feedback?.animation})`);
    const option = options.find((o) => o?.id === id);
    const problem = checkDistractorValue(d.error_type, Number(option?.text), a, b, op);
    if (problem) err(`"${id}": ${problem}`);
  }
  for (const id of Object.keys(distractors)) {
    if (!ids.includes(id)) err(`feedback "${id}" não corresponde a nenhuma alternativa`);
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Formulário do professor
// ---------------------------------------------------------------------------
// O professor não escreve JSON: preenche um formulário simples. Estas funções
// convertem o formulário em questão completa (e de volta), sempre do mesmo jeito
// no navegador e no servidor.
//
// Formato do formulário:
// {
//   operation, difficulty, prompt, explanation,
//   a, b,                 // a conta: a × b  ou  a ÷ b
//   correct_index,        // posição da alternativa correta (0..3)
//   options: [{ text, error_type, feedback }]  // feedback/error_type só nas erradas
// }

/** Animação padrão para cada tipo de erro (o professor não precisa escolher). */
export function animationFor(errorType, operation) {
  if (errorType === "added_instead_of_multiplied") return "merge_blocks";
  if (errorType === "adjacent_table_fact") return operation === "multiplication" ? "extra_item_each_group" : "regroup";
  if (errorType === "other") return "soft_shake";
  return "regroup";
}

/** Cena de blocos montada a partir da conta. */
export function sceneFor(operation, a, b) {
  if (operation === "division") {
    const q = a / b;
    return { theme: "default", groups: b, per_group: Number.isInteger(q) ? q : 0, total: a };
  }
  return { theme: "default", groups: a, per_group: b };
}

const toInt = (v) => {
  const n = typeof v === "number" ? v : Number(String(v ?? "").trim());
  return Number.isInteger(n) ? n : NaN;
};
const cleanText = (v) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "");

/** Converte o formulário do professor numa questão completa (formato do JSON/banco). */
export function questionFromForm(form, { id, isActive = false } = {}) {
  const operation = form?.operation;
  const a = toInt(form?.a);
  const b = toInt(form?.b);
  const rawOptions = Array.isArray(form?.options) ? form.options.slice(0, LIMITS.maxOptions) : [];
  const correctIndex = toInt(form?.correct_index);

  const options = rawOptions.map((o, i) => ({ id: OPTION_IDS[i], text: cleanText(String(o?.text ?? "")) }));
  const distractors = {};
  rawOptions.forEach((o, i) => {
    if (i === correctIndex) return;
    const errorType = ERROR_TYPES.includes(o?.error_type) ? o.error_type : "other";
    distractors[OPTION_IDS[i]] = {
      error_type: errorType,
      feedback: { message: cleanText(o?.feedback), animation: animationFor(errorType, operation) },
    };
  });

  return {
    ...(id ? { id } : {}),
    operation,
    difficulty: form?.difficulty,
    question_type: "multiple_choice",
    is_active: Boolean(isActive),
    prompt: cleanText(form?.prompt),
    explanation: cleanText(form?.explanation),
    content: {
      schema_version: 1,
      scene: sceneFor(operation, a, b),
      options,
    },
    answer_key: {
      correct_option_id: OPTION_IDS[correctIndex] ?? "",
      check: { a, b, op: operation === "division" ? "/" : "*" },
      distractors,
    },
  };
}

/** Converte uma questão completa de volta para o formulário (para editar ou duplicar). */
export function formFromQuestion(q) {
  const key = q?.answer_key ?? {};
  const options = q?.content?.options ?? [];
  return {
    operation: q?.operation ?? "multiplication",
    difficulty: q?.difficulty ?? "easy",
    prompt: q?.prompt ?? "",
    explanation: q?.explanation ?? "",
    a: key.check?.a ?? "",
    b: key.check?.b ?? "",
    correct_index: Math.max(0, options.findIndex((o) => o.id === key.correct_option_id)),
    options: options.map((o) => ({
      text: o.text,
      error_type: key.distractors?.[o.id]?.error_type ?? "other",
      feedback: key.distractors?.[o.id]?.feedback?.message ?? "",
    })),
  };
}

/**
 * Validação mínima para salvar um RASCUNHO (questão inativa).
 * A validação completa (validateQuestion) só é exigida para ativar.
 */
export function validateDraft(q) {
  const errors = [];
  if (!OPERATIONS.includes(q?.operation)) errors.push("escolha a operação");
  if (!DIFFICULTIES.includes(q?.difficulty)) errors.push("escolha a dificuldade");
  const prompt = typeof q?.prompt === "string" ? q.prompt.trim() : "";
  if (!prompt) errors.push("escreva o enunciado");
  else if (prompt.length > LIMITS.prompt) errors.push(`enunciado acima de ${LIMITS.prompt} caracteres`);
  if ((q?.explanation ?? "").length > LIMITS.explanation) errors.push(`explicação acima de ${LIMITS.explanation} caracteres`);
  const options = q?.content?.options ?? [];
  if (options.length > LIMITS.maxOptions) errors.push(`no máximo ${LIMITS.maxOptions} alternativas`);
  if (options.some((o) => String(o.text).length > LIMITS.optionText)) {
    errors.push(`alternativa acima de ${LIMITS.optionText} caracteres`);
  }
  for (const d of Object.values(q?.answer_key?.distractors ?? {})) {
    if ((d?.feedback?.message ?? "").length > LIMITS.feedback) {
      errors.push(`mensagem de feedback acima de ${LIMITS.feedback} caracteres`);
      break;
    }
  }
  return errors;
}

/**
 * Sugere alternativas erradas (com tipo de erro e mensagem) para a conta a (op) b.
 * Ajuda o professor a montar distratores coerentes; ele pode editar tudo depois.
 */
export function suggestDistractors(operation, a, b) {
  a = toInt(a);
  b = toInt(b);
  if (!isPositiveInt(a) || !isPositiveInt(b)) return [];
  const out = [];
  const add = (value, error_type, feedback) => {
    if (!Number.isInteger(value) || value < 0) return;
    if (out.some((o) => o.value === value)) return;
    out.push({ value, text: String(value), error_type, feedback });
  };

  if (operation === "multiplication") {
    const r = a * b;
    add(a + b, "added_instead_of_multiplied",
      `Opa! Você somou ${a} + ${b}. Multiplicar é juntar ${a} grupos de ${b}.`);
    add(a * (b + 1), "adjacent_table_fact",
      `Quase! Você contou um item a mais em cada grupo. São ${b} em cada um.`);
    add((a - 1) * b, "adjacent_table_fact",
      `Quase lá! Você contou um grupo a menos. São ${a} grupos de ${b}.`);
    add((a + 1) * b, "adjacent_table_fact",
      `Quase! Você contou um grupo a mais. São só ${a} grupos de ${b}.`);
    return out.filter((o) => o.value !== r).slice(0, 3);
  }

  if (b === 0 || a % b !== 0) return [];
  const q = a / b;
  add(a - b, "subtracted_instead_of_divided",
    `Parece que você subtraiu (${a} - ${b} = ${a - b}). Dividir é repartir em partes iguais.`);
  add(b, "divisor_dividend_confusion",
    `Atenção! O ${b} é o número de grupos. Falta descobrir quanto vai em cada um.`);
  add(q + 1, "adjacent_table_fact",
    `Quase lá! Confira: ${b} × ${q + 1} = ${b * (q + 1)}, e não ${a}.`);
  add(a * b, "multiplied_instead_of_divided",
    `Você multiplicou (${a} × ${b} = ${a * b}). Dividir é repartir ${a} em grupos iguais.`);
  return out.filter((o) => o.value !== q).slice(0, 3);
}

/** Conta quantas questões ATIVAS há em cada uma das 6 categorias. */
export function countByCategory(questions) {
  const counts = {};
  for (const op of OPERATIONS) for (const d of DIFFICULTIES) counts[`${op}/${d}`] = { active: 0, total: 0 };
  for (const q of questions) {
    const c = counts[`${q.operation}/${q.difficulty}`];
    if (!c) continue;
    c.total++;
    if (q.is_active) c.active++;
  }
  return counts;
}
