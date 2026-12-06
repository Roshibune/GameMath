import { renderScene, sceneModeForQuestion } from "./scene";
import type { EquationContent, PublicQuestion } from "./questions/types";

/**
 * Elementos que a tela de pergunta precisa.
 * `equation` é opcional para as páginas antigas que só mostram texto e blocos.
 */
export interface QuestionView {
  prompt: HTMLElement;
  equation?: HTMLElement;
  scene: HTMLElement;
  options: HTMLElement;
}

const OP_FALADA: Record<EquationContent["op"], string> = { "×": "vezes", "÷": "dividido por" };

/** Texto da conta para leitor de tela: "7 vezes um número que falta é igual a 56". */
function equationLabel(eq: EquationContent): string {
  const falar = (n: number | null) => (n === null ? "um número que falta" : String(n));
  return `${falar(eq.a)} ${OP_FALADA[eq.op]} ${falar(eq.b)} é igual a ${falar(eq.result)}`;
}

/** Desenha a conta escrita: "7 × ? = 56". O número que falta vira uma caixa com "?". */
export function renderEquation(el: HTMLElement, eq: EquationContent): void {
  const parte = (texto: string, classe: string) => {
    const span = document.createElement("span");
    span.className = classe;
    span.textContent = texto;
    span.setAttribute("aria-hidden", "true");
    return span;
  };
  const numero = (n: number | null) =>
    n === null ? parte("?", "equation-blank") : parte(String(n), "equation-number");

  el.replaceChildren(
    numero(eq.a),
    parte(eq.op, "equation-op"),
    numero(eq.b),
    parte("=", "equation-op"),
    numero(eq.result),
  );
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", `Conta: ${equationLabel(eq)}`);
  el.hidden = false;
}

function optionButtons(
  view: QuestionView,
  question: PublicQuestion,
  onAnswer: (answer: string) => void,
): HTMLButtonElement[] {
  return (question.content.options ?? []).map((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = question.question_type === "true_false" ? "option option--tf" : "option";
    button.dataset.optionId = option.id;
    button.textContent = option.text;
    button.addEventListener("click", () => {
      if (view.options.dataset.locked === "true") return; // já respondeu
      onAnswer(option.id);
    });
    return button;
  });
}

/** Campo para digitar o número, com botão Responder (Enter também responde). */
function numericInput(
  view: QuestionView,
  onAnswer: (answer: string) => void,
): { form: HTMLFormElement; input: HTMLInputElement } {
  const form = document.createElement("form");
  form.className = "answer-input";
  form.noValidate = true;

  const label = document.createElement("label");
  label.htmlFor = "resposta-digitada";
  label.textContent = "Sua resposta";

  const linha = document.createElement("div");
  linha.className = "answer-input-row";

  const input = document.createElement("input");
  input.id = "resposta-digitada";
  input.type = "text";
  input.inputMode = "numeric";
  input.autocomplete = "off";
  input.maxLength = 6;
  input.className = "answer-input-field";
  input.setAttribute("aria-describedby", "resposta-dica");
  const descritos = [view.prompt.id, view.equation?.id].filter(Boolean).join(" ");
  if (descritos) input.setAttribute("aria-describedby", `${descritos} resposta-dica`);

  const button = document.createElement("button");
  button.type = "submit";
  button.className = "answer-input-button";
  button.textContent = "Responder";

  const dica = document.createElement("p");
  dica.id = "resposta-dica";
  dica.className = "answer-input-hint";
  dica.setAttribute("aria-live", "polite");
  dica.textContent = "Digite só o número e aperte Responder (ou Enter).";

  // Aceita só algarismos enquanto digita (sem letras, vírgula ou sinal).
  input.addEventListener("input", () => {
    const limpo = input.value.replace(/\D/g, "").slice(0, 6);
    if (limpo !== input.value) input.value = limpo;
    delete form.dataset.invalid;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (view.options.dataset.locked === "true") return;
    const valor = input.value.trim();
    if (!/^\d{1,6}$/.test(valor)) {
      form.dataset.invalid = "true";
      dica.textContent = "Escreva um número antes de responder.";
      input.focus();
      return;
    }
    onAnswer(valor);
  });

  linha.append(input, button);
  form.append(label, linha, dica);
  return { form, input };
}

/**
 * Mostra uma pergunta: enunciado, conta escrita, desenho e a forma de responder
 * (alternativas, verdadeiro ou falso, ou campo para digitar o número).
 * `onAnswer` recebe o id da alternativa ou o número digitado (texto).
 */
export function renderQuestion(
  view: QuestionView,
  question: PublicQuestion,
  onAnswer: (answer: string) => void,
): void {
  const { content } = question;
  view.prompt.textContent = question.prompt;
  delete view.options.dataset.locked;
  view.options.dataset.type = question.question_type;

  if (view.equation) {
    if (content.equation) renderEquation(view.equation, content.equation);
    else {
      view.equation.hidden = true;
      view.equation.replaceChildren();
    }
  }

  if (content.scene) {
    view.scene.hidden = false;
    renderScene(view.scene, content.scene, sceneModeForQuestion(question));
  } else {
    view.scene.hidden = true;
    view.scene.replaceChildren();
    view.scene.removeAttribute("aria-label");
  }

  if (question.question_type === "numeric_input") {
    const { form, input } = numericInput(view, onAnswer);
    view.options.replaceChildren(form);
    view.options.removeAttribute("role");
    // Quem usa teclado já pode digitar; o campo é descrito pelo enunciado.
    // O foco espera a tela aparecer (na 1ª pergunta ela ainda está escondida).
    setTimeout(() => input.focus(), 0);
    return;
  }

  view.options.setAttribute("role", "group");
  view.options.replaceChildren(...optionButtons(view, question, onAnswer));

  // Leva o foco ao enunciado: o leitor de tela lê a nova pergunta.
  // O foco espera a tela aparecer (na 1ª pergunta ela ainda está escondida).
  setTimeout(() => view.prompt.focus(), 0);
}

/**
 * Trava a resposta depois que o aluno respondeu.
 * Usa aria-disabled/readOnly (e não disabled) para o foco do teclado não se perder.
 */
export function lockOptions(view: QuestionView, chosen: string): void {
  view.options.dataset.locked = "true";
  view.options.querySelectorAll<HTMLButtonElement>("button").forEach((button) => {
    button.setAttribute("aria-disabled", "true");
    if (button.dataset.optionId === chosen) button.dataset.state = "chosen";
  });
  const input = view.options.querySelector<HTMLInputElement>("input");
  if (input) {
    input.readOnly = true;
    input.dataset.state = "chosen";
  }
}

/** Destrava a resposta (quando a conferência no servidor falha e o aluno precisa tentar de novo). */
export function unlockOptions(view: QuestionView): void {
  delete view.options.dataset.locked;
  view.options.querySelectorAll<HTMLButtonElement>("button").forEach((button) => {
    button.removeAttribute("aria-disabled");
    delete button.dataset.state;
  });
  const input = view.options.querySelector<HTMLInputElement>("input");
  if (input) {
    input.readOnly = false;
    delete input.dataset.state;
    input.focus();
  }
}

/** Depois da resposta, o monte vira grupos (mostra como a conta se organiza). */
export function revealScene(view: QuestionView, question: PublicQuestion): void {
  if (question.content.scene && view.scene.dataset.mode === "pile") {
    renderScene(view.scene, question.content.scene, "groups");
  }
}
