// Testes das regras das questões (supabase/functions/_shared/question-rules.js).
// Uso: npm run questions:test
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  formFromQuestion,
  gradeAnswer,
  questionFromForm,
  suggestDistractors,
  suggestWrongResult,
  validateDraft,
  validateQuestion,
} from "../supabase/functions/_shared/question-rules.js";

const ID = "00000000-0000-4000-8000-000000000999";
const valida = (form) => {
  const q = questionFromForm(form, { id: ID, isActive: true });
  return { q, problemas: validateQuestion(q) };
};

// Monta alternativas a partir das sugestões, com a correta na posição indicada.
function alternativas(operation, a, b, correta, posicao = 0, unknown) {
  const erradas = suggestDistractors(operation, a, b, unknown).map((s) => ({
    text: s.text,
    error_type: s.error_type,
    feedback: s.feedback,
  }));
  const options = [...erradas];
  options.splice(posicao, 0, { text: String(correta), error_type: "other", feedback: "" });
  return { options, correct_index: posicao };
}

const base = {
  operation: "multiplication",
  difficulty: "easy",
  prompt: "Cada caixa tem 6 lápis. Quantos lápis há em 4 caixas?",
  explanation: "4 × 6 = 24.",
  a: 4,
  b: 6,
};

test("múltipla escolha em texto (formato antigo continua igual)", () => {
  const { q, problemas } = valida({ ...base, show_scene: true, ...alternativas("multiplication", 4, 6, 24, 2) });
  assert.deepEqual(problemas, []);
  assert.equal(q.content.presentation, "story");
  assert.equal(q.content.equation, undefined);
  assert.deepEqual(q.content.scene, { theme: "default", groups: 4, per_group: 6 });

  const certo = gradeAnswer(q, q.answer_key, "c");
  assert.equal(certo.ok, true);
  assert.equal(certo.correct, true);
  const errado = gradeAnswer(q, q.answer_key, "a");
  assert.equal(errado.correct, false);
  assert.ok(errado.feedback.message);
  assert.equal(gradeAnswer(q, q.answer_key, "z").ok, false);
});

test("conta escrita com o resultado faltando e resposta digitada", () => {
  const { q, problemas } = valida({
    ...base,
    question_type: "numeric_input",
    presentation: "equation",
    unknown: "result",
    prompt: "Quanto é?",
    common_errors: [{ text: "10", error_type: "added_instead_of_multiplied", feedback: "Você somou 4 + 6." }],
    fallback_feedback: "Quase! Conte 4 grupos de 6.",
  });
  assert.deepEqual(problemas, []);
  assert.deepEqual(q.content.equation, { a: 4, b: 6, result: null, op: "×" });
  assert.equal(q.content.options, undefined);

  assert.equal(gradeAnswer(q, q.answer_key, " 24 ").correct, true);
  assert.equal(gradeAnswer(q, q.answer_key, "024").correct, true);
  assert.equal(gradeAnswer(q, q.answer_key, "10").feedback.message, "Você somou 4 + 6.");
  assert.equal(gradeAnswer(q, q.answer_key, "99").feedback.message, "Quase! Conte 4 grupos de 6.");
  assert.equal(gradeAnswer(q, q.answer_key, "abc").ok, false);
  assert.equal(gradeAnswer(q, q.answer_key, "-3").ok, false);
});

test("conta escrita com fator faltando: 7 × ? = 56", () => {
  const form = {
    ...base,
    a: 7,
    b: 8,
    presentation: "equation",
    unknown: "b",
    prompt: "Descubra o número que falta.",
    explanation: "7 × 8 = 56.",
    ...alternativas("multiplication", 7, 8, 8, 1, "b"),
  };
  const { q, problemas } = valida(form);
  assert.deepEqual(problemas, []);
  assert.deepEqual(q.content.equation, { a: 7, b: null, result: 56, op: "×" });
  assert.equal(q.answer_key.check.unknown, "b");
  assert.equal(gradeAnswer(q, q.answer_key, "b").correct, true);
});

test("divisão com dividendo faltando não pode mostrar desenho", () => {
  const { q } = valida({
    ...base,
    operation: "division",
    a: 42,
    b: 6,
    presentation: "equation",
    unknown: "a",
    show_scene: true,
    question_type: "numeric_input",
    fallback_feedback: "Pense em 6 × 7.",
  });
  assert.equal(q.content.scene, undefined, "o desenho é retirado automaticamente");
  const forcada = { ...q, content: { ...q.content, scene: { theme: "default", groups: 6, per_group: 7, total: 42 } } };
  assert.ok(validateQuestion(forcada).some((p) => p.includes("tire o desenho")));
});

test("só a conta escrita pode esconder o primeiro número", () => {
  const q = questionFromForm({ ...base, presentation: "story", unknown: "a" }, { id: ID, isActive: true });
  assert.equal(q.answer_key.check.unknown, undefined, "fora da conta escrita o número que falta é o resultado");
});

test("verdadeiro ou falso", () => {
  const errado = valida({
    ...base,
    question_type: "true_false",
    prompt: "Esta conta está certa?",
    tf_shown_value: suggestWrongResult("multiplication", 4, 6),
    tf_feedback: "Confira: 4 × 6 = 24.",
  });
  assert.deepEqual(errado.problemas, []);
  assert.equal(errado.q.answer_key.correct_option_id, "false");
  assert.equal(gradeAnswer(errado.q, errado.q.answer_key, "false").correct, true);
  assert.equal(gradeAnswer(errado.q, errado.q.answer_key, "true").feedback.message, "Confira: 4 × 6 = 24.");

  const certo = valida({ ...base, question_type: "true_false", tf_shown_value: 24, tf_feedback: "Está certa!" });
  assert.deepEqual(certo.problemas, []);
  assert.equal(certo.q.answer_key.correct_option_id, "true");

  // Gabarito trocado é recusado.
  const trocado = { ...certo.q, answer_key: { ...certo.q.answer_key, correct_option_id: "false" } };
  assert.ok(validateQuestion(trocado).some((p) => p.includes("Verdadeiro")));
});

test("ilustração exige figura e desenho coerente", () => {
  const { q, problemas } = valida({
    ...base,
    presentation: "illustration",
    scene_item: "maca",
    prompt: "Quantas maçãs há?",
    ...alternativas("multiplication", 4, 6, 24, 0),
  });
  assert.deepEqual(problemas, []);
  assert.equal(q.content.scene.item, "maca");

  const semFigura = { ...q, content: { ...q.content, scene: { ...q.content.scene, item: "dragao" } } };
  assert.ok(validateQuestion(semFigura).some((p) => p.includes("figura")));
});

test("o gabarito nunca vai para content", () => {
  const { q } = valida({ ...base, question_type: "numeric_input", fallback_feedback: "x" });
  const vazado = { ...q, content: { ...q.content, unknown: "b" } };
  assert.ok(validateQuestion(vazado).some((p) => p.includes("vazamento")));
});

test("formulário vai e volta sem perder dados", () => {
  const formularios = [
    { ...base, question_type: "numeric_input", presentation: "equation", unknown: "a", common_errors: [{ text: "5", error_type: "adjacent_table_fact", feedback: "Quase!" }], fallback_feedback: "Tente de novo." },
    { ...base, question_type: "true_false", tf_shown_value: 25, tf_feedback: "Confira." },
    { ...base, presentation: "illustration", scene_item: "estrela", ...alternativas("multiplication", 4, 6, 24, 3) },
  ];
  for (const form of formularios) {
    const q = questionFromForm(form, { id: ID, isActive: true });
    const de_novo = questionFromForm(formFromQuestion(q), { id: ID, isActive: true });
    assert.deepEqual(de_novo, q);
  }
});

test("rascunho incompleto pode ser salvo, mas não ativado", () => {
  const q = questionFromForm({ operation: "division", difficulty: "hard", prompt: "Rascunho", question_type: "numeric_input" });
  assert.deepEqual(validateDraft(q), []);
  assert.ok(validateQuestion(q, { requireId: false }).length > 0);
});
