import type { Difficulty, ErrorType, Operation } from "./types";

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
  a: number | string;
  b: number | string;
  correct_index: number;
  options: { text: string; error_type: ErrorType; feedback: string }[];
}

export interface TeacherQuestion {
  id: string;
  origin: "mine" | "official";
  is_active: boolean;
  /** Já apareceu em alguma partida (não pode mais ser alterada nem excluída). */
  used: boolean;
  operation: Operation;
  difficulty: Difficulty;
  prompt: string;
  updated_at: string;
  form: QuestionForm;
  /** O que falta para a questão poder ser ativada. */
  problems: string[];
}

export class TeacherQuestionsError extends Error {
  constructor(
    message: string,
    public problems: string[] = [],
  ) {
    super(message);
  }
}

// Só o que este arquivo usa do cliente (o real ou o falso de desenvolvimento).
type Client = { functions: { invoke: (name: string, options?: any) => Promise<any> } };

async function call<T>(client: Client, body: Record<string, unknown>): Promise<T> {
  const { data, error } = await client.functions.invoke("teacher-questions", { body });

  if (error) {
    let message = "Não foi possível falar com o servidor. Tente de novo.";
    let problems: string[] = [];
    // FunctionsHttpError guarda a resposta JSON da função em error.context.
    try {
      const payload = error.context?.json ? await error.context.json() : error.payload;
      if (typeof payload?.error === "string") message = payload.error;
      if (Array.isArray(payload?.problems)) problems = payload.problems;
    } catch {
      // resposta sem JSON: fica a mensagem padrão
    }
    throw new TeacherQuestionsError(message, problems);
  }

  return data as T;
}

export function listTeacherQuestions(client: Client) {
  return call<{ questions: TeacherQuestion[] }>(client, { action: "list" });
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
