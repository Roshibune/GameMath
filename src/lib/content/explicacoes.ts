import type { Difficulty, Operation } from "../questions/types";

/**
 * Conteúdo pedagógico do GameMath (Integrante 4).
 * Explicações curtas para alunos do 4º ano, uma por operação e dificuldade.
 * Usado na página /conteudo e na tela "Antes de jogar".
 *
 * Regras de escrita: frases curtas, português do Brasil, tom acolhedor,
 * sempre com um exemplo que a cena de blocos consegue desenhar.
 */

export interface ExemploBlocos {
  /** Número de grupos desenhados. */
  grupos: number;
  /** Itens em cada grupo. */
  porGrupo: number;
  /** A conta mostrada embaixo da cena. */
  conta: string;
}

export interface ExplicacaoNivel {
  dificuldade: Difficulty;
  nivel: string;
  /** O que aparece nas perguntas deste nível. */
  oQueCai: string;
  explicacao: string;
  exemplo: ExemploBlocos;
  dica: string;
}

export interface ExplicacaoOperacao {
  operacao: Operation;
  titulo: string;
  rota: "multiplicacao" | "divisao";
  simbolo: "×" | "÷";
  resumo: string;
  /** Exemplo rápido usado na tela "Antes de jogar". */
  exemploRapido: string;
  niveis: ExplicacaoNivel[];
}

export const EXPLICACOES: ExplicacaoOperacao[] = [
  {
    operacao: "multiplication",
    titulo: "Multiplicação",
    rota: "multiplicacao",
    simbolo: "×",
    resumo:
      "Multiplicar é juntar grupos que têm a mesma quantidade. É um jeito rápido de somar o mesmo número várias vezes.",
    exemploRapido:
      "3 grupos com 4 blocos em cada é o mesmo que 4 + 4 + 4 = 12. Em vez de somar, escrevemos 3 × 4 = 12.",
    niveis: [
      {
        dificuldade: "easy",
        nivel: "Fácil",
        oQueCai: "Tabuadas do 2 ao 5, com poucos grupos.",
        explicacao:
          "Leia 3 × 5 como “3 grupos de 5”. Conte grupo por grupo: 5, 10, 15.",
        exemplo: { grupos: 3, porGrupo: 5, conta: "3 × 5 = 15" },
        dica: "Contar de 5 em 5 (ou de 2 em 2) é mais rápido do que contar de 1 em 1.",
      },
      {
        dificuldade: "medium",
        nivel: "Médio",
        oQueCai: "Tabuadas do 6 ao 9 em situações do dia a dia.",
        explicacao:
          "Descubra no enunciado quantos grupos existem e quanto há em cada um. Depois, multiplique um pelo outro.",
        exemplo: { grupos: 4, porGrupo: 7, conta: "4 × 7 = 28" },
        dica: "A ordem não muda o resultado: 4 × 7 dá o mesmo que 7 × 4. Use a tabuada que você sabe melhor.",
      },
      {
        dificuldade: "hard",
        nivel: "Difícil",
        oQueCai: "Tabuadas mais difíceis e números com dois algarismos, como 12 × 4.",
        explicacao:
          "Separe o número grande em dezenas e unidades: 12 × 4 é 10 × 4 mais 2 × 4, ou seja, 40 + 8 = 48.",
        exemplo: { grupos: 4, porGrupo: 12, conta: "4 × 12 = 40 + 8 = 48" },
        dica: "Confira se o resultado faz sentido: 4 grupos de 12 tem que dar mais que 4 grupos de 10.",
      },
    ],
  },
  {
    operacao: "division",
    titulo: "Divisão",
    rota: "divisao",
    simbolo: "÷",
    resumo:
      "Dividir é repartir uma quantidade em partes iguais, ou descobrir quantos grupos iguais conseguimos formar.",
    exemploRapido:
      "12 blocos repartidos em 3 grupos iguais deixam 4 blocos em cada grupo. Escrevemos 12 ÷ 3 = 4.",
    niveis: [
      {
        dificuldade: "easy",
        nivel: "Fácil",
        oQueCai: "Repartir até 30 itens entre 2, 3, 4 ou 5 grupos.",
        explicacao:
          "Para fazer 12 ÷ 3, distribua os blocos um por vez em 3 grupos, até acabar. Cada grupo fica com 4.",
        exemplo: { grupos: 3, porGrupo: 4, conta: "12 ÷ 3 = 4" },
        dica: "Na divisão, os grupos precisam ficar iguais e não pode sobrar nada.",
      },
      {
        dificuldade: "medium",
        nivel: "Médio",
        oQueCai: "Divisões ligadas às tabuadas do 6 ao 9.",
        explicacao:
          "Divisão é o caminho de volta da multiplicação. Para 42 ÷ 7, pense: 7 vezes quanto dá 42? Como 7 × 6 = 42, a resposta é 6.",
        exemplo: { grupos: 6, porGrupo: 7, conta: "42 ÷ 7 = 6" },
        dica: "Leia com atenção: às vezes o número dividido é o de grupos, às vezes é o tamanho de cada grupo.",
      },
      {
        dificuldade: "hard",
        nivel: "Difícil",
        oQueCai: "Números maiores, até 100, com resposta de dois algarismos.",
        explicacao:
          "Reparta em partes: 84 ÷ 4 é 80 ÷ 4 mais 4 ÷ 4, ou seja, 20 + 1 = 21.",
        exemplo: { grupos: 4, porGrupo: 21, conta: "84 ÷ 4 = 20 + 1 = 21" },
        dica: "Confira multiplicando: 4 × 21 = 84. Se voltar ao número do começo, você acertou!",
      },
    ],
  },
];

export function explicacaoDe(operacao: Operation): ExplicacaoOperacao {
  return EXPLICACOES.find((e) => e.operacao === operacao)!;
}
