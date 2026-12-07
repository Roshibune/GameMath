import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

type Body = Record<string, unknown>;
type QueryError = { message: string; code?: string };
type PageResult<T> = { data: T[] | null; error: QueryError | null };

type AttemptRow = {
  id: string;
  student_id: string;
  class_id: string | null;
  class_name_snapshot: string | null;
  operation: "multiplication" | "division";
  total_questions: number;
  correct_answers: number;
  completed_at: string;
};

type LifetimeAttemptRow = {
  student_id: string;
  total_questions: number;
  correct_answers: number;
  completed_at: string;
};

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status });
}

async function loadAllPages<T>(
  loadPage: (from: number, to: number) => Promise<PageResult<T>>,
): Promise<T[]> {
  const pageSize = 500;
  const rows: T[] = [];

  for (let from = 0; ; from += pageSize) {
    const { data, error } = await loadPage(from, from + pageSize - 1);
    if (error) throw error;

    const page = data ?? [];
    rows.push(...page);

    if (page.length < pageSize) break;
  }

  return rows;
}

function rpcError(message: string) {
  if (message.includes("class_not_found")) {
    return json({ error: "Turma não encontrada." }, 404);
  }
  if (message.includes("class_archived")) {
    return json(
      { error: "Não é possível organizar alunos em uma turma arquivada." },
      409,
    );
  }
  if (message.includes("student_not_linked")) {
    return json(
      { error: "Esse aluno não está mais vinculado à sua conta." },
      403,
    );
  }
  if (message.includes("student_not_found")) {
    return json({ error: "Aluno não encontrado." }, 404);
  }
  if (message.includes("one_active_class_per_student")) {
    return json(
      { error: "O aluno já está sendo organizado. Atualize a lista e tente de novo." },
      409,
    );
  }

  return json(
    { error: "Não foi possível atualizar a turma. Tente novamente." },
    500,
  );
}

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return json({ error: "Método não permitido." }, 405);
    }

    let payload: unknown;

    try {
      payload = await req.json();
    } catch {
      return json({ error: "Envie os dados em formato JSON." }, 400);
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return json({ error: "Os dados enviados são inválidos." }, 400);
    }

    const teacherId = ctx.userClaims?.id;
    if (!teacherId) {
      return json({ error: "Faça login para continuar." }, 401);
    }

    const admin = ctx.supabaseAdmin;
    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("role")
      .eq("user_id", teacherId)
      .maybeSingle();

    if (profileError) {
      console.error("Erro ao consultar perfil:", profileError);
      return json({ error: "Não foi possível validar o perfil." }, 500);
    }

    if (profile?.role !== "teacher") {
      return json({ error: "Esta função é exclusiva para professores." }, 403);
    }

    const body = payload as Body;

    if (body.action === "unlink_student") {
      const studentId =
        typeof body.student_id === "string" ? body.student_id : "";

      if (!studentId) {
        return json({ error: "Aluno inválido." }, 400);
      }

      const { data: link, error } = await admin
        .from("student_teacher_links")
        .update({ unlinked_at: new Date().toISOString() })
        .eq("teacher_id", teacherId)
        .eq("student_id", studentId)
        .is("unlinked_at", null)
        .select("student_id")
        .maybeSingle();

      if (error) {
        console.error("Erro ao desvincular aluno:", error);
        return json({ error: "Não foi possível desvincular o aluno." }, 500);
      }

      if (!link) {
        return json({ error: "Este aluno não está vinculado a você." }, 404);
      }

      return json({ ok: true, message: "Aluno desvinculado do professor." });
    }

    if (body.action === "list") {
      const { data: classes, error: classesError } = await admin
        .from("teacher_classes")
        .select("id, name, archived_at, created_at, updated_at")
        .eq("teacher_id", teacherId)
        .order("created_at", { ascending: true });

      if (classesError) {
        console.error("Erro ao carregar turmas:", classesError);
        return json({ error: "Não foi possível carregar as turmas." }, 500);
      }

      const { data: links, error: linksError } = await admin
        .from("student_teacher_links")
        .select("student_id")
        .eq("teacher_id", teacherId)
        .is("unlinked_at", null);

      if (linksError) {
        console.error("Erro ao carregar vínculos:", linksError);
        return json(
          { error: "Não foi possível carregar os alunos vinculados." },
          500,
        );
      }

      const studentIds = [
        ...new Set((links ?? []).map((row) => row.student_id as string)),
      ];

      if (studentIds.length === 0) {
        return json({ classes: classes ?? [], students: [] });
      }

      const [profilesResult, membershipsResult] = await Promise.all([
        admin
          .from("profiles")
          .select("user_id, nickname")
          .in("user_id", studentIds)
          .eq("role", "student"),
        admin
          .from("student_class_memberships")
          .select("student_id, class_id")
          .in("student_id", studentIds)
          .is("unassigned_at", null),
      ]);

      if (profilesResult.error || membershipsResult.error) {
        console.error(
          "Erro ao carregar alunos e turmas:",
          profilesResult.error ?? membershipsResult.error,
        );
        return json(
          { error: "Não foi possível carregar a organização dos alunos." },
          500,
        );
      }

      const classByStudent = new Map(
        (membershipsResult.data ?? []).map((row) => [
          row.student_id,
          row.class_id,
        ]),
      );

      const students = (profilesResult.data ?? [])
        .map((student) => ({
          id: student.user_id,
          nickname: student.nickname,
          class_id: classByStudent.get(student.user_id) ?? null,
        }))
        .sort((a, b) => a.nickname.localeCompare(b.nickname, "pt-BR"));

      return json({ classes: classes ?? [], students });
    }

    if (body.action === "report") {
      const classId = typeof body.class_id === "string" ? body.class_id : "";
      if (!classId) return json({ error: "Turma inválida." }, 400);

      const { data: selectedClass, error: classError } = await admin
        .from("teacher_classes")
        .select("id, name, archived_at")
        .eq("id", classId)
        .eq("teacher_id", teacherId)
        .maybeSingle();

      if (classError || !selectedClass) {
        if (classError) console.error("Erro ao consultar turma:", classError);
        return json({ error: "Turma não encontrada." }, 404);
      }

      try {
        const memberships = await loadAllPages((from, to) =>
          admin
            .from("student_class_memberships")
            .select("student_id")
            .eq("class_id", classId)
            .range(from, to)
        );

        const studentIds = [
          ...new Set(memberships.map((row) => row.student_id as string)),
        ];

        if (studentIds.length === 0) {
          return json({
            class: selectedClass,
            students: [],
            attempts: [],
            answers: [],
            lifetime_attempts: [],
          });
        }

        const [profilesResult, attempts, lifetimeAttempts] = await Promise.all([
          admin
            .from("profiles")
            .select("user_id, nickname")
            .in("user_id", studentIds)
            .eq("role", "student"),
          loadAllPages<AttemptRow>((from, to) =>
            admin
              .from("game_attempts")
              .select(
                "id, student_id, class_id, class_name_snapshot, operation, total_questions, correct_answers, completed_at",
              )
              .eq("class_id", classId)
              .order("completed_at", { ascending: true })
              .range(from, to)
          ),
          loadAllPages<LifetimeAttemptRow>((from, to) =>
            admin
              .from("game_attempts")
              .select(
                "student_id, total_questions, correct_answers, completed_at",
              )
              .in("student_id", studentIds)
              .order("completed_at", { ascending: true })
              .range(from, to)
          ),
        ]);

        if (profilesResult.error) {
          console.error("Erro ao carregar perfis:", profilesResult.error);
          return json(
            { error: "Não foi possível carregar os alunos da turma." },
            500,
          );
        }

        const answers: {
          attempt_id: string;
          question_id: string;
          operation: "multiplication" | "division";
          difficulty: "easy" | "medium" | "hard";
          is_correct: boolean;
        }[] = [];

        const attemptIds = attempts.map((attempt) => attempt.id);

        for (let index = 0; index < attemptIds.length; index += 100) {
          const batch = attemptIds.slice(index, index + 100);
          const batchAnswers = await loadAllPages((from, to) =>
            admin
              .from("game_attempt_answers")
              .select("attempt_id, question_id, operation, difficulty, is_correct")
              .in("attempt_id", batch)
              .range(from, to)
          );
          answers.push(...batchAnswers);
        }

        return json({
          class: selectedClass,
          students: profilesResult.data ?? [],
          attempts,
          answers,
          lifetime_attempts: lifetimeAttempts,
        });
      } catch (error) {
        console.error("Erro ao montar relatório:", error);
        return json(
          { error: "Não foi possível carregar o relatório da turma." },
          500,
        );
      }
    }

    if (body.action === "create" || body.action === "rename") {
      const name = typeof body.name === "string" ? body.name.trim() : "";

      if (name.length < 1 || name.length > 60) {
        return json(
          { error: "O nome da turma deve ter de 1 a 60 caracteres." },
          400,
        );
      }

      if (body.action === "create") {
        const { data, error } = await admin
          .from("teacher_classes")
          .insert({ teacher_id: teacherId, name })
          .select("id, name, archived_at, created_at, updated_at")
          .single();

        if (error) {
          if (error.code === "23505") {
            return json(
              { error: "Você já tem uma turma ativa com esse nome." },
              409,
            );
          }
          console.error("Erro ao criar turma:", error);
          return json({ error: "Não foi possível criar a turma." }, 500);
        }

        return json({ ok: true, class: data }, 201);
      }

      const classId = typeof body.class_id === "string" ? body.class_id : "";
      if (!classId) return json({ error: "Turma inválida." }, 400);

      const { data, error } = await admin
        .from("teacher_classes")
        .update({ name, updated_at: new Date().toISOString() })
        .eq("id", classId)
        .eq("teacher_id", teacherId)
        .is("archived_at", null)
        .select("id, name, archived_at, created_at, updated_at")
        .maybeSingle();

      if (error) {
        if (error.code === "23505") {
          return json(
            { error: "Você já tem uma turma ativa com esse nome." },
            409,
          );
        }
        console.error("Erro ao renomear turma:", error);
        return json({ error: "Não foi possível renomear a turma." }, 500);
      }

      if (!data) {
        return json({ error: "Turma ativa não encontrada." }, 404);
      }

      return json({ ok: true, class: data });
    }

    if (
      body.action === "archive" ||
      body.action === "assign" ||
      body.action === "unassign"
    ) {
      const classId = typeof body.class_id === "string" ? body.class_id : "";
      const studentId =
        typeof body.student_id === "string" ? body.student_id : null;

      if (!classId) return json({ error: "Turma inválida." }, 400);
      if (body.action !== "archive" && !studentId) {
        return json({ error: "Aluno inválido." }, 400);
      }

      const { data, error } = await admin.rpc(
        "manage_teacher_class_membership",
        {
          p_action: body.action,
          p_teacher_id: teacherId,
          p_class_id: classId,
          p_student_id: studentId,
        },
      );

      if (error) {
        console.error("Erro ao atualizar turma/aluno:", error);
        return rpcError(error.message);
      }

      return json(
        data && typeof data === "object" ? data : { ok: true },
      );
    }

    return json({ error: "Ação desconhecida." }, 400);
  }),
};