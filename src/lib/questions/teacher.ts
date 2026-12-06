import type { Difficulty, ErrorType, Operation, Presentation, QuestionType, Unknown } from "./types";

/**
 * Cliente da função teacher-questions (área de perguntas do professor).
 * Recebe o cliente Supabase como parâmetro para funcionar também com o
 * Supabase falso de desenvolvimento (src/lib/supabase.mock.ts).
 */

/** Formulário da questão, igual ao usado em supabase/functions/_shared/question-rules.js. */
export interface QuestionForm {
  operation: Operation;
  difficulty: Difficulty;
  prompt: string;
  explanation: string;
  question_type: QuestionType;
  presentation: Presentation;
  unknown: Unknown;
  a: number | string;
  b: number | string;
  show_scene: boolean;
  scene_item: string;
  correct_index: number;
  options: { text: string; error_type: ErrorType; feedback: string }[];
  common_errors: { text: string; error_type: ErrorType; feedback: string }[];
  fallback_feedback: string;
  tf_shown_value: number | string;
  tf_feedback: string;
}

export interface TeacherQuestion {
  id: string;
  origin: "mine" | "official";
  is_active: boolean;
  /** Já apareceu em alguma partida (não pode mais ser alterada nem excluída). */
  used: boolean;
  operation: Operation;
  difficulty: Difficulty;
  question_type: QuestionType;
  presentation: Presentation;
  /** false quando falta o gabarito no banco (questão quebrada). */
  has_answer: boolean;
  prompt: string;
  updated_at: string;
  created_at: string;
  /** null quando a questão está num formato que o painel não entende. */
  form: QuestionForm | null;
  /** O que falta para a questão poder ser ativada. */
  problems: string[];
}

export interface TeacherQuestionsSummary {
  official_active: number;
  mine_total: number;
  mine_active: number;
  mine_drafts: number;
}

export class TeacherQuestionsError extends Error {
  constructor(
    message: string,
    public problems: string[] = [],
    public status = 0,
  ) {
    super(message);
  }
}

// Só o que este arquivo usa do cliente (o real ou o falso de desenvolvimento).
type Client = { functions: { invoke: (name: string, options?: any) => Promise<any> } };

/** Lê a resposta de erro da função (o supabase-js guarda a Response em error.context). */
async function readError(error: any): Promise<{ status: number; body: any }> {
  const context = error?.context;
  if (context && typeof context.json === "function") {
    const status = typeof context.status === "number" ? context.status : 0;
    try {
      return { status, body: await context.clone().json() };
    } catch {
      return { status, body: null };
    }
  }
  return { status: error?.status ?? 0, body: error?.payload ?? null };
}

async function call<T>(client: Client, body: Record<string, unknown>): Promise<T> {
  const { data, error } = await client.functions.invoke("teacher-questions", { body });

  if (!error) return data as T;

  const { status, body: payload } = await readError(error);
  const problems: string[] = Array.isArray(payload?.problems) ? payload.problems : [];
  const serverMessage = typeof payload?.error === "string" ? payload.error : "";

  // Mensagens que dizem o que fazer, para quem estiver testando o site publicado.
  if (status === 404 && !serverMessage) {
    throw new TeacherQuestionsError(
      "A função teacher-questions não foi encontrada no Supabase. Ela precisa ser publicada (veja docs/publicacao.md).",
      [],
      status,
    );
  }
  if (status === 401) {
    throw new TeacherQuestionsError(
      serverMessage || "Sua sessão expirou. Saia e entre de novo como professor.",
      [],
      status,
    );
  }
  if (serverMessage) throw new TeacherQuestionsError(serverMessage, problems, status);
  if (status >= 500) {
    throw new TeacherQuestionsError(
      `O servidor das perguntas falhou (erro ${status}). Confira se a função teacher-questions e a migração do banco estão publicadas.`,
      problems,
      status,
    );
  }
  throw new TeacherQuestionsError(
    "Não foi possível falar com o servidor das perguntas. Confira a internet e se a função teacher-questions está publicada.",
    problems,
    status,
  );
}

export function listTeacherQuestions(client: Client) {
  return call<{ questions: TeacherQuestion[]; summary?: TeacherQuestionsSummary }>(client, {
    action: "list",
  });
}

export function saveTeacherQuestion(
  client: Client,
  form: QuestionForm,
  activate: boolean,
  id?: string,
) {
  return call<{ ok: true; id: string; is_active: boolean }>(client, {
    action: "save",
    form,
    activate,
    ...(id ? { id } : {}),
  });
}

export function setTeacherQuestionActive(client: Client, id: string, active: boolean) {
  return call<{ ok: true; id: string; is_active: boolean }>(client, {
    action: "set_active",
    id,
    active,
  });
}

export function deleteTeacherQuestion(client: Client, id: string) {
  return call<{ ok: true; id: string }>(client, { action: "delete", id });
}
