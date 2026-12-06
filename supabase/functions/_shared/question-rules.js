// Regras das questões do GameMath — FONTE ÚNICA.
//
// Este arquivo é JavaScript puro de propósito, para ser usado em quatro lugares:
//   1. scripts/validate-questions.mjs e scripts/build-seed.mjs (Node);
//   2. as funções teacher-questions, check-answer e submit-attempt (Deno, no Supabase);
//   3. o formulário do professor no navegador (validação imediata);
//   4. o Supabase falso de desenvolvimento (src/lib/supabase.mock.ts).
// Assim, uma questão aceita no painel do professor é aceita pelos scripts e
// corrigida do mesmo jeito no jogo. Nada aqui é segredo: são só regras, nunca gabaritos.
//
// ---------------------------------------------------------------------------
// MODELO DA QUESTÃO (versão 2)
// ---------------------------------------------------------------------------
// Uma questão combina três escolhas:
//
// 1. Como a pergunta aparece (content.presentation):
//    - "story"        situação-problema em texto (padrão);
//    - "equation"     conta escrita, com um número faltando: "7 × ? = 56";
//    - "illustration" figuras em grupos (maçãs, estrelas...) e uma pergunta curta.
//
// 2. Como o aluno responde (question_type):
//    - "multiple_choice" escolhe uma de 3 ou 4 alternativas;
//    - "numeric_input"   digita o número;
//    - "true_false"      diz se a conta mostrada está certa (Verdadeiro/Falso).
//
// 3. A conta (answer_key.check, secreta): { a, b, op, unknown }
//    - multiplicação: a × b (a grupos com b em cada);
//    - divisão: a ÷ b (a itens repartidos por b);
//    - unknown diz qual número o aluno precisa descobrir: "result" (padrão),
//      "a" ou "b". Só contas escritas podem esconder "a" ou "b".
//
// O que vai para o navegador (content) nunca tem o gabarito:
//   { schema_version, presentation?, equation?, scene?, options? }
//   equation: { a, b, result, op } com null no número que falta
//             (no verdadeiro ou falso, result é o valor MOSTRADO, que pode estar errado).
//   scene: { theme, groups, per_group, total?, item? } — desenho de apoio (opcional).
//
// O que fica só no servidor (answer_key):
//   multiple_choice / true_false: correct_option_id + distractors[id da alternativa]
//   numeric_input: distractors["valor errado comum"] + fallback_feedback

export const OPERATIONS = ["multiplication", "division"];
export const DIFFICULTIES = ["easy", "medium", "hard"];
export const QUESTION_TYPES = ["multiple_choice", "numeric_input", "true_false"];
export const PRESENTATIONS = ["story", "equation", "illustration"];
export const UNKNOWNS = ["result", "a", "b"];

/** Tipos de resposta em que o aluno escolhe uma alternativa (e envia o id dela). */
export const OPTION_TYPES = ["multiple_choice", "true_false"];

export const ERROR_TYPES = [
  "added_instead_of_multiplied",
  "adjacent_table_fact",
  "multiplied_instead_of_divided",
  "subtracted_instead_of_divided",
  "divisor_dividend_confusion",
  "other",
];

export const ANIMATIONS = ["merge_blocks", "extra_item_each_group", "regroup", "soft_shake", "none"];

/** Figuras disponíveis para as ilustrações (sem envio de imagens: funciona em qualquer Chromebook). */
export const ILLUSTRATIONS = {
  maca: { emoji: "🍎", label: "Maçãs" },
  estrela: { emoji: "⭐", label: "Estrelas" },
  bola: { emoji: "⚽", label: "Bolas" },
  flor: { emoji: "🌸", label: "Flores" },
  carro: { emoji: "🚗", label: "Carrinhos" },
  biscoito: { emoji: "🍪", label: "Biscoitos" },
  lapis: { emoji: "✏️", label: "Lápis" },
  peixe: { emoji: "🐟", label: "Peixes" },
  bala: { emoji: "🍬", label: "Balas" },
  livro: { emoji: "📘", label: "Livros" },
  moeda: { emoji: "🪙", label: "Moedas" },
  ovo: { emoji: "🥚", label: "Ovos" },
};

/** Alternativas fixas do verdadeiro ou falso. */
export const TRUE_FALSE_OPTIONS = [
  { id: "true", text: "Verdadeiro" },
  { id: "false", text: "Falso" },
];

/** Nomes amigáveis, usados no painel do professor. */
export const OPERATION_LABELS = { multiplication: "Multiplicação", division: "Divisão" };
export const DIFFICULTY_LABELS = { easy: "Fácil", medium: "Médio", hard: "Difícil" };
export const QUESTION_TYPE_LABELS = {
  multiple_choice: "Escolher alternativa",
  numeric_input: "Digitar a resposta",
  true_false: "Verdadeiro ou falso",
};
export const PRESENTATION_LABELS = {
  story: "Situação-problema",
  equation: "Conta escrita",
  illustration: "Ilustração",
};
export const UNKNOWN_LABELS = {
  result: "O resultado",
  a: "O primeiro número",
  b: "O segundo número",
};
export const ERROR_TYPE_LABELS = {
  added_instead_of_multiplied: "Somou em vez de multiplicar",
  adjacent_table_fact: "Errou por um (tabuada vizinha)",
  multiplied_instead_of_divided: "Multiplicou em vez de dividir",
  subtracted_instead_of_divided: "Subtraiu em vez de dividir",
  divisor_dividend_confusion: "Confundiu o divisor com o resultado",
  other: "Outro erro",
};

/** Quais tipos de erro fazem sentido em cada operação (quando o aluno procura o resultado). */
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

/** Tipos de erro possíveis para uma conta, considerando qual número falta. */
export function errorTypesFor(operation, unknown = "result") {
  if (unknown !== "result") return ["adjacent_table_fact", "other"];
  return ERROR_TYPES_BY_OPERATION[operation] ?? ["other"];
}

/** Partidas têm 5 perguntas: cada categoria precisa de pelo menos 5 ativas. */
export const MIN_ACTIVE_PER_CATEGORY = 5;

export const LIMITS = {
  prompt: 300,
  explanation: 300,
  feedback: 120,
  optionText: 20,
  minOptions: 3,
  maxOptions: 4,
  maxCommonErrors: 4,
  maxBlocks: 100, // a cena desenha um item por bloco
  maxNumber: 1000,
  answerDigits: 6,
};

// Chaves que nunca podem aparecer em content (content vai para o navegador).
const FORBIDDEN_PUBLIC_KEYS = [
  "answer_key", "correct_option_id", "feedback", "error_type", "explanation", "is_correct", "check",
  "distractors", "fallback_feedback", "unknown", "answer", "expected",
];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const OPTION_IDS = ["a", "b", "c", "d"];
const OP_SYMBOL = { multiplication: "×", division: "÷" };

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
const isNonNegativeInt = (n) => Number.isInteger(n) && n >= 0;

/** Resultado da conta completa (a × b ou a ÷ b), ou NaN se a conta não for válida. */
export function factResult(check) {
  const { a, b, op } = check ?? {};
  if (!isPositiveInt(a) || !isPositiveInt(b)) return NaN;
  if (op === "*") return a * b;
  if (op === "/") return a / b;
  return NaN;
}

/** O número que o aluno precisa responder (depende de qual número falta). */
export function expectedAnswer(check) {
  const fact = factResult(check);
  if (!Number.isInteger(fact)) return NaN;
  const unknown = check?.unknown ?? "result";
  if (unknown === "a") return check.a;
  if (unknown === "b") return check.b;
  if (unknown === "result") return fact;
  return NaN;
}

/**
 * Valores que combinam com cada tipo de erro, para a conta.
 * Devolve null para "other" (resposta livre, não conferimos o número).
 */
export function valuesForErrorType(errorType, a, b, op, unknown = "result") {
  if (errorType === "other") return null;
  if (unknown !== "result") {
    // Número que falta: só "errou por um" é conferido.
    if (errorType !== "adjacent_table_fact") return [];
    const expected = expectedAnswer({ a, b, op, unknown });
    return [expected + 1, expected - 1];
  }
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

// Confere se o número de uma resposta errada combina com o tipo de erro declarado.
// Devolve um texto descrevendo o problema, ou null se estiver coerente.
function checkDistractorValue(errorType, value, check) {
  if (errorType === "other") return null; // "other" é a saída livre: não conferimos
  const { a, b, op } = check ?? {};
  const unknown = check?.unknown ?? "result";
  if (!Number.isFinite(value) || !Number.isFinite(a) || !Number.isFinite(b)) return null;

  const valid = valuesForErrorType(errorType, a, b, op, unknown);
  if (!valid) return null; // tipo desconhecido já é reportado em outro ponto
  if (valid.length === 0) {
    if (unknown !== "result") {
      return `quando falta um número da conta, use "adjacent_table_fact" ou "other" (não "${errorType}")`;
    }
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
  const { groups, per_group: perGroup, total, item } = scene;
  if (!isPositiveInt(groups) || !isPositiveInt(perGroup)) {
    return ["scene.groups e scene.per_group devem ser inteiros maiores que zero"];
  }
  if (item !== undefined && !(item in ILLUSTRATIONS)) errors.push(`figura da ilustração inválida (${item})`);
  const blocks = groups * perGroup;
  if (total !== undefined && total !== blocks) {
    errors.push(`scene.total (${total}) deve ser groups × per_group (${blocks})`);
  }
  if (blocks > LIMITS.maxBlocks) errors.push(`o desenho teria ${blocks} figuras (máximo ${LIMITS.maxBlocks})`);

  const { a, b } = check ?? {};
  if (operation === "multiplication" && blocks !== a * b) {
    errors.push(`o desenho mostra ${blocks} itens, mas a conta dá ${a * b}`);
  }
  if (operation === "division") {
    if (blocks !== a) errors.push(`o desenho mostra ${blocks} itens, mas a conta parte de ${a}`);
    if (groups !== b && perGroup !== b) errors.push(`na divisão, o desenho precisa de ${b} grupos ou grupos de ${b}`);
  }
  return errors;
}

/** Confere a conta escrita mostrada ao aluno (content.equation). */
function checkEquation(equation, check, operation, type) {
  if (!equation || typeof equation !== "object") return ["falta a conta escrita (content.equation)"];
  const errors = [];
  const unknown = check?.unknown ?? "result";
  const fact = factResult(check);
  if (equation.op !== OP_SYMBOL[operation]) errors.push(`a conta escrita deve usar "${OP_SYMBOL[operation]}"`);

  if (type === "true_false") {
    if (equation.a !== check.a || equation.b !== check.b) errors.push("a conta escrita não bate com a conta da questão");
    if (!isNonNegativeInt(equation.result)) errors.push("informe o resultado mostrado na conta (número inteiro)");
    else if (equation.result > LIMITS.maxNumber) errors.push(`resultado mostrado acima de ${LIMITS.maxNumber}`);
    return errors;
  }

  const expectedShown = {
    a: unknown === "a" ? null : check.a,
    b: unknown === "b" ? null : check.b,
    result: unknown === "result" ? null : fact,
  };
  for (const k of ["a", "b", "result"]) {
    if ((equation[k] ?? null) !== expectedShown[k]) {
      errors.push("a conta escrita não bate com a conta da questão (confira o número que falta)");
      break;
    }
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
  if (!QUESTION_TYPES.includes(q.question_type)) err(`tipo de resposta não suportado: ${q.question_type}`);
  if (typeof q.is_active !== "boolean") err("is_active deve ser true ou false");

  const prompt = typeof q.prompt === "string" ? q.prompt.trim() : "";
  if (!prompt) err("enunciado vazio");
  else if (prompt.length > LIMITS.prompt) err(`enunciado acima de ${LIMITS.prompt} caracteres`);

  const explanation = typeof q.explanation === "string" ? q.explanation.trim() : "";
  if (!explanation) err("explicação vazia");
  else if (explanation.length > LIMITS.explanation) err(`explicação acima de ${LIMITS.explanation} caracteres`);

  const content = q.content;
  const key = q.answer_key;
  if (!content || typeof content !== "object" || !key || typeof key !== "object") {
    err("content e answer_key são obrigatórios");
    return errors;
  }

  for (const p of findForbiddenKeys(content)) err(`vazamento de gabarito em ${p} (content vai para o navegador)`);

  if (![1, 2].includes(content.schema_version)) err("content.schema_version deve ser 1 ou 2");
  const presentation = content.presentation ?? "story";
  if (!PRESENTATIONS.includes(presentation)) err(`formato do enunciado inválido: ${presentation}`);

  // ---------- A conta ----------
  const check = key.check ?? {};
  const unknown = check.unknown ?? "result";
  const fact = factResult(check);
  const expected = expectedAnswer(check);
  const expectedOp = q.operation === "multiplication" ? "*" : q.operation === "division" ? "/" : null;
  const contaOk = Number.isInteger(fact);

  if (!contaOk) {
    err("conta inválida: use números inteiros maiores que zero e divisão exata");
  } else {
    if (expectedOp && check.op !== expectedOp) err(`a conta usa "${check.op}", mas a operação pede "${expectedOp}"`);
    if (Math.max(check.a, check.b, fact) > LIMITS.maxNumber) err(`use números até ${LIMITS.maxNumber}`);
  }
  if (!UNKNOWNS.includes(unknown)) err(`número que falta inválido: ${unknown}`);
  if (unknown !== "result") {
    if (presentation !== "equation") err("só a conta escrita pode esconder o primeiro ou o segundo número");
    if (q.question_type === "true_false") err("no verdadeiro ou falso, a conta mostra todos os números");
  }

  // ---------- Conta escrita ----------
  const showsEquation = presentation === "equation" || q.question_type === "true_false";
  if (showsEquation) {
    if (contaOk) for (const e of checkEquation(content.equation, check, q.operation, q.question_type)) err(e);
  } else if (content.equation !== undefined) {
    err("content.equation só é usado na conta escrita e no verdadeiro ou falso");
  }

  // ---------- Desenho de apoio ----------
  if (content.scene !== undefined && content.scene !== null) {
    if (contaOk) for (const e of checkScene(content.scene, check, q.operation)) err(e);
    // "? ÷ 6 = 7": o monte de blocos mostraria a resposta (42).
    if (q.operation === "division" && unknown === "a") err("nesta conta o desenho mostraria a resposta: tire o desenho");
  } else if (presentation === "illustration") {
    err("a ilustração precisa do desenho com figuras");
  }
  if (presentation === "illustration" && content.scene && !content.scene.item) {
    err("escolha a figura da ilustração");
  }

  // ---------- Respostas ----------
  const distractors = key.distractors && typeof key.distractors === "object" ? key.distractors : {};
  const checkFeedback = (label, d) => {
    if (!ERROR_TYPES.includes(d?.error_type)) err(`${label}: tipo de erro inválido (${d?.error_type})`);
    const message = typeof d?.feedback?.message === "string" ? d.feedback.message.trim() : "";
    if (!message) err(`${label}: mensagem de feedback vazia`);
    else if (message.length > LIMITS.feedback) err(`${label}: mensagem acima de ${LIMITS.feedback} caracteres`);
    if (!ANIMATIONS.includes(d?.feedback?.animation)) err(`${label}: animação inválida (${d?.feedback?.animation})`);
  };

  if (q.question_type === "numeric_input") {
    if (Array.isArray(content.options) && content.options.length) err("digitar a resposta não usa alternativas");
    const entries = Object.entries(distractors);
    if (entries.length > LIMITS.maxCommonErrors) err(`no máximo ${LIMITS.maxCommonErrors} erros comuns`);
    for (const [value, d] of entries) {
      const label = `erro comum "${value}"`;
      if (!/^\d+$/.test(value)) { err(`${label}: use só números inteiros`); continue; }
      if (contaOk && Number(value) === expected) err(`${label}: é a resposta certa`);
      checkFeedback(label, d);
      if (contaOk && ERROR_TYPES.includes(d?.error_type)) {
        const problem = checkDistractorValue(d.error_type, Number(value), check);
        if (problem) err(`${label}: ${problem}`);
      }
    }
    const fb = key.fallback_feedback;
    const fbMessage = typeof fb?.message === "string" ? fb.message.trim() : "";
    if (!fbMessage) err("escreva a mensagem para as outras respostas erradas");
    else if (fbMessage.length > LIMITS.feedback) err(`mensagem para outras respostas acima de ${LIMITS.feedback} caracteres`);
    if (!ANIMATIONS.includes(fb?.animation)) err(`animação inválida na mensagem geral (${fb?.animation})`);
    return errors;
  }

  const options = Array.isArray(content.options) ? content.options : [];
  const ids = options.map((o) => o?.id);

  if (q.question_type === "true_false") {
    const same = options.length === 2 && TRUE_FALSE_OPTIONS.every((t, i) => options[i]?.id === t.id && options[i]?.text === t.text);
    if (!same) err("o verdadeiro ou falso usa as alternativas Verdadeiro e Falso");
    if (contaOk && isNonNegativeInt(content.equation?.result)) {
      const correctId = content.equation.result === fact ? "true" : "false";
      if (key.correct_option_id !== correctId) {
        err(`a conta mostrada ${content.equation.result === fact ? "está certa" : "está errada"}: a resposta certa é "${correctId === "true" ? "Verdadeiro" : "Falso"}"`);
      }
    }
    const wrongId = key.correct_option_id === "true" ? "false" : "true";
    if (!distractors[wrongId]) err("escreva a mensagem para quem errar");
    else checkFeedback("mensagem para quem errar", distractors[wrongId]);
    for (const id of Object.keys(distractors)) if (id !== wrongId) err(`feedback "${id}" não corresponde à resposta errada`);
    return errors;
  }

  // multiple_choice
  if (options.length < LIMITS.minOptions || options.length > LIMITS.maxOptions) {
    err(`use de ${LIMITS.minOptions} a ${LIMITS.maxOptions} alternativas`);
  }
  if (ids.some((id) => typeof id !== "string" || !id)) err("toda alternativa precisa de id");
  if (new Set(ids).size !== ids.length) err("ids de alternativas repetidos");
  const texts = options.map((o) => String(o?.text ?? "").trim());
  if (texts.some((t) => !t)) err("há alternativa sem texto");
  if (texts.some((t) => t.length > LIMITS.optionText)) err(`alternativa acima de ${LIMITS.optionText} caracteres`);
  if (new Set(texts).size !== texts.length) err("alternativas com texto repetido");

  if (!ids.includes(key.correct_option_id)) {
    err(`resposta correta "${key.correct_option_id}" não existe nas alternativas`);
  }

  if (contaOk) {
    const correct = options.find((o) => o?.id === key.correct_option_id);
    if (correct && Number(String(correct.text).trim()) !== expected) {
      err(`a alternativa correta é "${correct.text}", mas a resposta da conta é ${expected}`);
    }
  }

  // Toda alternativa errada precisa de erro intencional + feedback; a correta não pode ter.
  for (const id of ids) {
    if (id === key.correct_option_id) {
      if (distractors[id]) err(`a alternativa correta "${id}" não pode ter feedback de erro`);
      continue;
    }
    const d = distractors[id];
    if (!d) { err(`alternativa "${id}" sem feedback de erro`); continue; }
    checkFeedback(`"${id}"`, d);
    const option = options.find((o) => o?.id === id);
    if (contaOk && ERROR_TYPES.includes(d.error_type)) {
      const problem = checkDistractorValue(d.error_type, Number(option?.text), check);
      if (problem) err(`"${id}": ${problem}`);
    }
  }
  for (const id of Object.keys(distractors)) {
    if (!ids.includes(id)) err(`feedback "${id}" não corresponde a nenhuma alternativa`);
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Correção de uma resposta (usada por check-answer, submit-attempt e pelo mock)
// ---------------------------------------------------------------------------

/**
 * Corrige a resposta do aluno.
 * - question: { question_type, content } (o que o banco guarda em questions)
 * - answerKey: question_answers.answer_key
 * - answer: id da alternativa (múltipla escolha, verdadeiro ou falso)
 *           ou o número digitado, como texto (digitar a resposta)
 * Devolve { ok: true, correct, answer, feedback? } ou { ok: false, reason }, em que
 * reason é "invalid_answer" (o aluno mandou algo inválido) ou "invalid_key" (gabarito com defeito).
 *
 * @typedef {{ message: string, animation: string }} GradeFeedback
 * @typedef {{ ok: true, correct: boolean, answer: string, feedback?: GradeFeedback }
 *   | { ok: false, reason: "invalid_answer" | "invalid_key" }} GradeResult
 * @param {{ question_type?: string, content?: any } | null | undefined} question
 * @param {any} answerKey
 * @param {unknown} answer
 * @returns {GradeResult}
 */
export function gradeAnswer(question, answerKey, answer) {
  const type = question?.question_type;
  const key = answerKey && typeof answerKey === "object" ? answerKey : {};
  const distractors = key.distractors && typeof key.distractors === "object" ? key.distractors : {};

  if (OPTION_TYPES.includes(type)) {
    const options = Array.isArray(question?.content?.options) ? question.content.options : [];
    if (typeof answer !== "string" || !options.some((o) => o && o.id === answer)) {
      return { ok: false, reason: "invalid_answer" };
    }
    if (typeof key.correct_option_id !== "string") return { ok: false, reason: "invalid_key" };
    const correct = answer === key.correct_option_id;
    const feedback = correct ? undefined : distractors[answer]?.feedback;
    return { ok: true, correct, answer, ...(feedback ? { feedback } : {}) };
  }

  if (type === "numeric_input") {
    const text = typeof answer === "number" ? String(answer) : typeof answer === "string" ? answer.trim() : "";
    if (!new RegExp(`^\\d{1,${LIMITS.answerDigits}}$`).test(text)) return { ok: false, reason: "invalid_answer" };
    const expected = expectedAnswer(key.check);
    if (!Number.isInteger(expected)) return { ok: false, reason: "invalid_key" };
    const value = Number(text);
    const normalized = String(value);
    const correct = value === expected;
    const feedback = correct ? undefined : distractors[normalized]?.feedback ?? key.fallback_feedback;
    return { ok: true, correct, answer: normalized, ...(feedback ? { feedback } : {}) };
  }

  return { ok: false, reason: "invalid_answer" };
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
//   question_type,          // multiple_choice | numeric_input | true_false
//   presentation,           // story | equation | illustration
//   unknown,                // result | a | b  (só na conta escrita)
//   a, b,                   // a conta: a × b  ou  a ÷ b
//   show_scene, scene_item, // desenho de apoio e figura (ilustração)
//   correct_index, options: [{ text, error_type, feedback }],   // escolher alternativa
//   common_errors: [{ text, error_type, feedback }], fallback_feedback, // digitar a resposta
//   tf_shown_value, tf_feedback,                                  // verdadeiro ou falso
// }

/** Animação padrão para cada tipo de erro (o professor não precisa escolher). */
export function animationFor(errorType, operation) {
  if (errorType === "added_instead_of_multiplied") return "merge_blocks";
  if (errorType === "adjacent_table_fact") return operation === "multiplication" ? "extra_item_each_group" : "regroup";
  if (errorType === "other") return "soft_shake";
  return "regroup";
}

/** Cena de blocos montada a partir da conta. */
export function sceneFor(operation, a, b, item) {
  const scene =
    operation === "division"
      ? (() => {
          const q = a / b;
          return { theme: "default", groups: b, per_group: Number.isInteger(q) ? q : 0, total: a };
        })()
      : { theme: "default", groups: a, per_group: b };
  if (item) scene.item = item;
  return scene;
}

/** Conta escrita mostrada ao aluno, com null no número que falta. */
export function equationFor(operation, a, b, unknown = "result", shownResult) {
  const fact = operation === "division" ? a / b : a * b;
  return {
    a: unknown === "a" ? null : a,
    b: unknown === "b" ? null : b,
    result: shownResult !== undefined ? shownResult : unknown === "result" ? null : fact,
    op: OP_SYMBOL[operation] ?? "×",
  };
}

const toInt = (v) => {
  const n = typeof v === "number" ? v : Number(String(v ?? "").trim());
  return Number.isInteger(n) ? n : NaN;
};
const toIntOrZero = (v) => {
  const n = toInt(v);
  return Number.isNaN(n) ? 0 : n;
};
const cleanText = (v) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "");
const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

/** Converte o formulário do professor numa questão completa (formato do JSON/banco). */
export function questionFromForm(form, { id, isActive = false } = {}) {
  const operation = form?.operation;
  const type = pick(form?.question_type, QUESTION_TYPES, "multiple_choice");
  const presentation = pick(form?.presentation, PRESENTATIONS, "story");
  const unknown = presentation === "equation" && type !== "true_false" ? pick(form?.unknown, UNKNOWNS, "result") : "result";
  const a = toIntOrZero(form?.a);
  const b = toIntOrZero(form?.b);

  const content = { schema_version: 2, presentation };
  const answer_key = {
    check: { a, b, op: operation === "division" ? "/" : "*", ...(unknown !== "result" ? { unknown } : {}) },
  };

  if (presentation === "equation" || type === "true_false") {
    const shown = type === "true_false" ? toIntOrZero(form?.tf_shown_value) : undefined;
    content.equation = equationFor(operation, a, b, unknown, shown);
  }

  const item = pick(form?.scene_item, Object.keys(ILLUSTRATIONS), undefined);
  const wantsScene = presentation === "illustration" || Boolean(form?.show_scene);
  const sceneHidesAnswer = operation === "division" && unknown === "a";
  if (wantsScene && !sceneHidesAnswer) {
    // Figuras só na ilustração; nos outros formatos o desenho de apoio usa blocos.
    content.scene = sceneFor(operation, a, b, presentation === "illustration" ? item ?? "maca" : undefined);
  }

  if (type === "multiple_choice") {
    const rawOptions = Array.isArray(form?.options) ? form.options.slice(0, LIMITS.maxOptions) : [];
    const correctIndex = toInt(form?.correct_index);
    content.options = rawOptions.map((o, i) => ({ id: OPTION_IDS[i], text: cleanText(String(o?.text ?? "")) }));
    const distractors = {};
    rawOptions.forEach((o, i) => {
      if (i === correctIndex) return;
      const errorType = ERROR_TYPES.includes(o?.error_type) ? o.error_type : "other";
      distractors[OPTION_IDS[i]] = {
        error_type: errorType,
        feedback: { message: cleanText(o?.feedback), animation: animationFor(errorType, operation) },
      };
    });
    answer_key.correct_option_id = OPTION_IDS[correctIndex] ?? "";
    answer_key.distractors = distractors;
  } else if (type === "true_false") {
    content.options = TRUE_FALSE_OPTIONS.map((o) => ({ ...o }));
    const fact = operation === "division" ? a / b : a * b;
    const correctId = content.equation.result === fact ? "true" : "false";
    const wrongId = correctId === "true" ? "false" : "true";
    answer_key.correct_option_id = correctId;
    answer_key.distractors = {
      [wrongId]: { error_type: "other", feedback: { message: cleanText(form?.tf_feedback), animation: "soft_shake" } },
    };
  } else {
    const distractors = {};
    const rows = Array.isArray(form?.common_errors) ? form.common_errors.slice(0, LIMITS.maxCommonErrors) : [];
    for (const row of rows) {
      const text = cleanText(String(row?.text ?? ""));
      if (!text) continue;
      const value = /^\d+$/.test(text) ? String(Number(text)) : text;
      const errorType = ERROR_TYPES.includes(row?.error_type) ? row.error_type : "other";
      distractors[value] = {
        error_type: errorType,
        feedback: { message: cleanText(row?.feedback), animation: animationFor(errorType, operation) },
      };
    }
    answer_key.distractors = distractors;
    answer_key.fallback_feedback = { message: cleanText(form?.fallback_feedback), animation: "soft_shake" };
  }

  return {
    ...(id ? { id } : {}),
    operation,
    difficulty: form?.difficulty,
    question_type: type,
    is_active: Boolean(isActive),
    prompt: cleanText(form?.prompt),
    explanation: cleanText(form?.explanation),
    content,
    answer_key,
  };
}

/** Converte uma questão completa de volta para o formulário (para editar ou duplicar). */
export function formFromQuestion(q) {
  const key = q?.answer_key ?? {};
  const content = q?.content ?? {};
  const type = pick(q?.question_type, QUESTION_TYPES, "multiple_choice");
  const options = type === "multiple_choice" && Array.isArray(content.options) ? content.options : [];
  const distractors = key.distractors ?? {};
  const wrongTf = key.correct_option_id === "true" ? "false" : "true";
  return {
    operation: q?.operation ?? "multiplication",
    difficulty: q?.difficulty ?? "easy",
    prompt: q?.prompt ?? "",
    explanation: q?.explanation ?? "",
    question_type: type,
    presentation: pick(content.presentation, PRESENTATIONS, "story"),
    unknown: pick(key.check?.unknown, UNKNOWNS, "result"),
    a: key.check?.a ?? "",
    b: key.check?.b ?? "",
    show_scene: Boolean(content.scene),
    scene_item: content.scene?.item ?? "",
    correct_index: Math.max(0, options.findIndex((o) => o.id === key.correct_option_id)),
    options: options.map((o) => ({
      text: o.text,
      error_type: distractors[o.id]?.error_type ?? "other",
      feedback: distractors[o.id]?.feedback?.message ?? "",
    })),
    common_errors:
      type === "numeric_input"
        ? Object.entries(distractors).map(([text, d]) => ({
            text,
            error_type: d?.error_type ?? "other",
            feedback: d?.feedback?.message ?? "",
          }))
        : [],
    fallback_feedback: key.fallback_feedback?.message ?? "",
    tf_shown_value: type === "true_false" ? content.equation?.result ?? "" : "",
    tf_feedback: type === "true_false" ? distractors[wrongTf]?.feedback?.message ?? "" : "",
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
  if (!QUESTION_TYPES.includes(q?.question_type)) errors.push("escolha como o aluno responde");
  const prompt = typeof q?.prompt === "string" ? q.prompt.trim() : "";
  if (!prompt) errors.push("escreva o enunciado");
  else if (prompt.length > LIMITS.prompt) errors.push(`enunciado acima de ${LIMITS.prompt} caracteres`);
  if ((q?.explanation ?? "").length > LIMITS.explanation) errors.push(`explicação acima de ${LIMITS.explanation} caracteres`);
  const check = q?.answer_key?.check ?? {};
  for (const n of [check.a, check.b]) {
    if (Number.isInteger(n) && (n < 0 || n > LIMITS.maxNumber)) {
      errors.push(`use números de 0 a ${LIMITS.maxNumber} na conta`);
      break;
    }
  }
  const options = q?.content?.options ?? [];
  if (options.length > LIMITS.maxOptions) errors.push(`no máximo ${LIMITS.maxOptions} alternativas`);
  if (options.some((o) => String(o.text).length > LIMITS.optionText)) {
    errors.push(`alternativa acima de ${LIMITS.optionText} caracteres`);
  }
  const feedbacks = [
    ...Object.values(q?.answer_key?.distractors ?? {}).map((d) => d?.feedback?.message ?? ""),
    q?.answer_key?.fallback_feedback?.message ?? "",
  ];
  if (feedbacks.some((m) => m.length > LIMITS.feedback)) {
    errors.push(`mensagem de feedback acima de ${LIMITS.feedback} caracteres`);
  }
  return errors;
}

/**
 * Sugere respostas erradas (com tipo de erro e mensagem) para a conta.
 * Ajuda o professor a montar distratores coerentes; ele pode editar tudo depois.
 */
export function suggestDistractors(operation, a, b, unknown = "result") {
  a = toInt(a);
  b = toInt(b);
  if (!isPositiveInt(a) || !isPositiveInt(b)) return [];
  const out = [];
  const add = (value, error_type, feedback) => {
    if (!Number.isInteger(value) || value < 0) return;
    if (out.some((o) => o.value === value)) return;
    out.push({ value, text: String(value), error_type, feedback });
  };

  const op = operation === "division" ? "/" : "*";
  const fact = factResult({ a, b, op });
  if (!Number.isInteger(fact)) return [];
  const sym = OP_SYMBOL[operation];

  if (unknown !== "result") {
    const expected = unknown === "a" ? a : b;
    const known = unknown === "a" ? b : a;
    const blank = unknown === "a" ? `? ${sym} ${b} = ${fact}` : `${a} ${sym} ? = ${fact}`;
    // Mensagem que convida a testar o número errado na conta.
    const testar = (c) => {
      if (operation === "multiplication") {
        return unknown === "a"
          ? `Quase! Confira: ${c} × ${b} = ${c * b}, e não ${fact}.`
          : `Quase! Confira: ${a} × ${c} = ${a * c}, e não ${fact}.`;
      }
      return unknown === "b"
        ? `Quase! Confira: ${c} × ${fact} = ${c * fact}, e não ${a}.`
        : `Quase! ${c} ÷ ${b} não dá ${fact} certinho. Pense em ${b} × ${fact}.`;
    };
    add(expected + 1, "adjacent_table_fact", testar(expected + 1));
    add(expected - 1, "adjacent_table_fact", testar(expected - 1));
    add(fact, "other", `Atenção! O ${fact} já aparece na conta. Qual número completa ${blank}?`);
    add(known, "other", `O ${known} já está na conta. Qual número completa ${blank}?`);
    return out.filter((o) => o.value !== expected && o.value > 0).slice(0, 3);
  }

  if (operation === "multiplication") {
    add(a + b, "added_instead_of_multiplied",
      `Opa! Você somou ${a} + ${b}. Multiplicar é juntar ${a} grupos de ${b}.`);
    add(a * (b + 1), "adjacent_table_fact",
      `Quase! Você contou um item a mais em cada grupo. São ${b} em cada um.`);
    add((a - 1) * b, "adjacent_table_fact",
      `Quase lá! Você contou um grupo a menos. São ${a} grupos de ${b}.`);
    add((a + 1) * b, "adjacent_table_fact",
      `Quase! Você contou um grupo a mais. São só ${a} grupos de ${b}.`);
    return out.filter((o) => o.value !== fact).slice(0, 3);
  }

  add(a - b, "subtracted_instead_of_divided",
    `Parece que você subtraiu (${a} - ${b} = ${a - b}). Dividir é repartir em partes iguais.`);
  add(b, "divisor_dividend_confusion",
    `Atenção! O ${b} é o número de grupos. Falta descobrir quanto vai em cada um.`);
  add(fact + 1, "adjacent_table_fact",
    `Quase lá! Confira: ${b} × ${fact + 1} = ${b * (fact + 1)}, e não ${a}.`);
  add(a * b, "multiplied_instead_of_divided",
    `Você multiplicou (${a} × ${b} = ${a * b}). Dividir é repartir ${a} em grupos iguais.`);
  return out.filter((o) => o.value !== fact).slice(0, 3);
}

/** Sugere um valor ERRADO plausível para o verdadeiro ou falso (resultado um a mais ou um grupo a mais). */
export function suggestWrongResult(operation, a, b) {
  a = toInt(a);
  b = toInt(b);
  if (!isPositiveInt(a) || !isPositiveInt(b)) return NaN;
  if (operation === "division") return Number.isInteger(a / b) ? a / b + 1 : NaN;
  return a * (b + 1);
}

/** Explicação padrão: mostra a conta completa. */
export function suggestExplanation(operation, a, b) {
  a = toInt(a);
  b = toInt(b);
  if (!isPositiveInt(a) || !isPositiveInt(b)) return "";
  if (operation === "division") return Number.isInteger(a / b) ? `${a} ÷ ${b} = ${a / b}, porque ${b} × ${a / b} = ${a}.` : "";
  return `${a} × ${b} = ${a * b}.`;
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
