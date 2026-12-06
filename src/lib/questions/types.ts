// Tipos das questões. O modelo completo está explicado no topo de
// supabase/functions/_shared/question-rules.js.

export type Operation = "multiplication" | "division";
export type Difficulty = "easy" | "medium" | "hard";

/** Como o aluno responde. */
export type QuestionType = "multiple_choice" | "numeric_input" | "true_false";

/** Como a pergunta aparece. */
export type Presentation = "story" | "equation" | "illustration";

/** Qual número da conta o aluno precisa descobrir. */
export type Unknown = "result" | "a" | "b";

export type ErrorType =
  | "added_instead_of_multiplied"
  | "adjacent_table_fact"
  | "multiplied_instead_of_divided"
  | "subtracted_instead_of_divided"
  | "divisor_dividend_confusion"
  | "other";

export type FeedbackAnimation =
  | "merge_blocks"
  | "extra_item_each_group"
  | "regroup"
  | "soft_shake"
  | "none";

/** Desenho de apoio: grupos de blocos ou de figuras (ilustração). */
export interface SceneContent {
  theme: string;
  groups: number;
  per_group: number | null;
  total?: number;
  /** Figura da ilustração (chave de ILLUSTRATIONS). Sem item, desenha blocos. */
  item?: string;
}

/** Conta escrita mostrada ao aluno. null = o número que falta. */
export interface EquationContent {
  a: number | null;
  b: number | null;
  result: number | null;
  op: "×" | "÷";
}

/** Vai para o navegador (coluna questions.content). Nunca coloque gabarito aqui. */
export interface PublicQuestionContent {
  schema_version: 1 | 2;
  presentation?: Presentation;
  equation?: EquationContent;
  scene?: SceneContent;
  options?: { id: string; text: string; image?: string }[];
}

/** Só o servidor lê (coluna question_answers.answer_key). */
export interface AnswerKey {
  correct_option_id?: string;
  check: { a: number; b: number; op: "*" | "/"; unknown?: Unknown };
  distractors: Record<
    string,
    {
      error_type: ErrorType;
      feedback: { message: string; animation: FeedbackAnimation };
    }
  >;
  fallback_feedback?: { message: string; animation: FeedbackAnimation };
}

/** Retorno da função check-answer. */
export interface AnswerResult {
  correct: boolean;
  explanation: string;
  feedback?: { message: string; animation: FeedbackAnimation };
}

/** Questão como o navegador a recebe do banco. Não tem gabarito. */
export interface PublicQuestion {
  id: string;
  operation: Operation;
  difficulty: Difficulty;
  question_type: QuestionType;
  prompt: string;
  content: PublicQuestionContent;
}

/**
 * Uma resposta dada pelo aluno durante a partida.
 * option_id é o id da alternativa ou, nas perguntas de digitar, o número digitado.
 */
export interface SubmittedAnswer {
  question_id: string;
  option_id: string;
}

/** Retorno da função submit-attempt quando a partida é salva. */
export interface AttemptResult {
  ok: true;
  attempt_id: string;
  total_questions: number;
  correct_answers: number;
  completed_at: string;
}
