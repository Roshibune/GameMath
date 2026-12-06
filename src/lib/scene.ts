import { ILLUSTRATIONS } from "../../supabase/functions/_shared/question-rules.js";
import type { Operation, PublicQuestion, SceneContent } from "./questions/types";

export type SceneMode = "groups" | "pile";

/** Divisão começa como monte (não revela a resposta); multiplicação, em grupos. */
export function sceneModeBefore(operation: Operation): SceneMode {
  return operation === "division" ? "pile" : "groups";
}

/**
 * Modo do desenho antes da resposta, olhando a questão inteira.
 * Na conta escrita com um fator faltando ("7 × ? = 56"), os grupos mostrariam
 * a resposta: o desenho começa como monte, igual à divisão.
 */
export function sceneModeForQuestion(question: PublicQuestion): SceneMode {
  const eq = question.content.equation;
  const missingFactor = question.question_type !== "true_false" && !!eq && (eq.a === null || eq.b === null);
  return missingFactor ? "pile" : sceneModeBefore(question.operation);
}

/** Figura (emoji) da ilustração, ou null para blocos coloridos. */
export function figureFor(scene: SceneContent): string | null {
  const item = scene.item as keyof typeof ILLUSTRATIONS | undefined;
  return item && ILLUSTRATIONS[item] ? ILLUSTRATIONS[item].emoji : null;
}

function makeBlocks(count: number, figure: string | null): HTMLElement[] {
  return Array.from({ length: count }, () => {
    const block = document.createElement("span");
    block.className = figure ? "block block--figure" : "block";
    if (figure) block.textContent = figure;
    return block;
  });
}

/** Desenha a cena de blocos (ou figuras) dentro do elemento `.scene`. */
export function renderScene(
  el: HTMLElement,
  scene: SceneContent,
  mode: SceneMode,
): void {
  const perGroup = scene.per_group ?? 0;
  const total = scene.total ?? scene.groups * perGroup;
  const figure = figureFor(scene);
  const nome = figure ? ILLUSTRATIONS[scene.item as keyof typeof ILLUSTRATIONS].label.toLowerCase() : "itens";

  el.replaceChildren();
  el.removeAttribute("data-anim");
  el.dataset.mode = mode;
  if (figure) el.dataset.figure = figure;
  else delete el.dataset.figure;

  if (mode === "pile") {
    const pile = document.createElement("div");
    pile.className = "pile";
    pile.append(...makeBlocks(total, figure));
    el.append(pile);
    el.setAttribute("aria-label", `${total} ${nome} juntos`);
    return;
  }

  for (let g = 0; g < scene.groups; g++) {
    const group = document.createElement("div");
    group.className = "group";
    group.style.setProperty("--i", String(g));
    group.append(...makeBlocks(perGroup, figure));
    el.append(group);
  }
  el.setAttribute("aria-label", `${scene.groups} grupos com ${perGroup} ${nome} em cada`);
}
