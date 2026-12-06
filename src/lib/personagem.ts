import { supabase } from "./supabase";
import { STUDENT_TITLES } from "./titles";

export type Categoria =
  | "costas"
  | "corpo"
  | "calcado"
  | "roupa"
  | "oculos"
  | "cabeca"
  | "acessorio";

export type CategoriaConfig = {
  id: Categoria;
  nome: string;
  obrigatoria: boolean;
};

export type ItemPersonagem = {
  id: string;
  name: string;
  category: Categoria;
  required_title: number;
  is_default: boolean;
  sort_order: number;
};

export type EstadoPersonagem = {
  itens: ItemPersonagem[];
  liberados: Set<string>;
  equipados: Map<Categoria, string>;
};

export const CATEGORIAS: CategoriaConfig[] = [
  { id: "corpo", nome: "Corpo", obrigatoria: true },
  { id: "roupa", nome: "Roupas", obrigatoria: true },
  { id: "calcado", nome: "Calçados", obrigatoria: true },
  { id: "cabeca", nome: "Chapéus", obrigatoria: false },
  { id: "oculos", nome: "Óculos", obrigatoria: false },
  { id: "acessorio", nome: "Acessórios", obrigatoria: false },
  { id: "costas", nome: "Costas", obrigatoria: false },
];

const ORDEM_DAS_CAMADAS: Categoria[] = [
  "costas",
  "corpo",
  "calcado",
  "roupa",
  "oculos",
  "cabeca",
  "acessorio",
];

export function caminhoDaImagem(item: ItemPersonagem): string {
  return `/personagem/${item.category}/${item.id}.svg`;
}

export function tituloExigido(item: ItemPersonagem): string {
  return STUDENT_TITLES[item.required_title]?.name ?? "";
}

export async function carregarPersonagem(
  alunoId: string,
): Promise<EstadoPersonagem> {
  const [catalogo, liberados, equipados] = await Promise.all([
    supabase
      .from("character_items")
      .select("id, name, category, required_title, is_default, sort_order")
      .order("sort_order"),
    supabase
      .from("student_unlocked_items")
      .select("item_id")
      .eq("student_id", alunoId),
    supabase
      .from("student_equipped_items")
      .select("category, item_id")
      .eq("student_id", alunoId),
  ]);

  if (catalogo.error || liberados.error || equipados.error) {
    throw new Error("Não foi possível carregar o seu personagem agora.");
  }

  return {
    itens: (catalogo.data ?? []) as ItemPersonagem[],
    liberados: new Set(
      (liberados.data ?? []).map((linha: { item_id: string }) => linha.item_id),
    ),
    equipados: new Map(
      (equipados.data ?? []).map(
        (linha: { category: string; item_id: string }) =>
          [linha.category as Categoria, linha.item_id] as [Categoria, string],
      ),
    ),
  };
}

export function itensParaDesenhar(
  estado: EstadoPersonagem,
  previa?: ItemPersonagem,
): ItemPersonagem[] {
  const equipados = new Map(estado.equipados);

  if (previa) equipados.set(previa.category, previa.id);

  const porId = new Map(estado.itens.map((item) => [item.id, item]));

  return [...equipados.values()]
    .map((id) => porId.get(id))
    .filter((item): item is ItemPersonagem => Boolean(item));
}

function criarCamada(item: ItemPersonagem): HTMLImageElement {
  const imagem = document.createElement("img");
  imagem.className = "personagem-camada";
  imagem.src = caminhoDaImagem(item);
  imagem.alt = "";
  imagem.draggable = false;
  imagem.decoding = "async";
  return imagem;
}

export function desenharPersonagem(
  alvo: HTMLElement,
  itens: ItemPersonagem[],
  descricao = "Seu personagem",
) {
  const ordenados = [...itens].sort(
    (a, b) =>
      ORDEM_DAS_CAMADAS.indexOf(a.category) -
      ORDEM_DAS_CAMADAS.indexOf(b.category),
  );

  alvo.classList.add("personagem");
  alvo.setAttribute("role", "img");
  alvo.setAttribute("aria-label", descricao);
  alvo.replaceChildren(...ordenados.map(criarCamada));
}

export async function mostrarPersonagemDoAluno(
  alvo: HTMLElement,
  alunoId?: string,
): Promise<boolean> {
  try {
    let id = alunoId;

    if (!id) {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      id = session?.user.id;
    }

    if (!id) return false;

    const estado = await carregarPersonagem(id);
    const itens = itensParaDesenhar(estado);

    if (itens.length === 0) return false;

    desenharPersonagem(alvo, itens);
    return true;
  } catch (erro) {
    console.error(erro);
    return false;
  }
}

async function mensagemDoErro(erro: unknown): Promise<string> {
  if (typeof erro === "object" && erro !== null && "context" in erro) {
    const resposta = (erro as { context?: unknown }).context;

    if (resposta instanceof Response) {
      try {
        const corpo = await resposta.json();
        if (typeof corpo?.error === "string") return corpo.error;
      } catch {
        return "Não foi possível concluir essa ação agora. Tente novamente.";
      }
    }
  }

  return "Não foi possível concluir essa ação agora. Tente novamente.";
}

export async function equiparItem(itemId: string): Promise<void> {
  const { error } = await supabase.functions.invoke("student-character", {
    body: { action: "equip", itemId },
  });

  if (error) throw new Error(await mensagemDoErro(error));
}

export async function removerItem(categoria: Categoria): Promise<void> {
  const { error } = await supabase.functions.invoke("student-character", {
    body: { action: "unequip", category: categoria },
  });

  if (error) throw new Error(await mensagemDoErro(error));
}

export async function idsLiberados(alunoId: string): Promise<Set<string>> {
  const { data, error } = await supabase
    .from("student_unlocked_items")
    .select("item_id")
    .eq("student_id", alunoId);

  if (error) throw new Error("Não foi possível carregar os seus itens agora.");

  return new Set((data ?? []).map((linha: { item_id: string }) => linha.item_id));
}

export async function descobrirNovosItens(
  alunoId: string,
  antes: Set<string>,
): Promise<ItemPersonagem[]> {
  const estado = await carregarPersonagem(alunoId);

  return estado.itens.filter(
    (item) => estado.liberados.has(item.id) && !antes.has(item.id),
  );
}
